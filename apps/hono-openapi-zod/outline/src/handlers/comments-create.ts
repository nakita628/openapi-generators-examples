import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CommentSchema,
  NotFoundResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const commentsCreateHandler = new Hono().post(
  '/comments.create',
  describeRoute({
    tags: ['Comments'],
    summary: 'Create a comment',
    description:
      'Add a comment or reply to a document, either `data` or `text` is required. Provide `anchorText` to create an inline comment attached to a specific text range in the document.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(z.object({ data: CommentSchema.exactOptional() })),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'commentsCreate',
  }),
  validator(
    'json',
    z.object({
      id: z.uuid().exactOptional(),
      documentId: z.uuid(),
      parentCommentId: z.uuid().exactOptional(),
      data: z.object({}).meta({ description: 'The body of the comment.' }).exactOptional(),
      text: z
        .string()
        .max(10000)
        .meta({ description: 'The body of the comment in markdown.', examples: ['Sounds great'] })
        .exactOptional(),
      anchorText: z
        .string()
        .meta({
          description:
            "Plain text substring to anchor the comment to as an inline comment. The first occurrence in the document's plain text is used unless disambiguated by `anchorPrefix` and/or `anchorSuffix`.",
        })
        .exactOptional(),
      anchorPrefix: z
        .string()
        .meta({
          description:
            'Text immediately preceding `anchorText`, used to disambiguate between multiple occurrences. Requires `anchorText`.',
        })
        .exactOptional(),
      anchorSuffix: z
        .string()
        .meta({
          description:
            'Text immediately following `anchorText`, used to disambiguate between multiple occurrences. Requires `anchorText`.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

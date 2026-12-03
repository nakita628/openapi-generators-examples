import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          'application/json': { schema: resolver(v.partial(v.object({ data: CommentSchema }))) },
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
    v.object({
      id: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      documentId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      parentCommentId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      data: v.optional(v.pipe(v.object({}), v.description('The body of the comment.'))),
      text: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(10000)),
          v.description('The body of the comment in markdown.'),
          v.metadata({ examples: ['Sounds great'] }),
        ),
      ),
      anchorText: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Plain text substring to anchor the comment to as an inline comment. The first occurrence in the document's plain text is used unless disambiguated by `anchorPrefix` and/or `anchorSuffix`.",
          ),
        ),
      ),
      anchorPrefix: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Text immediately preceding `anchorText`, used to disambiguate between multiple occurrences. Requires `anchorText`.',
          ),
        ),
      ),
      anchorSuffix: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Text immediately following `anchorText`, used to disambiguate between multiple occurrences. Requires `anchorText`.',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

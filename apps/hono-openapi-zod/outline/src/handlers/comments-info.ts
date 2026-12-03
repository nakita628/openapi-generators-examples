import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CommentSchema,
  PolicySchema,
  NotFoundResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const commentsInfoHandler = new Hono().post(
  '/comments.info',
  describeRoute({
    tags: ['Comments'],
    summary: 'Retrieve a comment',
    description: 'Retrieve a comment',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                data: CommentSchema.exactOptional(),
                policies: z.array(PolicySchema).exactOptional(),
              }),
            ),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'commentsInfo',
  }),
  validator(
    'json',
    z.object({
      id: z.uuid(),
      includeAnchorText: z
        .boolean()
        .meta({
          description:
            'Include the document text that the comment is anchored to, if any, in the response.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

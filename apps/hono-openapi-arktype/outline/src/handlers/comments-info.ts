import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              type({ 'data?': CommentSchema, 'policies?': type(PolicySchema).array() }),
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
    type({
      id: 'string.uuid',
      'includeAnchorText?': type('boolean').describe(
        'Include the document text that the comment is anchored to, if any, in the response.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

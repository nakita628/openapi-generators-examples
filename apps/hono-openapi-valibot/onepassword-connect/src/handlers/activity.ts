import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ErrorResponseSchema, APIRequestSchema } from '../components'

export const activityHandler = new Hono().get(
  '/activity',
  describeRoute({
    operationId: 'GetApiActivity',
    tags: ['Activity'],
    summary: 'Retrieve a list of API Requests that have been made.',
    security: [{ ConnectToken: [] }],
    responses: {
      '200': {
        description: 'OK',
        headers: {
          'Content-Range': {
            description:
              'An decription of what part of the collection has been returned as well as the total size.',
            schema: { type: 'string', example: '1-50/1134' },
          },
        },
        content: { 'application/json': { schema: resolver(v.array(APIRequestSchema)) } },
      },
      '401': {
        description: 'Invalid or missing token',
        content: {
          'application/json': {
            schema: resolver(ErrorResponseSchema),
            example: { status: 401, message: 'Invalid token signature' },
          },
        },
      },
    },
  }),
  validator(
    'query',
    v.object({
      limit: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '50',
        ),
        v.metadata({ examples: [10], default: 50 }),
      ),
      offset: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '0',
        ),
        v.metadata({ examples: [50], default: 0 }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

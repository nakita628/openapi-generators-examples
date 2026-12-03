import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { APIRequestSchema, ErrorResponseSchema } from '../components'

export const activityHandler = new Hono().get(
  '/activity',
  describeRoute({
    operationId: 'GetApiActivity',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(v.array(APIRequestSchema)) } },
        description: 'OK',
        headers: {
          'Content-Range': {
            description:
              'An decription of what part of the collection has been returned as well as the total size.',
            schema: { example: '1-50/1134', type: 'string' },
          },
        },
      },
      '401': {
        content: {
          'application/json': {
            example: { message: 'Invalid token signature', status: 401 },
            schema: resolver(ErrorResponseSchema),
          },
        },
        description: 'Invalid or missing token',
      },
    },
    security: [{ ConnectToken: [] }],
    summary: 'Retrieve a list of API Requests that have been made.',
    tags: ['Activity'],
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

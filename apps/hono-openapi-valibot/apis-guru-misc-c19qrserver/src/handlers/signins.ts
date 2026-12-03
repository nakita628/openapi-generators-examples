import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { SigninSchema, KeyFailureResponse, UnauthorizedResponse } from '../components'

export const signinsHandler = new Hono().get(
  '/signins',
  describeRoute({
    description: 'Returns a list of signin objects sorted by signin ID descending.',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(v.array(SigninSchema)) } },
        description: 'Successful response',
      },
      '401': UnauthorizedResponse,
      '503': KeyFailureResponse,
    },
    summary: 'Get signin info',
    tags: ['Attendees signins'],
  }),
  validator(
    'query',
    v.object({
      less_than: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      return_count: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          '100',
        ),
        v.metadata({ default: 100 }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

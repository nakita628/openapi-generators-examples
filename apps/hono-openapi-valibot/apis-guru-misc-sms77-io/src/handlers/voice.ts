import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const voiceHandler = new Hono().post(
  '/voice',
  describeRoute({
    operationId: 'Voice',
    responses: {
      '200': {
        content: {
          'text/plain': {
            schema: resolver(v.pipe(v.string(), v.metadata({ examples: ['100\n123456789\n0\n'] }))),
          },
        },
        description: 'OK',
      },
    },
    tags: ['voice'],
  }),
  validator(
    'query',
    v.object({
      to: v.string(),
      text: v.pipe(v.string(), v.maxCodePoints(10000)),
      xml: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', enum: [1, 0] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(1), v.literal(0)]),
        ),
      ),
      from: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

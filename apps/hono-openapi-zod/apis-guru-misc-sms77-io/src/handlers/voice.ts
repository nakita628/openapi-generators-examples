import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const voiceHandler = new Hono().post(
  '/voice',
  describeRoute({
    operationId: 'Voice',
    responses: {
      '200': {
        content: {
          'text/plain': {
            schema: resolver(z.string().meta({ examples: ['100\n123456789\n0\n'] })),
          },
        },
        description: 'OK',
      },
    },
    tags: ['voice'],
  }),
  validator(
    'query',
    z.object({
      to: z.string(),
      text: z.string().max(10000),
      xml: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.union([z.literal(1), z.literal(0)]),
        )
        .exactOptional(),
      from: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

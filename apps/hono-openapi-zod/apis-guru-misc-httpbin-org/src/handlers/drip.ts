import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const dripHandler = new Hono().get(
  '/drip',
  describeRoute({
    responses: { '200': { description: 'A dripped response.' } },
    summary: 'Drips data over a duration after an optional initial delay.',
    tags: ['Dynamic data'],
  }),
  validator(
    'query',
    z.object({
      duration: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(2)
        .exactOptional(),
      numbytes: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
      code: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(200)
        .exactOptional(),
      delay: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(2)
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

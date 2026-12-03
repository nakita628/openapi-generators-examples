import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const anythingHandler = new Hono().get(
  '/anything/numbers',
  sValidator(
    'query',
    z.object({
      'id-exclusive-required': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().gt(10).lt(20).multipleOf(2),
        )
        .default(12)
        .meta({ examples: [14] }),
      'id-exclusive-required-schema-v4': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().gt(10).lt(20).multipleOf(2),
        )
        .default(12)
        .meta({ examples: [14] }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

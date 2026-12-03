import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const labelHandler = new Hono().get(
  '/label/:name/values',
  sValidator('param', z.object({ name: z.string() })),
  sValidator(
    'query',
    z.object({
      start: z
        .union([
          z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({ description: 'Unix timestamp in seconds.' }),
        ])
        .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
        .exactOptional(),
      end: z
        .union([
          z.iso.datetime({ offset: true }).meta({ description: 'RFC3339 timestamp.' }),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({ description: 'Unix timestamp in seconds.' }),
        ])
        .meta({ description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' })
        .exactOptional(),
      'match[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

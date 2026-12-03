import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const historyHandler = new Hono()
  .get(
    '/history/car/uk/:vrm',
    sValidator('param', v.object({ vrm: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          api_key: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          include_duplicates: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          sort_order: v.picklist(['asc', 'desc', 'ASC', 'DESC']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/history/car/:vin',
    sValidator('param', v.object({ vin: v.pipe(v.string(), v.minCodePoints(10)) })),
    sValidator(
      'query',
      v.partial(
        v.object({
          api_key: v.string(),
          fields: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          include_duplicates: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          sort_order: v.picklist(['asc', 'desc', 'ASC', 'DESC']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

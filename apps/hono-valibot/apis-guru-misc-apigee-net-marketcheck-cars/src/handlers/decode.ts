import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const decodeHandler = new Hono()
  .get(
    '/decode/car/epi/:vin/specs',
    sValidator('param', v.object({ vin: v.pipe(v.string(), v.minCodePoints(10)) })),
    sValidator('query', v.partial(v.object({ api_key: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/decode/car/neovin/:vin/specs',
    sValidator('param', v.object({ vin: v.pipe(v.string(), v.minCodePoints(10)) })),
    sValidator(
      'query',
      v.object({
        api_key: v.optional(v.string()),
        include_generic: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        force_decode: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/decode/car/:vin/specs',
    sValidator('param', v.object({ vin: v.pipe(v.string(), v.minCodePoints(17)) })),
    sValidator('query', v.partial(v.object({ api_key: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )

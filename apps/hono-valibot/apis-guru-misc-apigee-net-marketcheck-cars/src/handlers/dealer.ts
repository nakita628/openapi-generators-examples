import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const dealerHandler = new Hono()
  .get(
    '/dealer/car/uk/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        api_key: v.optional(v.string()),
        provider: v.optional(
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
    '/dealer/car/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        api_key: v.optional(v.string()),
        provider: v.optional(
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
    '/dealer/heavy-equipment/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        api_key: v.optional(v.string()),
        provider: v.optional(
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
    '/dealer/motorcycle/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        api_key: v.optional(v.string()),
        provider: v.optional(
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
    '/dealer/rv/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        api_key: v.optional(v.string()),
        provider: v.optional(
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

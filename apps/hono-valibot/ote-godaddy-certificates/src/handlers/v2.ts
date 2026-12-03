import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const v2Handler = new Hono()
  .get(
    '/v2/certificates',
    sValidator(
      'query',
      v.object({
        entitlementId: v.string(),
        latest: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/certificates/download',
    sValidator('query', v.object({ entitlementId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/certificates',
    sValidator('param', v.object({ customerId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/certificates/acme/externalAccountBinding',
    sValidator('param', v.object({ customerId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/certificates/:certificateId',
    sValidator('param', v.object({ customerId: v.string(), certificateId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/certificates/:certificateId/domainVerifications',
    sValidator('param', v.object({ customerId: v.string(), certificateId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/certificates/:certificateId/domainVerifications/:domain',
    sValidator(
      'param',
      v.object({ customerId: v.string(), certificateId: v.string(), domain: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

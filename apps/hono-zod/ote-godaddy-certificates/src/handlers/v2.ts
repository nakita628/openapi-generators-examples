import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const v2Handler = new Hono()
  .get(
    '/v2/certificates',
    sValidator(
      'query',
      z.object({ entitlementId: z.string(), latest: z.stringbool().default(true).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/certificates/download',
    sValidator('query', z.object({ entitlementId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/certificates',
    sValidator('param', z.object({ customerId: z.string() })),
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/certificates/acme/externalAccountBinding',
    sValidator('param', z.object({ customerId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/certificates/:certificateId',
    sValidator('param', z.object({ customerId: z.string(), certificateId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/certificates/:certificateId/domainVerifications',
    sValidator('param', z.object({ customerId: z.string(), certificateId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/certificates/:certificateId/domainVerifications/:domain',
    sValidator(
      'param',
      z.object({ customerId: z.string(), certificateId: z.string(), domain: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

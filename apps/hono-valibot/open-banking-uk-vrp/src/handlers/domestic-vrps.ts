import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { OBDomesticVRPRequestSchema } from '../components'

export const domesticVrpsHandler = new Hono()
  .post(
    '/domestic-vrps',
    sValidator(
      'header',
      v.object({
        'x-fapi-auth-date': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
            ),
          ),
        ),
        'x-fapi-customer-ip-address': v.optional(v.string()),
        'x-fapi-interaction-id': v.optional(v.string()),
        authorization: v.string(),
        'x-jws-signature': v.string(),
        'x-customer-user-agent': v.optional(v.string()),
        'x-idempotency-key': v.pipe(v.string(), v.regex(/^(?!\s)(.*)(\S)$/), v.maxCodePoints(40)),
        'payload-version': v.optional(v.pipe(v.string(), v.metadata({ examples: ['3.1.11'] }))),
        'x-client-id': v.optional(v.string()),
      }),
    ),
    sValidator('json', OBDomesticVRPRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domestic-vrps/:DomesticVRPId',
    sValidator('param', v.object({ DomesticVRPId: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-fapi-auth-date': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
            ),
          ),
        ),
        'x-fapi-customer-ip-address': v.optional(v.string()),
        'x-fapi-interaction-id': v.optional(v.string()),
        authorization: v.string(),
        'x-customer-user-agent': v.optional(v.string()),
        'x-client-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domestic-vrps/:DomesticVRPId/payment-details',
    sValidator('param', v.object({ DomesticVRPId: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-fapi-auth-date': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
            ),
          ),
        ),
        'x-fapi-customer-ip-address': v.optional(v.string()),
        'x-fapi-interaction-id': v.optional(v.string()),
        authorization: v.string(),
        'x-customer-user-agent': v.optional(v.string()),
        'x-client-id': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

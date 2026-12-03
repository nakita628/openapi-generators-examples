import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { OBWriteInternational3Schema } from '../components'

export const internationalPaymentsHandler = new Hono()
  .post(
    '/international-payments',
    sValidator(
      'header',
      type({
        'x-fapi-auth-date?': type('string').and(
          /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
        ),
        'x-fapi-customer-ip-address?': 'string',
        'x-fapi-interaction-id?': 'string',
        authorization: 'string',
        'x-idempotency-key': type('string')
          .and(/^(?!\s)(.*)(\S)$/)
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
        'x-jws-signature': 'string',
        'x-customer-user-agent?': 'string',
        'x-client-id?': 'string',
      }),
    ),
    sValidator('json', OBWriteInternational3Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/international-payments/:InternationalPaymentId',
    sValidator('param', type({ InternationalPaymentId: 'string' })),
    sValidator(
      'header',
      type({
        'x-fapi-auth-date?': type('string').and(
          /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
        ),
        'x-fapi-customer-ip-address?': 'string',
        'x-fapi-interaction-id?': 'string',
        authorization: 'string',
        'x-customer-user-agent?': 'string',
        'x-client-id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/international-payments/:InternationalPaymentId/payment-details',
    sValidator('param', type({ InternationalPaymentId: 'string' })),
    sValidator(
      'header',
      type({
        'x-fapi-auth-date?': type('string').and(
          /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
        ),
        'x-fapi-customer-ip-address?': 'string',
        'x-fapi-interaction-id?': 'string',
        authorization: 'string',
        'x-customer-user-agent?': 'string',
        'x-client-id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

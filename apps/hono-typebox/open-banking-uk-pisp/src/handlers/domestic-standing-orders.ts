import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { OBWriteDomesticStandingOrder3Schema } from '../components'

export const domesticStandingOrdersHandler = new Hono()
  .post(
    '/domestic-standing-orders',
    tbValidator(
      'header',
      Type.Object({
        'x-fapi-auth-date': Type.Optional(
          Type.String({
            pattern:
              '^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \\d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \\d{4} \\d{2}:\\d{2}:\\d{2} (GMT|UTC)$',
          }),
        ),
        'x-fapi-customer-ip-address': Type.Optional(Type.String()),
        'x-fapi-interaction-id': Type.Optional(Type.String()),
        authorization: Type.String(),
        'x-idempotency-key': Type.String({ pattern: '^(?!\\s)(.*)(\\S)$', maxLength: 40 }),
        'x-jws-signature': Type.String(),
        'x-customer-user-agent': Type.Optional(Type.String()),
        'x-client-id': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', OBWriteDomesticStandingOrder3Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domestic-standing-orders/:DomesticStandingOrderId',
    tbValidator('param', Type.Object({ DomesticStandingOrderId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-fapi-auth-date': Type.Optional(
          Type.String({
            pattern:
              '^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \\d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \\d{4} \\d{2}:\\d{2}:\\d{2} (GMT|UTC)$',
          }),
        ),
        'x-fapi-customer-ip-address': Type.Optional(Type.String()),
        'x-fapi-interaction-id': Type.Optional(Type.String()),
        authorization: Type.String(),
        'x-customer-user-agent': Type.Optional(Type.String()),
        'x-client-id': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domestic-standing-orders/:DomesticStandingOrderId/payment-details',
    tbValidator('param', Type.Object({ DomesticStandingOrderId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-fapi-auth-date': Type.Optional(
          Type.String({
            pattern:
              '^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \\d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \\d{4} \\d{2}:\\d{2}:\\d{2} (GMT|UTC)$',
          }),
        ),
        'x-fapi-customer-ip-address': Type.Optional(Type.String()),
        'x-fapi-interaction-id': Type.Optional(Type.String()),
        authorization: Type.String(),
        'x-customer-user-agent': Type.Optional(Type.String()),
        'x-client-id': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

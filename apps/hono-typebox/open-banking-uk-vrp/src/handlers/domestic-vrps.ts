import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { OBDomesticVRPRequestSchema } from '../components'

export const domesticVrpsHandler = new Hono()
  .post(
    '/domestic-vrps',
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
        'x-jws-signature': Type.String(),
        'x-customer-user-agent': Type.Optional(Type.String()),
        'x-idempotency-key': Type.String({ pattern: '^(?!\\s)(.*)(\\S)$', maxLength: 40 }),
        'payload-version': Type.Optional(Type.String({ examples: ['3.1.11'] })),
        'x-client-id': Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', OBDomesticVRPRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domestic-vrps/:DomesticVRPId',
    tbValidator('param', Type.Object({ DomesticVRPId: Type.String() })),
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
    '/domestic-vrps/:DomesticVRPId/payment-details',
    tbValidator('param', Type.Object({ DomesticVRPId: Type.String() })),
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

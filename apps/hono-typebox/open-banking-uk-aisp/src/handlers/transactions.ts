import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const transactionsHandler = new Hono().get(
  '/transactions',
  tbValidator(
    'query',
    Type.Object({
      fromBookingDateTime: Type.Optional(
        Type.String({ format: 'date-time', examples: ['2026-01-01T00:00:00'] }),
      ),
      toBookingDateTime: Type.Optional(
        Type.String({ format: 'date-time', examples: ['2026-12-31T23:59:59'] }),
      ),
    }),
  ),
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

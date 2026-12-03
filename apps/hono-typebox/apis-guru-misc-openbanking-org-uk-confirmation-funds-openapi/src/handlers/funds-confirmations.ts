import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { OBFundsConfirmation1Schema } from '../components'

export const fundsConfirmationsHandler = new Hono().post(
  '/funds-confirmations',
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
    }),
  ),
  tbValidator('json', OBFundsConfirmation1Schema),
  (c) => { throw new Error('Not implemented') },
)

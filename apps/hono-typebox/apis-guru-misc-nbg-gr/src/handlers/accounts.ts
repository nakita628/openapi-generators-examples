import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const accountsHandler = new Hono()
  .get(
    '/accounts',
    tbValidator(
      'header',
      Type.Object({
        'x-fapi-auth-date': Type.Optional(Type.String()),
        'x-fapi-customer-ip-address': Type.Optional(Type.String()),
        'x-fapi-interaction-id': Type.Optional(Type.String()),
        'x-customer-user-agent': Type.Optional(Type.String()),
        'sandbox-id': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.Union([Type.String({ description: 'AccountId' }), Type.Null()]),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-fapi-auth-date': Type.Optional(Type.String()),
        'x-fapi-customer-ip-address': Type.Optional(Type.String()),
        'x-fapi-interaction-id': Type.Optional(Type.String()),
        'x-customer-user-agent': Type.Optional(Type.String()),
        'sandbox-id': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/balances',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.Union([Type.String({ description: 'AccountId' }), Type.Null()]),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-fapi-auth-date': Type.Optional(Type.String()),
        'x-fapi-customer-ip-address': Type.Optional(Type.String()),
        'x-fapi-interaction-id': Type.Optional(Type.String()),
        'x-customer-user-agent': Type.Optional(Type.String()),
        'sandbox-id': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/beneficiaries',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.Union([Type.String({ description: 'AccountId' }), Type.Null()]),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-fapi-auth-date': Type.Optional(Type.String()),
        'x-fapi-customer-ip-address': Type.Optional(Type.String()),
        'x-fapi-interaction-id': Type.Optional(Type.String()),
        'x-customer-user-agent': Type.Optional(Type.String()),
        'sandbox-id': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/parties',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.Union([Type.String({ description: 'AccountId' }), Type.Null()]),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-fapi-auth-date': Type.Optional(Type.String()),
        'x-fapi-customer-ip-address': Type.Optional(Type.String()),
        'x-fapi-interaction-id': Type.Optional(Type.String()),
        'x-customer-user-agent': Type.Optional(Type.String()),
        'sandbox-id': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/party',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.Union([Type.String({ description: 'AccountId' }), Type.Null()]),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-fapi-auth-date': Type.Optional(Type.String()),
        'x-fapi-customer-ip-address': Type.Optional(Type.String()),
        'x-fapi-interaction-id': Type.Optional(Type.String()),
        'x-customer-user-agent': Type.Optional(Type.String()),
        'sandbox-id': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/scheduled-payments',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.Union([Type.String({ description: 'AccountId' }), Type.Null()]),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-fapi-auth-date': Type.Optional(Type.String()),
        'x-fapi-customer-ip-address': Type.Optional(Type.String()),
        'x-fapi-interaction-id': Type.Optional(Type.String()),
        'x-customer-user-agent': Type.Optional(Type.String()),
        'sandbox-id': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/standing-orders',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.Union([Type.String({ description: 'AccountId' }), Type.Null()]),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-fapi-auth-date': Type.Optional(Type.String()),
        'x-fapi-customer-ip-address': Type.Optional(Type.String()),
        'x-fapi-interaction-id': Type.Optional(Type.String()),
        'x-customer-user-agent': Type.Optional(Type.String()),
        'sandbox-id': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/statements',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.Union([Type.String({ description: 'AccountId' }), Type.Null()]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        fromStatementDateTime: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description:
                'The UTC ISO 8601 Date Time to filter statements FROM NB Time component is optional - set to 00:00:00 for just Date. If the Date Time contains a timezone, the ASPSP must ignore the timezone component.',
            }),
            Type.Null(),
          ]),
        ),
        toStatementDateTime: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description:
                'The UTC ISO 8601 Date Time to filter statements TO NB Time component is optional - set to 00:00:00 for just Date. If the Date Time contains a timezone, the ASPSP must ignore the timezone component.',
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-fapi-auth-date': Type.Optional(Type.String()),
        'x-fapi-customer-ip-address': Type.Optional(Type.String()),
        'x-fapi-interaction-id': Type.Optional(Type.String()),
        'x-customer-user-agent': Type.Optional(Type.String()),
        'sandbox-id': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/statements/:statementId',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.Union([Type.String({ description: 'AccountId' }), Type.Null()]),
        statementId: Type.Union([Type.String({ description: 'StatementId' }), Type.Null()]),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-fapi-auth-date': Type.Optional(Type.String()),
        'x-fapi-customer-ip-address': Type.Optional(Type.String()),
        'x-fapi-interaction-id': Type.Optional(Type.String()),
        'x-customer-user-agent': Type.Optional(Type.String()),
        'sandbox-id': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/statements/:statementId/file',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.Union([Type.String({ description: 'AccountId' }), Type.Null()]),
        statementId: Type.Union([Type.String({ description: 'StatementId' }), Type.Null()]),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-fapi-auth-date': Type.Optional(Type.String()),
        'x-fapi-customer-ip-address': Type.Optional(Type.String()),
        'x-fapi-interaction-id': Type.Optional(Type.String()),
        'x-customer-user-agent': Type.Optional(Type.String()),
        'sandbox-id': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/statements/:statementId/transactions',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.Union([Type.String({ description: 'AccountId' }), Type.Null()]),
        statementId: Type.Union([Type.String({ description: 'StatementId' }), Type.Null()]),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-fapi-auth-date': Type.Optional(Type.String()),
        'x-fapi-customer-ip-address': Type.Optional(Type.String()),
        'x-fapi-interaction-id': Type.Optional(Type.String()),
        'x-customer-user-agent': Type.Optional(Type.String()),
        'sandbox-id': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/transactions',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.Union([Type.String({ description: 'AccountId' }), Type.Null()]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        fromBookingDateTime: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description:
                'The UTC ISO 8601 Date Time to filter transactions FROM NB Time component is optional - set to 00:00:00 for just Date. If the Date Time contains a timezone, the ASPSP must ignore the timezone component.',
            }),
            Type.Null(),
          ]),
        ),
        toBookingDateTime: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description:
                'The UTC ISO 8601 Date Time to filter transactions TO NB Time component is optional - set to 00:00:00 for just Date. If the Date Time contains a timezone, the ASPSP must ignore the timezone component.',
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-fapi-auth-date': Type.Optional(Type.String()),
        'x-fapi-customer-ip-address': Type.Optional(Type.String()),
        'x-fapi-interaction-id': Type.Optional(Type.String()),
        'x-customer-user-agent': Type.Optional(Type.String()),
        'sandbox-id': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

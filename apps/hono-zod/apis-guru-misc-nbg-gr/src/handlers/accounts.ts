import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const accountsHandler = new Hono()
  .get(
    '/accounts',
    sValidator(
      'header',
      z.object({
        'x-fapi-auth-date': z.string().exactOptional(),
        'x-fapi-customer-ip-address': z.string().exactOptional(),
        'x-fapi-interaction-id': z.string().exactOptional(),
        'x-customer-user-agent': z.string().exactOptional(),
        'sandbox-id': z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId',
    sValidator(
      'param',
      z.object({ accountId: z.string().nullable().meta({ description: 'AccountId' }) }),
    ),
    sValidator(
      'header',
      z.object({
        'x-fapi-auth-date': z.string().exactOptional(),
        'x-fapi-customer-ip-address': z.string().exactOptional(),
        'x-fapi-interaction-id': z.string().exactOptional(),
        'x-customer-user-agent': z.string().exactOptional(),
        'sandbox-id': z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/balances',
    sValidator(
      'param',
      z.object({ accountId: z.string().nullable().meta({ description: 'AccountId' }) }),
    ),
    sValidator(
      'header',
      z.object({
        'x-fapi-auth-date': z.string().exactOptional(),
        'x-fapi-customer-ip-address': z.string().exactOptional(),
        'x-fapi-interaction-id': z.string().exactOptional(),
        'x-customer-user-agent': z.string().exactOptional(),
        'sandbox-id': z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/beneficiaries',
    sValidator(
      'param',
      z.object({ accountId: z.string().nullable().meta({ description: 'AccountId' }) }),
    ),
    sValidator(
      'header',
      z.object({
        'x-fapi-auth-date': z.string().exactOptional(),
        'x-fapi-customer-ip-address': z.string().exactOptional(),
        'x-fapi-interaction-id': z.string().exactOptional(),
        'x-customer-user-agent': z.string().exactOptional(),
        'sandbox-id': z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/parties',
    sValidator(
      'param',
      z.object({ accountId: z.string().nullable().meta({ description: 'AccountId' }) }),
    ),
    sValidator(
      'header',
      z.object({
        'x-fapi-auth-date': z.string().exactOptional(),
        'x-fapi-customer-ip-address': z.string().exactOptional(),
        'x-fapi-interaction-id': z.string().exactOptional(),
        'x-customer-user-agent': z.string().exactOptional(),
        'sandbox-id': z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/party',
    sValidator(
      'param',
      z.object({ accountId: z.string().nullable().meta({ description: 'AccountId' }) }),
    ),
    sValidator(
      'header',
      z.object({
        'x-fapi-auth-date': z.string().exactOptional(),
        'x-fapi-customer-ip-address': z.string().exactOptional(),
        'x-fapi-interaction-id': z.string().exactOptional(),
        'x-customer-user-agent': z.string().exactOptional(),
        'sandbox-id': z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/scheduled-payments',
    sValidator(
      'param',
      z.object({ accountId: z.string().nullable().meta({ description: 'AccountId' }) }),
    ),
    sValidator(
      'header',
      z.object({
        'x-fapi-auth-date': z.string().exactOptional(),
        'x-fapi-customer-ip-address': z.string().exactOptional(),
        'x-fapi-interaction-id': z.string().exactOptional(),
        'x-customer-user-agent': z.string().exactOptional(),
        'sandbox-id': z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/standing-orders',
    sValidator(
      'param',
      z.object({ accountId: z.string().nullable().meta({ description: 'AccountId' }) }),
    ),
    sValidator(
      'header',
      z.object({
        'x-fapi-auth-date': z.string().exactOptional(),
        'x-fapi-customer-ip-address': z.string().exactOptional(),
        'x-fapi-interaction-id': z.string().exactOptional(),
        'x-customer-user-agent': z.string().exactOptional(),
        'sandbox-id': z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/statements',
    sValidator(
      'param',
      z.object({ accountId: z.string().nullable().meta({ description: 'AccountId' }) }),
    ),
    sValidator(
      'query',
      z.object({
        fromStatementDateTime: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'The UTC ISO 8601 Date Time to filter statements FROM NB Time component is optional - set to 00:00:00 for just Date. If the Date Time contains a timezone, the ASPSP must ignore the timezone component.',
          })
          .exactOptional(),
        toStatementDateTime: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'The UTC ISO 8601 Date Time to filter statements TO NB Time component is optional - set to 00:00:00 for just Date. If the Date Time contains a timezone, the ASPSP must ignore the timezone component.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-fapi-auth-date': z.string().exactOptional(),
        'x-fapi-customer-ip-address': z.string().exactOptional(),
        'x-fapi-interaction-id': z.string().exactOptional(),
        'x-customer-user-agent': z.string().exactOptional(),
        'sandbox-id': z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/statements/:statementId',
    sValidator(
      'param',
      z.object({
        accountId: z.string().nullable().meta({ description: 'AccountId' }),
        statementId: z.string().nullable().meta({ description: 'StatementId' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-fapi-auth-date': z.string().exactOptional(),
        'x-fapi-customer-ip-address': z.string().exactOptional(),
        'x-fapi-interaction-id': z.string().exactOptional(),
        'x-customer-user-agent': z.string().exactOptional(),
        'sandbox-id': z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/statements/:statementId/file',
    sValidator(
      'param',
      z.object({
        accountId: z.string().nullable().meta({ description: 'AccountId' }),
        statementId: z.string().nullable().meta({ description: 'StatementId' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-fapi-auth-date': z.string().exactOptional(),
        'x-fapi-customer-ip-address': z.string().exactOptional(),
        'x-fapi-interaction-id': z.string().exactOptional(),
        'x-customer-user-agent': z.string().exactOptional(),
        'sandbox-id': z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/statements/:statementId/transactions',
    sValidator(
      'param',
      z.object({
        accountId: z.string().nullable().meta({ description: 'AccountId' }),
        statementId: z.string().nullable().meta({ description: 'StatementId' }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-fapi-auth-date': z.string().exactOptional(),
        'x-fapi-customer-ip-address': z.string().exactOptional(),
        'x-fapi-interaction-id': z.string().exactOptional(),
        'x-customer-user-agent': z.string().exactOptional(),
        'sandbox-id': z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/transactions',
    sValidator(
      'param',
      z.object({ accountId: z.string().nullable().meta({ description: 'AccountId' }) }),
    ),
    sValidator(
      'query',
      z.object({
        fromBookingDateTime: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'The UTC ISO 8601 Date Time to filter transactions FROM NB Time component is optional - set to 00:00:00 for just Date. If the Date Time contains a timezone, the ASPSP must ignore the timezone component.',
          })
          .exactOptional(),
        toBookingDateTime: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'The UTC ISO 8601 Date Time to filter transactions TO NB Time component is optional - set to 00:00:00 for just Date. If the Date Time contains a timezone, the ASPSP must ignore the timezone component.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-fapi-auth-date': z.string().exactOptional(),
        'x-fapi-customer-ip-address': z.string().exactOptional(),
        'x-fapi-interaction-id': z.string().exactOptional(),
        'x-customer-user-agent': z.string().exactOptional(),
        'sandbox-id': z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

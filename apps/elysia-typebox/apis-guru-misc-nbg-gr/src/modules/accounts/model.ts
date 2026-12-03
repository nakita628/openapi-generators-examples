import { t, type UnwrapSchema } from 'elysia'

export const AccountsModel = {
  getAccountsHeaders: t.Object({
    'x-fapi-auth-date': t.Optional(t.String()),
    'x-fapi-customer-ip-address': t.Optional(t.String()),
    'x-fapi-interaction-id': t.Optional(t.String()),
    'x-customer-user-agent': t.Optional(t.String()),
    'sandbox-id': t.String(),
  }),
  getAccountsByAccountIdParams: t.Object({
    accountId: t.Union([t.String({ description: 'AccountId' }), t.Null()]),
  }),
  getAccountsByAccountIdHeaders: t.Object({
    'x-fapi-auth-date': t.Optional(t.String()),
    'x-fapi-customer-ip-address': t.Optional(t.String()),
    'x-fapi-interaction-id': t.Optional(t.String()),
    'x-customer-user-agent': t.Optional(t.String()),
    'sandbox-id': t.String(),
  }),
  getAccountsByAccountIdBalancesParams: t.Object({
    accountId: t.Union([t.String({ description: 'AccountId' }), t.Null()]),
  }),
  getAccountsByAccountIdBalancesHeaders: t.Object({
    'x-fapi-auth-date': t.Optional(t.String()),
    'x-fapi-customer-ip-address': t.Optional(t.String()),
    'x-fapi-interaction-id': t.Optional(t.String()),
    'x-customer-user-agent': t.Optional(t.String()),
    'sandbox-id': t.String(),
  }),
  getAccountsByAccountIdBeneficiariesParams: t.Object({
    accountId: t.Union([t.String({ description: 'AccountId' }), t.Null()]),
  }),
  getAccountsByAccountIdBeneficiariesHeaders: t.Object({
    'x-fapi-auth-date': t.Optional(t.String()),
    'x-fapi-customer-ip-address': t.Optional(t.String()),
    'x-fapi-interaction-id': t.Optional(t.String()),
    'x-customer-user-agent': t.Optional(t.String()),
    'sandbox-id': t.String(),
  }),
  getAccountsByAccountIdPartiesParams: t.Object({
    accountId: t.Union([t.String({ description: 'AccountId' }), t.Null()]),
  }),
  getAccountsByAccountIdPartiesHeaders: t.Object({
    'x-fapi-auth-date': t.Optional(t.String()),
    'x-fapi-customer-ip-address': t.Optional(t.String()),
    'x-fapi-interaction-id': t.Optional(t.String()),
    'x-customer-user-agent': t.Optional(t.String()),
    'sandbox-id': t.String(),
  }),
  getAccountsByAccountIdPartyParams: t.Object({
    accountId: t.Union([t.String({ description: 'AccountId' }), t.Null()]),
  }),
  getAccountsByAccountIdPartyHeaders: t.Object({
    'x-fapi-auth-date': t.Optional(t.String()),
    'x-fapi-customer-ip-address': t.Optional(t.String()),
    'x-fapi-interaction-id': t.Optional(t.String()),
    'x-customer-user-agent': t.Optional(t.String()),
    'sandbox-id': t.String(),
  }),
  getAccountsByAccountIdScheduledPaymentsParams: t.Object({
    accountId: t.Union([t.String({ description: 'AccountId' }), t.Null()]),
  }),
  getAccountsByAccountIdScheduledPaymentsHeaders: t.Object({
    'x-fapi-auth-date': t.Optional(t.String()),
    'x-fapi-customer-ip-address': t.Optional(t.String()),
    'x-fapi-interaction-id': t.Optional(t.String()),
    'x-customer-user-agent': t.Optional(t.String()),
    'sandbox-id': t.String(),
  }),
  getAccountsByAccountIdStandingOrdersParams: t.Object({
    accountId: t.Union([t.String({ description: 'AccountId' }), t.Null()]),
  }),
  getAccountsByAccountIdStandingOrdersHeaders: t.Object({
    'x-fapi-auth-date': t.Optional(t.String()),
    'x-fapi-customer-ip-address': t.Optional(t.String()),
    'x-fapi-interaction-id': t.Optional(t.String()),
    'x-customer-user-agent': t.Optional(t.String()),
    'sandbox-id': t.String(),
  }),
  getAccountsByAccountIdStatementsParams: t.Object({
    accountId: t.Union([t.String({ description: 'AccountId' }), t.Null()]),
  }),
  getAccountsByAccountIdStatementsQuery: t.Object({
    fromStatementDateTime: t.Optional(
      t.Union([
        t.Date({
          description:
            'The UTC ISO 8601 Date Time to filter statements FROM NB Time component is optional - set to 00:00:00 for just Date. If the Date Time contains a timezone, the ASPSP must ignore the timezone component.',
        }),
        t.Null(),
      ]),
    ),
    toStatementDateTime: t.Optional(
      t.Union([
        t.Date({
          description:
            'The UTC ISO 8601 Date Time to filter statements TO NB Time component is optional - set to 00:00:00 for just Date. If the Date Time contains a timezone, the ASPSP must ignore the timezone component.',
        }),
        t.Null(),
      ]),
    ),
  }),
  getAccountsByAccountIdStatementsHeaders: t.Object({
    'x-fapi-auth-date': t.Optional(t.String()),
    'x-fapi-customer-ip-address': t.Optional(t.String()),
    'x-fapi-interaction-id': t.Optional(t.String()),
    'x-customer-user-agent': t.Optional(t.String()),
    'sandbox-id': t.String(),
  }),
  getAccountsByAccountIdStatementsByStatementIdParams: t.Object({
    accountId: t.Union([t.String({ description: 'AccountId' }), t.Null()]),
    statementId: t.Union([t.String({ description: 'StatementId' }), t.Null()]),
  }),
  getAccountsByAccountIdStatementsByStatementIdHeaders: t.Object({
    'x-fapi-auth-date': t.Optional(t.String()),
    'x-fapi-customer-ip-address': t.Optional(t.String()),
    'x-fapi-interaction-id': t.Optional(t.String()),
    'x-customer-user-agent': t.Optional(t.String()),
    'sandbox-id': t.String(),
  }),
  getAccountsByAccountIdStatementsByStatementIdFileParams: t.Object({
    accountId: t.Union([t.String({ description: 'AccountId' }), t.Null()]),
    statementId: t.Union([t.String({ description: 'StatementId' }), t.Null()]),
  }),
  getAccountsByAccountIdStatementsByStatementIdFileHeaders: t.Object({
    'x-fapi-auth-date': t.Optional(t.String()),
    'x-fapi-customer-ip-address': t.Optional(t.String()),
    'x-fapi-interaction-id': t.Optional(t.String()),
    'x-customer-user-agent': t.Optional(t.String()),
    'sandbox-id': t.String(),
  }),
  getAccountsByAccountIdStatementsByStatementIdTransactionsParams: t.Object({
    accountId: t.Union([t.String({ description: 'AccountId' }), t.Null()]),
    statementId: t.Union([t.String({ description: 'StatementId' }), t.Null()]),
  }),
  getAccountsByAccountIdStatementsByStatementIdTransactionsHeaders: t.Object({
    'x-fapi-auth-date': t.Optional(t.String()),
    'x-fapi-customer-ip-address': t.Optional(t.String()),
    'x-fapi-interaction-id': t.Optional(t.String()),
    'x-customer-user-agent': t.Optional(t.String()),
    'sandbox-id': t.String(),
  }),
  getAccountsByAccountIdTransactionsParams: t.Object({
    accountId: t.Union([t.String({ description: 'AccountId' }), t.Null()]),
  }),
  getAccountsByAccountIdTransactionsQuery: t.Object({
    fromBookingDateTime: t.Optional(
      t.Union([
        t.Date({
          description:
            'The UTC ISO 8601 Date Time to filter transactions FROM NB Time component is optional - set to 00:00:00 for just Date. If the Date Time contains a timezone, the ASPSP must ignore the timezone component.',
        }),
        t.Null(),
      ]),
    ),
    toBookingDateTime: t.Optional(
      t.Union([
        t.Date({
          description:
            'The UTC ISO 8601 Date Time to filter transactions TO NB Time component is optional - set to 00:00:00 for just Date. If the Date Time contains a timezone, the ASPSP must ignore the timezone component.',
        }),
        t.Null(),
      ]),
    ),
  }),
  getAccountsByAccountIdTransactionsHeaders: t.Object({
    'x-fapi-auth-date': t.Optional(t.String()),
    'x-fapi-customer-ip-address': t.Optional(t.String()),
    'x-fapi-interaction-id': t.Optional(t.String()),
    'x-customer-user-agent': t.Optional(t.String()),
    'sandbox-id': t.String(),
  }),
} as const

export type AccountsModel = {
  [k in keyof typeof AccountsModel]: UnwrapSchema<(typeof AccountsModel)[k]>
}

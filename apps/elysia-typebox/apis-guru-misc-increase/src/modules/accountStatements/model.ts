import { t, type UnwrapSchema } from 'elysia'

export const AccountStatementsModel = {
  list_account_statementsQuery: t.Object({
    cursor: t.Optional(t.String({ description: 'Return the page of entries after this one.' })),
    limit: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
      }),
    ),
    account_id: t.Optional(
      t.String({
        description: 'Filter Account Statements to those belonging to the specified Account.',
      }),
    ),
    'statement_period_start.after': t.Optional(
      t.Date({
        description:
          'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      }),
    ),
    'statement_period_start.before': t.Optional(
      t.Date({
        description:
          'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      }),
    ),
    'statement_period_start.on_or_after': t.Optional(
      t.Date({
        description:
          'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      }),
    ),
    'statement_period_start.on_or_before': t.Optional(
      t.Date({
        description:
          'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      }),
    ),
  }),
  retrieve_an_account_statementParams: t.Object({
    account_statement_id: t.String({
      description: 'The identifier of the Account Statement to retrieve.',
    }),
  }),
} as const

export type AccountStatementsModel = {
  [k in keyof typeof AccountStatementsModel]: UnwrapSchema<(typeof AccountStatementsModel)[k]>
}

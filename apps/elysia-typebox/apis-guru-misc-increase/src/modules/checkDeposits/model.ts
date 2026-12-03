import { t, type UnwrapSchema } from 'elysia'

export const CheckDepositsModel = {
  list_check_depositsQuery: t.Object({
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
        description: 'Filter Check Deposits to those belonging to the specified Account.',
      }),
    ),
    'created_at.after': t.Optional(
      t.Date({
        description:
          'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      }),
    ),
    'created_at.before': t.Optional(
      t.Date({
        description:
          'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      }),
    ),
    'created_at.on_or_after': t.Optional(
      t.Date({
        description:
          'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      }),
    ),
    'created_at.on_or_before': t.Optional(
      t.Date({
        description:
          'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      }),
    ),
  }),
  retrieve_a_check_depositParams: t.Object({
    check_deposit_id: t.String({ description: 'The identifier of the Check Deposit to retrieve.' }),
  }),
} as const

export type CheckDepositsModel = {
  [k in keyof typeof CheckDepositsModel]: UnwrapSchema<(typeof CheckDepositsModel)[k]>
}

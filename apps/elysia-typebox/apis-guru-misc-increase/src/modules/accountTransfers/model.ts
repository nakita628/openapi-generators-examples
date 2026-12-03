import { t, type UnwrapSchema } from 'elysia'

export const AccountTransfersModel = {
  list_account_transfersQuery: t.Object({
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
        description:
          'Filter Account Transfers to those that originated from the specified Account.',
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
  retrieve_an_account_transferParams: t.Object({
    account_transfer_id: t.String({ description: 'The identifier of the Account Transfer.' }),
  }),
  approve_an_account_transferParams: t.Object({
    account_transfer_id: t.String({
      description: 'The identifier of the Account Transfer to approve.',
    }),
  }),
  cancel_an_account_transferParams: t.Object({
    account_transfer_id: t.String({
      description: 'The identifier of the pending Account Transfer to cancel.',
    }),
  }),
} as const

export type AccountTransfersModel = {
  [k in keyof typeof AccountTransfersModel]: UnwrapSchema<(typeof AccountTransfersModel)[k]>
}

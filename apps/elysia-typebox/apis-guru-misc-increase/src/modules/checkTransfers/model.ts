import { t, type UnwrapSchema } from 'elysia'

export const CheckTransfersModel = {
  list_check_transfersQuery: t.Object({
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
        description: 'Filter Check Transfers to those that originated from the specified Account.',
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
  retrieve_a_check_transferParams: t.Object({
    check_transfer_id: t.String({ description: 'The identifier of the Check Transfer.' }),
  }),
  approve_a_check_transferParams: t.Object({
    check_transfer_id: t.String({
      description: 'The identifier of the Check Transfer to approve.',
    }),
  }),
  cancel_a_pending_check_transferParams: t.Object({
    check_transfer_id: t.String({
      description: 'The identifier of the pending Check Transfer to cancel.',
    }),
  }),
  request_a_stop_payment_on_a_check_transferParams: t.Object({
    check_transfer_id: t.String({ description: 'The identifier of the Check Transfer.' }),
  }),
} as const

export type CheckTransfersModel = {
  [k in keyof typeof CheckTransfersModel]: UnwrapSchema<(typeof CheckTransfersModel)[k]>
}

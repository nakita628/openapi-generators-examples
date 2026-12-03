import { t, type UnwrapSchema } from 'elysia'

export const WireTransfersModel = {
  list_wire_transfersQuery: t.Object({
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
        description: 'Filter Wire Transfers to those belonging to the specified Account.',
      }),
    ),
    external_account_id: t.Optional(
      t.String({
        description: 'Filter Wire Transfers to those made to the specified External Account.',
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
  retrieve_a_wire_transferParams: t.Object({
    wire_transfer_id: t.String({ description: 'The identifier of the Wire Transfer.' }),
  }),
  approve_a_wire_transferParams: t.Object({
    wire_transfer_id: t.String({ description: 'The identifier of the Wire Transfer to approve.' }),
  }),
  cancel_a_pending_wire_transferParams: t.Object({
    wire_transfer_id: t.String({
      description: 'The identifier of the pending Wire Transfer to cancel.',
    }),
  }),
} as const

export type WireTransfersModel = {
  [k in keyof typeof WireTransfersModel]: UnwrapSchema<(typeof WireTransfersModel)[k]>
}

import { t, type UnwrapSchema } from 'elysia'

export const CardDisputesModel = {
  list_card_disputesQuery: t.Object({
    cursor: t.Optional(t.String({ description: 'Return the page of entries after this one.' })),
    limit: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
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
    'status.in': t.Optional(
      t.Array(t.UnionEnum(['pending_reviewing', 'accepted', 'rejected'], { default: undefined }), {
        description:
          'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
      }),
    ),
  }),
  retrieve_a_card_disputeParams: t.Object({
    card_dispute_id: t.String({ description: 'The identifier of the Card Dispute.' }),
  }),
} as const

export type CardDisputesModel = {
  [k in keyof typeof CardDisputesModel]: UnwrapSchema<(typeof CardDisputesModel)[k]>
}

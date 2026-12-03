import { t, type UnwrapSchema } from 'elysia'

export const CardsModel = {
  list_cardsQuery: t.Object({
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
      t.String({ description: 'Filter Cards to ones belonging to the specified Account.' }),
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
  retrieve_a_cardParams: t.Object({
    card_id: t.String({ description: 'The identifier of the Card.' }),
  }),
  update_a_cardParams: t.Object({ card_id: t.String({ description: 'The card identifier.' }) }),
  retrieve_sensitive_details_for_a_cardParams: t.Object({
    card_id: t.String({ description: 'The identifier of the Card to retrieve details for.' }),
  }),
} as const

export type CardsModel = { [k in keyof typeof CardsModel]: UnwrapSchema<(typeof CardsModel)[k]> }

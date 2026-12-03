import { t, type UnwrapSchema } from 'elysia'

export const DigitalWalletTokensModel = {
  list_digital_wallet_tokensQuery: t.Object({
    cursor: t.Optional(t.String({ description: 'Return the page of entries after this one.' })),
    limit: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
      }),
    ),
    card_id: t.Optional(
      t.String({
        description: 'Filter Digital Wallet Tokens to ones belonging to the specified Card.',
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
  retrieve_a_digital_wallet_tokenParams: t.Object({
    digital_wallet_token_id: t.String({
      description: 'The identifier of the Digital Wallet Token.',
    }),
  }),
} as const

export type DigitalWalletTokensModel = {
  [k in keyof typeof DigitalWalletTokensModel]: UnwrapSchema<(typeof DigitalWalletTokensModel)[k]>
}

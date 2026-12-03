import { t, type UnwrapSchema } from 'elysia'

export const CryptoModel = {
  get_crypto_v1_exchangesQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
  }),
  get_crypto_v1_exchangesResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        id: t.String({
          description: 'Numeric identifier for the cryptocurrency exchange or trading platform.',
        }),
        name: t.String({
          description:
            'Full official name of the cryptocurrency exchange or digital asset trading platform.',
        }),
        type: t.String({
          description:
            "Type of crypto venue - 'exchange' for cryptocurrency exchanges and digital asset trading platforms.",
        }),
        url: t.Optional(
          t.String({ description: 'Official website URL of the cryptocurrency exchange.' }),
        ),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  get_crypto_v1_exchangesResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
} as const

export type CryptoModel = { [k in keyof typeof CryptoModel]: UnwrapSchema<(typeof CryptoModel)[k]> }

import { t, type UnwrapSchema } from 'elysia'

export const ForexModel = {
  get_forex_v1_exchangesQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
  }),
  get_forex_v1_exchangesResponse200: t.Object({
    next_url: t.Optional(
      t.String({ description: 'If present, this value can be used to fetch the next page.' }),
    ),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    results: t.Array(
      t.Object({
        id: t.String({
          description: 'Numeric identifier for the forex trading venue or institution.',
        }),
        name: t.String({
          description:
            'Full name of the foreign exchange trading venue, platform, or financial institution.',
        }),
        type: t.String({
          description:
            "Type of forex venue - 'exchange' for electronic trading platforms and institutional trading venues.",
        }),
      }),
      { description: 'The results for this request.' },
    ),
    status: t.Literal('OK', { description: "The status of this request's response." }),
  }),
  get_forex_v1_exchangesResponse400: t.Object({
    error: t.String({ description: 'A message describing the source of the error.' }),
    request_id: t.String({ description: 'A request id assigned by the server.' }),
    status: t.Literal('ERROR', { description: "The status of this request's response." }),
  }),
} as const

export type ForexModel = { [k in keyof typeof ForexModel]: UnwrapSchema<(typeof ForexModel)[k]> }

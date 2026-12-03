import { t, type UnwrapSchema } from 'elysia'

export const LatestModel = {
  getLatestByBase_currencyParams: t.Object({ base_currency: t.String() }),
  getLatestByBase_currencyResponse200: t.Object({
    base: t.Optional(
      t.String({
        example: 'USD',
        description: 'The currency code you supplied as base in your request',
      }),
    ),
    date: t.Optional(t.String({ description: 'The date these exchange rates are for' })),
    rates: t.Optional(
      t.Record(t.String(), t.Number({ format: 'double' }), {
        description: 'Each supported currency code in terms of the base currency',
      }),
    ),
    time_last_updated: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1556293443,
        description: 'The epoch time this set of exchange rates was generated',
      }),
    ),
  }),
  getLatestByBase_currencyResponse404: t.Object({
    error_type: t.Optional(t.String()),
    result: t.Optional(t.String()),
  }),
} as const

export type LatestModel = { [k in keyof typeof LatestModel]: UnwrapSchema<(typeof LatestModel)[k]> }

import { t, type UnwrapSchema } from 'elysia'

export const V1Model = {
  searchGetQuery: t.Object({
    transaction_id: t.Optional(t.String({ minLength: 17, maxLength: 19 })),
    transaction_type: t.Optional(t.String()),
    transaction_status: t.Optional(t.String()),
    transaction_amount: t.Optional(t.String()),
    transaction_currency: t.Optional(t.String()),
    start_date: t.String({
      pattern:
        '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$',
      minLength: 20,
      maxLength: 64,
    }),
    end_date: t.String({
      pattern:
        '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$',
      minLength: 20,
      maxLength: 64,
    }),
    payment_instrument_type: t.Optional(t.String()),
    store_id: t.Optional(t.String()),
    terminal_id: t.Optional(t.String()),
    fields: t.Optional(t.String({ default: 'transaction_info' })),
    balance_affecting_records_only: t.Optional(t.String({ default: 'Y' })),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 2147483647, default: 1 })),
  }),
  balancesGetQuery: t.Object({
    as_of_time: t.Optional(
      t.String({
        pattern:
          '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$',
        minLength: 20,
        maxLength: 64,
      }),
    ),
    currency_code: t.Optional(t.String({ minLength: 3, maxLength: 3 })),
  }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }

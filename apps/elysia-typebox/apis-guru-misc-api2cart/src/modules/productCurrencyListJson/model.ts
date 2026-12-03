import { t, type UnwrapSchema } from 'elysia'
import { CurrencySchema } from '../../components/schemas'

export const ProductCurrencyListJsonModel = {
  ProductCurrencyListQuery: t.Object({
    start: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
    params: t.Optional(t.String({ default: 'name,iso3,default,avail' })),
    page_cursor: t.Optional(t.String()),
    exclude: t.Optional(t.String()),
    response_fields: t.Optional(t.String()),
    default: t.Optional(t.Boolean()),
    avail: t.Optional(t.Boolean()),
  }),
  ProductCurrencyListResponse200: t.Object({
    result: t.Optional(t.Object({ currency: t.Optional(t.Array(CurrencySchema)) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type ProductCurrencyListJsonModel = {
  [k in keyof typeof ProductCurrencyListJsonModel]: UnwrapSchema<
    (typeof ProductCurrencyListJsonModel)[k]
  >
}

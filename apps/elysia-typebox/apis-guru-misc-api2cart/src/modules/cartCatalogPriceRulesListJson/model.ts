import { t, type UnwrapSchema } from 'elysia'

export const CartCatalogPriceRulesListJsonModel = {
  CartCatalogPriceRulesListQuery: t.Object({
    page_cursor: t.Optional(t.String()),
    start: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
    ids: t.Optional(t.String()),
    params: t.Optional(t.String({ default: 'id,name,description' })),
    response_fields: t.Optional(t.String()),
    exclude: t.Optional(t.String()),
  }),
} as const

export type CartCatalogPriceRulesListJsonModel = {
  [k in keyof typeof CartCatalogPriceRulesListJsonModel]: UnwrapSchema<
    (typeof CartCatalogPriceRulesListJsonModel)[k]
  >
}

import { t, type UnwrapSchema } from 'elysia'

export const CartCatalogPriceRulesCountJsonModel = {
  CartCatalogPriceRulesCountResponse200: t.Object({
    result: t.Optional(t.Object({ catalog_price_rules_count: t.Optional(t.String()) })),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type CartCatalogPriceRulesCountJsonModel = {
  [k in keyof typeof CartCatalogPriceRulesCountJsonModel]: UnwrapSchema<
    (typeof CartCatalogPriceRulesCountJsonModel)[k]
  >
}

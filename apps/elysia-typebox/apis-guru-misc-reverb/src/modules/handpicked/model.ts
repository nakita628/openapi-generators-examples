import { t, type UnwrapSchema } from 'elysia'

export const HandpickedModel = {
  getHandpickedBySlugParams: t.Object({ slug: t.String() }),
  getHandpickedBySlugQuery: t.Object({
    query: t.Optional(t.String()),
    auction_price_max: t.Optional(t.Number({ format: 'float' })),
    category: t.Optional(t.String()),
    product_type: t.Optional(t.String()),
    conditions: t.Optional(t.Array(t.String())),
    decade: t.Optional(t.String()),
    finish: t.Optional(t.String()),
    handmade: t.Optional(t.Boolean()),
    item_city: t.Optional(t.String()),
    item_country: t.Optional(t.String()),
    item_region: t.Optional(t.String()),
    item_state: t.Optional(t.String()),
    make: t.Optional(t.Array(t.String())),
    model: t.Optional(t.String()),
    must_not: t.Optional(t.String()),
    price_max: t.Optional(t.Number({ format: 'float' })),
    price_min: t.Optional(t.Number({ format: 'float' })),
    currency: t.Optional(t.String()),
    year_max: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    year_min: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    accepts_gift_cards: t.Optional(t.Boolean()),
    preferred_seller: t.Optional(t.Boolean()),
    shop: t.Optional(t.String()),
    shop_id: t.Optional(t.String()),
    listing_type: t.Optional(t.String()),
    ships_to: t.Optional(t.String()),
    exclude_auctions: t.Optional(t.Boolean()),
    accepts_payment_plans: t.Optional(t.Boolean()),
    watchers_count_min: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    not_ids: t.Optional(t.Array(t.String())),
    local_pickup: t.Optional(t.Boolean()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, default: 24 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
} as const

export type HandpickedModel = {
  [k in keyof typeof HandpickedModel]: UnwrapSchema<(typeof HandpickedModel)[k]>
}

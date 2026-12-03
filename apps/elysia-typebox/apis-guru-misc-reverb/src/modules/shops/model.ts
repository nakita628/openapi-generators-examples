import { t, type UnwrapSchema } from 'elysia'

export const ShopsModel = {
  getShopsByShop_idStorefrontsParams: t.Object({ shop_id: t.String() }),
  getShopsByShop_idShipping_profilesParams: t.Object({ shop_id: t.String() }),
  getShopsByShop_idParams: t.Object({ shop_id: t.String() }),
  getShopsByShop_idQuery: t.Object({ include_listing_count: t.Optional(t.Boolean()) }),
  getShopsByShop_idFeedbackParams: t.Object({ shop_id: t.String() }),
  getShopsByShop_idFeedbackBuyerParams: t.Object({ shop_id: t.String() }),
  getShopsByShop_idFeedbackSellerParams: t.Object({ shop_id: t.String() }),
} as const

export type ShopsModel = { [k in keyof typeof ShopsModel]: UnwrapSchema<(typeof ShopsModel)[k]> }

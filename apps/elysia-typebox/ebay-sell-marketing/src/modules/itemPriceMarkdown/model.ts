import { t, type UnwrapSchema } from 'elysia'

export const ItemPriceMarkdownModel = {
  createItemPriceMarkdownPromotionResponse201: t.Object({}),
  getItemPriceMarkdownPromotionParams: t.Object({ promotion_id: t.String() }),
  updateItemPriceMarkdownPromotionParams: t.Object({ promotion_id: t.String() }),
  updateItemPriceMarkdownPromotionResponse200: t.Object({}),
  deleteItemPriceMarkdownPromotionParams: t.Object({ promotion_id: t.String() }),
} as const

export type ItemPriceMarkdownModel = {
  [k in keyof typeof ItemPriceMarkdownModel]: UnwrapSchema<(typeof ItemPriceMarkdownModel)[k]>
}

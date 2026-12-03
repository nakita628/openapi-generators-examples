import { t, type UnwrapSchema } from 'elysia'

export const ItemPromotionModel = {
  getItemPromotionParams: t.Object({ promotion_id: t.String() }),
  updateItemPromotionParams: t.Object({ promotion_id: t.String() }),
  deleteItemPromotionParams: t.Object({ promotion_id: t.String() }),
} as const

export type ItemPromotionModel = {
  [k in keyof typeof ItemPromotionModel]: UnwrapSchema<(typeof ItemPromotionModel)[k]>
}

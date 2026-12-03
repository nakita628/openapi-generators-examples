import { t, type UnwrapSchema } from 'elysia'

export const EarlydaymotionModel = {
  PublishedEarlyDayMotion_GetParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
} as const

export type EarlydaymotionModel = {
  [k in keyof typeof EarlydaymotionModel]: UnwrapSchema<(typeof EarlydaymotionModel)[k]>
}

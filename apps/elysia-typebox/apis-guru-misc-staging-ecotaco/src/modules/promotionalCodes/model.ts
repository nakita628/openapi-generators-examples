import { t, type UnwrapSchema } from 'elysia'

export const PromotionalCodesModel = {
  GetAllPromotionalCodesForUserHeaders: t.Object({
    accept: t.Optional(t.String()),
    'accept-language': t.Optional(t.String()),
  }),
  AddAPromotionalCodeHeaders: t.Object({ accept: t.Optional(t.String()) }),
} as const

export type PromotionalCodesModel = {
  [k in keyof typeof PromotionalCodesModel]: UnwrapSchema<(typeof PromotionalCodesModel)[k]>
}

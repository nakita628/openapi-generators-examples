import { t, type UnwrapSchema } from 'elysia'

export const ItemDraftModel = {
  createItemDraftHeaders: t.Object({
    'content-language': t.Optional(t.String()),
    'x-ebay-c-marketplace-id': t.String(),
  }),
} as const

export type ItemDraftModel = {
  [k in keyof typeof ItemDraftModel]: UnwrapSchema<(typeof ItemDraftModel)[k]>
}

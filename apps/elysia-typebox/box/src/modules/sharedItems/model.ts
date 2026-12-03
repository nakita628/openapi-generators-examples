import { t, type UnwrapSchema } from 'elysia'

export const SharedItemsModel = {
  get_shared_itemsQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  get_shared_itemsHeaders: t.Object({
    'if-none-match': t.Optional(t.String()),
    boxapi: t.String(),
  }),
} as const

export type SharedItemsModel = {
  [k in keyof typeof SharedItemsModel]: UnwrapSchema<(typeof SharedItemsModel)[k]>
}

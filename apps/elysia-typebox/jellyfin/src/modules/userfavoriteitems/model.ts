import { t, type UnwrapSchema } from 'elysia'

export const UserfavoriteitemsModel = {
  MarkFavoriteItemParams: t.Object({ itemId: t.String({ format: 'uuid' }) }),
  MarkFavoriteItemQuery: t.Object({ userId: t.Optional(t.String({ format: 'uuid' })) }),
  UnmarkFavoriteItemParams: t.Object({ itemId: t.String({ format: 'uuid' }) }),
  UnmarkFavoriteItemQuery: t.Object({ userId: t.Optional(t.String({ format: 'uuid' })) }),
} as const

export type UserfavoriteitemsModel = {
  [k in keyof typeof UserfavoriteitemsModel]: UnwrapSchema<(typeof UserfavoriteitemsModel)[k]>
}

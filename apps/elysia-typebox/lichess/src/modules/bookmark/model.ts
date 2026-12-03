import { t, type UnwrapSchema } from 'elysia'

export const BookmarkModel = {
  bookmarkToggleParams: t.Object({ gameId: t.String({ example: '5IrD6Gzz' }) }),
  bookmarkToggleQuery: t.Object({ v: t.Optional(t.Boolean()) }),
} as const

export type BookmarkModel = {
  [k in keyof typeof BookmarkModel]: UnwrapSchema<(typeof BookmarkModel)[k]>
}

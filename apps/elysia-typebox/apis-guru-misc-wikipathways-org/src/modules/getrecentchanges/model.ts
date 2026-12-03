import { t, type UnwrapSchema } from 'elysia'

export const GetrecentchangesModel = {
  getGetRecentChangesQuery: t.Object({
    timestamp: t.String(),
    format: t.Optional(
      t.UnionEnum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf'], { default: 'xml' }),
    ),
  }),
} as const

export type GetrecentchangesModel = {
  [k in keyof typeof GetrecentchangesModel]: UnwrapSchema<(typeof GetrecentchangesModel)[k]>
}

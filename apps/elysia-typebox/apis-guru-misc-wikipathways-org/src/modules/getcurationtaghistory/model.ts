import { t, type UnwrapSchema } from 'elysia'

export const GetcurationtaghistoryModel = {
  getGetCurationTagHistoryQuery: t.Object({
    pwId: t.String(),
    timestamp: t.Optional(t.String()),
    format: t.Optional(
      t.UnionEnum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf'], { default: 'xml' }),
    ),
  }),
} as const

export type GetcurationtaghistoryModel = {
  [k in keyof typeof GetcurationtaghistoryModel]: UnwrapSchema<
    (typeof GetcurationtaghistoryModel)[k]
  >
}

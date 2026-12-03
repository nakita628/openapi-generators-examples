import { t, type UnwrapSchema } from 'elysia'

export const GetcurationtagsModel = {
  getGetCurationTagsQuery: t.Object({
    pwId: t.String(),
    format: t.Optional(
      t.UnionEnum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf'], { default: 'xml' }),
    ),
  }),
} as const

export type GetcurationtagsModel = {
  [k in keyof typeof GetcurationtagsModel]: UnwrapSchema<(typeof GetcurationtagsModel)[k]>
}

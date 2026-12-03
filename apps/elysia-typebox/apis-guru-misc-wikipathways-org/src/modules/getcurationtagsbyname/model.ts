import { t, type UnwrapSchema } from 'elysia'

export const GetcurationtagsbynameModel = {
  getGetCurationTagsByNameQuery: t.Object({
    tagName: t.String(),
    format: t.Optional(
      t.UnionEnum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf'], { default: 'xml' }),
    ),
  }),
} as const

export type GetcurationtagsbynameModel = {
  [k in keyof typeof GetcurationtagsbynameModel]: UnwrapSchema<
    (typeof GetcurationtagsbynameModel)[k]
  >
}

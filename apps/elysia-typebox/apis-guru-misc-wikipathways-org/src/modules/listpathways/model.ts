import { t, type UnwrapSchema } from 'elysia'

export const ListpathwaysModel = {
  getListPathwaysQuery: t.Object({
    organism: t.Optional(t.String()),
    format: t.Optional(
      t.UnionEnum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf'], { default: 'xml' }),
    ),
  }),
} as const

export type ListpathwaysModel = {
  [k in keyof typeof ListpathwaysModel]: UnwrapSchema<(typeof ListpathwaysModel)[k]>
}

import { t, type UnwrapSchema } from 'elysia'

export const RemovecurationtagModel = {
  getRemoveCurationTagQuery: t.Object({
    pwId: t.String(),
    tagName: t.String(),
    auth: t.String(),
    username: t.String(),
    format: t.Optional(
      t.UnionEnum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf'], { default: 'xml' }),
    ),
  }),
} as const

export type RemovecurationtagModel = {
  [k in keyof typeof RemovecurationtagModel]: UnwrapSchema<(typeof RemovecurationtagModel)[k]>
}

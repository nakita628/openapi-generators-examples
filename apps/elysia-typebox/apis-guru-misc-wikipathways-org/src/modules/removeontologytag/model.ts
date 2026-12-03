import { t, type UnwrapSchema } from 'elysia'

export const RemoveontologytagModel = {
  getRemoveOntologyTagQuery: t.Object({
    pwId: t.String(),
    termId: t.String(),
    auth: t.String(),
    user: t.String(),
    format: t.Optional(
      t.UnionEnum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf'], { default: 'xml' }),
    ),
  }),
} as const

export type RemoveontologytagModel = {
  [k in keyof typeof RemoveontologytagModel]: UnwrapSchema<(typeof RemoveontologytagModel)[k]>
}

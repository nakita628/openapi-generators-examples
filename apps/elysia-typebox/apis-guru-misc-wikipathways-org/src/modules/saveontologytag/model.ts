import { t, type UnwrapSchema } from 'elysia'

export const SaveontologytagModel = {
  getSaveOntologyTagQuery: t.Object({
    pwId: t.String(),
    term: t.String(),
    termId: t.String(),
    auth: t.String(),
    user: t.String(),
    format: t.Optional(
      t.UnionEnum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf'], { default: 'xml' }),
    ),
  }),
} as const

export type SaveontologytagModel = {
  [k in keyof typeof SaveontologytagModel]: UnwrapSchema<(typeof SaveontologytagModel)[k]>
}

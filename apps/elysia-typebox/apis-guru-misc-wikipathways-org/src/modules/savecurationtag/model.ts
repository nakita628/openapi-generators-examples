import { t, type UnwrapSchema } from 'elysia'

export const SavecurationtagModel = {
  getSaveCurationTagQuery: t.Object({
    pwId: t.String(),
    tagName: t.String(),
    text: t.String(),
    revision: t.Integer({ maximum: 9007199254740991 }),
    auth: t.String(),
    username: t.String(),
    format: t.Optional(
      t.UnionEnum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf'], { default: 'xml' }),
    ),
  }),
} as const

export type SavecurationtagModel = {
  [k in keyof typeof SavecurationtagModel]: UnwrapSchema<(typeof SavecurationtagModel)[k]>
}

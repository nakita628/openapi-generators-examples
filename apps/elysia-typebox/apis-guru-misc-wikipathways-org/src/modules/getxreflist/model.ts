import { t, type UnwrapSchema } from 'elysia'

export const GetxreflistModel = {
  getGetXrefListQuery: t.Object({
    pwId: t.String(),
    code: t.String(),
    format: t.Optional(
      t.UnionEnum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf'], { default: 'xml' }),
    ),
  }),
} as const

export type GetxreflistModel = {
  [k in keyof typeof GetxreflistModel]: UnwrapSchema<(typeof GetxreflistModel)[k]>
}

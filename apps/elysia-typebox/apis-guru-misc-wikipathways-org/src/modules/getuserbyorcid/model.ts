import { t, type UnwrapSchema } from 'elysia'

export const GetuserbyorcidModel = {
  getGetUserByOrcidQuery: t.Object({
    orcid: t.String(),
    format: t.Optional(
      t.UnionEnum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf'], { default: 'xml' }),
    ),
  }),
} as const

export type GetuserbyorcidModel = {
  [k in keyof typeof GetuserbyorcidModel]: UnwrapSchema<(typeof GetuserbyorcidModel)[k]>
}

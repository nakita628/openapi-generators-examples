import { t, type UnwrapSchema } from 'elysia'

export const FindpathwaysbyliteratureModel = {
  getFindPathwaysByLiteratureQuery: t.Object({
    query: t.String(),
    format: t.Optional(
      t.UnionEnum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf'], { default: 'xml' }),
    ),
  }),
} as const

export type FindpathwaysbyliteratureModel = {
  [k in keyof typeof FindpathwaysbyliteratureModel]: UnwrapSchema<
    (typeof FindpathwaysbyliteratureModel)[k]
  >
}

import { t, type UnwrapSchema } from 'elysia'

export const FindpathwaysbytextModel = {
  getFindPathwaysByTextQuery: t.Object({
    query: t.String(),
    species: t.Optional(t.String()),
    format: t.Optional(
      t.UnionEnum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf'], { default: 'xml' }),
    ),
  }),
} as const

export type FindpathwaysbytextModel = {
  [k in keyof typeof FindpathwaysbytextModel]: UnwrapSchema<(typeof FindpathwaysbytextModel)[k]>
}

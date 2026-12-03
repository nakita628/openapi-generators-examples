import { t, type UnwrapSchema } from 'elysia'

export const FindpathwaysbyxrefModel = {
  getFindPathwaysByXrefQuery: t.Object({
    ids: t.Array(t.Unknown()),
    codes: t.Optional(t.Array(t.Unknown())),
    format: t.Optional(
      t.UnionEnum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf'], { default: 'xml' }),
    ),
  }),
} as const

export type FindpathwaysbyxrefModel = {
  [k in keyof typeof FindpathwaysbyxrefModel]: UnwrapSchema<(typeof FindpathwaysbyxrefModel)[k]>
}

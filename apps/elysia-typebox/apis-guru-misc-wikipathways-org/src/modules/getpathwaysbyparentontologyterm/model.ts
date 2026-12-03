import { t, type UnwrapSchema } from 'elysia'

export const GetpathwaysbyparentontologytermModel = {
  getGetPathwaysByParentOntologyTermQuery: t.Object({
    term: t.String(),
    format: t.Optional(
      t.UnionEnum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf'], { default: 'xml' }),
    ),
  }),
} as const

export type GetpathwaysbyparentontologytermModel = {
  [k in keyof typeof GetpathwaysbyparentontologytermModel]: UnwrapSchema<
    (typeof GetpathwaysbyparentontologytermModel)[k]
  >
}

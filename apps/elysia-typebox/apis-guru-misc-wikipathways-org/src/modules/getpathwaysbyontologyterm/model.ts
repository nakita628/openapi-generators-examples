import { t, type UnwrapSchema } from 'elysia'

export const GetpathwaysbyontologytermModel = {
  getGetPathwaysByOntologyTermQuery: t.Object({
    term: t.String(),
    format: t.Optional(
      t.UnionEnum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf'], { default: 'xml' }),
    ),
  }),
} as const

export type GetpathwaysbyontologytermModel = {
  [k in keyof typeof GetpathwaysbyontologytermModel]: UnwrapSchema<
    (typeof GetpathwaysbyontologytermModel)[k]
  >
}

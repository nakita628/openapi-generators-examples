import { t, type UnwrapSchema } from 'elysia'
import { JsonObjectSchema } from '../../components/schemas'

export const EntityFacetsModel = {
  GetEntityFacetsQuery: t.Object({
    facet: t.Array(t.String()),
    filter: t.Optional(t.Array(t.String())),
  }),
  QueryEntityFacetsByPredicateBody: t.Object({
    facets: t.Array(t.String()),
    query: t.Optional(JsonObjectSchema),
  }),
} as const

export type EntityFacetsModel = {
  [k in keyof typeof EntityFacetsModel]: UnwrapSchema<(typeof EntityFacetsModel)[k]>
}

import { t, type UnwrapSchema } from 'elysia'

export const FacetsModel = {
  getFacetsByFacetsParams: t.Object({ facets: t.Union([t.String({ default: '/' }), t.Null()]) }),
  getFacetsByFacetsQuery: t.Object({
    query: t.Optional(t.String()),
    locale: t.Optional(t.Union([t.String(), t.Null()])),
    hideUnavailableItems: t.Optional(t.Boolean({ default: false })),
  }),
} as const

export type FacetsModel = { [k in keyof typeof FacetsModel]: UnwrapSchema<(typeof FacetsModel)[k]> }

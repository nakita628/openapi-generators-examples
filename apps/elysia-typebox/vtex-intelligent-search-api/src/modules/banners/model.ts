import { t, type UnwrapSchema } from 'elysia'

export const BannersModel = {
  getBannersByFacetsParams: t.Object({ facets: t.Union([t.String({ default: '/' }), t.Null()]) }),
  getBannersByFacetsQuery: t.Object({
    query: t.Optional(t.String()),
    locale: t.Optional(t.Union([t.String(), t.Null()])),
  }),
} as const

export type BannersModel = {
  [k in keyof typeof BannersModel]: UnwrapSchema<(typeof BannersModel)[k]>
}

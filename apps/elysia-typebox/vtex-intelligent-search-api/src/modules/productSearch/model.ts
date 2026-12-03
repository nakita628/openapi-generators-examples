import { t, type UnwrapSchema } from 'elysia'

export const ProductSearchModel = {
  getProduct_searchByFacetsParams: t.Object({
    facets: t.Union([t.String({ default: '/' }), t.Null()]),
  }),
  getProduct_searchByFacetsQuery: t.Object({
    query: t.Optional(t.String()),
    simulationBehavior: t.Optional(
      t.Union([t.UnionEnum(['default', 'skip', 'only1P'], { default: 'default' }), t.Null()]),
    ),
    count: t.Optional(
      t
        .Transform(t.Union([t.Literal('null'), t.Union([t.Number({ default: 24 }), t.Null()])]))
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    page: t.Optional(
      t
        .Transform(t.Union([t.Literal('null'), t.Union([t.Number({ default: 1 }), t.Null()])]))
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    sort: t.Optional(
      t.Union([
        t.UnionEnum(
          [
            'price:desc',
            'price:asc',
            'orders:desc',
            'name:desc',
            'name:asc',
            'release:desc',
            'discount:desc',
          ],
          { default: undefined },
        ),
        t.Null(),
      ]),
    ),
    locale: t.Optional(t.Union([t.String(), t.Null()])),
    hideUnavailableItems: t.Optional(t.Boolean({ default: false })),
  }),
} as const

export type ProductSearchModel = {
  [k in keyof typeof ProductSearchModel]: UnwrapSchema<(typeof ProductSearchModel)[k]>
}

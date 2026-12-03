import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CatalogsLocaleSchema,
  CollaborativeCatalogFiltersSchema,
  CollaborativeCatalogSchema,
  CountrySchema,
} from '../components'

const t = initTRPC.create()

export const collaborativeCatalogsRouter = t.router({
  postCollaborativeCatalogs: t.procedure
    .input(
      type({
        'ad_account_id?': type('string')
          .and(/^\d+$/)
          .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
        'country?': CountrySchema.describe("The collaborative catalog's country."),
        filters: CollaborativeCatalogFiltersSchema.describe(
          'Product filters for the collaborative catalog.',
        ),
        'locale?': CatalogsLocaleSchema.describe("The collaborative catalog's locale."),
        name: type('string').describe(
          'A human-friendly name associated to the collaborative catalog.',
        ),
        parent_catalog_id: type('string')
          .and(/^\d+$/)
          .describe('Parent retail catalog ID. Must reference an existing retail catalog.'),
      }),
    )
    .output(CollaborativeCatalogSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

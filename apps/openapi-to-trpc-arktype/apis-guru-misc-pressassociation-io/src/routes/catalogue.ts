import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const catalogueRouter = t.router({
  getCatalogue: t.procedure.output(type({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCatalogueCatalogueId: t.procedure
    .input(type({ catalogueId: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogueCatalogueIdAsset: t.procedure
    .input(
      type({
        catalogueId: 'string',
        'title?': 'string',
        'start?': type('string').and(/date-time/),
        'end?': type('string').and(/date-time/),
        'updatedAfter?': type('string').and(/date-time/),
        'limit?': 'number',
        'aliases?': 'boolean',
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogueCatalogueIdAssetAssetId: t.procedure
    .input(type({ catalogueId: 'string', assetId: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

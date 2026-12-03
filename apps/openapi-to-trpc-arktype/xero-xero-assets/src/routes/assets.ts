import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AssetSchema, AssetStatusQueryParamSchema, AssetsSchema } from '../components'

const t = initTRPC.create()

export const AssetsRouter = t.router({
  getAssets: t.procedure
    .input(
      type({
        status: AssetStatusQueryParamSchema,
        'page?': 'number.integer',
        'pageSize?': 'number.integer',
        'orderBy?':
          "'AssetType' | 'AssetName' | 'AssetNumber' | 'PurchaseDate' | 'PurchasePrice' | 'DisposalDate' | 'DisposalPrice'",
        'sortDirection?': "'asc' | 'desc'",
        'filterBy?': 'string',
      }),
    )
    .output(AssetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssets: t.procedure
    .input(AssetSchema)
    .output(AssetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssetsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(AssetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

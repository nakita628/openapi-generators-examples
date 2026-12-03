import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AssetTypeSchema } from '../components'

const t = initTRPC.create()

export const AssetTypesRouter = t.router({
  getAssetTypes: t.procedure.output(type(AssetTypeSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAssetTypes: t.procedure
    .input(AssetTypeSchema)
    .output(AssetTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

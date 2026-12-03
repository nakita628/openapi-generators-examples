import { initTRPC, TRPCError } from '@trpc/server'
import { CreateAliasRequestSchema, CreateAliasResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416CreateAliasRouter = t.router({
  postXAmzTargetDirectoryService20150416CreateAlias: t.procedure
    .input(CreateAliasRequestSchema)
    .output(CreateAliasResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

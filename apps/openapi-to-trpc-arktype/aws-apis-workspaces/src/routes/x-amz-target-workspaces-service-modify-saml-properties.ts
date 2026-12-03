import { initTRPC, TRPCError } from '@trpc/server'
import { ModifySamlPropertiesRequestSchema, ModifySamlPropertiesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceModifySamlPropertiesRouter = t.router({
  postXAmzTargetWorkspacesServiceModifySamlProperties: t.procedure
    .input(ModifySamlPropertiesRequestSchema)
    .output(ModifySamlPropertiesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

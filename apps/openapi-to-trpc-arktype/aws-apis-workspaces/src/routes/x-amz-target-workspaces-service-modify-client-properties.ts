import { initTRPC, TRPCError } from '@trpc/server'
import {
  ModifyClientPropertiesRequestSchema,
  ModifyClientPropertiesResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceModifyClientPropertiesRouter = t.router({
  postXAmzTargetWorkspacesServiceModifyClientProperties: t.procedure
    .input(ModifyClientPropertiesRequestSchema)
    .output(ModifyClientPropertiesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

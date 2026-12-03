import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateConnectClientAddInRequestSchema,
  CreateConnectClientAddInResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceCreateConnectClientAddInRouter = t.router({
  postXAmzTargetWorkspacesServiceCreateConnectClientAddIn: t.procedure
    .input(CreateConnectClientAddInRequestSchema)
    .output(CreateConnectClientAddInResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

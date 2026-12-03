import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteVpcIngressConnectionRequestSchema,
  DeleteVpcIngressConnectionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerDeleteVpcIngressConnectionRouter = t.router({
  postXAmzTargetAppRunnerDeleteVpcIngressConnection: t.procedure
    .input(DeleteVpcIngressConnectionRequestSchema)
    .output(DeleteVpcIngressConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

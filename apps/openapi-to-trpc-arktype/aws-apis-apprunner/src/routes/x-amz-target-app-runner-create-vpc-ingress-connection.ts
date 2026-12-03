import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateVpcIngressConnectionRequestSchema,
  CreateVpcIngressConnectionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerCreateVpcIngressConnectionRouter = t.router({
  postXAmzTargetAppRunnerCreateVpcIngressConnection: t.procedure
    .input(CreateVpcIngressConnectionRequestSchema)
    .output(CreateVpcIngressConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

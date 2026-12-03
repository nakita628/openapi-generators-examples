import { initTRPC, TRPCError } from '@trpc/server'
import { CreateDomainRequestSchema, CreateDomainResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateDomainRouter = t.router({
  postXAmzTargetSageMakerCreateDomain: t.procedure
    .input(CreateDomainRequestSchema)
    .output(CreateDomainResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

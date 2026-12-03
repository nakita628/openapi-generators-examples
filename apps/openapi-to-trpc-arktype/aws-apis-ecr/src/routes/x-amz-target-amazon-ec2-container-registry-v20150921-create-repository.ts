import { initTRPC, TRPCError } from '@trpc/server'
import { CreateRepositoryRequestSchema, CreateRepositoryResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921CreateRepositoryRouter = t.router({
  postXAmzTargetAmazonEC2ContainerRegistryV20150921CreateRepository: t.procedure
    .input(CreateRepositoryRequestSchema)
    .output(CreateRepositoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

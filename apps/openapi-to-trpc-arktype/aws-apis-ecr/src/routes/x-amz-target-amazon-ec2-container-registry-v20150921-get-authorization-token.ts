import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetAuthorizationTokenRequestSchema,
  GetAuthorizationTokenResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921GetAuthorizationTokenRouter = t.router({
  postXAmzTargetAmazonEC2ContainerRegistryV20150921GetAuthorizationToken: t.procedure
    .input(GetAuthorizationTokenRequestSchema)
    .output(GetAuthorizationTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

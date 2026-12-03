import { initTRPC, TRPCError } from '@trpc/server'
import { GetAccessTokenRequestSchema, GetAccessTokenResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerGetAccessTokenRouter = t.router({
  postXAmzTargetAWSLicenseManagerGetAccessToken: t.procedure
    .input(GetAccessTokenRequestSchema)
    .output(GetAccessTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

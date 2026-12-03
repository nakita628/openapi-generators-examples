import { initTRPC, TRPCError } from '@trpc/server'
import { CreateTokenRequestSchema, CreateTokenResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerCreateTokenRouter = t.router({
  postXAmzTargetAWSLicenseManagerCreateToken: t.procedure
    .input(CreateTokenRequestSchema)
    .output(CreateTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

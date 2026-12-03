import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteTokenRequestSchema, DeleteTokenResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerDeleteTokenRouter = t.router({
  postXAmzTargetAWSLicenseManagerDeleteToken: t.procedure
    .input(DeleteTokenRequestSchema)
    .output(DeleteTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

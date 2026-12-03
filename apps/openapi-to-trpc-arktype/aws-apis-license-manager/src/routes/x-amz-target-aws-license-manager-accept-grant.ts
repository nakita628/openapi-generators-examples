import { initTRPC, TRPCError } from '@trpc/server'
import { AcceptGrantRequestSchema, AcceptGrantResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerAcceptGrantRouter = t.router({
  postXAmzTargetAWSLicenseManagerAcceptGrant: t.procedure
    .input(AcceptGrantRequestSchema)
    .output(AcceptGrantResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

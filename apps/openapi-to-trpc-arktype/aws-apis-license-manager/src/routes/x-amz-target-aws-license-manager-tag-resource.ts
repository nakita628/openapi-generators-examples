import { initTRPC, TRPCError } from '@trpc/server'
import { TagResourceRequestSchema, TagResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerTagResourceRouter = t.router({
  postXAmzTargetAWSLicenseManagerTagResource: t.procedure
    .input(TagResourceRequestSchema)
    .output(TagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

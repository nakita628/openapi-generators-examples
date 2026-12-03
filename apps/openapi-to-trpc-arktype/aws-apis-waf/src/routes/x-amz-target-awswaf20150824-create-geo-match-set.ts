import { initTRPC, TRPCError } from '@trpc/server'
import { CreateGeoMatchSetRequestSchema, CreateGeoMatchSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824CreateGeoMatchSetRouter = t.router({
  postXAmzTargetAWSWAF20150824CreateGeoMatchSet: t.procedure
    .input(CreateGeoMatchSetRequestSchema)
    .output(CreateGeoMatchSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

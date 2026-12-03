import { initTRPC, TRPCError } from '@trpc/server'
import { TagResourceRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128TagResourceRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128TagResource: t.procedure
    .input(TagResourceRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

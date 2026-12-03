import { initTRPC, TRPCError } from '@trpc/server'
import { GetViolationDetailsRequestSchema, GetViolationDetailsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101GetViolationDetailsRouter = t.router({
  postXAmzTargetAWSFMS20180101GetViolationDetails: t.procedure
    .input(GetViolationDetailsRequestSchema)
    .output(GetViolationDetailsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

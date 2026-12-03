import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeEventDetailsRequestSchema,
  DescribeEventDetailsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHealth20160804DescribeEventDetailsRouter = t.router({
  postXAmzTargetAWSHealth20160804DescribeEventDetails: t.procedure
    .input(DescribeEventDetailsRequestSchema)
    .output(DescribeEventDetailsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

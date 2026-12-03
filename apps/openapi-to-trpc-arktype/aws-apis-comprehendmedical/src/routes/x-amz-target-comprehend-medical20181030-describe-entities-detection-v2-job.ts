import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeEntitiesDetectionV2JobRequestSchema,
  DescribeEntitiesDetectionV2JobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehendMedical20181030DescribeEntitiesDetectionV2JobRouter = t.router({
  postXAmzTargetComprehendMedical20181030DescribeEntitiesDetectionV2Job: t.procedure
    .input(DescribeEntitiesDetectionV2JobRequestSchema)
    .output(DescribeEntitiesDetectionV2JobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DistributionListSchema,
  GetTrafficDistributionResponseSchema,
  UpdateTrafficDistributionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const trafficDistributionRouter = t.router({
  getTrafficDistributionId: t.procedure
    .input(
      type({
        Id: type('string').and(
          /^(arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z-]+-[0-9]{1}:[0-9]{1,20}:traffic-distribution-group\/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
        ),
      }),
    )
    .output(GetTrafficDistributionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTrafficDistributionId: t.procedure
    .input(
      type({
        Id: type('string').and(
          /^(arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z-]+-[0-9]{1}:[0-9]{1,20}:traffic-distribution-group\/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
        ),
        'TelephonyConfig?': type({
          'Distributions?': type(DistributionListSchema).and(
            type('unknown').describe('Information about traffic distributions.'),
          ),
        }).describe('The distribution of traffic between the instance and its replicas.'),
      }),
    )
    .output(UpdateTrafficDistributionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AcceleratorTypeNameSchema,
  DescribeAcceleratorOfferingsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const describeAcceleratorOfferingsRouter = t.router({
  postDescribeAcceleratorOfferings: t.procedure
    .input(
      type({
        locationType: type("'region' | 'availability-zone' | 'availability-zone-id'").describe(
          ' The location type that you want to describe accelerator type offerings for. It can assume the following values: region: will return the accelerator type offering at the regional level. availability-zone: will return the accelerator type offering at the availability zone level. availability-zone-id: will return the accelerator type offering at the availability zone level returning the availability zone id. ',
        ),
        'acceleratorTypes?': type(type(AcceleratorTypeNameSchema).array())
          .and(type('0 <= unknown[] <= 100'))
          .describe(' The list of accelerator types to describe. '),
      }),
    )
    .output(DescribeAcceleratorOfferingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetAttributeValuesResponseSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPriceListServiceGetAttributeValuesRouter = t.router({
  postXAmzTargetAWSPriceListServiceGetAttributeValues: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        ServiceCode: type(StringSchema).and(
          type('unknown').describe(
            'The service code for the service whose attributes you want to retrieve. For example, if you want the retrieve an EC2 attribute, use <code>AmazonEC2</code>.',
          ),
        ),
        AttributeName: type(StringSchema).and(
          type('unknown').describe(
            'The name of the attribute that you want to retrieve the values for, such as <code>volumeType</code>.',
          ),
        ),
      }),
    )
    .output(GetAttributeValuesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

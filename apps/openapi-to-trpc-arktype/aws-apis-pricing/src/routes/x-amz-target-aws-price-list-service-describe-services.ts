import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeServicesResponseSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPriceListServiceDescribeServicesRouter = t.router({
  postXAmzTargetAWSPriceListServiceDescribeServices: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'ServiceCode?': type(StringSchema).and(
          type('unknown').describe(
            'The code for the service whose information you want to retrieve, such as <code>AmazonEC2</code>. You can use the <code>ServiceCode</code> to filter the results in a <code>GetProducts</code> call. To retrieve a list of all services, leave this blank.',
          ),
        ),
        'FormatVersion?': type(StringSchema).and(
          type('unknown').describe(
            '<p>The format version that you want the response to be in.</p> <p>Valid values are: <code>aws_v1</code> </p>',
          ),
        ),
      }),
    )
    .output(DescribeServicesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeSchemasResponseSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeSchemasRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeSchemas: t.procedure
    .input(
      type({
        'MaxRecords?': 'string',
        'Marker?': 'string',
        EndpointArn: type(StringSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) string that uniquely identifies the endpoint.',
          ),
        ),
      }),
    )
    .output(DescribeSchemasResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

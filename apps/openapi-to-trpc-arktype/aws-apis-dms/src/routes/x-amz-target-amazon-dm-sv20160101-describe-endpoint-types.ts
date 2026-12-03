import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeEndpointTypesResponseSchema, FilterListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeEndpointTypesRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeEndpointTypes: t.procedure
    .input(
      type({
        'MaxRecords?': 'string',
        'Marker?': 'string',
        'Filters?': type(FilterListSchema).and(
          type('unknown').describe(
            '<p>Filters applied to the endpoint types.</p> <p>Valid filter names: engine-name | endpoint-type</p>',
          ),
        ),
      }),
    )
    .output(DescribeEndpointTypesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeEndpointSettingsResponseSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeEndpointSettingsRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeEndpointSettings: t.procedure
    .input(
      type({
        'MaxRecords?': 'string',
        'Marker?': 'string',
        EngineName: type(StringSchema).and(
          type('unknown').describe('The databse engine used for your source or target endpoint.'),
        ),
      }),
    )
    .output(DescribeEndpointSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

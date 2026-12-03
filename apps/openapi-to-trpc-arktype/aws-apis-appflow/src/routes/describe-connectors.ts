import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ConnectorTypeSchema, DescribeConnectorsResponseSchema } from '../components'

const t = initTRPC.create()

export const describeConnectorsRouter = t.router({
  postDescribeConnectors: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'connectorTypes?': type(type(ConnectorTypeSchema).array())
          .and(type('0 <= unknown[] <= 100'))
          .describe(' The type of connector, such as Salesforce, Amplitude, and so on. '),
      }),
    )
    .output(DescribeConnectorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

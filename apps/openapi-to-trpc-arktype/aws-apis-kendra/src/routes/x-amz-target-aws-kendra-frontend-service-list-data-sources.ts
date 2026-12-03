import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { IndexIdSchema, ListDataSourcesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceListDataSourcesRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceListDataSources: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        IndexId: type(IndexIdSchema).and(
          type('unknown').describe(
            'The identifier of the index used with one or more data source connectors.',
          ),
        ),
      }),
    )
    .output(ListDataSourcesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

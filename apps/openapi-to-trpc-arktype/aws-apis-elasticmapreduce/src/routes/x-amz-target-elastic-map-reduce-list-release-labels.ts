import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListReleaseLabelsOutputSchema, ReleaseLabelFilterSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceListReleaseLabelsRouter = t.router({
  postXAmzTargetElasticMapReduceListReleaseLabels: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Filters?': type(ReleaseLabelFilterSchema).and(
          type('unknown').describe(
            'Filters the results of the request. <code>Prefix</code> specifies the prefix of release labels to return. <code>Application</code> specifies the application (with/without version) of release labels to return.',
          ),
        ),
      }),
    )
    .output(ListReleaseLabelsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

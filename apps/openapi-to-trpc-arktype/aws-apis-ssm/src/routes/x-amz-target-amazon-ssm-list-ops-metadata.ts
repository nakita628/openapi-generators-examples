import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListOpsMetadataResultSchema, OpsMetadataFilterListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMListOpsMetadataRouter = t.router({
  postXAmzTargetAmazonSSMListOpsMetadata: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'Filters?': type(OpsMetadataFilterListSchema).and(
          type('unknown').describe(
            'One or more filters to limit the number of OpsMetadata objects returned by the call.',
          ),
        ),
      }),
    )
    .output(ListOpsMetadataResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

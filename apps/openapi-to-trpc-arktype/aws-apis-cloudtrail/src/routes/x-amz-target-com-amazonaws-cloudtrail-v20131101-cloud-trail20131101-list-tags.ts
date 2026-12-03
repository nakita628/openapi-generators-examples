import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListTagsResponseSchema, ResourceIdListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListTagsRouter = t.router({
  postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListTags: t.procedure
    .input(
      type({
        'NextToken?': 'string',
        ResourceIdList: type(ResourceIdListSchema).and(
          type('unknown').describe(
            'Specifies a list of trail, event data store, or channel ARNs whose tags will be listed. The list has a limit of 20 ARNs.',
          ),
        ),
      }),
    )
    .output(ListTagsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

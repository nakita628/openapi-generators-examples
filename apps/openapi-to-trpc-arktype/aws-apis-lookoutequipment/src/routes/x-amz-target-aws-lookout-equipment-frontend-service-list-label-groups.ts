import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { LabelGroupNameSchema, ListLabelGroupsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceListLabelGroupsRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceListLabelGroups: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'LabelGroupNameBeginsWith?': type(LabelGroupNameSchema).and(
          type('unknown').describe(' The beginning of the name of the label groups to be listed. '),
        ),
      }),
    )
    .output(ListLabelGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

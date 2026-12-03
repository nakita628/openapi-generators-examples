import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListResourcesInProtectionGroupResponseSchema,
  ProtectionGroupIdSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616ListResourcesInProtectionGroupRouter = t.router({
  postXAmzTargetAWSShield20160616ListResourcesInProtectionGroup: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        ProtectionGroupId: type(ProtectionGroupIdSchema).and(
          type('unknown').describe(
            'The name of the protection group. You use this to identify the protection group in lists and to manage the protection group, for example to update, delete, or describe it. ',
          ),
        ),
      }),
    )
    .output(ListResourcesInProtectionGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

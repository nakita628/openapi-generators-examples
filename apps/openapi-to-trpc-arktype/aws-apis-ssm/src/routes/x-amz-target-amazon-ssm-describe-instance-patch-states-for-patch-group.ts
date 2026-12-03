import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeInstancePatchStatesForPatchGroupResultSchema,
  InstancePatchStateFilterListSchema,
  PatchGroupSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeInstancePatchStatesForPatchGroupRouter = t.router({
  postXAmzTargetAmazonSSMDescribeInstancePatchStatesForPatchGroup: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        PatchGroup: type(PatchGroupSchema).and(
          type('unknown').describe(
            'The name of the patch group for which the patch state information should be retrieved.',
          ),
        ),
        'Filters?': type(InstancePatchStateFilterListSchema).and(
          type('unknown').describe(
            '<p>Each entry in the array is a structure containing:</p> <ul> <li> <p>Key (string between 1 and 200 characters)</p> </li> <li> <p>Values (array containing a single string)</p> </li> <li> <p>Type (string "Equal", "NotEqual", "LessThan", "GreaterThan")</p> </li> </ul>',
          ),
        ),
      }),
    )
    .output(DescribeInstancePatchStatesForPatchGroupResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

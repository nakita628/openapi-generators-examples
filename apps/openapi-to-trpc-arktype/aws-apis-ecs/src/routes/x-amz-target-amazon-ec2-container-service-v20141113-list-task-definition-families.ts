import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListTaskDefinitionFamiliesResponseSchema,
  StringSchema,
  TaskDefinitionFamilyStatusSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113ListTaskDefinitionFamiliesRouter =
  t.router({
    postXAmzTargetAmazonEC2ContainerServiceV20141113ListTaskDefinitionFamilies: t.procedure
      .input(
        type({
          'maxResults?': 'string',
          'nextToken?': 'string',
          'familyPrefix?': type(StringSchema).and(
            type('unknown').describe(
              "The <code>familyPrefix</code> is a string that's used to filter the results of <code>ListTaskDefinitionFamilies</code>. If you specify a <code>familyPrefix</code>, only task definition family names that begin with the <code>familyPrefix</code> string are returned.",
            ),
          ),
          'status?': type(TaskDefinitionFamilyStatusSchema).and(
            type('unknown').describe(
              'The task definition family status to filter the <code>ListTaskDefinitionFamilies</code> results with. By default, both <code>ACTIVE</code> and <code>INACTIVE</code> task definition families are listed. If this parameter is set to <code>ACTIVE</code>, only task definition families that have an <code>ACTIVE</code> task definition revision are returned. If this parameter is set to <code>INACTIVE</code>, only task definition families that do not have any <code>ACTIVE</code> task definition revisions are returned. If you paginate the resulting output, be sure to keep the <code>status</code> value constant in each subsequent request.',
            ),
          ),
        }),
      )
      .output(ListTaskDefinitionFamiliesResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })

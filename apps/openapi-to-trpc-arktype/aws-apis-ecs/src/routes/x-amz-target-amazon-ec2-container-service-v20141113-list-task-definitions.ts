import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListTaskDefinitionsResponseSchema,
  SortOrderSchema,
  StringSchema,
  TaskDefinitionStatusSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113ListTaskDefinitionsRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113ListTaskDefinitions: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'familyPrefix?': type(StringSchema).and(
          type('unknown').describe(
            'The full family name to filter the <code>ListTaskDefinitions</code> results with. Specifying a <code>familyPrefix</code> limits the listed task definitions to task definition revisions that belong to that family.',
          ),
        ),
        'status?': type(TaskDefinitionStatusSchema).and(
          type('unknown').describe(
            'The task definition status to filter the <code>ListTaskDefinitions</code> results with. By default, only <code>ACTIVE</code> task definitions are listed. By setting this parameter to <code>INACTIVE</code>, you can view task definitions that are <code>INACTIVE</code> as long as an active task or service still references them. If you paginate the resulting output, be sure to keep the <code>status</code> value constant in each subsequent request.',
          ),
        ),
        'sort?': type(SortOrderSchema).and(
          type('unknown').describe(
            'The order to sort the results in. Valid values are <code>ASC</code> and <code>DESC</code>. By default, (<code>ASC</code>) task definitions are listed lexicographically by family name and in ascending numerical order by revision so that the newest task definitions in a family are listed last. Setting this parameter to <code>DESC</code> reverses the sort order on family name and revision. This is so that the newest task definitions in a family are listed first.',
          ),
        ),
      }),
    )
    .output(ListTaskDefinitionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

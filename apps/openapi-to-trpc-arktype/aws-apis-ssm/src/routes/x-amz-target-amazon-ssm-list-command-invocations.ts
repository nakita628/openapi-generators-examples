import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BooleanSchema,
  CommandFilterListSchema,
  CommandIdSchema,
  InstanceIdSchema,
  ListCommandInvocationsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMListCommandInvocationsRouter = t.router({
  postXAmzTargetAmazonSSMListCommandInvocations: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'CommandId?': type(CommandIdSchema).and(
          type('unknown').describe('(Optional) The invocations for a specific command ID.'),
        ),
        'InstanceId?': type(InstanceIdSchema).and(
          type('unknown').describe(
            '(Optional) The command execution details for a specific managed node ID.',
          ),
        ),
        'Filters?': type(CommandFilterListSchema).and(
          type('unknown').describe(
            '(Optional) One or more filters. Use a filter to return a more specific list of results.',
          ),
        ),
        'Details?': type(BooleanSchema).and(
          type('unknown').describe(
            '(Optional) If set this returns the response of the command executions and any command output. The default value is <code>false</code>. ',
          ),
        ),
      }),
    )
    .output(ListCommandInvocationsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CommandFilterListSchema,
  CommandIdSchema,
  InstanceIdSchema,
  ListCommandsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMListCommandsRouter = t.router({
  postXAmzTargetAmazonSSMListCommands: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'CommandId?': type(CommandIdSchema).and(
          type('unknown').describe('(Optional) If provided, lists only the specified command.'),
        ),
        'InstanceId?': type(InstanceIdSchema).and(
          type('unknown').describe(
            "<p>(Optional) Lists commands issued against this managed node ID.</p> <note> <p>You can't specify a managed node ID in the same command that you specify <code>Status</code> = <code>Pending</code>. This is because the command hasn't reached the managed node yet.</p> </note>",
          ),
        ),
        'Filters?': type(CommandFilterListSchema).and(
          type('unknown').describe(
            '(Optional) One or more filters. Use a filter to return a more specific list of results. ',
          ),
        ),
      }),
    )
    .output(ListCommandsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

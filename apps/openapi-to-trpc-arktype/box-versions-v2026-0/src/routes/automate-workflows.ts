import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AutomateWorkflowsSchema } from '../components'

const t = initTRPC.create()

export const automateWorkflowsRouter = t.router({
  getAutomateWorkflows: t.procedure
    .input(
      type({
        folder_id: 'string',
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
        'marker?': 'string',
      }),
    )
    .output(AutomateWorkflowsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomateWorkflowsWorkflowIdStart: t.procedure
    .input(
      type({
        workflow_id: 'string',
        workflow_action_id: type('string').describe(
          'The callable action ID used to trigger the selected workflow.',
        ),
        file_ids: type('string[]')
          .and(type('unknown[] >= 1'))
          .describe('The files to process with the selected workflow.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

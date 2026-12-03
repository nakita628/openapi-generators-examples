import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { VpcFlowLogIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDeleteFlowLogsRouter = t.router({
  getActionDeleteFlowLogs: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        FlowLogId: type(type(VpcFlowLogIdSchema).and('unknown')).array(),
        Action: "'DeleteFlowLogs'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteFlowLogs: t.procedure
    .input(type({ Action: "'DeleteFlowLogs'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

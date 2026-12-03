import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EmptySchema, LogSchema, LogsSchema } from '../components'

const t = initTRPC.create()

export const logsRouter = t.router({
  getLogs: t.procedure
    .input(
      type({
        'workflowId?': 'string',
        'nextToken?': 'string',
        'order?': 'string',
        'transitionExecutionId?': 'string',
        'transitionId?': 'string',
        'maxResults?': 'string',
        'workflowExecutionId?': 'string',
      }),
    )
    .output(LogsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsLogs: t.procedure
    .input(EmptySchema)
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLogsLogId: t.procedure
    .input(type({ logId: 'string' }))
    .output(LogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsLogsLogId: t.procedure
    .input(type({ logId: 'string', body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

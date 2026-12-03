import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { LogResponseSchema, LogsResponseSchema } from '../components'

const t = initTRPC.create()

export const logsRouter = t.router({
  getLogsLogId: t.procedure
    .input(type({ log_id: 'string' }))
    .output(LogResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLogs: t.procedure
    .input(
      type({
        type: 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'page_cursor?': 'string',
        'begin?': 'string',
        'end?': 'string',
        'actor_id?': 'string',
        'actor_email?': 'string',
      }),
    )
    .output(LogsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

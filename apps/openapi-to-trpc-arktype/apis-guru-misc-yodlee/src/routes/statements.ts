import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StatementResponseSchema } from '../components'

const t = initTRPC.create()

export const statementsRouter = t.router({
  getStatements: t.procedure
    .input(
      type({
        'accountId?': 'string',
        'container?': 'string',
        'fromDate?': 'string',
        'isLatest?': 'string',
        'status?': 'string',
      }),
    )
    .output(StatementResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

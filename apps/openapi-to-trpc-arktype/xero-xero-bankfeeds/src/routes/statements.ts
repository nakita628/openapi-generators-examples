import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StatementSchema, StatementsSchema } from '../components'

const t = initTRPC.create()

export const StatementsRouter = t.router({
  getStatements: t.procedure
    .input(
      type({
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(StatementsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStatements: t.procedure
    .input(StatementsSchema)
    .output(StatementsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatementsStatementId: t.procedure
    .input(type({ statementId: 'string.uuid' }))
    .output(StatementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

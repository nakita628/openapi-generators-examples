import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BankStatementAccountingResponseSchema } from '../components'

const t = initTRPC.create()

export const BankStatementsPlusRouter = t.router({
  getBankStatementsPlusStatements: t.procedure
    .input(
      type({
        BankAccountID: 'string.uuid',
        FromDate: 'string',
        ToDate: 'string',
        'SummaryOnly?': 'boolean',
      }),
    )
    .output(BankStatementAccountingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

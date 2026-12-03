import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CashValidationResponseSchema } from '../components'

const t = initTRPC.create()

export const CashValidationRouter = t.router({
  getCashValidation: t.procedure
    .input(type({ 'balanceDate?': 'string', 'asAtSystemDate?': 'string', 'beginDate?': 'string' }))
    .output(type(CashValidationResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

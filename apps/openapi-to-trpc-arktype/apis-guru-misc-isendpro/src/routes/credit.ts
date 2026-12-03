import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CreditResponseSchema } from '../components'

const t = initTRPC.create()

export const creditRouter = t.router({
  getCredit: t.procedure
    .input(type({ keyid: 'string', credit: "'1' | '2'" }))
    .output(CreditResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

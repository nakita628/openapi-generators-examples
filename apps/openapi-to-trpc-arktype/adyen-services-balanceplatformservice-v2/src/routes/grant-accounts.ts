import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CapitalGrantAccountSchema } from '../components'

const t = initTRPC.create()

export const grantAccountsRouter = t.router({
  getGrantAccountsId: t.procedure
    .input(type({ id: 'string' }))
    .output(CapitalGrantAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

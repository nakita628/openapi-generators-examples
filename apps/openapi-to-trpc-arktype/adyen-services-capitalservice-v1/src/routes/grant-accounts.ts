import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GrantAccountSchema } from '../components'

const t = initTRPC.create()

export const grantAccountsRouter = t.router({
  getGrantAccountsId: t.procedure
    .input(type({ id: 'string' }))
    .output(GrantAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AccountNameSchema } from '../components'

const t = initTRPC.create()

export const authnOidcRouter = t.router({
  postAuthnOidcServiceIdAccountAuthenticate: t.procedure
    .input(type({ service_id: type('string').and(/^[^ :]+$/), account: AccountNameSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

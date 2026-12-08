import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AccountNameSchema } from '../components'

const t = initTRPC.create()

export const authnLdapRouter = t.router({
  getAuthnLdapServiceIdAccountLogin: t.procedure
    .input(type({ service_id: type('string').and(/^[^ :]+$/), account: AccountNameSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthnLdapServiceIdAccountLoginAuthenticate: t.procedure
    .input(
      type({
        service_id: type('string').and(/^[^ :]+$/),
        account: AccountNameSchema,
        login: Paths1authn1Account1Login1authenticatePostParameters1Schema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

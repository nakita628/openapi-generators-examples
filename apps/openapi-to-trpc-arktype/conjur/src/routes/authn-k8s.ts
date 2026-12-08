import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AccountNameSchema } from '../components'

const t = initTRPC.create()

export const authnK8sRouter = t.router({
  postAuthnK8sServiceIdInjectClientCert: t.procedure
    .input(type({ service_id: type('string').and(/^[^ :]+$/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthnK8sServiceIdAccountLoginAuthenticate: t.procedure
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

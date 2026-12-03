import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CredentialsSchema } from '../components'

const t = initTRPC.create()

export const authRouter = t.router({
  postAuthLogin: t.procedure.input(CredentialsSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteAuthLogoutToken: t.procedure.input(type({ token: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAuthTokenBasicuserinformation: t.procedure.input(type({ token: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

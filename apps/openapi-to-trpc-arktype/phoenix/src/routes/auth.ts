import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const authRouter = t.router({
  postAuthLogin: t.procedure.output(type('unknown')).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAuthLogout: t.procedure.output(type('unknown')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthRefresh: t.procedure.output(type('unknown')).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthPasswordResetEmail: t.procedure.output(type('unknown')).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthPasswordReset: t.procedure.output(type('unknown')).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthLdapLogin: t.procedure.output(type('unknown')).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

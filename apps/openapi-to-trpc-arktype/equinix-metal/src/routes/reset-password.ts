import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { NewPasswordSchema } from '../components'

const t = initTRPC.create()

export const resetPasswordRouter = t.router({
  postResetPassword: t.procedure.input(type({ email: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteResetPassword: t.procedure.output(NewPasswordSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

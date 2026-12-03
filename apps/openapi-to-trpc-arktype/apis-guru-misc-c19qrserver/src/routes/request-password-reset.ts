import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { RequestPasswordResetResponseSchema } from '../components'

const t = initTRPC.create()

export const requestPasswordResetRouter = t.router({
  postRequestPasswordReset: t.procedure
    .input(type({ 'email?': type('string').describe('The user whose password you want to reset') }))
    .output(RequestPasswordResetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

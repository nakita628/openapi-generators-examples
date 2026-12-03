import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OperationStatusSchema } from '../components'

const t = initTRPC.create()

export const resendEmailConfirmationRouter = t.router({
  postResendEmailConfirmation: t.procedure
    .output(type(OperationStatusSchema).and(type({ 'status?': "'success' | 'already_confirmed'" })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

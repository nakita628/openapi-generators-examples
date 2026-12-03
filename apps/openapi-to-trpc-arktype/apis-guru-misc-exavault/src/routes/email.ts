import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EmptyResponseSchema } from '../components'

const t = initTRPC.create()

export const emailRouter = t.router({
  postEmailReferral: t.procedure
    .input(type({ emails: 'string.email[]', message: 'string' }))
    .output(EmptyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmailWelcomeUsername: t.procedure
    .input(type({ username: 'string' }))
    .output(EmptyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

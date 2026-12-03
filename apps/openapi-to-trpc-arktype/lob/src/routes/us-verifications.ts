import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { UsVerificationSchema, UsVerificationsWritableSchema } from '../components'

const t = initTRPC.create()

export const usVerificationsRouter = t.router({
  postUsVerifications: t.procedure
    .input(type({ 'case?': "'upper' | 'proper'", body: UsVerificationsWritableSchema }))
    .output(UsVerificationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

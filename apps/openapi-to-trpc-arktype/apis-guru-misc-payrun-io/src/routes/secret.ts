import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ApplicationSecretSchema } from '../components'

const t = initTRPC.create()

export const SecretRouter = t.router({
  getSecretSecretId: t.procedure
    .input(type({ SecretId: 'string' }))
    .output(ApplicationSecretSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSecretSecretId: t.procedure
    .input(type({ SecretId: 'string' }))
    .output(ApplicationSecretSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecretSecretId: t.procedure.input(type({ SecretId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

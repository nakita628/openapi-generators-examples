import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AuthenticationOptionsSchema } from '../components'

const t = initTRPC.create()

export const authenticationOptionsRouter = t.router({
  getAuthenticationOptions: t.procedure
    .output(type(AuthenticationOptionsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthenticationOptions: t.procedure
    .input(AuthenticationOptionsSchema)
    .output(AuthenticationOptionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

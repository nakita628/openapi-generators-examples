import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AuthenticationTokenResponseSchema } from '../components'

const t = initTRPC.create()

export const authRouter = t.router({
  postAuth: t.procedure
    .input(type({ client_id: 'string', client_secret: 'string' }))
    .output(AuthenticationTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

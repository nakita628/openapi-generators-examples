import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetAuthorizationByUserResponseSchema } from '../components'

const t = initTRPC.create()

export const authorizationRouter = t.router({
  getAuthorizationUsers: t.procedure
    .input(type({ user_id: 'string[]' }))
    .output(GetAuthorizationByUserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

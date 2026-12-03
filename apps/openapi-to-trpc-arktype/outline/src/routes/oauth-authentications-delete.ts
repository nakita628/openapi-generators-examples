import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const oauthAuthenticationsDeleteRouter = t.router({
  postOauthAuthenticationsDelete: t.procedure
    .input(type({ oauthClientId: 'string.uuid', 'scope?': 'string[]' }))
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

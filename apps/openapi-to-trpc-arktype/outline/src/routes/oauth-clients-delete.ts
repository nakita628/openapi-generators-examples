import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const oauthClientsDeleteRouter = t.router({
  postOauthClientsDelete: t.procedure
    .input(type({ id: type('string.uuid').describe('Unique identifier for the OAuth client.') }))
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

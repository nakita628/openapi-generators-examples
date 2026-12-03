import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OAuthClientSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const oauthClientsRotateSecretRouter = t.router({
  postOauthClientsRotateSecret: t.procedure
    .input(type({ id: type('string.uuid').describe('Unique identifier for the OAuth client.') }))
    .output(type({ 'data?': OAuthClientSchema, 'policies?': type(PolicySchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

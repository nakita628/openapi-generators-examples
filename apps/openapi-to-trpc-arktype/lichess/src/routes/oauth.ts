import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const oauthRouter = t.router({
  getOauth: t.procedure
    .input(
      type({
        response_type: "'code'",
        client_id: 'string',
        redirect_uri: 'string',
        code_challenge_method: "'S256'",
        code_challenge: 'string',
        'scope?': 'string',
        'username?': 'string',
        'state?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

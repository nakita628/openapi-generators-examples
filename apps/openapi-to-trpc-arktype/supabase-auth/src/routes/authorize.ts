import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const authorizeRouter = t.router({
  getAuthorize: t.procedure
    .input(
      type({
        provider: type('string').and(/^[a-zA-Z0-9]+$/),
        scopes: type('string').and(/[^ ]+( +[^ ]+)*/),
        'invite_token?': 'string',
        'redirect_to?': 'string.url',
        'code_challenge_method?': "'plain' | 's256'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

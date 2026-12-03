import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SignedTokenRequestSchema, TokenDetailsSchema, TokenRequestSchema } from '../components'

const t = initTRPC.create()

export const keysRouter = t.router({
  postKeysKeyNameRequestToken: t.procedure
    .input(
      type({
        'format?': "'json' | 'jsonp' | 'msgpack' | 'html'",
        keyName: 'string',
        body: type(TokenRequestSchema).or(SignedTokenRequestSchema),
      }),
    )
    .output(TokenDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TokenSchema } from '../components'

const t = initTRPC.create()

export const tokensRouter = t.router({
  postTokensCreateUsingTempToken: t.procedure
    .output(type({ token: TokenSchema.describe('Resource object representing token\n') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTokensCreateForCard: t.procedure
    .output(type({ token: TokenSchema.describe('Resource object representing token\n') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTokensCbTokenId: t.procedure
    .input(type({ 'cb-token-id': 'string' }))
    .output(type({ token: TokenSchema.describe('Resource object representing token\n') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

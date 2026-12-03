import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { IblSchema } from '../components'

const t = initTRPC.create()

export const userRouter = t.router({
  getUserPurchases: t.procedure
    .input(type({ identity_cookie: 'number' }))
    .output(IblSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserRecommendations: t.procedure
    .input(type({ identity_cookie: 'number' }))
    .output(IblSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserWatching: t.procedure
    .input(type({ identity_cookie: 'number' }))
    .output(IblSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

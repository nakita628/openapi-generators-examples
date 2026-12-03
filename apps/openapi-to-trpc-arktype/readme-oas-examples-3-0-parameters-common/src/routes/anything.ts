import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const anythingRouter = t.router({
  getAnythingId: t.procedure.input(type({ id: 'number' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAnythingId: t.procedure
    .input(type({ id: 'number', 'limit?': 'number.integer >= 1 & number.integer <= 50' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnythingIdAction: t.procedure
    .input(type({ id: 'number', action: "'lists' | 'statistics'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnythingIdActionId: t.procedure
    .input(type({ id: 'number', action: "'lists' | 'statistics'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnythingIdOverride: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

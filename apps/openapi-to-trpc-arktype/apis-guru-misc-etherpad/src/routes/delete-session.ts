import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const deleteSessionRouter = t.router({
  getDeleteSession: t.procedure
    .input(type({ 'sessionID?': 'string' }))
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeleteSession: t.procedure
    .input(type({ 'sessionID?': 'string' }))
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

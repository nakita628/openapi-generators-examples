import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const setTextRouter = t.router({
  getSetText: t.procedure
    .input(type({ 'padID?': 'string', 'text?': 'string' }))
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSetText: t.procedure
    .input(type({ 'padID?': 'string', 'text?': 'string' }))
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const deletePadRouter = t.router({
  getDeletePad: t.procedure
    .input(type({ 'padID?': 'string' }))
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeletePad: t.procedure
    .input(type({ 'padID?': 'string' }))
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

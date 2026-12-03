import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const appendTextRouter = t.router({
  getAppendText: t.procedure
    .input(type({ 'padID?': 'string', 'text?': 'string' }))
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppendText: t.procedure
    .input(type({ 'padID?': 'string', 'text?': 'string' }))
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

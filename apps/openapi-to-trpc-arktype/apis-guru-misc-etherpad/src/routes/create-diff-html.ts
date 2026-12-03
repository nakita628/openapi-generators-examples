import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const createDiffHTMLRouter = t.router({
  getCreateDiffHTML: t.procedure
    .input(type({ 'padID?': 'string', 'startRev?': 'string', 'endRev?': 'string' }))
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreateDiffHTML: t.procedure
    .input(type({ 'padID?': 'string', 'startRev?': 'string', 'endRev?': 'string' }))
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

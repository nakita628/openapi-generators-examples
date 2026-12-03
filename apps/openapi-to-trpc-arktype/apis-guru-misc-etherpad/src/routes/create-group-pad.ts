import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const createGroupPadRouter = t.router({
  getCreateGroupPad: t.procedure
    .input(type({ 'groupID?': 'string', 'padName?': 'string', 'text?': 'string' }))
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreateGroupPad: t.procedure
    .input(type({ 'groupID?': 'string', 'padName?': 'string', 'text?': 'string' }))
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

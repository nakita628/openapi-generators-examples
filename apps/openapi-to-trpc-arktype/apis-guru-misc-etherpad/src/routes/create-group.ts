import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const createGroupRouter = t.router({
  getCreateGroup: t.procedure
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({ 'groupID?': 'string' }),
        'message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreateGroup: t.procedure
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({ 'groupID?': 'string' }),
        'message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const createSessionRouter = t.router({
  getCreateSession: t.procedure
    .input(type({ 'groupID?': 'string', 'authorID?': 'string', 'validUntil?': 'string' }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({ 'sessionID?': 'string' }),
        'message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreateSession: t.procedure
    .input(type({ 'groupID?': 'string', 'authorID?': 'string', 'validUntil?': 'string' }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({ 'sessionID?': 'string' }),
        'message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

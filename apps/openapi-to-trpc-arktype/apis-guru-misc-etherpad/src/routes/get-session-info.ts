import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const getSessionInfoRouter = t.router({
  getGetSessionInfo: t.procedure
    .input(type({ 'sessionID?': 'string' }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({
          'info?': type({
            'authorID?': 'string',
            'groupID?': 'string',
            'id?': 'string',
            'validUntil?': 'number.integer',
          }),
        }),
        'message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGetSessionInfo: t.procedure
    .input(type({ 'sessionID?': 'string' }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({
          'info?': type({
            'authorID?': 'string',
            'groupID?': 'string',
            'id?': 'string',
            'validUntil?': 'number.integer',
          }),
        }),
        'message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

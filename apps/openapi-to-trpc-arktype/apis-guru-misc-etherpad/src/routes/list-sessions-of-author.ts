import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const listSessionsOfAuthorRouter = t.router({
  getListSessionsOfAuthor: t.procedure
    .input(type({ 'authorID?': 'string' }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({
          'sessions?': type(
            type({
              'authorID?': 'string',
              'groupID?': 'string',
              'id?': 'string',
              'validUntil?': 'number.integer',
            }),
          ).array(),
        }),
        'message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postListSessionsOfAuthor: t.procedure
    .input(type({ 'authorID?': 'string' }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({
          'sessions?': type(
            type({
              'authorID?': 'string',
              'groupID?': 'string',
              'id?': 'string',
              'validUntil?': 'number.integer',
            }),
          ).array(),
        }),
        'message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

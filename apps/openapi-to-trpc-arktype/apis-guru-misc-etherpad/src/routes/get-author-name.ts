import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const getAuthorNameRouter = t.router({
  getGetAuthorName: t.procedure
    .input(type({ 'authorID?': 'string' }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({
          'info?': type({
            'colorId?': 'string',
            'id?': 'string',
            'name?': 'string',
            'timestamp?': 'number.integer',
          }),
        }),
        'message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGetAuthorName: t.procedure
    .input(type({ 'authorID?': 'string' }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({
          'info?': type({
            'colorId?': 'string',
            'id?': 'string',
            'name?': 'string',
            'timestamp?': 'number.integer',
          }),
        }),
        'message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

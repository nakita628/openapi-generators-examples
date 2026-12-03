import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const getTextRouter = t.router({
  getGetText: t.procedure
    .input(type({ 'padID?': 'string', 'rev?': 'string' }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({ 'text?': 'string' }),
        'message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGetText: t.procedure
    .input(type({ 'padID?': 'string', 'rev?': 'string' }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({ 'text?': 'string' }),
        'message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

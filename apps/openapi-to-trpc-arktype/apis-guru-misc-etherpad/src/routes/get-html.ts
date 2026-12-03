import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const getHTMLRouter = t.router({
  getGetHTML: t.procedure
    .input(type({ 'padID?': 'string', 'rev?': 'string' }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({ 'html?': 'string' }),
        'message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGetHTML: t.procedure
    .input(type({ 'padID?': 'string', 'rev?': 'string' }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({ 'html?': 'string' }),
        'message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

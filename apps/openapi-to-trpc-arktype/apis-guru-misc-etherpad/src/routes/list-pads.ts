import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const listPadsRouter = t.router({
  getListPads: t.procedure
    .input(type({ 'groupID?': 'string' }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({ 'padIDs?': 'string[]' }),
        'message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postListPads: t.procedure
    .input(type({ 'groupID?': 'string' }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({ 'padIDs?': 'string[]' }),
        'message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

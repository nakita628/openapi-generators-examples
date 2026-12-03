import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const listAllPadsRouter = t.router({
  getListAllPads: t.procedure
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
  postListAllPads: t.procedure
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

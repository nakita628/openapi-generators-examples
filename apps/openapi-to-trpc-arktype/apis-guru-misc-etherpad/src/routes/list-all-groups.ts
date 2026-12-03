import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const listAllGroupsRouter = t.router({
  getListAllGroups: t.procedure
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({ 'groupIDs?': 'string[]' }),
        'message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postListAllGroups: t.procedure
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({ 'groupIDs?': 'string[]' }),
        'message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

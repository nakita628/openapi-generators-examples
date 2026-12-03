import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const collectionsRemoveGroupRouter = t.router({
  postCollectionsRemoveGroup: t.procedure
    .input(
      type({
        id: type('string.uuid').describe('Identifier for the collection'),
        groupId: 'string.uuid',
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

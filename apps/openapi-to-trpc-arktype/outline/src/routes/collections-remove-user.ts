import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const collectionsRemoveUserRouter = t.router({
  postCollectionsRemoveUser: t.procedure
    .input(
      type({
        id: type('string.uuid').describe('Identifier for the collection'),
        userId: type('string.uuid').describe(
          'Identifier for the user to remove from the collection',
        ),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

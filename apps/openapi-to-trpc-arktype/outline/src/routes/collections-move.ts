import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const collectionsMoveRouter = t.router({
  postCollectionsMove: t.procedure
    .input(
      type({
        id: type('string.uuid').describe('Unique identifier for the collection.'),
        index: type('string').describe(
          'The fractional index to move the collection to, used for ordering in the sidebar.',
        ),
      }),
    )
    .output(
      type({
        'success?': 'boolean',
        'data?': type({
          'index?': type('string').describe('The fractional index the collection was moved to.'),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

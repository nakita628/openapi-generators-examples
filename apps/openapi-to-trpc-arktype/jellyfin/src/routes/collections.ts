import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CollectionCreationResultSchema } from '../components'

const t = initTRPC.create()

export const CollectionsRouter = t.router({
  postCollections: t.procedure
    .input(
      type({
        'name?': 'string',
        'ids?': 'string[]',
        'parentId?': 'string.uuid',
        'isLocked?': 'boolean',
      }),
    )
    .output(CollectionCreationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionIdItems: t.procedure
    .input(type({ collectionId: 'string.uuid', ids: 'string.uuid[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionIdItems: t.procedure
    .input(type({ collectionId: 'string.uuid', ids: 'string.uuid[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

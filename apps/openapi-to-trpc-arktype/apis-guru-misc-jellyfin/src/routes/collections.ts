import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CollectionCreationResultSchema } from '../components'

const t = initTRPC.create()

export const CollectionsRouter = t.router({
  postCollections: t.procedure
    .input(
      type({
        'name?': type('string | null').describe('The name of the collection.'),
        'ids?': type('string[] | null').describe('Item Ids to add to the collection.'),
        'parentId?': type('string.uuid | null').describe(
          'Optional. Create the collection within a specific folder.',
        ),
        'isLocked?': type('boolean').describe('Whether or not to lock the new collection.'),
      }),
    )
    .output(CollectionCreationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionIdItems: t.procedure
    .input(
      type({
        collectionId: type('string.uuid').describe('The collection id.'),
        ids: type('string.uuid[]').describe('Item ids, comma delimited.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionIdItems: t.procedure
    .input(
      type({
        collectionId: type('string.uuid').describe('The collection id.'),
        ids: type('string.uuid[]').describe('Item ids, comma delimited.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

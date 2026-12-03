import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const collectionsRouter = t.router({
  getCollections: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCollections: t.procedure.input(type({})).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCollectionsCollectionId: t.procedure.input(type({ collection_id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteCollectionsCollectionId: t.procedure
    .input(type({ collection_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionIdCollectedMetadata: t.procedure
    .input(type({ collection_id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionIdCollectedMetadata: t.procedure
    .input(type({ collection_id: 'string', body: type({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionIdCollectedMetadataCgmId: t.procedure
    .input(type({ collection_id: 'string', cgm_id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionIdCollectedMetadataCgmId: t.procedure
    .input(type({ collection_id: 'string', cgm_id: 'string', body: type({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionIdCollectedMetadataCgmId: t.procedure
    .input(type({ collection_id: 'string', cgm_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionIdCollectedMetadataCgmIdRelationshipsSubjects: t.procedure
    .input(type({ collection_id: 'string', cgm_id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionIdCollectedMetadataCgmIdRelationshipsSubjects: t.procedure
    .input(type({ collection_id: 'string', cgm_id: 'string', body: type({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionIdCollectedMetadataCgmIdSubjects: t.procedure
    .input(type({ collection_id: 'string', cgm_id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionIdLinkedNodes: t.procedure
    .input(type({ collection_id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionIdLinkedNodesRelationships: t.procedure
    .input(type({ collection_id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionIdLinkedNodesRelationships: t.procedure
    .input(type({ collection_id: 'string', body: type({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionIdLinkedNodesRelationships: t.procedure
    .input(type({ collection_id: 'string', body: type({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionIdLinkedPreprints: t.procedure
    .input(type({ collection_id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionIdLinkedRegistrations: t.procedure
    .input(type({ collection_id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionIdLinkedRegistrationsRelationships: t.procedure
    .input(type({ collection_id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionIdLinkedRegistrationsRelationships: t.procedure
    .input(type({ collection_id: 'string', body: type({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionIdLinkedRegistrationsRelationships: t.procedure
    .input(type({ collection_id: 'string', body: type({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

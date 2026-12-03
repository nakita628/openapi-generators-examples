import { Hono } from 'hono'
import {
  getCollectionsIndexHandler,
  postCollectionsIndexHandler,
  getCollectionsCollectionIdIndexHandler,
  deleteCollectionsCollectionIdIndexHandler,
  getCollectionsCollectionIdCollectedMetadataIndexHandler,
  postCollectionsCollectionIdCollectedMetadataIndexHandler,
  getCollectionsCollectionIdCollectedMetadataCgmIdHandler,
  postCollectionsCollectionIdCollectedMetadataCgmIdHandler,
  deleteCollectionsCollectionIdCollectedMetadataCgmIdHandler,
  getCollectionsCollectionIdCollectedMetadataCgmIdRelationshipsSubjectsIndexHandler,
  postCollectionsCollectionIdCollectedMetadataCgmIdRelationshipsSubjectsIndexHandler,
  getCollectionsCollectionIdCollectedMetadataCgmIdSubjectsIndexHandler,
  getCollectionsCollectionIdLinkedNodesHandler,
  getCollectionsCollectionIdLinkedNodesRelationshipsIndexHandler,
  postCollectionsCollectionIdLinkedNodesRelationshipsIndexHandler,
  deleteCollectionsCollectionIdLinkedNodesRelationshipsIndexHandler,
  getCollectionsCollectionIdLinkedPreprintsIndexHandler,
  getCollectionsCollectionIdLinkedRegistrationsIndexHandler,
  getCollectionsCollectionIdLinkedRegistrationsRelationshipsIndexHandler,
  postCollectionsCollectionIdLinkedRegistrationsRelationshipsIndexHandler,
  deleteCollectionsCollectionIdLinkedRegistrationsRelationshipsIndexHandler,
} from '../routes'

export const collectionsHandler = new Hono()
  .get(
    '/collections/',
    getCollectionsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/collections/',
    postCollectionsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/collections/:collection_id/',
    getCollectionsCollectionIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/collections/:collection_id/',
    deleteCollectionsCollectionIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/collections/:collection_id/collected_metadata/',
    getCollectionsCollectionIdCollectedMetadataIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/collections/:collection_id/collected_metadata/',
    postCollectionsCollectionIdCollectedMetadataIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/collections/:collection_id/collected_metadata/:cgm_id',
    getCollectionsCollectionIdCollectedMetadataCgmIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/collections/:collection_id/collected_metadata/:cgm_id',
    postCollectionsCollectionIdCollectedMetadataCgmIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/collections/:collection_id/collected_metadata/:cgm_id',
    deleteCollectionsCollectionIdCollectedMetadataCgmIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/collections/:collection_id/collected_metadata/:cgm_id/relationships/subjects/',
    getCollectionsCollectionIdCollectedMetadataCgmIdRelationshipsSubjectsIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/collections/:collection_id/collected_metadata/:cgm_id/relationships/subjects/',
    postCollectionsCollectionIdCollectedMetadataCgmIdRelationshipsSubjectsIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/collections/:collection_id/collected_metadata/:cgm_id/subjects/',
    getCollectionsCollectionIdCollectedMetadataCgmIdSubjectsIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/collections/:collection_id/linked_nodes',
    getCollectionsCollectionIdLinkedNodesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/collections/:collection_id/linked_nodes/relationships/',
    getCollectionsCollectionIdLinkedNodesRelationshipsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/collections/:collection_id/linked_nodes/relationships/',
    postCollectionsCollectionIdLinkedNodesRelationshipsIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/collections/:collection_id/linked_nodes/relationships/',
    deleteCollectionsCollectionIdLinkedNodesRelationshipsIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/collections/:collection_id/linked_preprints/',
    getCollectionsCollectionIdLinkedPreprintsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/collections/:collection_id/linked_registrations/',
    getCollectionsCollectionIdLinkedRegistrationsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/collections/:collection_id/linked_registrations/relationships/',
    getCollectionsCollectionIdLinkedRegistrationsRelationshipsIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/collections/:collection_id/linked_registrations/relationships/',
    postCollectionsCollectionIdLinkedRegistrationsRelationshipsIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/collections/:collection_id/linked_registrations/relationships/',
    deleteCollectionsCollectionIdLinkedRegistrationsRelationshipsIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )

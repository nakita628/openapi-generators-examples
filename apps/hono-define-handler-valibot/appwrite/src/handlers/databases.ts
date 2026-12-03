import { Hono } from 'hono'
import {
  getDatabasesHandler,
  postDatabasesHandler,
  getDatabasesDatabaseIdHandler,
  putDatabasesDatabaseIdHandler,
  deleteDatabasesDatabaseIdHandler,
  getDatabasesDatabaseIdCollectionsHandler,
  postDatabasesDatabaseIdCollectionsHandler,
  getDatabasesDatabaseIdCollectionsCollectionIdHandler,
  putDatabasesDatabaseIdCollectionsCollectionIdHandler,
  deleteDatabasesDatabaseIdCollectionsCollectionIdHandler,
  getDatabasesDatabaseIdCollectionsCollectionIdAttributesHandler,
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesBooleanHandler,
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesBooleanKeyHandler,
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesDatetimeHandler,
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesDatetimeKeyHandler,
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesEmailHandler,
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesEmailKeyHandler,
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesEnumHandler,
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesEnumKeyHandler,
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesFloatHandler,
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesFloatKeyHandler,
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesIntegerHandler,
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesIntegerKeyHandler,
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesIpHandler,
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesIpKeyHandler,
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesRelationshipHandler,
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesStringHandler,
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesStringKeyHandler,
  postDatabasesDatabaseIdCollectionsCollectionIdAttributesUrlHandler,
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesUrlKeyHandler,
  getDatabasesDatabaseIdCollectionsCollectionIdAttributesKeyHandler,
  deleteDatabasesDatabaseIdCollectionsCollectionIdAttributesKeyHandler,
  patchDatabasesDatabaseIdCollectionsCollectionIdAttributesKeyRelationshipHandler,
  getDatabasesDatabaseIdCollectionsCollectionIdDocumentsHandler,
  putDatabasesDatabaseIdCollectionsCollectionIdDocumentsHandler,
  postDatabasesDatabaseIdCollectionsCollectionIdDocumentsHandler,
  deleteDatabasesDatabaseIdCollectionsCollectionIdDocumentsHandler,
  patchDatabasesDatabaseIdCollectionsCollectionIdDocumentsHandler,
  getDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdHandler,
  putDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdHandler,
  deleteDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdHandler,
  patchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdHandler,
  patchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdAttributeDecrementHandler,
  patchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdAttributeIncrementHandler,
  getDatabasesDatabaseIdCollectionsCollectionIdIndexesHandler,
  postDatabasesDatabaseIdCollectionsCollectionIdIndexesHandler,
  getDatabasesDatabaseIdCollectionsCollectionIdIndexesKeyHandler,
  deleteDatabasesDatabaseIdCollectionsCollectionIdIndexesKeyHandler,
} from '../routes'

export const databasesHandler = new Hono()
  .get(
    '/databases',
    getDatabasesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/databases',
    postDatabasesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/databases/:databaseId',
    getDatabasesDatabaseIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/databases/:databaseId',
    putDatabasesDatabaseIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/databases/:databaseId',
    deleteDatabasesDatabaseIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/databases/:databaseId/collections',
    getDatabasesDatabaseIdCollectionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/databases/:databaseId/collections',
    postDatabasesDatabaseIdCollectionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/databases/:databaseId/collections/:collectionId',
    getDatabasesDatabaseIdCollectionsCollectionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/databases/:databaseId/collections/:collectionId',
    putDatabasesDatabaseIdCollectionsCollectionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/databases/:databaseId/collections/:collectionId',
    deleteDatabasesDatabaseIdCollectionsCollectionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/databases/:databaseId/collections/:collectionId/attributes',
    getDatabasesDatabaseIdCollectionsCollectionIdAttributesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/boolean',
    postDatabasesDatabaseIdCollectionsCollectionIdAttributesBooleanHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/boolean/:key',
    patchDatabasesDatabaseIdCollectionsCollectionIdAttributesBooleanKeyHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/datetime',
    postDatabasesDatabaseIdCollectionsCollectionIdAttributesDatetimeHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/datetime/:key',
    patchDatabasesDatabaseIdCollectionsCollectionIdAttributesDatetimeKeyHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/email',
    postDatabasesDatabaseIdCollectionsCollectionIdAttributesEmailHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/email/:key',
    patchDatabasesDatabaseIdCollectionsCollectionIdAttributesEmailKeyHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/enum',
    postDatabasesDatabaseIdCollectionsCollectionIdAttributesEnumHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/enum/:key',
    patchDatabasesDatabaseIdCollectionsCollectionIdAttributesEnumKeyHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/float',
    postDatabasesDatabaseIdCollectionsCollectionIdAttributesFloatHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/float/:key',
    patchDatabasesDatabaseIdCollectionsCollectionIdAttributesFloatKeyHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/integer',
    postDatabasesDatabaseIdCollectionsCollectionIdAttributesIntegerHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/integer/:key',
    patchDatabasesDatabaseIdCollectionsCollectionIdAttributesIntegerKeyHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/ip',
    postDatabasesDatabaseIdCollectionsCollectionIdAttributesIpHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/ip/:key',
    patchDatabasesDatabaseIdCollectionsCollectionIdAttributesIpKeyHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/relationship',
    postDatabasesDatabaseIdCollectionsCollectionIdAttributesRelationshipHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/string',
    postDatabasesDatabaseIdCollectionsCollectionIdAttributesStringHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/string/:key',
    patchDatabasesDatabaseIdCollectionsCollectionIdAttributesStringKeyHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/attributes/url',
    postDatabasesDatabaseIdCollectionsCollectionIdAttributesUrlHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/url/:key',
    patchDatabasesDatabaseIdCollectionsCollectionIdAttributesUrlKeyHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/databases/:databaseId/collections/:collectionId/attributes/:key',
    getDatabasesDatabaseIdCollectionsCollectionIdAttributesKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/databases/:databaseId/collections/:collectionId/attributes/:key',
    deleteDatabasesDatabaseIdCollectionsCollectionIdAttributesKeyHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/attributes/:key/relationship',
    patchDatabasesDatabaseIdCollectionsCollectionIdAttributesKeyRelationshipHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/databases/:databaseId/collections/:collectionId/documents',
    getDatabasesDatabaseIdCollectionsCollectionIdDocumentsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/databases/:databaseId/collections/:collectionId/documents',
    putDatabasesDatabaseIdCollectionsCollectionIdDocumentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/documents',
    postDatabasesDatabaseIdCollectionsCollectionIdDocumentsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/databases/:databaseId/collections/:collectionId/documents',
    deleteDatabasesDatabaseIdCollectionsCollectionIdDocumentsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/documents',
    patchDatabasesDatabaseIdCollectionsCollectionIdDocumentsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/databases/:databaseId/collections/:collectionId/documents/:documentId',
    getDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/databases/:databaseId/collections/:collectionId/documents/:documentId',
    putDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/databases/:databaseId/collections/:collectionId/documents/:documentId',
    deleteDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/documents/:documentId',
    patchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/documents/:documentId/:attribute/decrement',
    patchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdAttributeDecrementHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/databases/:databaseId/collections/:collectionId/documents/:documentId/:attribute/increment',
    patchDatabasesDatabaseIdCollectionsCollectionIdDocumentsDocumentIdAttributeIncrementHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/databases/:databaseId/collections/:collectionId/indexes',
    getDatabasesDatabaseIdCollectionsCollectionIdIndexesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/databases/:databaseId/collections/:collectionId/indexes',
    postDatabasesDatabaseIdCollectionsCollectionIdIndexesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/databases/:databaseId/collections/:collectionId/indexes/:key',
    getDatabasesDatabaseIdCollectionsCollectionIdIndexesKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/databases/:databaseId/collections/:collectionId/indexes/:key',
    deleteDatabasesDatabaseIdCollectionsCollectionIdIndexesKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )

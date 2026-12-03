import { Hono } from 'hono'
import {
  getCollectionsHandler,
  postCollectionsHandler,
  getCollectionsCollectionNameHandler,
  deleteCollectionsCollectionNameHandler,
  patchCollectionsCollectionNameHandler,
  postCollectionsCollectionNameDocumentsHandler,
  deleteCollectionsCollectionNameDocumentsHandler,
  patchCollectionsCollectionNameDocumentsHandler,
  getCollectionsCollectionNameDocumentsSearchHandler,
  getCollectionsCollectionNameDocumentsExportHandler,
  postCollectionsCollectionNameDocumentsImportHandler,
  getCollectionsCollectionNameDocumentsDocumentIdHandler,
  deleteCollectionsCollectionNameDocumentsDocumentIdHandler,
  patchCollectionsCollectionNameDocumentsDocumentIdHandler,
} from '../routes'

export const collectionsHandler = new Hono()
  .get(
    '/collections',
    getCollectionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/collections',
    postCollectionsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/collections/:collectionName',
    getCollectionsCollectionNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/collections/:collectionName',
    deleteCollectionsCollectionNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/collections/:collectionName',
    patchCollectionsCollectionNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/collections/:collectionName/documents',
    postCollectionsCollectionNameDocumentsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/collections/:collectionName/documents',
    deleteCollectionsCollectionNameDocumentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/collections/:collectionName/documents',
    patchCollectionsCollectionNameDocumentsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/collections/:collectionName/documents/search',
    getCollectionsCollectionNameDocumentsSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/collections/:collectionName/documents/export',
    getCollectionsCollectionNameDocumentsExportHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/collections/:collectionName/documents/import',
    postCollectionsCollectionNameDocumentsImportHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/collections/:collectionName/documents/:documentId',
    getCollectionsCollectionNameDocumentsDocumentIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/collections/:collectionName/documents/:documentId',
    deleteCollectionsCollectionNameDocumentsDocumentIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/collections/:collectionName/documents/:documentId',
    patchCollectionsCollectionNameDocumentsDocumentIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )

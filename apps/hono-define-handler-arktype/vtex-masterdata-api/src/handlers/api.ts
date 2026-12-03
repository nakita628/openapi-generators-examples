import { Hono } from 'hono'
import {
  getApiDataentitiesHandler,
  getApiDataentitiesAcronymHandler,
  putApiDataentitiesAcronymDocumentsHandler,
  postApiDataentitiesAcronymDocumentsHandler,
  patchApiDataentitiesAcronymDocumentsHandler,
  getApiDataentitiesAcronymDocumentsIdHandler,
  putApiDataentitiesAcronymDocumentsIdHandler,
  deleteApiDataentitiesAcronymDocumentsIdHandler,
  patchApiDataentitiesAcronymDocumentsIdHandler,
  postApiDataentitiesAcronymDocumentsIdClustersHandler,
  putApiDataentitiesAcronymDocumentsIdScoreHandler,
  putApiDataentitiesAcronymDocumentsIdScoreFieldNameHandler,
  deleteApiDataentitiesAcronymDocumentsIdScoreFieldNameHandler,
  getApiDataentitiesAcronymDocumentsIdVersionsHandler,
  getApiDataentitiesAcronymDocumentsIdVersionsVersionIdHandler,
  putApiDataentitiesAcronymDocumentsIdVersionsVersionIdHandler,
  postApiDataentitiesAcronymDocumentsIdFieldAttachmentsHandler,
  getApiDataentitiesAcronymDocumentsIdFieldAttachmentsFileNameHandler,
  getApiDataentitiesAcronymScrollHandler,
  getApiDataentitiesAcronymSearchHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/dataentities',
    getApiDataentitiesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/dataentities/:acronym',
    getApiDataentitiesAcronymHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/dataentities/:acronym/documents',
    putApiDataentitiesAcronymDocumentsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/dataentities/:acronym/documents',
    postApiDataentitiesAcronymDocumentsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/dataentities/:acronym/documents',
    patchApiDataentitiesAcronymDocumentsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/dataentities/:acronym/documents/:id',
    getApiDataentitiesAcronymDocumentsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/dataentities/:acronym/documents/:id',
    putApiDataentitiesAcronymDocumentsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/dataentities/:acronym/documents/:id',
    deleteApiDataentitiesAcronymDocumentsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/dataentities/:acronym/documents/:id',
    patchApiDataentitiesAcronymDocumentsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/dataentities/:acronym/documents/:id/clusters',
    postApiDataentitiesAcronymDocumentsIdClustersHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/dataentities/:acronym/documents/:id/score',
    putApiDataentitiesAcronymDocumentsIdScoreHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/dataentities/:acronym/documents/:id/score/:field-name',
    putApiDataentitiesAcronymDocumentsIdScoreFieldNameHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/dataentities/:acronym/documents/:id/score/:field-name',
    deleteApiDataentitiesAcronymDocumentsIdScoreFieldNameHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/dataentities/:acronym/documents/:id/versions',
    getApiDataentitiesAcronymDocumentsIdVersionsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/dataentities/:acronym/documents/:id/versions/:versionId',
    getApiDataentitiesAcronymDocumentsIdVersionsVersionIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/api/dataentities/:acronym/documents/:id/versions/:versionId',
    putApiDataentitiesAcronymDocumentsIdVersionsVersionIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/dataentities/:acronym/documents/:id/:field/attachments',
    postApiDataentitiesAcronymDocumentsIdFieldAttachmentsHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/dataentities/:acronym/documents/:id/:field/attachments/:file-name',
    getApiDataentitiesAcronymDocumentsIdFieldAttachmentsFileNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/dataentities/:acronym/scroll',
    getApiDataentitiesAcronymScrollHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/dataentities/:acronym/search',
    getApiDataentitiesAcronymSearchHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )

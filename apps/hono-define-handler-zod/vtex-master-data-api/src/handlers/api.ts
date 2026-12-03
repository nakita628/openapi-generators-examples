import { Hono } from 'hono'
import {
  postApiDataentitiesAddressDocumentsHandler,
  deleteApiDataentitiesAddressDocumentsIdHandler,
  patchApiDataentitiesAddressDocumentsIdHandler,
  postApiDataentitiesClientDocumentsHandler,
  deleteApiDataentitiesClientDocumentsIdHandler,
  patchApiDataentitiesClientDocumentsIdHandler,
  postApiDataentitiesDataEntityNameDocumentsHandler,
  patchApiDataentitiesDataEntityNameDocumentsHandler,
  getApiDataentitiesDataEntityNameDocumentsIdHandler,
  putApiDataentitiesDataEntityNameDocumentsIdHandler,
  deleteApiDataentitiesDataEntityNameDocumentsIdHandler,
  patchApiDataentitiesDataEntityNameDocumentsIdHandler,
  postApiDataentitiesDataEntityNameDocumentsIdClustersHandler,
  getApiDataentitiesDataEntityNameDocumentsIdVersionsHandler,
  getApiDataentitiesDataEntityNameDocumentsIdVersionsVersionIdHandler,
  putApiDataentitiesDataEntityNameDocumentsIdVersionsVersionIdHandler,
  getApiDataentitiesDataEntityNameIndicesHandler,
  putApiDataentitiesDataEntityNameIndicesHandler,
  getApiDataentitiesDataEntityNameIndicesIndexNameHandler,
  deleteApiDataentitiesDataEntityNameIndicesIndexNameHandler,
  getApiDataentitiesDataEntityNameSchemasHandler,
  getApiDataentitiesDataEntityNameSchemasSchemaNameHandler,
  putApiDataentitiesDataEntityNameSchemasSchemaNameHandler,
  deleteApiDataentitiesDataEntityNameSchemasSchemaNameHandler,
  getApiDataentitiesDataEntityNameScrollHandler,
  getApiDataentitiesDataEntityNameSearchHandler,
} from '../routes'

export const apiHandler = new Hono()
  .post(
    '/api/dataentities/Address/documents',
    postApiDataentitiesAddressDocumentsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/dataentities/Address/documents/:id',
    deleteApiDataentitiesAddressDocumentsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/dataentities/Address/documents/:id',
    patchApiDataentitiesAddressDocumentsIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/dataentities/Client/documents',
    postApiDataentitiesClientDocumentsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/dataentities/Client/documents/:id',
    deleteApiDataentitiesClientDocumentsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/dataentities/Client/documents/:id',
    patchApiDataentitiesClientDocumentsIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/dataentities/:dataEntityName/documents',
    postApiDataentitiesDataEntityNameDocumentsHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/dataentities/:dataEntityName/documents',
    patchApiDataentitiesDataEntityNameDocumentsHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/dataentities/:dataEntityName/documents/:id',
    getApiDataentitiesDataEntityNameDocumentsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/dataentities/:dataEntityName/documents/:id',
    putApiDataentitiesDataEntityNameDocumentsIdHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/dataentities/:dataEntityName/documents/:id',
    deleteApiDataentitiesDataEntityNameDocumentsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/dataentities/:dataEntityName/documents/:id',
    patchApiDataentitiesDataEntityNameDocumentsIdHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/dataentities/:dataEntityName/documents/:id/clusters',
    postApiDataentitiesDataEntityNameDocumentsIdClustersHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/dataentities/:dataEntityName/documents/:id/versions',
    getApiDataentitiesDataEntityNameDocumentsIdVersionsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/dataentities/:dataEntityName/documents/:id/versions/:versionId',
    getApiDataentitiesDataEntityNameDocumentsIdVersionsVersionIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/api/dataentities/:dataEntityName/documents/:id/versions/:versionId',
    putApiDataentitiesDataEntityNameDocumentsIdVersionsVersionIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/dataentities/:dataEntityName/indices',
    getApiDataentitiesDataEntityNameIndicesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/dataentities/:dataEntityName/indices',
    putApiDataentitiesDataEntityNameIndicesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/dataentities/:dataEntityName/indices/:index_name',
    getApiDataentitiesDataEntityNameIndicesIndexNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/dataentities/:dataEntityName/indices/:index_name',
    deleteApiDataentitiesDataEntityNameIndicesIndexNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/dataentities/:dataEntityName/schemas',
    getApiDataentitiesDataEntityNameSchemasHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/dataentities/:dataEntityName/schemas/:schemaName',
    getApiDataentitiesDataEntityNameSchemasSchemaNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/dataentities/:dataEntityName/schemas/:schemaName',
    putApiDataentitiesDataEntityNameSchemasSchemaNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/dataentities/:dataEntityName/schemas/:schemaName',
    deleteApiDataentitiesDataEntityNameSchemasSchemaNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/dataentities/:dataEntityName/scroll',
    getApiDataentitiesDataEntityNameScrollHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/dataentities/:dataEntityName/search',
    getApiDataentitiesDataEntityNameSearchHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )

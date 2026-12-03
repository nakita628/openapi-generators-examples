import { Elysia, t } from 'elysia'
import {
  ErrorSchema,
  FilesSchema,
  FoldersSchema,
  QuerySchema,
  RolesSchema,
  UsersSchema,
} from '../../components/schemas'
import { UtilsModel } from './model'

export const utils = new Elysia()
  .model({
    Error: ErrorSchema,
    Files: FilesSchema,
    Folders: FoldersSchema,
    Query: QuerySchema,
    Roles: RolesSchema,
    Users: UsersSchema,
  })
  .post('/utils/sort/:collection', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UtilsModel.sortParams,
    body: UtilsModel.sortBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Utilities'],
      summary: 'Sort Items',
      description: 'Re-sort items in collection based on start and to value of item',
      operationId: 'sort',
    },
  })
  .post('/utils/import', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: UtilsModel.importBatchQuery,
    body: UtilsModel.importBatchBody,
    response: {
      200: UtilsModel.importBatchResponse200,
      400: UtilsModel.importBatchResponse400,
      401: UtilsModel.importBatchResponse401,
      403: UtilsModel.importBatchResponse403,
      422: UtilsModel.importBatchResponse422,
    },
    detail: {
      tags: ['Utilities'],
      summary: 'Import Multiple Collections',
      description:
        'Import flat data for multiple related collections in a single request. Relations are resolved from the schema so collections are imported in dependency order and primary keys (and the foreign keys referencing them) are remapped. The payload is uploaded as a JSON file (`multipart/form-data`).',
      operationId: 'importBatch',
    },
  })
  .post('/utils/import/:collection', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UtilsModel.importModuleParams,
    query: UtilsModel.importModuleQuery,
    body: UtilsModel.importModuleBody,
    response: { 200: t.Void(), 413: t.Void() },
    detail: {
      tags: ['Utilities'],
      summary: 'Import Items',
      description: 'Import multiple records from a JSON or CSV file into a collection.',
      operationId: 'import',
    },
  })
  .post('/utils/export/:collection', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UtilsModel.exportModuleParams,
    body: UtilsModel.exportModuleBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Utilities'],
      summary: 'Export Items',
      description: 'Export a larger data set to a file in the File Library',
      operationId: 'export',
    },
  })
  .post('/utils/cache/clear', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Utilities'],
      summary: 'Clear Cache',
      description: 'Resets both the data and schema cache of Directus.',
      operationId: 'clear-cache',
    },
  })
  .get('/utils/random/string', ({ query }) => { throw new Error('Not implemented') }, {
    query: UtilsModel.randomQuery,
    response: { 200: UtilsModel.randomResponse200 },
    detail: {
      tags: ['Utilities'],
      summary: 'Get a Random String',
      description: 'Returns a random string of given length.',
      operationId: 'random',
    },
  })

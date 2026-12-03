import { Elysia } from 'elysia'
import {
  CollectionInfoSchema,
  ErrorSchema,
  ImportErrorSchema,
  ImportErrorCollectionSchema,
} from '../../components/schemas'
import { ImporterrorsModel } from './model'

export const importerrors = new Elysia()
  .model({
    CollectionInfo: CollectionInfoSchema,
    Error: ErrorSchema,
    ImportError: ImportErrorSchema,
    ImportErrorCollection: ImportErrorCollectionSchema,
  })
  .get('/importErrors', ({ query }) => { throw new Error('Not implemented') }, {
    query: ImporterrorsModel.get_import_errorsQuery,
    response: { 200: 'ImportErrorCollection', 401: 'Error', 403: 'Error' },
    detail: {
      tags: ['ImportError'],
      summary: 'List import errors',
      operationId: 'get_import_errors',
    },
  })
  .get('/importErrors/:import_error_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ImporterrorsModel.get_import_errorParams,
    response: { 200: 'ImportError', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['ImportError'],
      summary: 'Get an import error',
      operationId: 'get_import_error',
    },
  })

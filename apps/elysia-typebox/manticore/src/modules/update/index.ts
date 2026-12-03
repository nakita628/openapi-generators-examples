import { Elysia } from 'elysia'
import {
  BoolFilterSchema,
  DocumentIdSchema,
  ErrorResponseSchema,
  FulltextFilterSchema,
  GeoDistanceSchema,
  QueryFilterSchema,
  ReplaceDocumentRequestSchema,
  ResponseErrorSchema,
  ResponseErrorDetailsSchema,
  ResponseErrorTextSchema,
  UpdateDocumentRequestSchema,
  UpdateResponseSchema,
} from '../../components/schemas'
import { UpdateModel } from './model'

export const update = new Elysia()
  .model({
    BoolFilter: BoolFilterSchema,
    DocumentId: DocumentIdSchema,
    ErrorResponse: ErrorResponseSchema,
    FulltextFilter: FulltextFilterSchema,
    GeoDistance: GeoDistanceSchema,
    QueryFilter: QueryFilterSchema,
    ReplaceDocumentRequest: ReplaceDocumentRequestSchema,
    ResponseError: ResponseErrorSchema,
    ResponseErrorDetails: ResponseErrorDetailsSchema,
    ResponseErrorText: ResponseErrorTextSchema,
    UpdateDocumentRequest: UpdateDocumentRequestSchema,
    UpdateResponse: UpdateResponseSchema,
  })
  .post('/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateDocumentRequest',
    response: { 200: 'UpdateResponse', default: 'ErrorResponse' },
    detail: {
      tags: ['Index'],
      summary: 'Update a document in a table',
      description:
        "Update one or several documents.\nThe update can be made by passing the id or by using a match query in case multiple documents can be updated.  For example update a document using document id:\n\n  ```\n  {'table':'movies','doc':{'rating':9.49},'id':100}\n  ```\n\nAnd update by using a match query:\n\n  ```\n  {\n    'table':'movies',\n    'doc':{'rating':9.49},\n    'query':\n    {\n      'bool':\n      {\n        'must':\n        [\n          {'query_string':'new movie'}\n        ]\n      }\n    }\n  }\n  ``` \n\nThe match query has same syntax as for searching.\nResponds with an object that tells how many documents where updated in format: \n\n  ```\n  {'table':'products','updated':1}\n  ```\n",
      operationId: 'update',
    },
  })
  .post('/:table/_update/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UpdateModel.partial_replaceParams,
    body: 'ReplaceDocumentRequest',
    response: { 200: 'UpdateResponse', default: 'ErrorResponse' },
    detail: {
      tags: ['Index'],
      summary: 'Partially replaces a document in a table',
      description:
        "Partially replaces a document with given id in a table\nResponds with an object of the following format: \n\n  ```\n  {'table':'products','updated':1}\n  ```\n",
      operationId: 'partial_replace',
    },
  })

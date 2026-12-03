import { Elysia } from 'elysia'
import {
  DeleteDocumentRequestSchema,
  DeleteResponseSchema,
  DocumentIdSchema,
  ErrorResponseSchema,
  ResponseErrorSchema,
  ResponseErrorDetailsSchema,
  ResponseErrorTextSchema,
} from '../../components/schemas'
import { DeleteModel } from './model'

export const deleteModule = new Elysia()
  .model({
    DeleteDocumentRequest: DeleteDocumentRequestSchema,
    DeleteResponse: DeleteResponseSchema,
    DocumentId: DocumentIdSchema,
    ErrorResponse: ErrorResponseSchema,
    ResponseError: ResponseErrorSchema,
    ResponseErrorDetails: ResponseErrorDetailsSchema,
    ResponseErrorText: ResponseErrorTextSchema,
  })
  .post('/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DeleteDocumentRequest',
    response: { 200: 'DeleteResponse', default: 'ErrorResponse' },
    detail: {
      tags: ['Index'],
      summary: 'Delete a document in a table',
      description:
        "Delete one or several documents.\nThe method has 2 ways of deleting: either by id, in case only one document is deleted or by using a  match query, in which case multiple documents can be delete .\nExample of input to delete by id:\n\n  ```\n  {'table':'movies','id':100}\n  ```\n\nExample of input to delete using a query:\n\n  ```\n  {\n    'table':'movies',\n    'query':\n    {\n      'bool':\n      {\n        'must':\n        [\n          {'query_string':'new movie'}\n        ]\n      }\n    }\n  }\n  ```\n\nThe match query has same syntax as in for searching.\nResponds with an object telling how many documents got deleted: \n\n  ```\n  {'table':'products','updated':1}\n  ```\n",
      operationId: 'delete',
    },
  })

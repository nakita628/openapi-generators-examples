import { Elysia, t } from 'elysia'
import {
  AliasListResponseSchema,
  AliasStructSchema,
  ErrorSchema,
  ErrorResponseSchema,
  FieldErrorSchema,
  IdResponseSchema,
  MetaSchema,
  PaginationSchema,
} from '../../components/schemas'
import { AliasesModel } from './model'

export const aliases = new Elysia()
  .model({
    AliasListResponse: AliasListResponseSchema,
    AliasStruct: AliasStructSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    FieldError: FieldErrorSchema,
    IdResponse: IdResponseSchema,
    Meta: MetaSchema,
    Pagination: PaginationSchema,
  })
  .get('/aliases', ({ query }) => { throw new Error('Not implemented') }, {
    query: AliasesModel.aliasesListQuery,
    response: {
      200: 'AliasListResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: { tags: ['Aliases'], summary: 'List aliases', operationId: 'aliasesList' },
  })
  .post('/aliases', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AliasStruct',
    response: {
      201: 'IdResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: { tags: ['Aliases'], summary: 'Create alias (admin)', operationId: 'aliasesCreate' },
  })
  .put('/aliases/:aliasId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AliasesModel.aliasesUpdateParams,
    body: 'AliasStruct',
    response: {
      200: 'IdResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: { tags: ['Aliases'], summary: 'Update alias (admin)', operationId: 'aliasesUpdate' },
  })
  .delete('/aliases/:aliasId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AliasesModel.aliasesDeleteParams,
    response: {
      204: t.Void(),
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: { tags: ['Aliases'], summary: 'Delete alias (admin)', operationId: 'aliasesDelete' },
  })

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
import { IpaliasesModel } from './model'

export const ipaliases = new Elysia()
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
  .get('/ipaliases', ({ query }) => { throw new Error('Not implemented') }, {
    query: IpaliasesModel.ipaliasesListQuery,
    response: { 200: 'AliasListResponse', 401: 'ErrorResponse', 500: 'ErrorResponse' },
    detail: { tags: ['Aliases'], summary: 'List IP aliases', operationId: 'ipaliasesList' },
  })
  .post('/ipaliases', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AliasStruct',
    response: {
      201: 'IdResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Aliases'],
      summary: 'Create IP alias (admin)',
      operationId: 'ipaliasesCreate',
    },
  })
  .put('/ipaliases/:aliasId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IpaliasesModel.ipaliasesUpdateParams,
    body: 'AliasStruct',
    response: {
      200: 'IdResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Aliases'],
      summary: 'Update IP alias (admin)',
      operationId: 'ipaliasesUpdate',
    },
  })
  .delete('/ipaliases/:aliasId', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpaliasesModel.ipaliasesDeleteParams,
    response: {
      204: t.Void(),
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Aliases'],
      summary: 'Delete IP alias (admin)',
      operationId: 'ipaliasesDelete',
    },
  })

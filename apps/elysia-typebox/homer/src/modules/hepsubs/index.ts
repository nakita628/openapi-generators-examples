import { Elysia, t } from 'elysia'
import {
  ErrorSchema,
  ErrorResponseSchema,
  FieldErrorSchema,
  HepsubListResponseSchema,
  HepsubResponseSchema,
  HepsubSchemaSchema,
  IdResponseSchema,
  MetaSchema,
  PaginationSchema,
} from '../../components/schemas'
import { HepsubsModel } from './model'

export const hepsubs = new Elysia()
  .model({
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    FieldError: FieldErrorSchema,
    HepsubListResponse: HepsubListResponseSchema,
    HepsubResponse: HepsubResponseSchema,
    HepsubSchema: HepsubSchemaSchema,
    IdResponse: IdResponseSchema,
    Meta: MetaSchema,
    Pagination: PaginationSchema,
  })
  .get('/hepsubs', ({ query }) => { throw new Error('Not implemented') }, {
    query: HepsubsModel.hepsubsListQuery,
    response: {
      200: 'HepsubListResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: { tags: ['Hepsub'], summary: 'List HEP subscriptions', operationId: 'hepsubsList' },
  })
  .post('/hepsubs', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'HepsubSchema',
    response: {
      201: 'IdResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Hepsub'],
      summary: 'Create HEP subscription (admin)',
      operationId: 'hepsubsCreate',
    },
  })
  .get('/hepsubs/:hepsubId', ({ params }) => { throw new Error('Not implemented') }, {
    params: HepsubsModel.hepsubsGetParams,
    response: {
      200: 'HepsubResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: { tags: ['Hepsub'], summary: 'HEP subscription by ID', operationId: 'hepsubsGet' },
  })
  .put('/hepsubs/:hepsubId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: HepsubsModel.hepsubsUpdateParams,
    body: 'HepsubSchema',
    response: {
      200: 'IdResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Hepsub'],
      summary: 'Update HEP subscription (admin)',
      operationId: 'hepsubsUpdate',
    },
  })
  .delete('/hepsubs/:hepsubId', ({ params }) => { throw new Error('Not implemented') }, {
    params: HepsubsModel.hepsubsDeleteParams,
    response: {
      204: t.Void(),
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Hepsub'],
      summary: 'Delete HEP subscription (admin)',
      operationId: 'hepsubsDelete',
    },
  })

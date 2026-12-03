import { Elysia, t } from 'elysia'
import {
  ErrorSchema,
  ErrorResponseSchema,
  FieldErrorSchema,
  HepScriptSchema,
  HepScriptListResponseSchema,
  HepScriptResponseSchema,
  HepScriptUpsertSchema,
  IdResponseSchema,
  MetaSchema,
  PaginationSchema,
} from '../../components/schemas'
import { ScriptsModel } from './model'

export const scripts = new Elysia()
  .model({
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    FieldError: FieldErrorSchema,
    HepScript: HepScriptSchema,
    HepScriptListResponse: HepScriptListResponseSchema,
    HepScriptResponse: HepScriptResponseSchema,
    HepScriptUpsert: HepScriptUpsertSchema,
    IdResponse: IdResponseSchema,
    Meta: MetaSchema,
    Pagination: PaginationSchema,
  })
  .get('/scripts', ({ query }) => { throw new Error('Not implemented') }, {
    query: ScriptsModel.scriptsListQuery,
    response: { 200: 'HepScriptListResponse', 401: 'ErrorResponse', 500: 'ErrorResponse' },
    detail: { tags: ['Settings'], summary: 'List HEP scripts', operationId: 'scriptsList' },
  })
  .post('/scripts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'HepScriptUpsert',
    response: {
      201: 'IdResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Settings'],
      summary: 'Create HEP script (admin)',
      operationId: 'scriptsCreate',
    },
  })
  .get('/scripts/:scriptId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ScriptsModel.scriptsGetParams,
    response: {
      200: 'HepScriptResponse',
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: { tags: ['Settings'], summary: 'Get HEP script by ID', operationId: 'scriptsGet' },
  })
  .put('/scripts/:scriptId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ScriptsModel.scriptsUpdateParams,
    body: 'HepScriptUpsert',
    response: {
      200: 'IdResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Settings'],
      summary: 'Update HEP script (admin)',
      operationId: 'scriptsUpdate',
    },
  })
  .delete('/scripts/:scriptId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ScriptsModel.scriptsDeleteParams,
    response: {
      204: t.Void(),
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Settings'],
      summary: 'Delete HEP script (admin)',
      operationId: 'scriptsDelete',
    },
  })

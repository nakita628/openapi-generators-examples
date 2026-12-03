import { Elysia, t } from 'elysia'
import {
  ErrorSchema,
  ErrorResponseSchema,
  FieldErrorSchema,
  GlobalSettingSchema,
  GlobalSettingListResponseSchema,
  GlobalSettingResponseSchema,
  GlobalSettingUpsertSchema,
  IdResponseSchema,
  MetaSchema,
  PaginationSchema,
} from '../../components/schemas'
import { AdvancedModel } from './model'

export const advanced = new Elysia()
  .model({
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    FieldError: FieldErrorSchema,
    GlobalSetting: GlobalSettingSchema,
    GlobalSettingListResponse: GlobalSettingListResponseSchema,
    GlobalSettingResponse: GlobalSettingResponseSchema,
    GlobalSettingUpsert: GlobalSettingUpsertSchema,
    IdResponse: IdResponseSchema,
    Meta: MetaSchema,
    Pagination: PaginationSchema,
  })
  .get('/advanced', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdvancedModel.advancedListQuery,
    response: { 200: 'GlobalSettingListResponse', 401: 'ErrorResponse', 500: 'ErrorResponse' },
    detail: { tags: ['Settings'], summary: 'List global settings', operationId: 'advancedList' },
  })
  .post('/advanced', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GlobalSettingUpsert',
    response: {
      201: 'IdResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Settings'],
      summary: 'Create global setting (admin)',
      operationId: 'advancedCreate',
    },
  })
  .get('/advanced/:guid', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdvancedModel.advancedGetParams,
    response: {
      200: 'GlobalSettingResponse',
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Settings'],
      summary: 'Get global setting by GUID',
      operationId: 'advancedGet',
    },
  })
  .put('/advanced/:guid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdvancedModel.advancedUpdateParams,
    body: 'GlobalSettingUpsert',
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
      summary: 'Update global setting (admin)',
      operationId: 'advancedUpdate',
    },
  })
  .delete('/advanced/:guid', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdvancedModel.advancedDeleteParams,
    response: {
      204: t.Void(),
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Settings'],
      summary: 'Delete global setting (admin)',
      operationId: 'advancedDelete',
    },
  })

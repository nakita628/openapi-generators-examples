import { Elysia, t } from 'elysia'
import {
  ErrorSchema,
  ErrorResponseSchema,
  FieldErrorSchema,
  IdResponseSchema,
  MappingFieldsResponseSchema,
  MappingListResponseSchema,
  MappingResponseSchema,
  MappingSchemaSchema,
  MetaSchema,
  PaginationSchema,
  SmartSearchFieldSchema,
} from '../../components/schemas'
import { MappingsModel } from './model'

export const mappings = new Elysia()
  .model({
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    FieldError: FieldErrorSchema,
    IdResponse: IdResponseSchema,
    MappingFieldsResponse: MappingFieldsResponseSchema,
    MappingListResponse: MappingListResponseSchema,
    MappingResponse: MappingResponseSchema,
    MappingSchema: MappingSchemaSchema,
    Meta: MetaSchema,
    Pagination: PaginationSchema,
    SmartSearchField: SmartSearchFieldSchema,
  })
  .get('/mappings', ({ query }) => { throw new Error('Not implemented') }, {
    query: MappingsModel.mappingsListQuery,
    response: {
      200: 'MappingListResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: { tags: ['Mappings'], summary: 'List mappings', operationId: 'mappingsList' },
  })
  .post('/mappings', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MappingSchema',
    response: {
      201: 'IdResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Mappings'],
      summary: 'Create mapping (admin)',
      operationId: 'mappingsCreate',
    },
  })
  .get('/mappings/:mappingId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MappingsModel.mappingsGetParams,
    response: {
      200: 'MappingResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: { tags: ['Mappings'], summary: 'Mapping by ID', operationId: 'mappingsGet' },
  })
  .put('/mappings/:mappingId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MappingsModel.mappingsUpdateParams,
    body: 'MappingSchema',
    response: {
      200: 'IdResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Mappings'],
      summary: 'Update mapping (admin)',
      operationId: 'mappingsUpdate',
    },
  })
  .delete('/mappings/:mappingId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MappingsModel.mappingsDeleteParams,
    response: {
      204: t.Void(),
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Mappings'],
      summary: 'Delete mapping (admin)',
      operationId: 'mappingsDelete',
    },
  })
  .get('/mappings/fields', ({ query }) => { throw new Error('Not implemented') }, {
    query: MappingsModel.mappingsFieldsListQuery,
    response: {
      200: 'MappingFieldsResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Mappings'],
      summary: 'Mapping fields by profile',
      operationId: 'mappingsFieldsList',
    },
  })

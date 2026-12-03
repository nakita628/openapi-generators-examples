import { Elysia } from 'elysia'
import {
  ApiErrorBadRequestSchema,
  ApiErrorForbiddenSchema,
  ApiErrorNotFoundSchema,
  ApiErrorUnauthorizedSchema,
  ApiErrorUnprocessableEntitySchema,
  PaginationMetaSchema,
  UsageAttributionTypeSchema,
  UsageAttributionTypeBaseInputSchema,
  UsageAttributionTypeCreateInputSchema,
  UsageAttributionTypeObjectSchema,
  UsageAttributionTypeRoleEnumSchema,
  UsageAttributionTypeUpdateInputSchema,
  UsageAttributionTypesPaginatedSchema,
} from '../../components/schemas'
import { UsageAttributionTypesModel } from './model'

export const usageAttributionTypes = new Elysia()
  .model({
    ApiErrorBadRequest: ApiErrorBadRequestSchema,
    ApiErrorForbidden: ApiErrorForbiddenSchema,
    ApiErrorNotFound: ApiErrorNotFoundSchema,
    ApiErrorUnauthorized: ApiErrorUnauthorizedSchema,
    ApiErrorUnprocessableEntity: ApiErrorUnprocessableEntitySchema,
    PaginationMeta: PaginationMetaSchema,
    UsageAttributionType: UsageAttributionTypeSchema,
    UsageAttributionTypeBaseInput: UsageAttributionTypeBaseInputSchema,
    UsageAttributionTypeCreateInput: UsageAttributionTypeCreateInputSchema,
    UsageAttributionTypeObject: UsageAttributionTypeObjectSchema,
    UsageAttributionTypeRoleEnum: UsageAttributionTypeRoleEnumSchema,
    UsageAttributionTypeUpdateInput: UsageAttributionTypeUpdateInputSchema,
    UsageAttributionTypesPaginated: UsageAttributionTypesPaginatedSchema,
  })
  .get('/usage_attribution_types', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsageAttributionTypesModel.findAllUsageAttributionTypesQuery,
    response: {
      200: 'UsageAttributionTypesPaginated',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['usage_attribution_types'],
      summary: 'List all usage attribution types',
      description: 'This endpoint retrieves all the usage attribution types of the organization.',
      operationId: 'findAllUsageAttributionTypes',
    },
  })
  .post('/usage_attribution_types', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UsageAttributionTypeCreateInput',
    response: {
      200: 'UsageAttributionType',
      400: 'ApiErrorBadRequest',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['usage_attribution_types'],
      summary: 'Create a usage attribution type',
      description:
        'This endpoint creates a usage attribution type. A usage attribution type is a level of the account tree that usage can be attributed to, based on the keys of the event properties.',
      operationId: 'createUsageAttributionType',
    },
  })
  .get('/usage_attribution_types/:code', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsageAttributionTypesModel.findUsageAttributionTypeParams,
    response: {
      200: 'UsageAttributionType',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['usage_attribution_types'],
      summary: 'Retrieve a usage attribution type',
      description: 'This endpoint retrieves an existing usage attribution type by its code.',
      operationId: 'findUsageAttributionType',
    },
  })
  .put('/usage_attribution_types/:code', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsageAttributionTypesModel.updateUsageAttributionTypeParams,
    body: 'UsageAttributionTypeUpdateInput',
    response: {
      200: 'UsageAttributionType',
      400: 'ApiErrorBadRequest',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['usage_attribution_types'],
      summary: 'Update a usage attribution type',
      description:
        'This endpoint updates an existing usage attribution type. Only the fields present in the payload are updated. Once usage is attributed to the type, only its `name`, `description` and `attribution_keys` can be changed.',
      operationId: 'updateUsageAttributionType',
    },
  })
  .delete('/usage_attribution_types/:code', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsageAttributionTypesModel.destroyUsageAttributionTypeParams,
    response: {
      200: 'UsageAttributionType',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['usage_attribution_types'],
      summary: 'Delete a usage attribution type',
      description:
        'This endpoint deletes an existing usage attribution type, along with the attribution values recorded for it. Its children are kept.',
      operationId: 'destroyUsageAttributionType',
    },
  })

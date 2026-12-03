import { Elysia } from 'elysia'
import {
  ApiErrorBadRequestSchema,
  ApiErrorForbiddenSchema,
  ApiErrorNotFoundSchema,
  ApiErrorUnauthorizedSchema,
  ApiErrorUnprocessableEntitySchema,
  FeatureSchema,
  FeatureBaseInputSchema,
  FeatureCreateInputSchema,
  FeatureObjectSchema,
  FeaturePrivilegeObjectSchema,
  FeatureUpdateInputSchema,
  FeaturesPaginatedSchema,
  PaginationMetaSchema,
} from '../../components/schemas'
import { FeaturesModel } from './model'

export const features = new Elysia()
  .model({
    ApiErrorBadRequest: ApiErrorBadRequestSchema,
    ApiErrorForbidden: ApiErrorForbiddenSchema,
    ApiErrorNotFound: ApiErrorNotFoundSchema,
    ApiErrorUnauthorized: ApiErrorUnauthorizedSchema,
    ApiErrorUnprocessableEntity: ApiErrorUnprocessableEntitySchema,
    Feature: FeatureSchema,
    FeatureBaseInput: FeatureBaseInputSchema,
    FeatureCreateInput: FeatureCreateInputSchema,
    FeatureObject: FeatureObjectSchema,
    FeaturePrivilegeObject: FeaturePrivilegeObjectSchema,
    FeatureUpdateInput: FeatureUpdateInputSchema,
    FeaturesPaginated: FeaturesPaginatedSchema,
    PaginationMeta: PaginationMetaSchema,
  })
  .get('/features', ({ query }) => { throw new Error('Not implemented') }, {
    query: FeaturesModel.findAllFeaturesQuery,
    response: { 200: 'FeaturesPaginated', 401: 'ApiErrorUnauthorized', 403: 'ApiErrorForbidden' },
    detail: {
      tags: ['features'],
      summary: 'List all features',
      description:
        'This endpoint retrieves all existing features that represent entitlement components of your application.',
      operationId: 'findAllFeatures',
    },
  })
  .post('/features', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FeatureCreateInput',
    response: {
      200: 'Feature',
      400: 'ApiErrorBadRequest',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['features'],
      summary: 'Create a feature',
      description:
        'This endpoint creates a new feature representing an entitlement component of your application.',
      operationId: 'createFeature',
    },
  })
  .get('/features/:code', ({ params }) => { throw new Error('Not implemented') }, {
    params: FeaturesModel.findFeatureParams,
    response: {
      200: 'Feature',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['features'],
      summary: 'Retrieve a feature',
      description:
        'This endpoint retrieves an existing feature that represents an entitlement component of your application. The feature is identified by its unique code.',
      operationId: 'findFeature',
    },
  })
  .put('/features/:code', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: FeaturesModel.updateFeatureParams,
    body: 'FeatureUpdateInput',
    response: {
      200: 'Feature',
      400: 'ApiErrorBadRequest',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['features'],
      summary: 'Update a feature',
      description:
        'This endpoint updates an existing feature representing an entitlement component of your application. Only the fields present in the payload are updated. Privileges are matched by their code, an unknown code adds a new privilege and a known one updates its name and adds the select options of the payload to the existing ones. The value type of an existing privilege cannot be changed. Privileges left out of the payload are kept, use the delete privilege endpoint to remove one.',
      operationId: 'updateFeature',
    },
  })
  .delete('/features/:code', ({ params }) => { throw new Error('Not implemented') }, {
    params: FeaturesModel.destroyFeatureParams,
    response: {
      200: 'Feature',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['features'],
      summary: 'Delete a feature',
      description:
        'This endpoint deletes an existing feature representing an entitlement component of your application. Deleting a feature will remove it from all plans and subscriptions.',
      operationId: 'destroyFeature',
    },
  })
  .delete('/features/:code/privileges/:privilege_code', ({ params }) => { throw new Error('Not implemented') }, {
    params: FeaturesModel.deleteFeaturePrivilegeParams,
    response: {
      200: 'Feature',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['features'],
      summary: 'Delete a privilege',
      description:
        'This endpoint deletes a privilege from a feature. Deleting a privilege removes it from all plans and subscriptions.',
      operationId: 'deleteFeaturePrivilege',
    },
  })

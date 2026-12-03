import { Elysia } from 'elysia'
import {
  ApiErrorBadRequestSchema,
  ApiErrorForbiddenSchema,
  ApiErrorNotFoundSchema,
  ApiErrorUnauthorizedSchema,
  ApiErrorUnprocessableEntitySchema,
  PaginationMetaSchema,
  WebhookEndpointSchema,
  WebhookEndpointCreateInputSchema,
  WebhookEndpointObjectSchema,
  WebhookEndpointSigningKeyObjectSchema,
  WebhookEndpointUpdateInputSchema,
  WebhookEndpointsPaginatedSchema,
} from '../../components/schemas'
import { WebhookEndpointsModel } from './model'

export const webhookEndpoints = new Elysia()
  .model({
    ApiErrorBadRequest: ApiErrorBadRequestSchema,
    ApiErrorForbidden: ApiErrorForbiddenSchema,
    ApiErrorNotFound: ApiErrorNotFoundSchema,
    ApiErrorUnauthorized: ApiErrorUnauthorizedSchema,
    ApiErrorUnprocessableEntity: ApiErrorUnprocessableEntitySchema,
    PaginationMeta: PaginationMetaSchema,
    WebhookEndpoint: WebhookEndpointSchema,
    WebhookEndpointCreateInput: WebhookEndpointCreateInputSchema,
    WebhookEndpointObject: WebhookEndpointObjectSchema,
    WebhookEndpointSigningKeyObject: WebhookEndpointSigningKeyObjectSchema,
    WebhookEndpointUpdateInput: WebhookEndpointUpdateInputSchema,
    WebhookEndpointsPaginated: WebhookEndpointsPaginatedSchema,
  })
  .get('/webhook_endpoints', ({ query }) => { throw new Error('Not implemented') }, {
    query: WebhookEndpointsModel.findAllWebhookEndpointsQuery,
    response: {
      200: 'WebhookEndpointsPaginated',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
    },
    detail: {
      tags: ['webhook_endpoints'],
      summary: 'List all webhook endpoints',
      description:
        'This endpoint is used to list all webhook endpoints. The listed endpoints do not include their `signing_keys`.',
      operationId: 'findAllWebhookEndpoints',
    },
  })
  .post('/webhook_endpoints', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WebhookEndpointCreateInput',
    response: {
      200: 'WebhookEndpoint',
      400: 'ApiErrorBadRequest',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['webhook_endpoints'],
      summary: 'Create a webhook endpoint',
      description:
        "This endpoint is used to create a webhook endpoint. An organization can have at most 10 webhook endpoints. The response includes the endpoint's `signing_keys` when the API key has write access to webhook endpoints.",
      operationId: 'createWebhookEndpoint',
    },
  })
  .get('/webhook_endpoints/:lago_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebhookEndpointsModel.findWebhookEndpointParams,
    response: {
      200: 'WebhookEndpoint',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['webhook_endpoints'],
      summary: 'Retrieve a webhook endpoint',
      description:
        "This endpoint is used to retrieve an existing webhook endpoint. The response includes the endpoint's `signing_keys` when the API key has write access to webhook endpoints.",
      operationId: 'findWebhookEndpoint',
    },
  })
  .put('/webhook_endpoints/:lago_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WebhookEndpointsModel.updateWebhookEndpointParams,
    body: 'WebhookEndpointUpdateInput',
    response: {
      200: 'WebhookEndpoint',
      400: 'ApiErrorBadRequest',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['webhook_endpoints'],
      summary: 'Update a webhook endpoint',
      description:
        "This endpoint is used to update an existing webhook endpoint. The response includes the endpoint's `signing_keys` when the API key has write access to webhook endpoints.",
      operationId: 'updateWebhookEndpoint',
    },
  })
  .delete('/webhook_endpoints/:lago_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebhookEndpointsModel.destroyWebhookEndpointParams,
    response: {
      200: 'WebhookEndpoint',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['webhook_endpoints'],
      summary: 'Delete a webhook endpoint',
      description:
        'This endpoint is used to delete an existing webhook endpoint. The deleted endpoint does not include its `signing_keys`.',
      operationId: 'destroyWebhookEndpoint',
    },
  })

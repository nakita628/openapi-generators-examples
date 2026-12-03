import { Elysia } from 'elysia'
import {
  APIErrorSchema,
  ListPushProvidersResponseSchema,
  PushProviderSchema,
  PushProviderRequestSchema,
  ResponseSchema,
  UpsertPushProviderRequestSchema,
  UpsertPushProviderResponseSchema,
} from '../../components/schemas'
import { PushProvidersModel } from './model'

export const pushProviders = new Elysia()
  .model({
    APIError: APIErrorSchema,
    ListPushProvidersResponse: ListPushProvidersResponseSchema,
    PushProvider: PushProviderSchema,
    PushProviderRequest: PushProviderRequestSchema,
    Response: ResponseSchema,
    UpsertPushProviderRequest: UpsertPushProviderRequestSchema,
    UpsertPushProviderResponse: UpsertPushProviderResponseSchema,
  })
  .get('/push_providers', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ListPushProvidersResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Push', 'Settings'],
      summary: 'List push providers',
      description: 'List details of all push providers.',
      operationId: 'ListPushProviders',
    },
  })
  .post('/push_providers', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpsertPushProviderRequest',
    response: { 201: 'UpsertPushProviderResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Push', 'Settings'],
      summary: 'Upsert a push provider',
      description: 'Upsert a push provider for v2 with multi bundle/package support',
      operationId: 'UpsertPushProvider',
    },
  })
  .delete('/push_providers/:type/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: PushProvidersModel.DeletePushProviderParams,
    response: { 200: 'Response', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Push', 'Settings'],
      summary: 'Delete a push provider',
      description:
        "Delete a push provider from v2 with multi bundle/package support. v1 isn't supported in this endpoint",
      operationId: 'DeletePushProvider',
    },
  })

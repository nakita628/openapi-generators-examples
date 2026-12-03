import { Elysia } from 'elysia'
import {
  APIErrorResponseSchema,
  AuthAPIKeySchema,
  AuthAwsSignatureSchema,
  AuthBasicAuthSchema,
  AuthBearerTokenSchema,
  AuthCustomSignatureSchema,
  AuthHookdeckSignatureSchema,
  AuthOAuth2AuthorizationCodeSchema,
  AuthOAuth2ClientCredentialsSchema,
  DestinationSchema,
  DestinationAuthMethodApiKeyConfigSchema,
  DestinationAuthMethodAwsSignatureConfigSchema,
  DestinationAuthMethodBasicAuthConfigSchema,
  DestinationAuthMethodBearerTokenConfigSchema,
  DestinationAuthMethodConfigSchema,
  DestinationAuthMethodCustomSignatureConfigSchema,
  DestinationAuthMethodOAuth2AuthorizationCodeConfigSchema,
  DestinationAuthMethodOAuth2ClientCredentialsConfigSchema,
  DestinationAuthMethodSignatureConfigSchema,
  DestinationHTTPMethodSchema,
  DestinationPaginatedResultSchema,
  DestinationRateLimitPeriodSchema,
  OperatorsSchema,
  OrderByDirectionSchema,
  SeekPaginationSchema,
} from '../../components/schemas'
import { DestinationsModel } from './model'

export const destinations = new Elysia()
  .model({
    APIErrorResponse: APIErrorResponseSchema,
    AuthAPIKey: AuthAPIKeySchema,
    AuthAwsSignature: AuthAwsSignatureSchema,
    AuthBasicAuth: AuthBasicAuthSchema,
    AuthBearerToken: AuthBearerTokenSchema,
    AuthCustomSignature: AuthCustomSignatureSchema,
    AuthHookdeckSignature: AuthHookdeckSignatureSchema,
    AuthOAuth2AuthorizationCode: AuthOAuth2AuthorizationCodeSchema,
    AuthOAuth2ClientCredentials: AuthOAuth2ClientCredentialsSchema,
    Destination: DestinationSchema,
    DestinationAuthMethodApiKeyConfig: DestinationAuthMethodApiKeyConfigSchema,
    DestinationAuthMethodAwsSignatureConfig: DestinationAuthMethodAwsSignatureConfigSchema,
    DestinationAuthMethodBasicAuthConfig: DestinationAuthMethodBasicAuthConfigSchema,
    DestinationAuthMethodBearerTokenConfig: DestinationAuthMethodBearerTokenConfigSchema,
    DestinationAuthMethodConfig: DestinationAuthMethodConfigSchema,
    DestinationAuthMethodCustomSignatureConfig: DestinationAuthMethodCustomSignatureConfigSchema,
    DestinationAuthMethodOAuth2AuthorizationCodeConfig:
      DestinationAuthMethodOAuth2AuthorizationCodeConfigSchema,
    DestinationAuthMethodOAuth2ClientCredentialsConfig:
      DestinationAuthMethodOAuth2ClientCredentialsConfigSchema,
    DestinationAuthMethodSignatureConfig: DestinationAuthMethodSignatureConfigSchema,
    DestinationHTTPMethod: DestinationHTTPMethodSchema,
    DestinationPaginatedResult: DestinationPaginatedResultSchema,
    DestinationRateLimitPeriod: DestinationRateLimitPeriodSchema,
    Operators: OperatorsSchema,
    OrderByDirection: OrderByDirectionSchema,
    SeekPagination: SeekPaginationSchema,
  })
  .get('/destinations', ({ query }) => { throw new Error('Not implemented') }, {
    query: DestinationsModel.getDestinationsQuery,
    response: {
      200: 'DestinationPaginatedResult',
      400: 'APIErrorResponse',
      422: 'APIErrorResponse',
    },
    detail: { tags: ['Destinations'], summary: 'Get destinations', operationId: 'getDestinations' },
  })
  .put('/destinations', ({ body }) => { throw new Error('Not implemented') }, {
    body: DestinationsModel.upsertDestinationBody,
    response: { 200: 'Destination', 400: 'APIErrorResponse', 422: 'APIErrorResponse' },
    detail: {
      tags: ['Destinations'],
      summary: 'Update or create a destination',
      operationId: 'upsertDestination',
    },
  })
  .post('/destinations', ({ body }) => { throw new Error('Not implemented') }, {
    body: DestinationsModel.createDestinationBody,
    response: { 200: 'Destination', 400: 'APIErrorResponse', 422: 'APIErrorResponse' },
    detail: {
      tags: ['Destinations'],
      summary: 'Create a destination',
      operationId: 'createDestination',
    },
  })
  .get('/destinations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DestinationsModel.getDestinationParams,
    response: { 200: 'Destination', 404: 'APIErrorResponse', 410: 'APIErrorResponse' },
    detail: { tags: ['Destinations'], summary: 'Get a destination', operationId: 'getDestination' },
  })
  .put('/destinations/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DestinationsModel.updateDestinationParams,
    body: DestinationsModel.updateDestinationBody,
    response: {
      200: 'Destination',
      400: 'APIErrorResponse',
      404: 'APIErrorResponse',
      422: 'APIErrorResponse',
    },
    detail: {
      tags: ['Destinations'],
      summary: 'Update a destination',
      operationId: 'updateDestination',
    },
  })
  .delete('/destinations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DestinationsModel.deleteDestinationParams,
    response: { 200: DestinationsModel.deleteDestinationResponse200, 404: 'APIErrorResponse' },
    detail: {
      tags: ['Destinations'],
      summary: 'Delete a destination',
      operationId: 'deleteDestination',
    },
  })
  .put('/destinations/:id/disable', ({ params }) => { throw new Error('Not implemented') }, {
    params: DestinationsModel.disableDestinationParams,
    response: { 200: 'Destination', 404: 'APIErrorResponse' },
    detail: {
      tags: ['Destinations'],
      summary: 'Disable a destination',
      operationId: 'disableDestination',
    },
  })
  .put('/destinations/:id/archive', ({ params }) => { throw new Error('Not implemented') }, {
    params: DestinationsModel.disableDestination_archiveParams,
    response: { 200: 'Destination', 404: 'APIErrorResponse' },
    detail: {
      tags: ['Destinations'],
      summary: 'Disable a destination',
      operationId: 'disableDestination_archive',
    },
  })
  .put('/destinations/:id/enable', ({ params }) => { throw new Error('Not implemented') }, {
    params: DestinationsModel.enableDestinationParams,
    response: { 200: 'Destination', 404: 'APIErrorResponse' },
    detail: {
      tags: ['Destinations'],
      summary: 'Enable a destination',
      operationId: 'enableDestination',
    },
  })
  .put('/destinations/:id/unarchive', ({ params }) => { throw new Error('Not implemented') }, {
    params: DestinationsModel.enableDestination_unarchiveParams,
    response: { 200: 'Destination', 404: 'APIErrorResponse' },
    detail: {
      tags: ['Destinations'],
      summary: 'Enable a destination',
      operationId: 'enableDestination_unarchive',
    },
  })

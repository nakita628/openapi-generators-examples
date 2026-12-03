import { Elysia, t } from 'elysia'
import {
  AllowedOriginSchema,
  AllowedOriginsResponseSchema,
  ApiCredentialLinksSchema,
  CreateAllowedOriginRequestSchema,
  GenerateClientKeyResponseSchema,
  InvalidFieldSchema,
  JSONObjectSchema,
  LinksSchema,
  LinksElementSchema,
  MeApiCredentialSchema,
  RestServiceErrorSchema,
} from '../../components/schemas'
import { MeModel } from './model'

export const me = new Elysia()
  .model({
    AllowedOrigin: AllowedOriginSchema,
    AllowedOriginsResponse: AllowedOriginsResponseSchema,
    ApiCredentialLinks: ApiCredentialLinksSchema,
    CreateAllowedOriginRequest: CreateAllowedOriginRequestSchema,
    GenerateClientKeyResponse: GenerateClientKeyResponseSchema,
    InvalidField: InvalidFieldSchema,
    JSONObject: JSONObjectSchema,
    Links: LinksSchema,
    LinksElement: LinksElementSchema,
    MeApiCredential: MeApiCredentialSchema,
    RestServiceError: RestServiceErrorSchema,
  })
  .get('/me', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'MeApiCredential',
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['My API credential'],
      summary: 'Get API credential details',
      description:
        'Returns your [API credential](https://docs.adyen.com/development-resources/api-credentials) details based on the API Key you used in the request.\n\nYou can make this request with any of the Management API roles.',
      operationId: 'get-me',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .get('/me/allowedOrigins', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'AllowedOriginsResponse',
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['My API credential'],
      summary: 'Get allowed origins',
      description:
        'Returns the list of [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) of your [API credential](https://docs.adyen.com/development-resources/api-credentials) based on the API key you used in the request.\n\nYou can make this request with any of the Management API roles.',
      operationId: 'get-me-allowedOrigins',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .post('/me/allowedOrigins', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateAllowedOriginRequest',
    response: {
      200: 'AllowedOrigin',
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['My API credential'],
      summary: 'Add allowed origin',
      description:
        'Adds an allowed origin to the list of [allowed origins](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) of your API credential.\nThe API key from the request is used to identify the [API credential](https://docs.adyen.com/development-resources/api-credentials).\n\nYou can make this request with any of the Management API roles.',
      operationId: 'post-me-allowedOrigins',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .get('/me/allowedOrigins/:originId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeModel.getMeAllowedOriginsOriginIdParams,
    response: {
      200: 'AllowedOrigin',
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['My API credential'],
      summary: 'Get allowed origin details',
      description:
        'Returns the details of the [allowed origin](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) specified in the path.\nThe API key from the request is used to identify the [API credential](https://docs.adyen.com/development-resources/api-credentials).\n\nYou can make this request with any of the Management API roles.',
      operationId: 'get-me-allowedOrigins-originId',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .delete('/me/allowedOrigins/:originId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeModel.deleteMeAllowedOriginsOriginIdParams,
    response: {
      204: t.Void(),
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['My API credential'],
      summary: 'Remove allowed origin',
      description:
        'Removes the [allowed origin](https://docs.adyen.com/development-resources/client-side-authentication#allowed-origins) specified in the path.\nThe API key from the request is used to identify the [API credential](https://docs.adyen.com/development-resources/api-credentials).\n\nYou can make this request with any of the Management API roles.',
      operationId: 'delete-me-allowedOrigins-originId',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .post('/me/generateClientKey', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'GenerateClientKeyResponse',
      400: 'RestServiceError',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['My API credential'],
      summary: 'Generate a client key',
      description:
        'Generates a new [client key](https://docs.adyen.com/development-resources/client-side-authentication/) used to authenticate requests from your payment environment.\nYou can use the new client key a few minutes after generating it.\nThe old client key stops working 24 hours after generating a new one.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Management API—API credentials read and write',
      operationId: 'post-me-generateClientKey',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })

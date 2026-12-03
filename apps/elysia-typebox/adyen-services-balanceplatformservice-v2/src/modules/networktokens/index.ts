import { Elysia, t } from 'elysia'
import {
  DeviceInfoSchema,
  GetNetworkTokenResponseSchema,
  InvalidFieldSchema,
  JSONObjectSchema,
  NetworkTokenSchema,
  NetworkTokenRequestorSchema,
  PhoneInfoSchema,
  RestServiceErrorSchema,
  UpdateNetworkTokenRequestSchema,
} from '../../components/schemas'
import { NetworktokensModel } from './model'

export const networktokens = new Elysia()
  .model({
    DeviceInfo: DeviceInfoSchema,
    GetNetworkTokenResponse: GetNetworkTokenResponseSchema,
    InvalidField: InvalidFieldSchema,
    JSONObject: JSONObjectSchema,
    NetworkToken: NetworkTokenSchema,
    NetworkTokenRequestor: NetworkTokenRequestorSchema,
    PhoneInfo: PhoneInfoSchema,
    RestServiceError: RestServiceErrorSchema,
    UpdateNetworkTokenRequest: UpdateNetworkTokenRequestSchema,
  })
  .get('/networkTokens/:networkTokenId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NetworktokensModel.getNetworkTokensNetworkTokenIdParams,
    response: {
      200: 'GetNetworkTokenResponse',
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Network tokens'],
      summary: 'Get a network token',
      description: 'Returns the details of a network token.',
      operationId: 'get-networkTokens-networkTokenId',
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .patch('/networkTokens/:networkTokenId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: NetworktokensModel.patchNetworkTokensNetworkTokenIdParams,
    body: 'UpdateNetworkTokenRequest',
    response: {
      202: t.Void(),
      401: 'RestServiceError',
      403: 'RestServiceError',
      422: 'RestServiceError',
      500: 'RestServiceError',
    },
    detail: {
      tags: ['Network tokens'],
      summary: 'Update a network token',
      description: 'Updates the status of the network token.',
      operationId: 'patch-networkTokens-networkTokenId',
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })

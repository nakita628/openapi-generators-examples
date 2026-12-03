import { Elysia } from 'elysia'
import {
  APIClientIDSchema,
  APISecretSchema,
  NetworkStatusGetRequestSchema,
  NetworkStatusGetResponseSchema,
  NetworkStatusGetResponseLayerSchema,
  NetworkStatusGetResponseNetworkStatusSchema,
  NetworkStatusGetUserSchema,
  PlaidErrorSchema,
  PlaidErrorTypeSchema,
  RequestIDSchema,
} from '../../components/schemas'
import { NetworkModel } from './model'

export const network = new Elysia()
  .model({
    APIClientID: APIClientIDSchema,
    APISecret: APISecretSchema,
    NetworkStatusGetRequest: NetworkStatusGetRequestSchema,
    NetworkStatusGetResponse: NetworkStatusGetResponseSchema,
    NetworkStatusGetResponseLayer: NetworkStatusGetResponseLayerSchema,
    NetworkStatusGetResponseNetworkStatus: NetworkStatusGetResponseNetworkStatusSchema,
    NetworkStatusGetUser: NetworkStatusGetUserSchema,
    PlaidError: PlaidErrorSchema,
    PlaidErrorType: PlaidErrorTypeSchema,
    RequestID: RequestIDSchema,
  })
  .post('/network/status/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NetworkStatusGetRequest',
    response: { 200: 'NetworkStatusGetResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: "Check a user's Plaid Network status",
      description:
        'The `/network/status/get` endpoint can be used to check whether Plaid has a matching profile for the user.\nThis is useful for determining if a user is eligible for a streamlined experience, such as Layer. To access this endpoint, contact your Plaid account manager.\n\nNote: it is strongly recommended to check for Layer eligibility in the frontend. `/network/status/get` should only be used for checking Layer eligibility if a frontend check is not possible for your use case.\nFor instructions on performing a frontend eligibility check, see the [Layer documentation](https://plaid.com/docs/layer/#integration-overview).',
      operationId: 'networkStatusGet',
    },
  })

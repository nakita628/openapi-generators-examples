import { Elysia } from 'elysia'
import {
  APIClientIDSchema,
  APISecretSchema,
  NetworkStatusGetResponseNetworkStatusSchema,
  NetworkStatusGetUserSchema,
  PlaidErrorSchema,
  PlaidErrorTypeSchema,
  ProfileNetworkStatusGetRequestSchema,
  ProfileNetworkStatusGetResponseSchema,
  RequestIDSchema,
} from '../../components/schemas'
import { ProfileModel } from './model'

export const profile = new Elysia()
  .model({
    APIClientID: APIClientIDSchema,
    APISecret: APISecretSchema,
    NetworkStatusGetResponseNetworkStatus: NetworkStatusGetResponseNetworkStatusSchema,
    NetworkStatusGetUser: NetworkStatusGetUserSchema,
    PlaidError: PlaidErrorSchema,
    PlaidErrorType: PlaidErrorTypeSchema,
    ProfileNetworkStatusGetRequest: ProfileNetworkStatusGetRequestSchema,
    ProfileNetworkStatusGetResponse: ProfileNetworkStatusGetResponseSchema,
    RequestID: RequestIDSchema,
  })
  .post('/profile/network_status/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ProfileNetworkStatusGetRequest',
    response: { 200: 'ProfileNetworkStatusGetResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: "Check a user's Plaid Network status",
      description:
        'The `/profile/network_status/get` endpoint can be used to check whether Plaid has a matching profile for the user.',
      operationId: 'profileNetworkStatusGet',
    },
  })

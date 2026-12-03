import { Elysia } from 'elysia'
import {
  APIErrorSchema,
  GetCallTokenRequestSchema,
  GetCallTokenResponseSchema,
  PushNotificationSettingsRequestSchema,
  UserObjectRequestSchema,
} from '../../components/schemas'
import { CallsModel } from './model'

export const calls = new Elysia()
  .model({
    APIError: APIErrorSchema,
    GetCallTokenRequest: GetCallTokenRequestSchema,
    GetCallTokenResponse: GetCallTokenResponseSchema,
    PushNotificationSettingsRequest: PushNotificationSettingsRequestSchema,
    UserObjectRequest: UserObjectRequestSchema,
  })
  .post('/calls', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GetCallTokenRequest',
    response: { 201: 'GetCallTokenResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: [],
      summary: 'Get Call Token ()',
      description: 'Retrieves the token to join a call',
      operationId: 'GetCallToken__1',
    },
  })
  .post('/calls/:call_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CallsModel.GetCallToken_call_id_0Params,
    body: 'GetCallTokenRequest',
    response: { 201: 'GetCallTokenResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: [],
      summary: 'Get Call Token (call_id)',
      description: 'Retrieves the token to join a call',
      operationId: 'GetCallToken_call_id_0',
    },
  })

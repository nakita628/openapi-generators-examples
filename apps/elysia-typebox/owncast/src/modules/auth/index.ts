import { Elysia, t } from 'elysia'
import {
  BaseAPIResponseSchema,
  ErrorSchema,
  IndieAuthProfileSchema,
  IndieAuthResponseSchema,
  IndieAuthServerProfileSchema,
  IndieAuthServerProfileResponseSchema,
} from '../../components/schemas'
import { AuthModel } from './model'

export const auth = new Elysia()
  .model({
    BaseAPIResponse: BaseAPIResponseSchema,
    Error: ErrorSchema,
    IndieAuthProfile: IndieAuthProfileSchema,
    IndieAuthResponse: IndieAuthResponseSchema,
    IndieAuthServerProfile: IndieAuthServerProfileSchema,
    IndieAuthServerProfileResponse: IndieAuthServerProfileResponseSchema,
  })
  .post('/auth/indieauth', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AuthModel.StartIndieAuthFlowQuery,
    body: AuthModel.StartIndieAuthFlowBody,
    response: {
      200: AuthModel.StartIndieAuthFlowResponse200,
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Auth', 'Chat'],
      summary: 'Begins auth flow',
      operationId: 'StartIndieAuthFlow',
    },
  })
  .get('/auth/indieauth/callback', ({ query }) => { throw new Error('Not implemented') }, {
    query: AuthModel.HandleIndieAuthRedirectQuery,
    response: { 307: t.Void(), 400: 'BaseAPIResponse' },
    detail: {
      tags: ['Internal', 'Auth', 'Chat'],
      summary: 'Handle the redirect from an IndieAuth server to continue the auth flow',
      operationId: 'HandleIndieAuthRedirect',
    },
  })
  .get('/auth/provider/indieauth', ({ query }) => { throw new Error('Not implemented') }, {
    query: AuthModel.HandleIndieAuthEndpointGetQuery,
    response: { 200: 'IndieAuthResponse', 307: t.Void(), 400: 'BaseAPIResponse', 500: 'Error' },
    detail: {
      tags: ['Internal', 'Auth', 'Chat'],
      summary: 'Handles the IndieAuth auth endpoint',
      operationId: 'HandleIndieAuthEndpointGet',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/auth/provider/indieauth', ({ body }) => { throw new Error('Not implemented') }, {
    body: AuthModel.HandleIndieAuthEndpointPostBody,
    response: { 200: AuthModel.HandleIndieAuthEndpointPostResponse200, 400: 'BaseAPIResponse' },
    detail: {
      tags: ['Internal', 'Auth', 'Chat'],
      summary: 'Handles IndieAuth from form submission',
      operationId: 'HandleIndieAuthEndpointPost',
    },
  })
  .post('/auth/fediverse', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AuthModel.RegisterFediverseOTPRequestQuery,
    body: AuthModel.RegisterFediverseOTPRequestBody,
    response: { 200: 'BaseAPIResponse', 400: 'BaseAPIResponse', 401: t.Void() },
    detail: {
      tags: ['Internal', 'Auth', 'Chat'],
      summary: 'Register a Fediverse OTP request',
      operationId: 'RegisterFediverseOTPRequest',
    },
  })
  .post('/auth/fediverse/verify', ({ body }) => { throw new Error('Not implemented') }, {
    body: AuthModel.VerifyFediverseOTPRequestBody,
    response: { 200: 'BaseAPIResponse', 400: 'BaseAPIResponse' },
    detail: {
      tags: ['Internal', 'Auth', 'Chat'],
      summary: 'Verify Fediverse OTP code',
      operationId: 'VerifyFediverseOTPRequest',
    },
  })

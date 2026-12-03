import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  BaseAPIResponseSchema,
  IndieAuthResponseSchema,
  IndieAuthServerProfileResponseSchema,
  _400Response,
  _401Response,
  _500Response,
  DefaultResponse,
} from '../components'

export const authHandler = new Hono()
  .post(
    '/auth/indieauth',
    describeRoute({
      summary: 'Begins auth flow',
      operationId: 'StartIndieAuthFlow',
      tags: ['Internal', 'Auth', 'Chat'],
      responses: {
        '200': {
          description: 'Authentication redirect',
          content: {
            'application/json': { schema: resolver(type({ 'redirect?': 'string.url' })) },
          },
        },
        '400': _400Response,
        '401': _401Response,
        default: DefaultResponse,
      },
    }),
    validator('query', type({ accessToken: 'string' })),
    validator('json', type({ 'authHost?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/indieauth/callback',
    describeRoute({
      summary: 'Handle the redirect from an IndieAuth server to continue the auth flow',
      operationId: 'HandleIndieAuthRedirect',
      tags: ['Internal', 'Auth', 'Chat'],
      responses: { '307': { description: 'Redirected to home page' }, '400': _400Response },
    }),
    validator('query', type({ state: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/provider/indieauth',
    describeRoute({
      summary: 'Handles the IndieAuth auth endpoint',
      operationId: 'HandleIndieAuthEndpointGet',
      tags: ['Internal', 'Auth', 'Chat'],
      security: [{ BasicAuth: [] }],
      responses: {
        '200': {
          description: 'IndieAuth flow concluded',
          content: { 'application/json': { schema: resolver(IndieAuthResponseSchema) } },
        },
        '307': { description: 'Redirected to redirect URI' },
        '400': _400Response,
        '500': _500Response,
      },
    }),
    validator(
      'query',
      type({
        client_id: 'string',
        redirect_uri: 'string',
        code_challenge: 'string',
        state: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/provider/indieauth',
    describeRoute({
      summary: 'Handles IndieAuth from form submission',
      operationId: 'HandleIndieAuthEndpointPost',
      tags: ['Internal', 'Auth', 'Chat'],
      responses: {
        '200': {
          description: 'IndieAuth flow concluded',
          content: {
            'application/json': {
              schema: resolver(
                type(IndieAuthResponseSchema).or(IndieAuthServerProfileResponseSchema),
              ),
            },
          },
        },
        '400': _400Response,
      },
    }),
    validator(
      'form',
      type({
        'code?': 'string',
        'redirect_uri?': 'string',
        'client_id?': 'string',
        'codeVerifier?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/fediverse',
    describeRoute({
      summary: 'Register a Fediverse OTP request',
      operationId: 'RegisterFediverseOTPRequest',
      tags: ['Internal', 'Auth', 'Chat'],
      responses: {
        '200': {
          description: 'OTP sent',
          content: { 'application/json': { schema: resolver(BaseAPIResponseSchema) } },
        },
        '400': _400Response,
        '401': _401Response,
      },
    }),
    validator('query', type({ accessToken: 'string' })),
    validator('json', type({ 'account?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/fediverse/verify',
    describeRoute({
      summary: 'Verify Fediverse OTP code',
      operationId: 'VerifyFediverseOTPRequest',
      tags: ['Internal', 'Auth', 'Chat'],
      responses: {
        '200': {
          description: 'OTP Verified',
          content: { 'application/json': { schema: resolver(BaseAPIResponseSchema) } },
        },
        '400': _400Response,
      },
    }),
    validator('json', type({ 'code?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )

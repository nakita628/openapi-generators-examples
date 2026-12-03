import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
            'application/json': {
              schema: resolver(z.object({ redirect: z.url().exactOptional() })),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        default: DefaultResponse,
      },
    }),
    validator('query', z.object({ accessToken: z.string() })),
    validator('json', z.object({ authHost: z.string().exactOptional() })),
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
    validator('query', z.object({ state: z.string() })),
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
      z.object({
        client_id: z.string(),
        redirect_uri: z.string(),
        code_challenge: z.string(),
        state: z.string(),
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
                z.xor([IndieAuthResponseSchema, IndieAuthServerProfileResponseSchema]),
              ),
            },
          },
        },
        '400': _400Response,
      },
    }),
    validator(
      'form',
      z.object({
        code: z.string().exactOptional(),
        redirect_uri: z.string().exactOptional(),
        client_id: z.string().exactOptional(),
        codeVerifier: z.string().exactOptional(),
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
    validator('query', z.object({ accessToken: z.string() })),
    validator('json', z.object({ account: z.string().exactOptional() })),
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
    validator('json', z.object({ code: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BaseAPIResponseSchema,
  IndieAuthResponseSchema,
  IndieAuthServerProfileResponseSchema,
  _400Response,
  _401Response,
  _500Response,
  DefaultResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              schema: resolver(
                toStandardSchemaV1(Type.Object({ redirect: Type.Optional(Type.String()) })),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        default: DefaultResponse,
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ accessToken: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Object({ authHost: Type.Optional(Type.String()) }))),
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
    validator('query', toStandardSchemaV1(Type.Object({ state: Type.String() }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IndieAuthResponseSchema)) },
          },
        },
        '307': { description: 'Redirected to redirect URI' },
        '400': _400Response,
        '500': _500Response,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          client_id: Type.String(),
          redirect_uri: Type.String(),
          code_challenge: Type.String(),
          state: Type.String(),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Union([IndieAuthResponseSchema, IndieAuthServerProfileResponseSchema]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
      },
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          code: Type.Optional(Type.String()),
          redirect_uri: Type.Optional(Type.String()),
          client_id: Type.Optional(Type.String()),
          codeVerifier: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BaseAPIResponseSchema)) },
          },
        },
        '400': _400Response,
        '401': _401Response,
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ accessToken: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Object({ account: Type.Optional(Type.String()) }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BaseAPIResponseSchema)) },
          },
        },
        '400': _400Response,
      },
    }),
    validator('json', toStandardSchemaV1(Type.Object({ code: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )

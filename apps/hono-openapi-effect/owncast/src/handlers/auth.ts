import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    redirect: Schema.optionalKey(
                      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        default: DefaultResponse,
      },
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ accessToken: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ authHost: Schema.optionalKey(Schema.String) })),
    ),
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
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ state: Schema.String }))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IndieAuthResponseSchema)),
            },
          },
        },
        '307': { description: 'Redirected to redirect URI' },
        '400': _400Response,
        '500': _500Response,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_id: Schema.String,
          redirect_uri: Schema.String,
          code_challenge: Schema.String,
          state: Schema.String,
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
                Schema.toStandardSchemaV1(
                  Schema.Union([IndieAuthResponseSchema, IndieAuthServerProfileResponseSchema]),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.optionalKey(Schema.String),
          redirect_uri: Schema.optionalKey(Schema.String),
          client_id: Schema.optionalKey(Schema.String),
          codeVerifier: Schema.optionalKey(Schema.String),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
      },
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ accessToken: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.optionalKey(Schema.String) })),
    ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BaseAPIResponseSchema)),
            },
          },
        },
        '400': _400Response,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ code: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )

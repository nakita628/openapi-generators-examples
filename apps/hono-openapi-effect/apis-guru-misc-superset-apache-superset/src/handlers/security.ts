import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { _400Response, _401Response, _500Response } from '../components'

export const securityHandler = new Hono()
  .get(
    '/security/csrf_token/',
    describeRoute({
      description: 'Fetch the CSRF token',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ result: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
          description: 'Result contains the CSRF token',
        },
        '401': _401Response,
        '500': _500Response,
      },
      security: [{ jwt: [] }],
      tags: ['Security'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/security/login',
    describeRoute({
      description: 'Authenticate and get a JWT access and refresh token',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    access_token: Schema.optionalKey(Schema.String),
                    refresh_token: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
          description: 'Authentication Successful',
        },
        '400': _400Response,
        '401': _401Response,
        '500': _500Response,
      },
      tags: ['Security'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          password: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The password for authentication',
              jsonSchemaExamples: ['complex-password'],
            }),
          ),
          provider: Schema.optionalKey(
            Schema.Literals(['db', 'ldap']).annotate({
              description: 'Choose an authentication provider',
              jsonSchemaExamples: ['db'],
            }),
          ),
          refresh: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If true a refresh token is provided also',
              jsonSchemaExamples: [true],
            }),
          ),
          username: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The username for authentication',
              jsonSchemaExamples: ['admin'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/security/refresh',
    describeRoute({
      description: 'Use the refresh token to get a new JWT access token',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    access_token: Schema.optionalKey(
                      Schema.String.annotate({ description: 'A new refreshed access token' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Refresh Successful',
        },
        '401': _401Response,
        '500': _500Response,
      },
      security: [{ jwt_refresh: [] }],
      tags: ['Security'],
    }),
    (c) => { throw new Error('Not implemented') },
  )

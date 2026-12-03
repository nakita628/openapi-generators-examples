import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ChangePasswordSchemaSchema,
  EmailSchemaSchema,
  LoginSchemaSchema,
  TokenUserSchemaSchema,
  UserSchemaSchema,
  ValidatePasswordSchemaSchema,
} from '../components'

export const authHandler = new Hono()
  .post(
    '/auth/simple/login',
    describeRoute({
      tags: ['Auth'],
      summary: 'Log in',
      description: 'Logs in the user and creates an active session',
      operationId: 'login',
      responses: {
        '200': {
          description: 'userSchema',
          content: { 'application/json': { schema: resolver(UserSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'id?': type('string').describe('The ID of the error instance'),
                  'name?': type('string').describe('The name of the error kind'),
                  'message?': type('string').describe('A description of what went wrong.'),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('json', LoginSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/reset/validate',
    describeRoute({
      summary: 'Validates a token',
      description: 'If the token is valid returns the user that owns the token',
      tags: ['Auth'],
      operationId: 'validateToken',
      responses: {
        '200': {
          description: 'tokenUserSchema',
          content: { 'application/json': { schema: resolver(TokenUserSchemaSchema) } },
        },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'id?': type('string').describe('The ID of the error instance'),
                  'name?': type('string').describe('The name of the error kind'),
                  'message?': type('string').describe('A description of what went wrong.'),
                }),
              ),
            },
          },
        },
        '415': {
          description:
            'The operation does not support request payloads of the provided type. Please ensure that you\'re using one of the listed payload types and that you have specified the right content type in the "content-type" header.',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'id?': type('string').describe('The ID of the error instance'),
                  'name?': type('string').describe('The name of the error kind'),
                  'message?': type('string').describe('A description of what went wrong.'),
                }),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/reset/password',
    describeRoute({
      tags: ['Auth'],
      summary: 'Changes a user password',
      description:
        'Allows users with a valid reset token to reset their password without remembering their old password',
      operationId: 'changePassword',
      responses: {
        '200': { description: 'This response has no body.' },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'id?': type('string').describe('The ID of the error instance'),
                  'name?': type('string').describe('The name of the error kind'),
                  'message?': type('string').describe('A description of what went wrong.'),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'The provided user credentials are valid, but the user does not have the necessary permissions to perform this operation',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'id?': type('string').describe('The ID of the error instance'),
                  'name?': type('string').describe('The name of the error kind'),
                  'message?': type('string').describe('A description of what went wrong.'),
                }),
              ),
            },
          },
        },
        '415': {
          description:
            'The operation does not support request payloads of the provided type. Please ensure that you\'re using one of the listed payload types and that you have specified the right content type in the "content-type" header.',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'id?': type('string').describe('The ID of the error instance'),
                  'name?': type('string').describe('The name of the error kind'),
                  'message?': type('string').describe('A description of what went wrong.'),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('json', ChangePasswordSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/reset/validate-password',
    describeRoute({
      tags: ['Auth'],
      summary: 'Validates password',
      description:
        'Verifies that the password adheres to the [Unleash password guidelines](https://docs.getunleash.io/using-unleash/deploy/configuring-unleash#securing-unleash)',
      operationId: 'validatePassword',
      responses: {
        '200': { description: 'This response has no body.' },
        '400': {
          description: 'The request data does not match what we expect.',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'id?': type('string').describe('The ID of the error instance'),
                  'name?': type('string').describe('The name of the error kind'),
                  'message?': type('string').describe('A description of what went wrong.'),
                }),
              ),
            },
          },
        },
        '415': {
          description:
            'The operation does not support request payloads of the provided type. Please ensure that you\'re using one of the listed payload types and that you have specified the right content type in the "content-type" header.',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'id?': type('string').describe('The ID of the error instance'),
                  'name?': type('string').describe('The name of the error kind'),
                  'message?': type('string').describe('A description of what went wrong.'),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('json', ValidatePasswordSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/reset/password-email',
    describeRoute({
      tags: ['Auth'],
      summary: 'Reset password',
      description:
        'Requests a password reset email for the user. This email can be used to reset the password for a user that has forgotten their password',
      operationId: 'sendResetPasswordEmail',
      responses: {
        '200': { description: 'This response has no body.' },
        '401': {
          description:
            'Authorization information is missing or invalid. Provide a valid API token as the `authorization` header, e.g. `authorization:*.*.my-admin-token`.',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'id?': type('string').describe('The ID of the error instance'),
                  'name?': type('string').describe('The name of the error kind'),
                  'message?': type('string').describe('A description of what went wrong.'),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'The requested resource was not found.',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'id?': type('string').describe('The ID of the error instance'),
                  'name?': type('string').describe('The name of the error kind'),
                  'message?': type('string').describe('A description of what went wrong.'),
                }),
              ),
            },
          },
        },
        '415': {
          description:
            'The operation does not support request payloads of the provided type. Please ensure that you\'re using one of the listed payload types and that you have specified the right content type in the "content-type" header.',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'id?': type('string').describe('The ID of the error instance'),
                  'name?': type('string').describe('The name of the error kind'),
                  'message?': type('string').describe('A description of what went wrong.'),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('json', EmailSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ApiErrorSchema,
  CompleteUserRegistrationRequestSchema,
  PasswordResetRequestSchema,
  PasswordResetVerificationRequestSchema,
  RegistrationVerificationTokenPresentationSchema,
  SimpleMessageResponseSchema,
  UserRegistrationRequestSchema,
  UserRegistrationResponseSchema,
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

export const accountHandler = new Hono()
  .put(
    '/account/password',
    describeRoute({
      description: 'Setting a new password and verifying the request to set the password.',
      operationId: 'verifyPasswordReset',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SimpleMessageResponseSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(SimpleMessageResponseSchema)),
            },
          },
          description: 'OK',
        },
        '202': { description: 'Accepted' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Conflict',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      summary: 'Verify password reset',
      tags: ['Accounts'],
    }),
    validator('json', toStandardSchemaV1(PasswordResetVerificationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/password',
    describeRoute({
      description: 'Requesting a reset for a new password. ',
      operationId: 'requestPasswordReset',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SimpleMessageResponseSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(SimpleMessageResponseSchema)),
            },
          },
          description: 'OK',
        },
        '201': { description: 'Created' },
        '202': { description: 'Accepted' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Conflict',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      summary: 'Request password reset',
      tags: ['Accounts'],
    }),
    validator('json', toStandardSchemaV1(PasswordResetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/registration',
    describeRoute({
      description:
        'Completing a registration e.g. for invited users. Finish registration with a username and a password.',
      operationId: 'completeRegistration',
      responses: {
        '200': { description: 'OK' },
        '202': { description: 'Accepted' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Conflict',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      summary: 'Complete registration',
      tags: ['Accounts'],
    }),
    validator('json', toStandardSchemaV1(CompleteUserRegistrationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/registration',
    describeRoute({
      description: 'Registering a new user.',
      operationId: 'registerUser',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserRegistrationResponseSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(UserRegistrationResponseSchema)),
            },
          },
          description: 'OK',
        },
        '201': { description: 'Created' },
        '202': { description: 'Accepted' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Conflict',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      summary: 'Register user',
      tags: ['Accounts'],
    }),
    validator('json', toStandardSchemaV1(UserRegistrationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/verification',
    describeRoute({
      description: 'Verifies a new user registration.',
      operationId: 'verifyUserRegistration',
      responses: {
        '200': { description: 'OK' },
        '201': { description: 'Created' },
        '202': { description: 'Accepted' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Found',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Method not allowed',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Not Acceptable',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Conflict',
        },
        '415': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(ApiErrorSchema)) },
          },
          description: 'Internal Server Error',
        },
      },
      summary: 'Verify registration',
      tags: ['Accounts'],
    }),
    validator('json', toStandardSchemaV1(RegistrationVerificationTokenPresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )

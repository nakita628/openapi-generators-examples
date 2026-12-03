import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AuthTokenSchema,
  AuthTokenInputSchema,
  AuthTokenListSchema,
  ErrorSchema,
  RecoveryCodeListSchema,
  UserSchema,
  UserUpdateInputSchema,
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

export const userHandler = new Hono()
  .get(
    '/user',
    describeRoute({
      description: 'Returns the user object for the currently logged-in user.',
      operationId: 'findCurrentUser',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unauthorized',
        },
      },
      summary: 'Retrieve the current user',
      tags: ['Users'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include: Type.Optional(Type.Array(Type.String())),
          exclude: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user',
    describeRoute({
      description: 'Updates the currently logged-in user.',
      operationId: 'updateCurrentUser',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unauthorized',
        },
        '422': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unprocessable entity',
        },
      },
      summary: 'Update the current user',
      tags: ['Users'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include: Type.Optional(Type.Array(Type.String())),
          exclude: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UserUpdateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/api-keys',
    describeRoute({
      description: 'Returns all API keys for the current user.',
      operationId: 'findAPIKeys',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AuthTokenListSchema)) },
          },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'not found',
        },
      },
      summary: 'Retrieve all user API keys',
      tags: ['Authentication'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          search: Type.Optional(Type.String()),
          include: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/api-keys',
    describeRoute({
      description: 'Creates a API key for the current user.',
      operationId: 'createAPIKey',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AuthTokenSchema)) },
          },
          description: 'created',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'not found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unprocessable entity',
        },
      },
      summary: 'Create an API key',
      tags: ['Authentication'],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include: Type.Optional(Type.Array(Type.String())) })),
    ),
    validator('json', toStandardSchemaV1(AuthTokenInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/api-keys/:id',
    describeRoute({
      description: 'Deletes the current user API key.',
      operationId: 'deleteUserAPIKey',
      responses: {
        '204': { description: 'no content' },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'not found',
        },
      },
      summary: 'Delete the API key',
      tags: ['Authentication'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/otp/app',
    describeRoute({
      description: 'Enables two factor authentication using authenticator app.',
      operationId: 'enableTfaApp',
      responses: {
        '200': { description: 'ok' },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unauthorized',
        },
      },
      summary: 'Enable two factor auth using app',
      tags: ['TwoFactorAuth'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/otp/app',
    describeRoute({
      description: 'Disables two factor authentication.',
      operationId: 'disableTfaApp',
      responses: {
        '204': { description: 'no content' },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'not found',
        },
      },
      summary: 'Disable two factor authentication',
      tags: ['TwoFactorAuth'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/otp/recovery-codes',
    describeRoute({
      description: 'Returns my recovery codes.',
      operationId: 'findRecoveryCodes',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RecoveryCodeListSchema)) },
          },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'not found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unprocessable entity',
        },
      },
      summary: 'Retrieve my recovery codes',
      tags: ['OTPs'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/otp/recovery-codes',
    describeRoute({
      description: 'Generate a new set of recovery codes.',
      operationId: 'regenerateCodes',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RecoveryCodeListSchema)) },
          },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'not found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unprocessable entity',
        },
      },
      summary: 'Generate new recovery codes',
      tags: ['OTPs'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/otp/sms',
    describeRoute({
      description: 'Enables two factor authentication with sms.',
      operationId: 'enableTfaSms',
      responses: {
        '200': { description: 'ok' },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unauthorized',
        },
      },
      summary: 'Enable two factor auth using sms',
      tags: ['TwoFactorAuth'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/otp/sms',
    describeRoute({
      description: 'Disables two factor authentication.',
      operationId: 'disableTfaSms',
      responses: {
        '204': { description: 'no content' },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'not found',
        },
      },
      summary: 'Disable two factor authentication',
      tags: ['TwoFactorAuth'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/otp/sms/receive',
    describeRoute({
      description: "Sends an OTP to the user's mobile phone.",
      operationId: 'receiveCodes',
      responses: {
        '204': { description: 'no content' },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'bad request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unauthorized',
        },
        '422': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unprocessable entity',
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'internal server error',
        },
      },
      summary: 'Receive an OTP per sms',
      tags: ['OTPs'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/otp/verify/:otp',
    describeRoute({
      description:
        'It verifies the user once a valid OTP is provided. It gives back a session token, essentially logging in the user.',
      operationId: 'findEnsureOtp',
      responses: {
        '204': { description: 'no content' },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'bad request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unauthorized',
        },
      },
      summary: 'Verify user by providing an OTP',
      tags: ['OTPs'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ otp: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )

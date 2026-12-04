import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  UserSchema,
  ApiResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  InternalServerErrorResponse,
  DefaultResponseResponse,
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

export const usersHandler = new Hono()
  .get(
    '/users',
    describeRoute({
      tags: ['users'],
      summary: 'Get users',
      description:
        'Returns an array with one or more users. For security reasons hashed passwords are omitted in the response',
      operationId: 'get_users',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(UserSchema))) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order: Type.Optional(
            Type.Union([Type.Literal('ASC'), Type.Literal('DESC')], { examples: ['ASC'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users',
    describeRoute({
      tags: ['users'],
      summary: 'Add user',
      description:
        'Adds a new user.Recovery codes and TOTP configuration cannot be set using this API: each user must use the specific APIs',
      operationId: 'add_user',
      responses: {
        '201': {
          description: 'successful operation',
          headers: {
            Location: {
              schema: { type: 'string' },
              description: 'URI of the newly created object',
            },
          },
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          confidential_data: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:username',
    describeRoute({
      tags: ['users'],
      summary: 'Find users by username',
      description:
        'Returns the user with the given username if it exists. For security reasons the hashed password is omitted in the response',
      operationId: 'get_user_by_username',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          confidential_data: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:username',
    describeRoute({
      tags: ['users'],
      summary: 'Update user',
      description:
        'Updates an existing user and optionally disconnects it, if connected, to apply the new settings. The current password will be preserved if the password field is omitted in the request body. Recovery codes and TOTP configuration cannot be set/updated using this API: each user must use the specific APIs',
      operationId: 'update_user',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiResponseSchema)),
              example: { message: 'User updated' },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ disconnect: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)])) }),
      ),
    ),
    validator('json', toStandardSchemaV1(UserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:username',
    describeRoute({
      tags: ['users'],
      summary: 'Delete user',
      description: 'Deletes an existing user',
      operationId: 'delete_user',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiResponseSchema)),
              example: { message: 'User deleted' },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:username/2fa/disable',
    describeRoute({
      tags: ['users'],
      summary: 'Disable second factor authentication',
      description:
        'Disables second factor authentication for the given user. This API must be used if the user loses access to their second factor auth device and has no recovery codes',
      operationId: 'disable_user_2fa',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApiResponseSchema)),
              example: { message: '2FA disabled' },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:username/forgot-password',
    describeRoute({
      security: [],
      tags: ['users'],
      summary: 'Send a password reset code by email',
      description:
        'You must configure an SMTP server. SFTPGo will send a code via email to reset the password if the specified user exists, has a valid email address and does not have the "reset-password-disabled" restriction. Requests that do not meet these conditions are silently ignored (a success response will be returned) to avoid disclosing existing users',
      operationId: 'user_forgot_password',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:username/reset-password',
    describeRoute({
      security: [],
      tags: ['users'],
      summary: 'Reset the password',
      description: 'Set a new password using the code received via email',
      operationId: 'user_reset_password',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ code: Type.Optional(Type.String()), password: Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

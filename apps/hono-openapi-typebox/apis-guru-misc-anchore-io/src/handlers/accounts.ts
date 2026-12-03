import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AccessCredentialSchema,
  AccountSchema,
  AccountCreationRequestSchema,
  AccountListSchema,
  AccountStatusSchema,
  ApiErrorResponseSchema,
  CredentialListSchema,
  UserSchema,
  UserCreationRequestSchema,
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

export const accountsHandler = new Hono()
  .get(
    '/accounts',
    describeRoute({
      operationId: 'list_accounts',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AccountListSchema)) },
          },
          description: 'Accound summary listing',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorResponseSchema)) },
          },
          description: 'Internal error',
        },
      },
      summary: 'List user summaries. Only available to the system admin user.',
      tags: ['User Management'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          state: Type.Optional(
            Type.Union([
              Type.Literal('enabled'),
              Type.Literal('disabled'),
              Type.Literal('deleting'),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts',
    describeRoute({
      operationId: 'create_account',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AccountSchema)) } },
          description: 'Account Record',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorResponseSchema)) },
          },
          description: 'Conflicting user information. User already exists.',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorResponseSchema)) },
          },
          description: 'Internal error',
        },
      },
      summary: 'Create a new user. Only avaialble to admin user.',
      tags: ['User Management'],
    }),
    validator('json', toStandardSchemaV1(AccountCreationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountname',
    describeRoute({
      operationId: 'get_account',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AccountSchema)) } },
          description: 'Get user information',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorResponseSchema)) },
          },
          description: 'Internal error',
        },
      },
      summary:
        'Get info about an user. Only available to admin user. Uses the main user Id, not a username.',
      tags: ['User Management'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ accountname: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:accountname',
    describeRoute({
      operationId: 'delete_account',
      responses: {
        '204': { description: 'Successful deletion' },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorResponseSchema)) },
          },
          description: 'Internal error',
        },
      },
      summary:
        'Delete the specified account, only allowed if the account is in the disabled state. All users will be deleted along with the account and all resources will be garbage collected',
      tags: ['User Management'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ accountname: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:accountname/state',
    describeRoute({
      operationId: 'update_account_state',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AccountStatusSchema)) },
          },
          description: 'Updated state of the account',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorResponseSchema)) },
          },
          description: 'State requested is invalid based on current state of the account',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorResponseSchema)) },
          },
          description: 'Internal error',
        },
      },
      summary:
        'Update the state of an account to either enabled or disabled. For deletion use the DELETE route',
      tags: ['User Management'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ accountname: Type.String() }))),
    validator('json', toStandardSchemaV1(AccountStatusSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountname/users',
    describeRoute({
      operationId: 'list_users',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(UserSchema, { description: 'List of user credential records' }),
                ),
              ),
            },
          },
          description: 'User listing',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorResponseSchema)) },
          },
          description: 'Internal error',
        },
      },
      summary: 'List accounts for the user',
      tags: ['User Management'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ accountname: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountname/users',
    describeRoute({
      operationId: 'create_user',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
          description: 'Credential summary',
        },
      },
      summary: 'Create a new user',
      tags: ['User Management'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ accountname: Type.String() }))),
    validator('json', toStandardSchemaV1(UserCreationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountname/users/:username',
    describeRoute({
      operationId: 'get_account_user',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
          description: 'User record',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorResponseSchema)) },
          },
          description: 'Internal error',
        },
      },
      summary: 'Get a specific user in the specified account',
      tags: ['User Management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ accountname: Type.String(), username: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:accountname/users/:username',
    describeRoute({
      operationId: 'delete_user',
      responses: {
        '204': { description: 'Deleted credential' },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorResponseSchema)) },
          },
          description: 'Internal error',
        },
      },
      summary:
        'Delete a specific user credential by username of the credential. Cannot be the credential used to authenticate the request.',
      tags: ['User Management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ accountname: Type.String(), username: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountname/users/:username/credentials',
    describeRoute({
      operationId: 'list_user_credentials',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CredentialListSchema)) },
          },
          description: 'User credential listing',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorResponseSchema)) },
          },
          description: 'Internal error',
        },
      },
      summary: 'Get current credential summary',
      tags: ['User Management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ accountname: Type.String(), username: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountname/users/:username/credentials',
    describeRoute({
      operationId: 'create_user_credential',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
          description: 'Add a credential, overwritting if already exists',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorResponseSchema)) },
          },
          description: 'Internal error',
        },
      },
      summary: 'add/replace credential',
      tags: ['User Management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ accountname: Type.String(), username: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(AccessCredentialSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:accountname/users/:username/credentials',
    describeRoute({
      operationId: 'delete_user_credential',
      responses: {
        '204': { description: 'Successful deletion' },
        '400': {
          description: 'Conflict, cannot delete the credential used to authenticate this request',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorResponseSchema)) },
          },
          description: 'Internal error',
        },
      },
      summary: 'Delete a credential by type',
      tags: ['User Management'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ accountname: Type.String(), username: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ credential_type: Type.Literal('password') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )

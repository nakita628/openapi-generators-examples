import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ChangePasswordModelPostSchema,
  UserModelGetSchema,
  UserModelPatchSchema,
  UserModelPostSchema,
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
      description: 'Return the list of users\n\n**Permission required:** edit_users',
      operationId: 'get_users_resource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(UserModelGetSchema))),
            },
          },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Get all users',
      tags: ['users'],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users',
    describeRoute({
      description:
        'Create a new user with the provided attributes and roles\n\n**Permission required:** edit_users',
      operationId: 'post_users_resource',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserModelGetSchema)) },
          },
          description: 'Success',
        },
        '400': { description: 'Missing field' },
        '403': { description: 'Permission insufficient' },
        '404': { description: 'Not Found' },
        '406': { description: 'Role does not exist' },
      },
      summary: 'Create user',
      tags: ['users'],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(UserModelPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/me',
    describeRoute({
      description: 'Return user info of the authenticated used making the call',
      operationId: 'get_me',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserModelGetSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Return info on the current user',
      tags: ['users'],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/me/change_password',
    describeRoute({
      description: 'Update the current authenticated user password',
      operationId: 'post_change_password',
      responses: { '204': { description: 'Success' }, '403': { description: 'Password mismatch' } },
      summary: 'Change the current user password',
      tags: ['users'],
    }),
    validator('json', toStandardSchemaV1(ChangePasswordModelPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id',
    describeRoute({
      description: 'Return user attribute\n\n**Permission required:** edit_users',
      operationId: 'get_user_resource',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserModelGetSchema)) },
          },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
        '404': { description: 'User Not Found' },
      },
      summary: 'Get user',
      tags: ['users'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ user_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id',
    describeRoute({
      description:
        'Delete the given user.\n\n**WARNING** This will completely remove the user, this is not recoverable',
      operationId: 'delete_user_resource',
      responses: { '204': { description: 'Success' }, '404': { description: 'User Not Found' } },
      summary: 'Delete a user',
      tags: ['users'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ user_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:user_id',
    describeRoute({
      description:
        'Update the given user with the provided attributes\n\n**Permission required:** edit_users',
      operationId: 'patch_user_resource',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserModelGetSchema)) },
          },
          description: 'Success',
        },
        '400': { description: 'Missing fields' },
        '403': { description: 'Permission insufficient' },
        '404': { description: 'User Not Found' },
      },
      summary: 'Update user',
      tags: ['users'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ user_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(UserModelPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )

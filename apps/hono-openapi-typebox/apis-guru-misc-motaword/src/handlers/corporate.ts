import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CorporateAccountSchema,
  PermissionListSchema,
  UserSchema,
  UserGroupSchema,
  UserGroupListSchema,
  UserListSchema,
  UserUpdateContentSchema,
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

export const corporateHandler = new Hono()
  .get(
    '/corporate',
    describeRoute({
      description: 'View the details of the corporate account that your user account belongs to.',
      operationId: 'getCorporate',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CorporateAccountSchema)) },
          },
          description: 'Corporate account details',
        },
      },
      summary: 'View your corporate account',
      tags: ['Corporate'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/corporate/permissions',
    describeRoute({
      description:
        'View a list of available permissions for your corporate account. They are used when assigning permissions to your corporate users.',
      operationId: 'getAvailableCorporatePermissions',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PermissionListSchema)) },
          },
          description: 'List of permission strings',
        },
      },
      summary: 'View available permissions',
      tags: ['Corporate'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/corporate/user-groups',
    describeRoute({
      description:
        'View a list of user groups under my corporate account. User groups are a part of our RBAC implementation and can be used to configure complex permission scenarios.',
      operationId: 'getCorporateUserGroups',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserGroupListSchema)) },
          },
          description: 'User group list',
        },
      },
      summary: 'View user groups',
      tags: ['Corporate'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/corporate/user-groups',
    describeRoute({
      description: 'Create or update a corporate user group',
      operationId: 'saveCorporateUserGroup',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserGroupSchema)) },
          },
          description: 'User group list',
        },
      },
      summary: 'Create or update a corporate user group',
      tags: ['Corporate'],
    }),
    validator('json', toStandardSchemaV1(UserGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/corporate/users',
    describeRoute({
      description:
        'View a list of users under your corporate account. This endpoint will only return information if your user account is permitted to view corporate account users, configured by your administrator.',
      operationId: 'getCorporateUsers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserListSchema)) } },
          description: 'User list',
        },
      },
      summary: 'View users',
      tags: ['Corporate'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/corporate/users',
    describeRoute({
      description:
        'Create or update a user under your corporate account. This endpoint requires permissions for corporate user management, configured by your administrator.',
      operationId: 'saveCorporateUser',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
          description: 'Created or updated user',
        },
      },
      summary: 'Create or update a user',
      tags: ['Corporate'],
    }),
    validator('json', toStandardSchemaV1(UserUpdateContentSchema)),
    (c) => { throw new Error('Not implemented') },
  )

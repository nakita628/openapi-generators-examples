import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  CorporateAccountSchema,
  PermissionListSchema,
  UserGroupSchema,
  UserGroupListSchema,
  UserListSchema,
} from '../components'

export const corporatesHandler = new Hono()
  .get(
    '/corporates/all',
    describeRoute({
      description: 'Get a list of corporate accounts',
      operationId: 'getCorporatesList',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(CorporateAccountSchema))),
            },
          },
          description: 'Corporate account list',
        },
      },
      summary: 'Get a list of corporate accounts',
      tags: ['Corporate'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/corporates/:corporateId',
    describeRoute({
      description: 'Get details of this corporate account',
      operationId: 'getCorporateById',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CorporateAccountSchema)),
            },
          },
          description: 'Corporate account details',
        },
      },
      summary: 'Get details of this corporate account',
      tags: ['Corporate'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          corporateId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/corporates/:corporateId/permissions',
    describeRoute({
      description:
        'Get a list of available permissions for this corporate account. They are used when assigning permissions to corporate users.',
      operationId: 'getAvailableCorporatePermissionsById',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PermissionListSchema)),
            },
          },
          description: 'List of permission strings',
        },
      },
      summary:
        'Get a list of available permissions for this corporate account. They are used when assigning permissions to corporate users.',
      tags: ['Corporate'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          corporateId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/corporates/:corporateId/user-groups',
    describeRoute({
      description: 'Get a list of user groups for this corporate account',
      operationId: 'getCorporateUserGroupsById',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserGroupListSchema)),
            },
          },
          description: 'User group list',
        },
      },
      summary: 'Get a list of user groups for this corporate account',
      tags: ['Corporate'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          corporateId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/corporates/:corporateId/user-groups',
    describeRoute({
      description: 'Create or update a corporate user group for this corporate account',
      operationId: 'saveCorporateUserGroupById',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserGroupSchema)) },
          },
          description: 'User group list',
        },
      },
      summary: 'Create or update a corporate user group for this corporate account',
      tags: ['Corporate'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          corporateId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UserGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/corporates/:corporateId/users',
    describeRoute({
      description: 'Get a list of users for this corporate account',
      operationId: 'getCorporateUsersById',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserListSchema)) },
          },
          description: 'User list',
        },
      },
      summary: 'Get a list of users for this corporate account',
      tags: ['Corporate'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          corporateId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

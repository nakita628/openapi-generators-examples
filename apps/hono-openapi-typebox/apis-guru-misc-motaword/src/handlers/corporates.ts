import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CorporateAccountSchema,
  PermissionListSchema,
  UserGroupSchema,
  UserGroupListSchema,
  UserListSchema,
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
              schema: resolver(toStandardSchemaV1(Type.Array(CorporateAccountSchema))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(CorporateAccountSchema)) },
          },
          description: 'Corporate account details',
        },
      },
      summary: 'Get details of this corporate account',
      tags: ['Corporate'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          corporateId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(PermissionListSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          corporateId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(UserGroupListSchema)) },
          },
          description: 'User group list',
        },
      },
      summary: 'Get a list of user groups for this corporate account',
      tags: ['Corporate'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          corporateId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(UserGroupSchema)) },
          },
          description: 'User group list',
        },
      },
      summary: 'Create or update a corporate user group for this corporate account',
      tags: ['Corporate'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          corporateId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UserGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/corporates/:corporateId/users',
    describeRoute({
      description: 'Get a list of users for this corporate account',
      operationId: 'getCorporateUsersById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserListSchema)) } },
          description: 'User list',
        },
      },
      summary: 'Get a list of users for this corporate account',
      tags: ['Corporate'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          corporateId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

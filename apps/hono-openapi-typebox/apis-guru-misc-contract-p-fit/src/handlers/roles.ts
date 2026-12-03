import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { RoleModelGetSchema, RoleModelPatchSchema, RoleModelPostSchema } from '../components'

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

export const rolesHandler = new Hono()
  .get(
    '/roles',
    describeRoute({
      description: 'Return the list of roles',
      operationId: 'get_roles_resource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(RoleModelGetSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Get all roles',
      tags: ['roles'],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/roles',
    describeRoute({
      description: 'Create a new role\n\n**Permission required:** edit_users',
      operationId: 'post_roles_resource',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RoleModelGetSchema)) },
          },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
        '405': { description: 'Missing fields' },
      },
      summary: 'Create role',
      tags: ['roles'],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(RoleModelPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/roles/:role_id',
    describeRoute({
      description: 'Return role attributes',
      operationId: 'get_role_resource',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RoleModelGetSchema)) },
          },
          description: 'Success',
        },
        '404': { description: 'Role Not Found' },
      },
      summary: 'Get role',
      tags: ['roles'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ role_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/roles/:role_id',
    describeRoute({
      description:
        'Delete the given role.\n\n**WARNING** This will completely remove the role, this is not recoverable\n\n**Permission required:** edit_users',
      operationId: 'delete_role_resource',
      responses: {
        '204': { description: 'Success' },
        '403': { description: 'Permission insufficient' },
        '404': { description: 'Role Not Found' },
      },
      summary: 'Delete a role',
      tags: ['roles'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ role_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/roles/:role_id',
    describeRoute({
      description:
        'Modify the role with the given arguments\n\n**Permission required:** edit_users',
      operationId: 'patch_role_resource',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RoleModelGetSchema)) },
          },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
        '404': { description: 'Role Not Found' },
      },
      summary: 'Update role',
      tags: ['roles'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ role_id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-fields': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(RoleModelPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )

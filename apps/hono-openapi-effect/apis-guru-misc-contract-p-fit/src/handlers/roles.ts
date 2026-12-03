import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { RoleModelGetSchema, RoleModelPatchSchema, RoleModelPostSchema } from '../components'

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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(RoleModelGetSchema))),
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
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-fields': Schema.optionalKey(Schema.String) })),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RoleModelGetSchema)) },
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
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-fields': Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(RoleModelPostSchema)),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RoleModelGetSchema)) },
          },
          description: 'Success',
        },
        '404': { description: 'Role Not Found' },
      },
      summary: 'Get role',
      tags: ['roles'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ role_id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-fields': Schema.optionalKey(Schema.String) })),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ role_id: Schema.String }))),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RoleModelGetSchema)) },
          },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
        '404': { description: 'Role Not Found' },
      },
      summary: 'Update role',
      tags: ['roles'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ role_id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-fields': Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(RoleModelPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )

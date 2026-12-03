import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { SecurableTypeSchema, UpdatePermissionsSchema, PermissionsListSchema } from '../components'

export const permissionsHandler = new Hono()
  .get(
    '/permissions/:securable_type/:full_name',
    describeRoute({
      tags: ['Grants'],
      operationId: 'get',
      summary: 'Get permissions',
      description: 'Gets the permissions for a securable.\n',
      responses: {
        '200': {
          description: 'The permissions list for securable was successfully retrieved.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PermissionsListSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ securable_type: SecurableTypeSchema, full_name: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ principal: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/permissions/:securable_type/:full_name',
    describeRoute({
      tags: ['Grants'],
      operationId: 'update',
      summary: 'Update a permission',
      description: 'Updates the permissions for a securable.\n',
      responses: {
        '200': {
          description: 'The permissions list for securable was successfully updated.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PermissionsListSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ securable_type: SecurableTypeSchema, full_name: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdatePermissionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(PermissionsListSchema) } },
        },
      },
    }),
    validator('param', v.object({ securable_type: SecurableTypeSchema, full_name: v.string() })),
    validator('query', v.partial(v.object({ principal: v.string() }))),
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
          content: { 'application/json': { schema: resolver(PermissionsListSchema) } },
        },
      },
    }),
    validator('param', v.object({ securable_type: SecurableTypeSchema, full_name: v.string() })),
    validator('json', UpdatePermissionsSchema),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('param', z.object({ securable_type: SecurableTypeSchema, full_name: z.string() })),
    validator('query', z.object({ principal: z.string().exactOptional() })),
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
    validator('param', z.object({ securable_type: SecurableTypeSchema, full_name: z.string() })),
    validator('json', UpdatePermissionsSchema),
    (c) => { throw new Error('Not implemented') },
  )

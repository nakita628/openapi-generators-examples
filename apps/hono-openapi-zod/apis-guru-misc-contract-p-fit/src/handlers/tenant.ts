import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { TenantModelGetSchema, TenantModelPatchSchema } from '../components'

export const tenantHandler = new Hono()
  .delete(
    '/tenant',
    describeRoute({
      operationId: 'delete_tenant_resource',
      responses: {
        '204': { description: 'Success' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Permission insufficient' },
        '404': { description: 'Not Found' },
      },
      tags: ['tenant'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tenant/activate',
    describeRoute({
      operationId: 'patch_activate_tenant_resource',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TenantModelGetSchema) } },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not Found' },
        '405': { description: 'Invalid input' },
      },
      tags: ['tenant'],
    }),
    validator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    validator('json', TenantModelPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )

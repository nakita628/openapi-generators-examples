import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { SsoConfigModelSchema, SsoConfigModelGetSchema, SsoModelSchema } from '../components'

export const ssoHandler = new Hono()
  .get(
    '/sso/config',
    describeRoute({
      operationId: 'get_sso_config_resources',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SsoConfigModelGetSchema) } },
          description: 'Success',
        },
      },
      tags: ['sso'],
    }),
    validator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sso/config',
    describeRoute({
      operationId: 'post_sso_config_resources',
      responses: {
        '200': { description: 'Success' },
        '403': { description: 'Permission insufficient' },
        '404': { description: 'Not Found' },
      },
      tags: ['sso'],
    }),
    validator('header', z.object({ 'x-fields': z.string().exactOptional() })),
    validator('json', SsoConfigModelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sso/config/:sso_config_id',
    describeRoute({
      description:
        'Return the given integration attributes\n\n**Permission required:** edit_integrations',
      operationId: 'delete_sso_config_resources',
      responses: {
        '204': { description: 'No content' },
        '403': { description: 'Permission insufficient' },
        '404': { description: 'Not Found' },
      },
      summary: 'Get integration attributes',
      tags: ['sso'],
    }),
    validator('param', z.object({ sso_config_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sso/login',
    describeRoute({
      operationId: 'post_oauth_login_resource',
      responses: { '200': { description: 'Success' } },
      tags: ['sso'],
    }),
    validator('json', SsoModelSchema),
    (c) => { throw new Error('Not implemented') },
  )

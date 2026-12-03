import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  PublicPrivatelinkAvailabilityListResponseSchema,
  PublicStaticIPAvailabilityListResponseSchema,
  OsAvailablePluginsResponseSchema,
  PgAvailableExtensionsResponseSchema,
} from '../components'

export const tenantsHandler = new Hono()
  .get(
    '/tenants/:tenant/privatelink-availability',
    describeRoute({
      summary: 'List privatelink clouds and prices',
      tags: ['Cloud_platforms'],
      operationId: 'PublicPrivatelinkAvailabilityList',
      description:
        '<p>Returns a list of cloud platforms supporting privatelink along with privatelink costs for specific cloud platforms.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(PublicPrivatelinkAvailabilityListResponseSchema),
            },
          },
        },
      },
    }),
    validator('param', z.object({ tenant: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tenants/:tenant/static-ip-availability',
    describeRoute({
      summary: 'List static IP clouds and prices',
      tags: ['Cloud_platforms'],
      operationId: 'PublicStaticIPAvailabilityList',
      description:
        '<p>Returns a list of cloud platforms supporting static IP addresses along with static IP addresses costs for specific cloud platforms.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': { schema: resolver(PublicStaticIPAvailabilityListResponseSchema) },
          },
        },
      },
    }),
    validator('param', z.object({ tenant: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tenants/:tenant/os-available-plugins',
    describeRoute({
      summary: 'List OpenSearch plugins available for this tenant grouped by OpenSearch version',
      tags: ['Service'],
      operationId: 'OsAvailablePlugins',
      responses: {
        '200': {
          description: 'Response',
          content: { 'application/json': { schema: resolver(OsAvailablePluginsResponseSchema) } },
        },
        '500': {
          description: 'Server got itself in trouble',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  message: z.string().exactOptional(),
                  errors: z
                    .array(
                      z.object({
                        message: z.string().exactOptional(),
                        error_code: z
                          .literal('internal_server_error')
                          .meta({ description: 'internal_server_error: Internal server error' })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ tenant: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tenants/:tenant/pg-available-extensions',
    describeRoute({
      summary: 'List PostgreSQL extensions available for this tenant grouped by PG version',
      tags: ['Service'],
      operationId: 'PgAvailableExtensions',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': { schema: resolver(PgAvailableExtensionsResponseSchema) },
          },
        },
      },
    }),
    validator('param', z.object({ tenant: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )

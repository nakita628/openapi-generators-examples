import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ServiceSchema, ErrorResponse } from '../components'

export const servicesHandler = new Hono()
  .get(
    '/services/',
    describeRoute({
      operationId: 'getServices',
      summary: 'List add-on services',
      tags: ['service'],
      responses: {
        '200': {
          description: 'services',
          content: { 'application/json': { schema: resolver(z.array(ServiceSchema)) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('query', z.object({ search: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:addonName',
    describeRoute({
      operationId: 'showService',
      summary: 'Get an add-on service',
      tags: ['service'],
      responses: {
        '200': {
          description: 'services',
          content: { 'application/json': { schema: resolver(ServiceSchema) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', z.object({ addonName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:addonName/manifest',
    describeRoute({
      operationId: 'showServiceManifest',
      summary: "Get an add-on service's manifest",
      tags: ['service'],
      responses: {
        '201': {
          description: 'retrieving from provider',
          content: { 'application/json': { schema: resolver(z.object({})) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', z.object({ addonName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )

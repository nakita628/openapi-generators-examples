import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          content: { 'application/json': { schema: resolver(type(ServiceSchema).array()) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('query', type({ 'search?': 'string' })),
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
    validator('param', type({ addonName: 'string' })),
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
          content: { 'application/json': { schema: resolver(type({})) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', type({ addonName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )

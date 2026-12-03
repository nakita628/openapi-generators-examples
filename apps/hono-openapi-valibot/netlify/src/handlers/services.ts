import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(v.array(ServiceSchema)) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('query', v.partial(v.object({ search: v.string() }))),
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
    validator('param', v.object({ addonName: v.string() })),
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
          content: { 'application/json': { schema: resolver(v.object({})) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', v.object({ addonName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )

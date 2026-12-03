import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CounterSchema,
  LabelsMapSchema,
  MetadataSchema,
  OperationOverrideDTOSchema,
  ServiceSchema,
  ServiceResponseResponse,
} from '../components'

export const servicesHandler = new Hono()
  .get(
    '/services',
    describeRoute({
      operationId: 'GetServices',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServiceSchema) } },
          description: 'List of found Services',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      summary: 'Get Services and APIs',
      tags: ['mock'],
    }),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/count',
    describeRoute({
      operationId: 'GetServicesCounter',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CounterSchema) } },
          description: 'Number of Services in datastore',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      summary: 'Get the Services counter',
      tags: ['mock'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/labels',
    describeRoute({
      operationId: 'GetServicesLabels',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LabelsMapSchema) } },
          description: 'Already used labels: keys are label Keys, values are array of label Values',
        },
      },
      security: [{ 'jwt-bearer': ['admin'] }],
      summary: 'Get the already used labels for Services',
      tags: ['mock'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/search',
    describeRoute({
      operationId: 'SearchServices',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(ServiceSchema).array()) } },
          description: 'List of found Services (filtered according search criteria)',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      summary: 'Search for Services and APIs',
      tags: ['mock'],
    }),
    validator('query', type({ queryMap: type({ '[string]': 'string' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:id',
    describeRoute({
      operationId: 'GetService',
      responses: { '200': ServiceResponseResponse },
      security: [{ 'jwt-bearer': ['user'] }],
      summary: 'Get Service',
      tags: ['mock'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'messages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/services/:id',
    describeRoute({
      description: 'Delete a Service',
      operationId: 'DeleteService',
      responses: { '200': { description: 'Service has been deleted' } },
      security: [{ 'jwt-bearer': ['admin', 'manager'] }],
      summary: 'Delete Service',
      tags: ['mock'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/:id/metadata',
    describeRoute({
      operationId: 'UpdateServiceMetadata',
      responses: {
        '200': { description: 'Service metadata has been updated' },
        '500': { description: 'Update of metadata failed' },
      },
      security: [{ 'jwt-bearer': ['admin', 'manager'] }],
      summary: 'Update Service Metadata',
      tags: ['mock'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', MetadataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/:id/operation',
    describeRoute({
      operationId: 'OverrideServiceOperation',
      responses: {
        '200': { description: 'Operation has been updated' },
        '500': { description: 'Operation cannot be updated' },
      },
      security: [{ 'jwt-bearer': ['admin', 'manager'] }],
      summary: 'Override Service Operation',
      tags: ['mock'],
    }),
    validator('param', type({ id: 'string' })),
    validator('query', type({ operationName: 'string' })),
    validator('json', OperationOverrideDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  OperationOverrideDTOSchema,
  MetadataSchema,
  LabelsMapSchema,
  CounterSchema,
  ServiceSchema,
  ServiceResponseResponse,
} from '../components'

export const servicesHandler = new Hono()
  .get(
    '/services',
    describeRoute({
      tags: ['mock'],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServiceSchema) } },
          description: 'List of found Services',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      operationId: 'GetServices',
      summary: 'Get Services and APIs',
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
      tags: ['mock'],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CounterSchema) } },
          description: 'Number of Services in datastore',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      operationId: 'GetServicesCounter',
      summary: 'Get the Services counter',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/:id',
    describeRoute({
      tags: ['mock'],
      responses: { '200': ServiceResponseResponse },
      security: [{ 'jwt-bearer': ['user'] }],
      operationId: 'GetService',
      summary: 'Get Service',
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
      tags: ['mock'],
      responses: { '200': { description: 'Service has been deleted' } },
      security: [{ 'jwt-bearer': ['admin', 'manager'] }],
      operationId: 'DeleteService',
      summary: 'Delete Service',
      description: 'Delete a Service',
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/:id/operation',
    describeRoute({
      tags: ['mock'],
      responses: {
        '200': { description: 'Operation has been updated' },
        '500': { description: 'Operation cannot be updated' },
      },
      security: [{ 'jwt-bearer': ['admin', 'manager'] }],
      operationId: 'OverrideServiceOperation',
      summary: 'Override Service Operation',
    }),
    validator('param', type({ id: 'string' })),
    validator('query', type({ operationName: 'string' })),
    validator('json', OperationOverrideDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/services/:id/metadata',
    describeRoute({
      tags: ['mock'],
      responses: {
        '200': { description: 'Service metadata has been updated' },
        '500': { description: 'Update of metadata failed' },
      },
      security: [{ 'jwt-bearer': ['admin', 'manager'] }],
      operationId: 'UpdateServiceMetadata',
      summary: 'Update Service Metadata',
    }),
    validator('param', type({ id: 'string' })),
    validator('json', MetadataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/labels',
    describeRoute({
      tags: ['mock'],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LabelsMapSchema) } },
          description: 'Already used labels: keys are label Keys, values are array of label Values',
        },
      },
      security: [{ 'jwt-bearer': ['admin'] }],
      operationId: 'GetServicesLabels',
      summary: 'Get the already used labels for Services',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/search',
    describeRoute({
      tags: ['mock'],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(ServiceSchema).array()) } },
          description: 'List of found Services (filtered according search criteria)',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      operationId: 'SearchServices',
      summary: 'Search for Services and APIs',
    }),
    validator('query', type({ queryMap: type({ '[string]': 'string' }) })),
    (c) => { throw new Error('Not implemented') },
  )

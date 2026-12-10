import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          messages: v.pipe(
            v.string(),
            v.metadata({ type: 'boolean' }),
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        }),
      ),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator('query', v.object({ operationName: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
          content: { 'application/json': { schema: resolver(v.array(ServiceSchema)) } },
          description: 'List of found Services (filtered according search criteria)',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      operationId: 'SearchServices',
      summary: 'Search for Services and APIs',
    }),
    validator('query', v.object({ queryMap: v.record(v.string(), v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )

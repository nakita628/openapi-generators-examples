import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CircuitSchema,
  CircuitTerminationSchema,
  CircuitTypeSchema,
  ProviderSchema,
  WritableCircuitSchema,
  WritableCircuitTerminationSchema,
} from '../components'

export const circuitsHandler = new Hono()
  .get(
    '/circuits/circuit-terminations/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'circuits_circuit-terminations_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(CircuitTerminationSchema).array(),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['circuits'],
    }),
    validator(
      'query',
      type({
        'term_side?': 'string',
        'port_speed?': 'string',
        'upstream_speed?': 'string',
        'xconnect_id?': 'string',
        'q?': 'string',
        'circuit_id?': 'string',
        'site_id?': 'string',
        'site?': 'string',
        'term_side__n?': 'string',
        'port_speed__n?': 'string',
        'port_speed__lte?': 'string',
        'port_speed__lt?': 'string',
        'port_speed__gte?': 'string',
        'port_speed__gt?': 'string',
        'upstream_speed__n?': 'string',
        'upstream_speed__lte?': 'string',
        'upstream_speed__lt?': 'string',
        'upstream_speed__gte?': 'string',
        'upstream_speed__gt?': 'string',
        'xconnect_id__n?': 'string',
        'xconnect_id__ic?': 'string',
        'xconnect_id__nic?': 'string',
        'xconnect_id__iew?': 'string',
        'xconnect_id__niew?': 'string',
        'xconnect_id__isw?': 'string',
        'xconnect_id__nisw?': 'string',
        'xconnect_id__ie?': 'string',
        'xconnect_id__nie?': 'string',
        'circuit_id__n?': 'string',
        'site_id__n?': 'string',
        'site__n?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/circuits/circuit-terminations/',
    describeRoute({
      description: '',
      operationId: 'circuits_circuit-terminations_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(CircuitTerminationSchema) } },
          description: '',
        },
      },
      tags: ['circuits'],
    }),
    validator('json', WritableCircuitTerminationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/circuits/circuit-terminations/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'circuits_circuit-terminations_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CircuitTerminationSchema) } },
          description: '',
        },
      },
      tags: ['circuits'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/circuits/circuit-terminations/:id/',
    describeRoute({
      description: '',
      operationId: 'circuits_circuit-terminations_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CircuitTerminationSchema) } },
          description: '',
        },
      },
      tags: ['circuits'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', WritableCircuitTerminationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/circuits/circuit-terminations/:id/',
    describeRoute({
      description: '',
      operationId: 'circuits_circuit-terminations_delete',
      responses: { '204': { description: '' } },
      tags: ['circuits'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/circuits/circuit-terminations/:id/',
    describeRoute({
      description: '',
      operationId: 'circuits_circuit-terminations_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CircuitTerminationSchema) } },
          description: '',
        },
      },
      tags: ['circuits'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', WritableCircuitTerminationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/circuits/circuit-types/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'circuits_circuit-types_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(CircuitTypeSchema).array(),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['circuits'],
    }),
    validator(
      'query',
      type({
        'id?': 'string',
        'name?': 'string',
        'slug?': 'string',
        'q?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'slug__n?': 'string',
        'slug__ic?': 'string',
        'slug__nic?': 'string',
        'slug__iew?': 'string',
        'slug__niew?': 'string',
        'slug__isw?': 'string',
        'slug__nisw?': 'string',
        'slug__ie?': 'string',
        'slug__nie?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/circuits/circuit-types/',
    describeRoute({
      description: '',
      operationId: 'circuits_circuit-types_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(CircuitTypeSchema) } },
          description: '',
        },
      },
      tags: ['circuits'],
    }),
    validator('json', CircuitTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/circuits/circuit-types/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'circuits_circuit-types_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CircuitTypeSchema) } },
          description: '',
        },
      },
      tags: ['circuits'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/circuits/circuit-types/:id/',
    describeRoute({
      description: '',
      operationId: 'circuits_circuit-types_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CircuitTypeSchema) } },
          description: '',
        },
      },
      tags: ['circuits'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', CircuitTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/circuits/circuit-types/:id/',
    describeRoute({
      description: '',
      operationId: 'circuits_circuit-types_delete',
      responses: { '204': { description: '' } },
      tags: ['circuits'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/circuits/circuit-types/:id/',
    describeRoute({
      description: '',
      operationId: 'circuits_circuit-types_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CircuitTypeSchema) } },
          description: '',
        },
      },
      tags: ['circuits'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', CircuitTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/circuits/circuits/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'circuits_circuits_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(CircuitSchema).array(),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['circuits'],
    }),
    validator(
      'query',
      type({
        'id?': 'string',
        'cid?': 'string',
        'install_date?': 'string',
        'commit_rate?': 'string',
        'tenant_group_id?': 'string',
        'tenant_group?': 'string',
        'tenant_id?': 'string',
        'tenant?': 'string',
        'created?': 'string',
        'created__gte?': 'string',
        'created__lte?': 'string',
        'last_updated?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__lte?': 'string',
        'q?': 'string',
        'provider_id?': 'string',
        'provider?': 'string',
        'type_id?': 'string',
        'type?': 'string',
        'status?': 'string',
        'site_id?': 'string',
        'site?': 'string',
        'region_id?': 'string',
        'region?': 'string',
        'tag?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'cid__n?': 'string',
        'cid__ic?': 'string',
        'cid__nic?': 'string',
        'cid__iew?': 'string',
        'cid__niew?': 'string',
        'cid__isw?': 'string',
        'cid__nisw?': 'string',
        'cid__ie?': 'string',
        'cid__nie?': 'string',
        'install_date__n?': 'string',
        'install_date__lte?': 'string',
        'install_date__lt?': 'string',
        'install_date__gte?': 'string',
        'install_date__gt?': 'string',
        'commit_rate__n?': 'string',
        'commit_rate__lte?': 'string',
        'commit_rate__lt?': 'string',
        'commit_rate__gte?': 'string',
        'commit_rate__gt?': 'string',
        'tenant_group_id__n?': 'string',
        'tenant_group__n?': 'string',
        'tenant_id__n?': 'string',
        'tenant__n?': 'string',
        'provider_id__n?': 'string',
        'provider__n?': 'string',
        'type_id__n?': 'string',
        'type__n?': 'string',
        'status__n?': 'string',
        'site_id__n?': 'string',
        'site__n?': 'string',
        'region_id__n?': 'string',
        'region__n?': 'string',
        'tag__n?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/circuits/circuits/',
    describeRoute({
      description: '',
      operationId: 'circuits_circuits_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(CircuitSchema) } },
          description: '',
        },
      },
      tags: ['circuits'],
    }),
    validator('json', WritableCircuitSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/circuits/circuits/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'circuits_circuits_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CircuitSchema) } },
          description: '',
        },
      },
      tags: ['circuits'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/circuits/circuits/:id/',
    describeRoute({
      description: '',
      operationId: 'circuits_circuits_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CircuitSchema) } },
          description: '',
        },
      },
      tags: ['circuits'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', WritableCircuitSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/circuits/circuits/:id/',
    describeRoute({
      description: '',
      operationId: 'circuits_circuits_delete',
      responses: { '204': { description: '' } },
      tags: ['circuits'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/circuits/circuits/:id/',
    describeRoute({
      description: '',
      operationId: 'circuits_circuits_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CircuitSchema) } },
          description: '',
        },
      },
      tags: ['circuits'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', WritableCircuitSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/circuits/providers/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'circuits_providers_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(ProviderSchema).array(),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['circuits'],
    }),
    validator(
      'query',
      type({
        'id?': 'string',
        'name?': 'string',
        'slug?': 'string',
        'asn?': 'string',
        'account?': 'string',
        'created?': 'string',
        'created__gte?': 'string',
        'created__lte?': 'string',
        'last_updated?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__lte?': 'string',
        'q?': 'string',
        'region_id?': 'string',
        'region?': 'string',
        'site_id?': 'string',
        'site?': 'string',
        'tag?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'name__n?': 'string',
        'name__ic?': 'string',
        'name__nic?': 'string',
        'name__iew?': 'string',
        'name__niew?': 'string',
        'name__isw?': 'string',
        'name__nisw?': 'string',
        'name__ie?': 'string',
        'name__nie?': 'string',
        'slug__n?': 'string',
        'slug__ic?': 'string',
        'slug__nic?': 'string',
        'slug__iew?': 'string',
        'slug__niew?': 'string',
        'slug__isw?': 'string',
        'slug__nisw?': 'string',
        'slug__ie?': 'string',
        'slug__nie?': 'string',
        'asn__n?': 'string',
        'asn__lte?': 'string',
        'asn__lt?': 'string',
        'asn__gte?': 'string',
        'asn__gt?': 'string',
        'account__n?': 'string',
        'account__ic?': 'string',
        'account__nic?': 'string',
        'account__iew?': 'string',
        'account__niew?': 'string',
        'account__isw?': 'string',
        'account__nisw?': 'string',
        'account__ie?': 'string',
        'account__nie?': 'string',
        'region_id__n?': 'string',
        'region__n?': 'string',
        'site_id__n?': 'string',
        'site__n?': 'string',
        'tag__n?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/circuits/providers/',
    describeRoute({
      description: '',
      operationId: 'circuits_providers_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ProviderSchema) } },
          description: '',
        },
      },
      tags: ['circuits'],
    }),
    validator('json', ProviderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/circuits/providers/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'circuits_providers_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProviderSchema) } },
          description: '',
        },
      },
      tags: ['circuits'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/circuits/providers/:id/',
    describeRoute({
      description: '',
      operationId: 'circuits_providers_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProviderSchema) } },
          description: '',
        },
      },
      tags: ['circuits'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', ProviderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/circuits/providers/:id/',
    describeRoute({
      description: '',
      operationId: 'circuits_providers_delete',
      responses: { '204': { description: '' } },
      tags: ['circuits'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/circuits/providers/:id/',
    describeRoute({
      description: '',
      operationId: 'circuits_providers_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProviderSchema) } },
          description: '',
        },
      },
      tags: ['circuits'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', ProviderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/circuits/providers/:id/graphs/',
    describeRoute({
      description: 'A convenience method for rendering graphs for a particular provider.',
      operationId: 'circuits_providers_graphs',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProviderSchema) } },
          description: '',
        },
      },
      tags: ['circuits'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

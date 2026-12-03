import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CircuitSchema,
  CircuitTerminationSchema,
  CircuitTypeSchema,
  ProviderSchema,
  ProviderNetworkSchema,
  WritableCircuitSchema,
  WritableCircuitTerminationSchema,
  WritableProviderSchema,
  WritableProviderNetworkSchema,
} from '../components'

export const circuitsHandler = new Hono()
  .get(
    '/circuits/circuit-terminations/',
    describeRoute({
      description: '',
      operationId: 'circuits_circuit-terminations_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(CircuitTerminationSchema),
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
      z.object({
        id: z.string().exactOptional(),
        term_side: z.string().exactOptional(),
        port_speed: z.string().exactOptional(),
        upstream_speed: z.string().exactOptional(),
        xconnect_id: z.string().exactOptional(),
        description: z.string().exactOptional(),
        cable_end: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        cabled: z.string().exactOptional(),
        occupied: z.string().exactOptional(),
        circuit_id: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        provider_network_id: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        term_side__n: z.string().exactOptional(),
        port_speed__n: z.string().exactOptional(),
        port_speed__lte: z.string().exactOptional(),
        port_speed__lt: z.string().exactOptional(),
        port_speed__gte: z.string().exactOptional(),
        port_speed__gt: z.string().exactOptional(),
        upstream_speed__n: z.string().exactOptional(),
        upstream_speed__lte: z.string().exactOptional(),
        upstream_speed__lt: z.string().exactOptional(),
        upstream_speed__gte: z.string().exactOptional(),
        upstream_speed__gt: z.string().exactOptional(),
        xconnect_id__n: z.string().exactOptional(),
        xconnect_id__ic: z.string().exactOptional(),
        xconnect_id__nic: z.string().exactOptional(),
        xconnect_id__iew: z.string().exactOptional(),
        xconnect_id__niew: z.string().exactOptional(),
        xconnect_id__isw: z.string().exactOptional(),
        xconnect_id__nisw: z.string().exactOptional(),
        xconnect_id__ie: z.string().exactOptional(),
        xconnect_id__nie: z.string().exactOptional(),
        xconnect_id__empty: z.string().exactOptional(),
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
        description__empty: z.string().exactOptional(),
        cable_end__n: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        circuit_id__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        provider_network_id__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/circuits/circuit-terminations/',
    describeRoute({
      description: '',
      operationId: 'circuits_circuit-terminations_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CircuitTerminationSchema) } },
          description: '',
        },
      },
      tags: ['circuits'],
    }),
    validator('json', WritableCircuitTerminationSchema),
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
  .delete(
    '/circuits/circuit-terminations/',
    describeRoute({
      description: '',
      operationId: 'circuits_circuit-terminations_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['circuits'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/circuits/circuit-terminations/',
    describeRoute({
      description: '',
      operationId: 'circuits_circuit-terminations_bulk_partial_update',
      responses: {
        '200': {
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
      description: '',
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableCircuitTerminationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/circuits/circuit-terminations/:id/paths/',
    describeRoute({
      description: 'Return all CablePaths which traverse a given pass-through port.',
      operationId: 'circuits_circuit-terminations_paths',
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/circuits/circuit-types/',
    describeRoute({
      description: '',
      operationId: 'circuits_circuit-types_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(CircuitTypeSchema),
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
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        name__empty: z.string().exactOptional(),
        slug__n: z.string().exactOptional(),
        slug__ic: z.string().exactOptional(),
        slug__nic: z.string().exactOptional(),
        slug__iew: z.string().exactOptional(),
        slug__niew: z.string().exactOptional(),
        slug__isw: z.string().exactOptional(),
        slug__nisw: z.string().exactOptional(),
        slug__ie: z.string().exactOptional(),
        slug__nie: z.string().exactOptional(),
        slug__empty: z.string().exactOptional(),
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
        description__empty: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/circuits/circuit-types/',
    describeRoute({
      description: '',
      operationId: 'circuits_circuit-types_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CircuitTypeSchema) } },
          description: '',
        },
      },
      tags: ['circuits'],
    }),
    validator('json', CircuitTypeSchema),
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
  .delete(
    '/circuits/circuit-types/',
    describeRoute({
      description: '',
      operationId: 'circuits_circuit-types_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['circuits'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/circuits/circuit-types/',
    describeRoute({
      description: '',
      operationId: 'circuits_circuit-types_bulk_partial_update',
      responses: {
        '200': {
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
      description: '',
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', CircuitTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/circuits/circuits/',
    describeRoute({
      description: '',
      operationId: 'circuits_circuits_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(CircuitSchema),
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
      z.object({
        id: z.string().exactOptional(),
        cid: z.string().exactOptional(),
        description: z.string().exactOptional(),
        install_date: z.string().exactOptional(),
        termination_date: z.string().exactOptional(),
        commit_rate: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        contact: z.string().exactOptional(),
        contact_role: z.string().exactOptional(),
        contact_group: z.string().exactOptional(),
        provider_id: z.string().exactOptional(),
        provider: z.string().exactOptional(),
        provider_network_id: z.string().exactOptional(),
        type_id: z.string().exactOptional(),
        type: z.string().exactOptional(),
        status: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_group_id: z.string().exactOptional(),
        site_group: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        cid__n: z.string().exactOptional(),
        cid__ic: z.string().exactOptional(),
        cid__nic: z.string().exactOptional(),
        cid__iew: z.string().exactOptional(),
        cid__niew: z.string().exactOptional(),
        cid__isw: z.string().exactOptional(),
        cid__nisw: z.string().exactOptional(),
        cid__ie: z.string().exactOptional(),
        cid__nie: z.string().exactOptional(),
        cid__empty: z.string().exactOptional(),
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
        description__empty: z.string().exactOptional(),
        install_date__n: z.string().exactOptional(),
        install_date__lte: z.string().exactOptional(),
        install_date__lt: z.string().exactOptional(),
        install_date__gte: z.string().exactOptional(),
        install_date__gt: z.string().exactOptional(),
        termination_date__n: z.string().exactOptional(),
        termination_date__lte: z.string().exactOptional(),
        termination_date__lt: z.string().exactOptional(),
        termination_date__gte: z.string().exactOptional(),
        termination_date__gt: z.string().exactOptional(),
        commit_rate__n: z.string().exactOptional(),
        commit_rate__lte: z.string().exactOptional(),
        commit_rate__lt: z.string().exactOptional(),
        commit_rate__gte: z.string().exactOptional(),
        commit_rate__gt: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        tenant_group_id__n: z.string().exactOptional(),
        tenant_group__n: z.string().exactOptional(),
        tenant_id__n: z.string().exactOptional(),
        tenant__n: z.string().exactOptional(),
        contact__n: z.string().exactOptional(),
        contact_role__n: z.string().exactOptional(),
        contact_group__n: z.string().exactOptional(),
        provider_id__n: z.string().exactOptional(),
        provider__n: z.string().exactOptional(),
        provider_network_id__n: z.string().exactOptional(),
        type_id__n: z.string().exactOptional(),
        type__n: z.string().exactOptional(),
        status__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_group_id__n: z.string().exactOptional(),
        site_group__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/circuits/circuits/',
    describeRoute({
      description: '',
      operationId: 'circuits_circuits_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CircuitSchema) } },
          description: '',
        },
      },
      tags: ['circuits'],
    }),
    validator('json', WritableCircuitSchema),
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
  .delete(
    '/circuits/circuits/',
    describeRoute({
      description: '',
      operationId: 'circuits_circuits_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['circuits'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/circuits/circuits/',
    describeRoute({
      description: '',
      operationId: 'circuits_circuits_bulk_partial_update',
      responses: {
        '200': {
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
      description: '',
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableCircuitSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/circuits/provider-networks/',
    describeRoute({
      description: '',
      operationId: 'circuits_provider-networks_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(ProviderNetworkSchema),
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
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        service_id: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        provider_id: z.string().exactOptional(),
        provider: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        name__empty: z.string().exactOptional(),
        service_id__n: z.string().exactOptional(),
        service_id__ic: z.string().exactOptional(),
        service_id__nic: z.string().exactOptional(),
        service_id__iew: z.string().exactOptional(),
        service_id__niew: z.string().exactOptional(),
        service_id__isw: z.string().exactOptional(),
        service_id__nisw: z.string().exactOptional(),
        service_id__ie: z.string().exactOptional(),
        service_id__nie: z.string().exactOptional(),
        service_id__empty: z.string().exactOptional(),
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
        description__empty: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        provider_id__n: z.string().exactOptional(),
        provider__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/circuits/provider-networks/',
    describeRoute({
      description: '',
      operationId: 'circuits_provider-networks_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProviderNetworkSchema) } },
          description: '',
        },
      },
      tags: ['circuits'],
    }),
    validator('json', WritableProviderNetworkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/circuits/provider-networks/',
    describeRoute({
      description: '',
      operationId: 'circuits_provider-networks_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ProviderNetworkSchema) } },
          description: '',
        },
      },
      tags: ['circuits'],
    }),
    validator('json', WritableProviderNetworkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/circuits/provider-networks/',
    describeRoute({
      description: '',
      operationId: 'circuits_provider-networks_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['circuits'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/circuits/provider-networks/',
    describeRoute({
      description: '',
      operationId: 'circuits_provider-networks_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProviderNetworkSchema) } },
          description: '',
        },
      },
      tags: ['circuits'],
    }),
    validator('json', WritableProviderNetworkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/circuits/provider-networks/:id/',
    describeRoute({
      description: '',
      operationId: 'circuits_provider-networks_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProviderNetworkSchema) } },
          description: '',
        },
      },
      tags: ['circuits'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/circuits/provider-networks/:id/',
    describeRoute({
      description: '',
      operationId: 'circuits_provider-networks_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProviderNetworkSchema) } },
          description: '',
        },
      },
      tags: ['circuits'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableProviderNetworkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/circuits/provider-networks/:id/',
    describeRoute({
      description: '',
      operationId: 'circuits_provider-networks_delete',
      responses: { '204': { description: '' } },
      tags: ['circuits'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/circuits/provider-networks/:id/',
    describeRoute({
      description: '',
      operationId: 'circuits_provider-networks_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProviderNetworkSchema) } },
          description: '',
        },
      },
      tags: ['circuits'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableProviderNetworkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/circuits/providers/',
    describeRoute({
      description: '',
      operationId: 'circuits_providers_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(ProviderSchema),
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
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        account: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        contact: z.string().exactOptional(),
        contact_role: z.string().exactOptional(),
        contact_group: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_group_id: z.string().exactOptional(),
        site_group: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        asn_id: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        name__empty: z.string().exactOptional(),
        slug__n: z.string().exactOptional(),
        slug__ic: z.string().exactOptional(),
        slug__nic: z.string().exactOptional(),
        slug__iew: z.string().exactOptional(),
        slug__niew: z.string().exactOptional(),
        slug__isw: z.string().exactOptional(),
        slug__nisw: z.string().exactOptional(),
        slug__ie: z.string().exactOptional(),
        slug__nie: z.string().exactOptional(),
        slug__empty: z.string().exactOptional(),
        account__n: z.string().exactOptional(),
        account__ic: z.string().exactOptional(),
        account__nic: z.string().exactOptional(),
        account__iew: z.string().exactOptional(),
        account__niew: z.string().exactOptional(),
        account__isw: z.string().exactOptional(),
        account__nisw: z.string().exactOptional(),
        account__ie: z.string().exactOptional(),
        account__nie: z.string().exactOptional(),
        account__empty: z.string().exactOptional(),
        created__n: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        created__lt: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__gt: z.string().exactOptional(),
        last_updated__n: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        last_updated__lt: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__gt: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        contact__n: z.string().exactOptional(),
        contact_role__n: z.string().exactOptional(),
        contact_group__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_group_id__n: z.string().exactOptional(),
        site_group__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        asn_id__n: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/circuits/providers/',
    describeRoute({
      description: '',
      operationId: 'circuits_providers_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProviderSchema) } },
          description: '',
        },
      },
      tags: ['circuits'],
    }),
    validator('json', WritableProviderSchema),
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
    validator('json', WritableProviderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/circuits/providers/',
    describeRoute({
      description: '',
      operationId: 'circuits_providers_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['circuits'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/circuits/providers/',
    describeRoute({
      description: '',
      operationId: 'circuits_providers_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ProviderSchema) } },
          description: '',
        },
      },
      tags: ['circuits'],
    }),
    validator('json', WritableProviderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/circuits/providers/:id/',
    describeRoute({
      description: '',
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableProviderSchema),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableProviderSchema),
    (c) => { throw new Error('Not implemented') },
  )

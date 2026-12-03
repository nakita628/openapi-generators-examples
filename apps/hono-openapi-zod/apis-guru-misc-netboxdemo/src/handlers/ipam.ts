import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AggregateSchema,
  AvailableIPSchema,
  AvailablePrefixSchema,
  IPAddressSchema,
  PrefixSchema,
  RIRSchema,
  RoleSchema,
  ServiceSchema,
  VLANSchema,
  VLANGroupSchema,
  VRFSchema,
  WritableAggregateSchema,
  WritableAvailableIPSchema,
  WritableIPAddressSchema,
  WritablePrefixSchema,
  WritableServiceSchema,
  WritableVLANSchema,
  WritableVLANGroupSchema,
  WritableVRFSchema,
} from '../components'

export const ipamHandler = new Hono()
  .get(
    '/ipam/aggregates/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'ipam_aggregates_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(AggregateSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        date_added: z.string().exactOptional(),
        created: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        q: z.string().exactOptional(),
        family: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        prefix: z.string().exactOptional(),
        rir_id: z.string().exactOptional(),
        rir: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        date_added__n: z.string().exactOptional(),
        date_added__lte: z.string().exactOptional(),
        date_added__lt: z.string().exactOptional(),
        date_added__gte: z.string().exactOptional(),
        date_added__gt: z.string().exactOptional(),
        rir_id__n: z.string().exactOptional(),
        rir__n: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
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
  .post(
    '/ipam/aggregates/',
    describeRoute({
      description: '',
      operationId: 'ipam_aggregates_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(AggregateSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', WritableAggregateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/aggregates/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'ipam_aggregates_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AggregateSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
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
    '/ipam/aggregates/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_aggregates_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AggregateSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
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
    validator('json', WritableAggregateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/aggregates/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_aggregates_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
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
    '/ipam/aggregates/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_aggregates_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AggregateSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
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
    validator('json', WritableAggregateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/ip-addresses/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'ipam_ip-addresses_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(IPAddressSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        dns_name: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        created: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        q: z.string().exactOptional(),
        family: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        parent: z.string().exactOptional(),
        address: z.string().exactOptional(),
        mask_length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        vrf_id: z.string().exactOptional(),
        vrf: z.string().exactOptional(),
        device: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        virtual_machine_id: z.string().exactOptional(),
        virtual_machine: z.string().exactOptional(),
        interface: z.string().exactOptional(),
        interface_id: z.string().exactOptional(),
        assigned_to_interface: z.string().exactOptional(),
        status: z.string().exactOptional(),
        role: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        dns_name__n: z.string().exactOptional(),
        dns_name__ic: z.string().exactOptional(),
        dns_name__nic: z.string().exactOptional(),
        dns_name__iew: z.string().exactOptional(),
        dns_name__niew: z.string().exactOptional(),
        dns_name__isw: z.string().exactOptional(),
        dns_name__nisw: z.string().exactOptional(),
        dns_name__ie: z.string().exactOptional(),
        dns_name__nie: z.string().exactOptional(),
        tenant_group_id__n: z.string().exactOptional(),
        tenant_group__n: z.string().exactOptional(),
        tenant_id__n: z.string().exactOptional(),
        tenant__n: z.string().exactOptional(),
        vrf_id__n: z.string().exactOptional(),
        vrf__n: z.string().exactOptional(),
        virtual_machine_id__n: z.string().exactOptional(),
        virtual_machine__n: z.string().exactOptional(),
        interface__n: z.string().exactOptional(),
        interface_id__n: z.string().exactOptional(),
        status__n: z.string().exactOptional(),
        role__n: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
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
  .post(
    '/ipam/ip-addresses/',
    describeRoute({
      description: '',
      operationId: 'ipam_ip-addresses_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(IPAddressSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', WritableIPAddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/ip-addresses/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'ipam_ip-addresses_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IPAddressSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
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
    '/ipam/ip-addresses/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_ip-addresses_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IPAddressSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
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
    validator('json', WritableIPAddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/ip-addresses/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_ip-addresses_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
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
    '/ipam/ip-addresses/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_ip-addresses_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IPAddressSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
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
    validator('json', WritableIPAddressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/prefixes/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'ipam_prefixes_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(PrefixSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        is_pool: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        created: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        q: z.string().exactOptional(),
        family: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        prefix: z.string().exactOptional(),
        within: z.string().exactOptional(),
        within_include: z.string().exactOptional(),
        contains: z.string().exactOptional(),
        mask_length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        vrf_id: z.string().exactOptional(),
        vrf: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        vlan_id: z.string().exactOptional(),
        vlan_vid: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        role_id: z.string().exactOptional(),
        role: z.string().exactOptional(),
        status: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        tenant_group_id__n: z.string().exactOptional(),
        tenant_group__n: z.string().exactOptional(),
        tenant_id__n: z.string().exactOptional(),
        tenant__n: z.string().exactOptional(),
        vrf_id__n: z.string().exactOptional(),
        vrf__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        vlan_id__n: z.string().exactOptional(),
        role_id__n: z.string().exactOptional(),
        role__n: z.string().exactOptional(),
        status__n: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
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
  .post(
    '/ipam/prefixes/',
    describeRoute({
      description: '',
      operationId: 'ipam_prefixes_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(PrefixSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', WritablePrefixSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/prefixes/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'ipam_prefixes_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PrefixSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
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
    '/ipam/prefixes/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_prefixes_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PrefixSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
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
    validator('json', WritablePrefixSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/prefixes/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_prefixes_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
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
    '/ipam/prefixes/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_prefixes_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PrefixSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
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
    validator('json', WritablePrefixSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/prefixes/:id/available-ips/',
    describeRoute({
      description:
        'A convenience method for returning available IP addresses within a prefix. By default, the number of IPs\nreturned will be equivalent to PAGINATE_COUNT. An arbitrary limit (up to MAX_PAGE_SIZE, if set) may be passed,\nhowever results will not be paginated.\n\nThe advisory lock decorator uses a PostgreSQL advisory lock to prevent this API from being\ninvoked in parallel, which results in a race condition where multiple insertions can occur.',
      operationId: 'ipam_prefixes_available-ips_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(AvailableIPSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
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
  .post(
    '/ipam/prefixes/:id/available-ips/',
    describeRoute({
      description:
        'A convenience method for returning available IP addresses within a prefix. By default, the number of IPs\nreturned will be equivalent to PAGINATE_COUNT. An arbitrary limit (up to MAX_PAGE_SIZE, if set) may be passed,\nhowever results will not be paginated.\n\nThe advisory lock decorator uses a PostgreSQL advisory lock to prevent this API from being\ninvoked in parallel, which results in a race condition where multiple insertions can occur.',
      operationId: 'ipam_prefixes_available-ips_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(z.array(AvailableIPSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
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
    validator('json', WritableAvailableIPSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/prefixes/:id/available-prefixes/',
    describeRoute({
      description:
        'The advisory lock decorator uses a PostgreSQL advisory lock to prevent this API from being\ninvoked in parallel, which results in a race condition where multiple insertions can occur.',
      operationId: 'ipam_prefixes_available-prefixes_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(AvailablePrefixSchema)) } },
          description: '',
        },
      },
      summary: 'A convenience method for returning available child prefixes within a parent.',
      tags: ['ipam'],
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
  .post(
    '/ipam/prefixes/:id/available-prefixes/',
    describeRoute({
      description:
        'The advisory lock decorator uses a PostgreSQL advisory lock to prevent this API from being\ninvoked in parallel, which results in a race condition where multiple insertions can occur.',
      operationId: 'ipam_prefixes_available-prefixes_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(z.array(AvailablePrefixSchema)) } },
          description: '',
        },
      },
      summary: 'A convenience method for returning available child prefixes within a parent.',
      tags: ['ipam'],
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
    validator('json', WritablePrefixSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/rirs/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'ipam_rirs_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(RIRSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        is_private: z.string().exactOptional(),
        description: z.string().exactOptional(),
        q: z.string().exactOptional(),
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
        slug__n: z.string().exactOptional(),
        slug__ic: z.string().exactOptional(),
        slug__nic: z.string().exactOptional(),
        slug__iew: z.string().exactOptional(),
        slug__niew: z.string().exactOptional(),
        slug__isw: z.string().exactOptional(),
        slug__nisw: z.string().exactOptional(),
        slug__ie: z.string().exactOptional(),
        slug__nie: z.string().exactOptional(),
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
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
  .post(
    '/ipam/rirs/',
    describeRoute({
      description: '',
      operationId: 'ipam_rirs_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(RIRSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', RIRSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/rirs/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'ipam_rirs_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RIRSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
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
    '/ipam/rirs/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_rirs_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RIRSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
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
    validator('json', RIRSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/rirs/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_rirs_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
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
    '/ipam/rirs/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_rirs_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RIRSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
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
    validator('json', RIRSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/roles/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'ipam_roles_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(RoleSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        q: z.string().exactOptional(),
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
        slug__n: z.string().exactOptional(),
        slug__ic: z.string().exactOptional(),
        slug__nic: z.string().exactOptional(),
        slug__iew: z.string().exactOptional(),
        slug__niew: z.string().exactOptional(),
        slug__isw: z.string().exactOptional(),
        slug__nisw: z.string().exactOptional(),
        slug__ie: z.string().exactOptional(),
        slug__nie: z.string().exactOptional(),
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
  .post(
    '/ipam/roles/',
    describeRoute({
      description: '',
      operationId: 'ipam_roles_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(RoleSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', RoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/roles/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'ipam_roles_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RoleSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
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
    '/ipam/roles/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_roles_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RoleSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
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
    validator('json', RoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/roles/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_roles_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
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
    '/ipam/roles/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_roles_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RoleSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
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
    validator('json', RoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/services/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'ipam_services_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(ServiceSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        protocol: z.string().exactOptional(),
        port: z.string().exactOptional(),
        created: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        q: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        virtual_machine_id: z.string().exactOptional(),
        virtual_machine: z.string().exactOptional(),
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
        protocol__n: z.string().exactOptional(),
        port__n: z.string().exactOptional(),
        port__lte: z.string().exactOptional(),
        port__lt: z.string().exactOptional(),
        port__gte: z.string().exactOptional(),
        port__gt: z.string().exactOptional(),
        device_id__n: z.string().exactOptional(),
        device__n: z.string().exactOptional(),
        virtual_machine_id__n: z.string().exactOptional(),
        virtual_machine__n: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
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
  .post(
    '/ipam/services/',
    describeRoute({
      description: '',
      operationId: 'ipam_services_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ServiceSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', WritableServiceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/services/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'ipam_services_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServiceSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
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
    '/ipam/services/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_services_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServiceSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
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
    validator('json', WritableServiceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/services/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_services_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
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
    '/ipam/services/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_services_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServiceSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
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
    validator('json', WritableServiceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/vlan-groups/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'ipam_vlan-groups_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(VLANGroupSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        description: z.string().exactOptional(),
        q: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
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
        slug__n: z.string().exactOptional(),
        slug__ic: z.string().exactOptional(),
        slug__nic: z.string().exactOptional(),
        slug__iew: z.string().exactOptional(),
        slug__niew: z.string().exactOptional(),
        slug__isw: z.string().exactOptional(),
        slug__nisw: z.string().exactOptional(),
        slug__ie: z.string().exactOptional(),
        slug__nie: z.string().exactOptional(),
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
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
  .post(
    '/ipam/vlan-groups/',
    describeRoute({
      description: '',
      operationId: 'ipam_vlan-groups_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(VLANGroupSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', WritableVLANGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/vlan-groups/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'ipam_vlan-groups_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VLANGroupSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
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
    '/ipam/vlan-groups/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_vlan-groups_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VLANGroupSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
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
    validator('json', WritableVLANGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/vlan-groups/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_vlan-groups_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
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
    '/ipam/vlan-groups/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_vlan-groups_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VLANGroupSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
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
    validator('json', WritableVLANGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/vlans/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'ipam_vlans_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(VLANSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        vid: z.string().exactOptional(),
        name: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        created: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        q: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        group_id: z.string().exactOptional(),
        group: z.string().exactOptional(),
        role_id: z.string().exactOptional(),
        role: z.string().exactOptional(),
        status: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        vid__n: z.string().exactOptional(),
        vid__lte: z.string().exactOptional(),
        vid__lt: z.string().exactOptional(),
        vid__gte: z.string().exactOptional(),
        vid__gt: z.string().exactOptional(),
        name__n: z.string().exactOptional(),
        name__ic: z.string().exactOptional(),
        name__nic: z.string().exactOptional(),
        name__iew: z.string().exactOptional(),
        name__niew: z.string().exactOptional(),
        name__isw: z.string().exactOptional(),
        name__nisw: z.string().exactOptional(),
        name__ie: z.string().exactOptional(),
        name__nie: z.string().exactOptional(),
        tenant_group_id__n: z.string().exactOptional(),
        tenant_group__n: z.string().exactOptional(),
        tenant_id__n: z.string().exactOptional(),
        tenant__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        group_id__n: z.string().exactOptional(),
        group__n: z.string().exactOptional(),
        role_id__n: z.string().exactOptional(),
        role__n: z.string().exactOptional(),
        status__n: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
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
  .post(
    '/ipam/vlans/',
    describeRoute({
      description: '',
      operationId: 'ipam_vlans_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(VLANSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', WritableVLANSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/vlans/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'ipam_vlans_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VLANSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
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
    '/ipam/vlans/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_vlans_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VLANSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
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
    validator('json', WritableVLANSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/vlans/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_vlans_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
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
    '/ipam/vlans/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_vlans_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VLANSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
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
    validator('json', WritableVLANSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/vrfs/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'ipam_vrfs_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(VRFSchema),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        rd: z.string().exactOptional(),
        enforce_unique: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        created: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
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
        rd__n: z.string().exactOptional(),
        rd__ic: z.string().exactOptional(),
        rd__nic: z.string().exactOptional(),
        rd__iew: z.string().exactOptional(),
        rd__niew: z.string().exactOptional(),
        rd__isw: z.string().exactOptional(),
        rd__nisw: z.string().exactOptional(),
        rd__ie: z.string().exactOptional(),
        rd__nie: z.string().exactOptional(),
        tenant_group_id__n: z.string().exactOptional(),
        tenant_group__n: z.string().exactOptional(),
        tenant_id__n: z.string().exactOptional(),
        tenant__n: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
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
  .post(
    '/ipam/vrfs/',
    describeRoute({
      description: '',
      operationId: 'ipam_vrfs_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(VRFSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator('json', WritableVRFSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ipam/vrfs/:id/',
    describeRoute({
      description: 'Call to super to allow for caching',
      operationId: 'ipam_vrfs_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VRFSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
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
    '/ipam/vrfs/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_vrfs_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VRFSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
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
    validator('json', WritableVRFSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ipam/vrfs/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_vrfs_delete',
      responses: { '204': { description: '' } },
      tags: ['ipam'],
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
    '/ipam/vrfs/:id/',
    describeRoute({
      description: '',
      operationId: 'ipam_vrfs_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VRFSchema) } },
          description: '',
        },
      },
      tags: ['ipam'],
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
    validator('json', WritableVRFSchema),
    (c) => { throw new Error('Not implemented') },
  )

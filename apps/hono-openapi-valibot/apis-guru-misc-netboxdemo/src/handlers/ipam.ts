import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(AggregateSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          date_added: v.string(),
          created: v.string(),
          created__gte: v.string(),
          created__lte: v.string(),
          last_updated: v.string(),
          last_updated__gte: v.string(),
          last_updated__lte: v.string(),
          q: v.string(),
          family: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          prefix: v.string(),
          rir_id: v.string(),
          rir: v.string(),
          tag: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          date_added__n: v.string(),
          date_added__lte: v.string(),
          date_added__lt: v.string(),
          date_added__gte: v.string(),
          date_added__gt: v.string(),
          rir_id__n: v.string(),
          rir__n: v.string(),
          tag__n: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(IPAddressSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          dns_name: v.string(),
          tenant_group_id: v.string(),
          tenant_group: v.string(),
          tenant_id: v.string(),
          tenant: v.string(),
          created: v.string(),
          created__gte: v.string(),
          created__lte: v.string(),
          last_updated: v.string(),
          last_updated__gte: v.string(),
          last_updated__lte: v.string(),
          q: v.string(),
          family: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          parent: v.string(),
          address: v.string(),
          mask_length: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          vrf_id: v.string(),
          vrf: v.string(),
          device: v.string(),
          device_id: v.string(),
          virtual_machine_id: v.string(),
          virtual_machine: v.string(),
          interface: v.string(),
          interface_id: v.string(),
          assigned_to_interface: v.string(),
          status: v.string(),
          role: v.string(),
          tag: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          dns_name__n: v.string(),
          dns_name__ic: v.string(),
          dns_name__nic: v.string(),
          dns_name__iew: v.string(),
          dns_name__niew: v.string(),
          dns_name__isw: v.string(),
          dns_name__nisw: v.string(),
          dns_name__ie: v.string(),
          dns_name__nie: v.string(),
          tenant_group_id__n: v.string(),
          tenant_group__n: v.string(),
          tenant_id__n: v.string(),
          tenant__n: v.string(),
          vrf_id__n: v.string(),
          vrf__n: v.string(),
          virtual_machine_id__n: v.string(),
          virtual_machine__n: v.string(),
          interface__n: v.string(),
          interface_id__n: v.string(),
          status__n: v.string(),
          role__n: v.string(),
          tag__n: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(PrefixSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          is_pool: v.string(),
          tenant_group_id: v.string(),
          tenant_group: v.string(),
          tenant_id: v.string(),
          tenant: v.string(),
          created: v.string(),
          created__gte: v.string(),
          created__lte: v.string(),
          last_updated: v.string(),
          last_updated__gte: v.string(),
          last_updated__lte: v.string(),
          q: v.string(),
          family: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          prefix: v.string(),
          within: v.string(),
          within_include: v.string(),
          contains: v.string(),
          mask_length: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          vrf_id: v.string(),
          vrf: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_id: v.string(),
          site: v.string(),
          vlan_id: v.string(),
          vlan_vid: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          role_id: v.string(),
          role: v.string(),
          status: v.string(),
          tag: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          tenant_group_id__n: v.string(),
          tenant_group__n: v.string(),
          tenant_id__n: v.string(),
          tenant__n: v.string(),
          vrf_id__n: v.string(),
          vrf__n: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          vlan_id__n: v.string(),
          role_id__n: v.string(),
          role__n: v.string(),
          status__n: v.string(),
          tag__n: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
          content: { 'application/json': { schema: resolver(v.array(AvailableIPSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
          content: { 'application/json': { schema: resolver(v.array(AvailableIPSchema)) } },
          description: '',
        },
      },
      tags: ['ipam'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
          content: { 'application/json': { schema: resolver(v.array(AvailablePrefixSchema)) } },
          description: '',
        },
      },
      summary: 'A convenience method for returning available child prefixes within a parent.',
      tags: ['ipam'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
          content: { 'application/json': { schema: resolver(v.array(AvailablePrefixSchema)) } },
          description: '',
        },
      },
      summary: 'A convenience method for returning available child prefixes within a parent.',
      tags: ['ipam'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(RIRSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          slug: v.string(),
          is_private: v.string(),
          description: v.string(),
          q: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          slug__n: v.string(),
          slug__ic: v.string(),
          slug__nic: v.string(),
          slug__iew: v.string(),
          slug__niew: v.string(),
          slug__isw: v.string(),
          slug__nisw: v.string(),
          slug__ie: v.string(),
          slug__nie: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(RoleSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          slug: v.string(),
          q: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          slug__n: v.string(),
          slug__ic: v.string(),
          slug__nic: v.string(),
          slug__iew: v.string(),
          slug__niew: v.string(),
          slug__isw: v.string(),
          slug__nisw: v.string(),
          slug__ie: v.string(),
          slug__nie: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(ServiceSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          protocol: v.string(),
          port: v.string(),
          created: v.string(),
          created__gte: v.string(),
          created__lte: v.string(),
          last_updated: v.string(),
          last_updated__gte: v.string(),
          last_updated__lte: v.string(),
          q: v.string(),
          device_id: v.string(),
          device: v.string(),
          virtual_machine_id: v.string(),
          virtual_machine: v.string(),
          tag: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          protocol__n: v.string(),
          port__n: v.string(),
          port__lte: v.string(),
          port__lt: v.string(),
          port__gte: v.string(),
          port__gt: v.string(),
          device_id__n: v.string(),
          device__n: v.string(),
          virtual_machine_id__n: v.string(),
          virtual_machine__n: v.string(),
          tag__n: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(VLANGroupSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          slug: v.string(),
          description: v.string(),
          q: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_id: v.string(),
          site: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          slug__n: v.string(),
          slug__ic: v.string(),
          slug__nic: v.string(),
          slug__iew: v.string(),
          slug__niew: v.string(),
          slug__isw: v.string(),
          slug__nisw: v.string(),
          slug__ie: v.string(),
          slug__nie: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(VLANSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          vid: v.string(),
          name: v.string(),
          tenant_group_id: v.string(),
          tenant_group: v.string(),
          tenant_id: v.string(),
          tenant: v.string(),
          created: v.string(),
          created__gte: v.string(),
          created__lte: v.string(),
          last_updated: v.string(),
          last_updated__gte: v.string(),
          last_updated__lte: v.string(),
          q: v.string(),
          region_id: v.string(),
          region: v.string(),
          site_id: v.string(),
          site: v.string(),
          group_id: v.string(),
          group: v.string(),
          role_id: v.string(),
          role: v.string(),
          status: v.string(),
          tag: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          vid__n: v.string(),
          vid__lte: v.string(),
          vid__lt: v.string(),
          vid__gte: v.string(),
          vid__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          tenant_group_id__n: v.string(),
          tenant_group__n: v.string(),
          tenant_id__n: v.string(),
          tenant__n: v.string(),
          region_id__n: v.string(),
          region__n: v.string(),
          site_id__n: v.string(),
          site__n: v.string(),
          group_id__n: v.string(),
          group__n: v.string(),
          role_id__n: v.string(),
          role__n: v.string(),
          status__n: v.string(),
          tag__n: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(VRFSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          rd: v.string(),
          enforce_unique: v.string(),
          tenant_group_id: v.string(),
          tenant_group: v.string(),
          tenant_id: v.string(),
          tenant: v.string(),
          created: v.string(),
          created__gte: v.string(),
          created__lte: v.string(),
          last_updated: v.string(),
          last_updated__gte: v.string(),
          last_updated__lte: v.string(),
          q: v.string(),
          tag: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          rd__n: v.string(),
          rd__ic: v.string(),
          rd__nic: v.string(),
          rd__iew: v.string(),
          rd__niew: v.string(),
          rd__isw: v.string(),
          rd__nisw: v.string(),
          rd__ie: v.string(),
          rd__nie: v.string(),
          tenant_group_id__n: v.string(),
          tenant_group__n: v.string(),
          tenant_id__n: v.string(),
          tenant__n: v.string(),
          tag__n: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', WritableVRFSchema),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  WirelessLANSchema,
  WirelessLANGroupSchema,
  WirelessLinkSchema,
  WritableWirelessLANSchema,
  WritableWirelessLANGroupSchema,
  WritableWirelessLinkSchema,
} from '../components'

export const wirelessHandler = new Hono()
  .get(
    '/wireless/wireless-lan-groups/',
    describeRoute({
      description: '',
      operationId: 'wireless_wireless-lan-groups_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(WirelessLANGroupSchema).array(),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['wireless'],
    }),
    validator(
      'query',
      type({
        'id?': 'string',
        'name?': 'string',
        'slug?': 'string',
        'description?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'tag?': 'string',
        'parent_id?': 'string',
        'parent?': 'string',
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
        'name__empty?': 'string',
        'slug__n?': 'string',
        'slug__ic?': 'string',
        'slug__nic?': 'string',
        'slug__iew?': 'string',
        'slug__niew?': 'string',
        'slug__isw?': 'string',
        'slug__nisw?': 'string',
        'slug__ie?': 'string',
        'slug__nie?': 'string',
        'slug__empty?': 'string',
        'description__n?': 'string',
        'description__ic?': 'string',
        'description__nic?': 'string',
        'description__iew?': 'string',
        'description__niew?': 'string',
        'description__isw?': 'string',
        'description__nisw?': 'string',
        'description__ie?': 'string',
        'description__nie?': 'string',
        'description__empty?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'parent_id__n?': 'string',
        'parent__n?': 'string',
        'ordering?': 'string',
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
  .put(
    '/wireless/wireless-lan-groups/',
    describeRoute({
      description: '',
      operationId: 'wireless_wireless-lan-groups_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WirelessLANGroupSchema) } },
          description: '',
        },
      },
      tags: ['wireless'],
    }),
    validator('json', WritableWirelessLANGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wireless/wireless-lan-groups/',
    describeRoute({
      description: '',
      operationId: 'wireless_wireless-lan-groups_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(WirelessLANGroupSchema) } },
          description: '',
        },
      },
      tags: ['wireless'],
    }),
    validator('json', WritableWirelessLANGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wireless/wireless-lan-groups/',
    describeRoute({
      description: '',
      operationId: 'wireless_wireless-lan-groups_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['wireless'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/wireless/wireless-lan-groups/',
    describeRoute({
      description: '',
      operationId: 'wireless_wireless-lan-groups_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WirelessLANGroupSchema) } },
          description: '',
        },
      },
      tags: ['wireless'],
    }),
    validator('json', WritableWirelessLANGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wireless/wireless-lan-groups/:id/',
    describeRoute({
      description: '',
      operationId: 'wireless_wireless-lan-groups_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WirelessLANGroupSchema) } },
          description: '',
        },
      },
      tags: ['wireless'],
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
    '/wireless/wireless-lan-groups/:id/',
    describeRoute({
      description: '',
      operationId: 'wireless_wireless-lan-groups_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WirelessLANGroupSchema) } },
          description: '',
        },
      },
      tags: ['wireless'],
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
    validator('json', WritableWirelessLANGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wireless/wireless-lan-groups/:id/',
    describeRoute({
      description: '',
      operationId: 'wireless_wireless-lan-groups_delete',
      responses: { '204': { description: '' } },
      tags: ['wireless'],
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
    '/wireless/wireless-lan-groups/:id/',
    describeRoute({
      description: '',
      operationId: 'wireless_wireless-lan-groups_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WirelessLANGroupSchema) } },
          description: '',
        },
      },
      tags: ['wireless'],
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
    validator('json', WritableWirelessLANGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wireless/wireless-lans/',
    describeRoute({
      description: '',
      operationId: 'wireless_wireless-lans_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(WirelessLANSchema).array(),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['wireless'],
    }),
    validator(
      'query',
      type({
        'id?': 'string',
        'ssid?': 'string',
        'auth_psk?': 'string',
        'description?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'tag?': 'string',
        'tenant_group_id?': 'string',
        'tenant_group?': 'string',
        'tenant_id?': 'string',
        'tenant?': 'string',
        'group_id?': 'string',
        'group?': 'string',
        'status?': 'string',
        'vlan_id?': 'string',
        'auth_type?': 'string',
        'auth_cipher?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'ssid__n?': 'string',
        'ssid__ic?': 'string',
        'ssid__nic?': 'string',
        'ssid__iew?': 'string',
        'ssid__niew?': 'string',
        'ssid__isw?': 'string',
        'ssid__nisw?': 'string',
        'ssid__ie?': 'string',
        'ssid__nie?': 'string',
        'ssid__empty?': 'string',
        'auth_psk__n?': 'string',
        'auth_psk__ic?': 'string',
        'auth_psk__nic?': 'string',
        'auth_psk__iew?': 'string',
        'auth_psk__niew?': 'string',
        'auth_psk__isw?': 'string',
        'auth_psk__nisw?': 'string',
        'auth_psk__ie?': 'string',
        'auth_psk__nie?': 'string',
        'auth_psk__empty?': 'string',
        'description__n?': 'string',
        'description__ic?': 'string',
        'description__nic?': 'string',
        'description__iew?': 'string',
        'description__niew?': 'string',
        'description__isw?': 'string',
        'description__nisw?': 'string',
        'description__ie?': 'string',
        'description__nie?': 'string',
        'description__empty?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'tenant_group_id__n?': 'string',
        'tenant_group__n?': 'string',
        'tenant_id__n?': 'string',
        'tenant__n?': 'string',
        'group_id__n?': 'string',
        'group__n?': 'string',
        'status__n?': 'string',
        'vlan_id__n?': 'string',
        'auth_type__n?': 'string',
        'auth_cipher__n?': 'string',
        'ordering?': 'string',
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
  .put(
    '/wireless/wireless-lans/',
    describeRoute({
      description: '',
      operationId: 'wireless_wireless-lans_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WirelessLANSchema) } },
          description: '',
        },
      },
      tags: ['wireless'],
    }),
    validator('json', WritableWirelessLANSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wireless/wireless-lans/',
    describeRoute({
      description: '',
      operationId: 'wireless_wireless-lans_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(WirelessLANSchema) } },
          description: '',
        },
      },
      tags: ['wireless'],
    }),
    validator('json', WritableWirelessLANSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wireless/wireless-lans/',
    describeRoute({
      description: '',
      operationId: 'wireless_wireless-lans_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['wireless'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/wireless/wireless-lans/',
    describeRoute({
      description: '',
      operationId: 'wireless_wireless-lans_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WirelessLANSchema) } },
          description: '',
        },
      },
      tags: ['wireless'],
    }),
    validator('json', WritableWirelessLANSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wireless/wireless-lans/:id/',
    describeRoute({
      description: '',
      operationId: 'wireless_wireless-lans_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WirelessLANSchema) } },
          description: '',
        },
      },
      tags: ['wireless'],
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
    '/wireless/wireless-lans/:id/',
    describeRoute({
      description: '',
      operationId: 'wireless_wireless-lans_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WirelessLANSchema) } },
          description: '',
        },
      },
      tags: ['wireless'],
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
    validator('json', WritableWirelessLANSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wireless/wireless-lans/:id/',
    describeRoute({
      description: '',
      operationId: 'wireless_wireless-lans_delete',
      responses: { '204': { description: '' } },
      tags: ['wireless'],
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
    '/wireless/wireless-lans/:id/',
    describeRoute({
      description: '',
      operationId: 'wireless_wireless-lans_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WirelessLANSchema) } },
          description: '',
        },
      },
      tags: ['wireless'],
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
    validator('json', WritableWirelessLANSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wireless/wireless-links/',
    describeRoute({
      description: '',
      operationId: 'wireless_wireless-links_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  count: 'number.integer',
                  'next?': 'string.url | null',
                  'previous?': 'string.url | null',
                  results: type(WirelessLinkSchema).array(),
                }),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['wireless'],
    }),
    validator(
      'query',
      type({
        'id?': 'string',
        'ssid?': 'string',
        'auth_psk?': 'string',
        'description?': 'string',
        'created?': 'string',
        'last_updated?': 'string',
        'q?': 'string',
        'tag?': 'string',
        'tenant_group_id?': 'string',
        'tenant_group?': 'string',
        'tenant_id?': 'string',
        'tenant?': 'string',
        'interface_a_id?': 'string',
        'interface_b_id?': 'string',
        'status?': 'string',
        'auth_type?': 'string',
        'auth_cipher?': 'string',
        'id__n?': 'string',
        'id__lte?': 'string',
        'id__lt?': 'string',
        'id__gte?': 'string',
        'id__gt?': 'string',
        'ssid__n?': 'string',
        'ssid__ic?': 'string',
        'ssid__nic?': 'string',
        'ssid__iew?': 'string',
        'ssid__niew?': 'string',
        'ssid__isw?': 'string',
        'ssid__nisw?': 'string',
        'ssid__ie?': 'string',
        'ssid__nie?': 'string',
        'ssid__empty?': 'string',
        'auth_psk__n?': 'string',
        'auth_psk__ic?': 'string',
        'auth_psk__nic?': 'string',
        'auth_psk__iew?': 'string',
        'auth_psk__niew?': 'string',
        'auth_psk__isw?': 'string',
        'auth_psk__nisw?': 'string',
        'auth_psk__ie?': 'string',
        'auth_psk__nie?': 'string',
        'auth_psk__empty?': 'string',
        'description__n?': 'string',
        'description__ic?': 'string',
        'description__nic?': 'string',
        'description__iew?': 'string',
        'description__niew?': 'string',
        'description__isw?': 'string',
        'description__nisw?': 'string',
        'description__ie?': 'string',
        'description__nie?': 'string',
        'description__empty?': 'string',
        'created__n?': 'string',
        'created__lte?': 'string',
        'created__lt?': 'string',
        'created__gte?': 'string',
        'created__gt?': 'string',
        'last_updated__n?': 'string',
        'last_updated__lte?': 'string',
        'last_updated__lt?': 'string',
        'last_updated__gte?': 'string',
        'last_updated__gt?': 'string',
        'tag__n?': 'string',
        'tenant_group_id__n?': 'string',
        'tenant_group__n?': 'string',
        'tenant_id__n?': 'string',
        'tenant__n?': 'string',
        'interface_a_id__n?': 'string',
        'interface_a_id__lte?': 'string',
        'interface_a_id__lt?': 'string',
        'interface_a_id__gte?': 'string',
        'interface_a_id__gt?': 'string',
        'interface_b_id__n?': 'string',
        'interface_b_id__lte?': 'string',
        'interface_b_id__lt?': 'string',
        'interface_b_id__gte?': 'string',
        'interface_b_id__gt?': 'string',
        'status__n?': 'string',
        'auth_type__n?': 'string',
        'auth_cipher__n?': 'string',
        'ordering?': 'string',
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
  .put(
    '/wireless/wireless-links/',
    describeRoute({
      description: '',
      operationId: 'wireless_wireless-links_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WirelessLinkSchema) } },
          description: '',
        },
      },
      tags: ['wireless'],
    }),
    validator('json', WritableWirelessLinkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wireless/wireless-links/',
    describeRoute({
      description: '',
      operationId: 'wireless_wireless-links_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(WirelessLinkSchema) } },
          description: '',
        },
      },
      tags: ['wireless'],
    }),
    validator('json', WritableWirelessLinkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wireless/wireless-links/',
    describeRoute({
      description: '',
      operationId: 'wireless_wireless-links_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['wireless'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/wireless/wireless-links/',
    describeRoute({
      description: '',
      operationId: 'wireless_wireless-links_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WirelessLinkSchema) } },
          description: '',
        },
      },
      tags: ['wireless'],
    }),
    validator('json', WritableWirelessLinkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wireless/wireless-links/:id/',
    describeRoute({
      description: '',
      operationId: 'wireless_wireless-links_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WirelessLinkSchema) } },
          description: '',
        },
      },
      tags: ['wireless'],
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
    '/wireless/wireless-links/:id/',
    describeRoute({
      description: '',
      operationId: 'wireless_wireless-links_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WirelessLinkSchema) } },
          description: '',
        },
      },
      tags: ['wireless'],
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
    validator('json', WritableWirelessLinkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wireless/wireless-links/:id/',
    describeRoute({
      description: '',
      operationId: 'wireless_wireless-links_delete',
      responses: { '204': { description: '' } },
      tags: ['wireless'],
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
    '/wireless/wireless-links/:id/',
    describeRoute({
      description: '',
      operationId: 'wireless_wireless-links_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WirelessLinkSchema) } },
          description: '',
        },
      },
      tags: ['wireless'],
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
    validator('json', WritableWirelessLinkSchema),
    (c) => { throw new Error('Not implemented') },
  )

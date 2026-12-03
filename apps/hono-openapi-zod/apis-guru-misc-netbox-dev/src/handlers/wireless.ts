import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(WirelessLANGroupSchema),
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
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        parent_id: z.string().exactOptional(),
        parent: z.string().exactOptional(),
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
        parent_id__n: z.string().exactOptional(),
        parent__n: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(WirelessLANSchema),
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
      z.object({
        id: z.string().exactOptional(),
        ssid: z.string().exactOptional(),
        auth_psk: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        group_id: z.string().exactOptional(),
        group: z.string().exactOptional(),
        status: z.string().exactOptional(),
        vlan_id: z.string().exactOptional(),
        auth_type: z.string().exactOptional(),
        auth_cipher: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        ssid__n: z.string().exactOptional(),
        ssid__ic: z.string().exactOptional(),
        ssid__nic: z.string().exactOptional(),
        ssid__iew: z.string().exactOptional(),
        ssid__niew: z.string().exactOptional(),
        ssid__isw: z.string().exactOptional(),
        ssid__nisw: z.string().exactOptional(),
        ssid__ie: z.string().exactOptional(),
        ssid__nie: z.string().exactOptional(),
        ssid__empty: z.string().exactOptional(),
        auth_psk__n: z.string().exactOptional(),
        auth_psk__ic: z.string().exactOptional(),
        auth_psk__nic: z.string().exactOptional(),
        auth_psk__iew: z.string().exactOptional(),
        auth_psk__niew: z.string().exactOptional(),
        auth_psk__isw: z.string().exactOptional(),
        auth_psk__nisw: z.string().exactOptional(),
        auth_psk__ie: z.string().exactOptional(),
        auth_psk__nie: z.string().exactOptional(),
        auth_psk__empty: z.string().exactOptional(),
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
        tenant_group_id__n: z.string().exactOptional(),
        tenant_group__n: z.string().exactOptional(),
        tenant_id__n: z.string().exactOptional(),
        tenant__n: z.string().exactOptional(),
        group_id__n: z.string().exactOptional(),
        group__n: z.string().exactOptional(),
        status__n: z.string().exactOptional(),
        vlan_id__n: z.string().exactOptional(),
        auth_type__n: z.string().exactOptional(),
        auth_cipher__n: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
                z.object({
                  count: z.int(),
                  next: z.url().nullable().exactOptional(),
                  previous: z.url().nullable().exactOptional(),
                  results: z.array(WirelessLinkSchema),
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
      z.object({
        id: z.string().exactOptional(),
        ssid: z.string().exactOptional(),
        auth_psk: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        interface_a_id: z.string().exactOptional(),
        interface_b_id: z.string().exactOptional(),
        status: z.string().exactOptional(),
        auth_type: z.string().exactOptional(),
        auth_cipher: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        ssid__n: z.string().exactOptional(),
        ssid__ic: z.string().exactOptional(),
        ssid__nic: z.string().exactOptional(),
        ssid__iew: z.string().exactOptional(),
        ssid__niew: z.string().exactOptional(),
        ssid__isw: z.string().exactOptional(),
        ssid__nisw: z.string().exactOptional(),
        ssid__ie: z.string().exactOptional(),
        ssid__nie: z.string().exactOptional(),
        ssid__empty: z.string().exactOptional(),
        auth_psk__n: z.string().exactOptional(),
        auth_psk__ic: z.string().exactOptional(),
        auth_psk__nic: z.string().exactOptional(),
        auth_psk__iew: z.string().exactOptional(),
        auth_psk__niew: z.string().exactOptional(),
        auth_psk__isw: z.string().exactOptional(),
        auth_psk__nisw: z.string().exactOptional(),
        auth_psk__ie: z.string().exactOptional(),
        auth_psk__nie: z.string().exactOptional(),
        auth_psk__empty: z.string().exactOptional(),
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
        tenant_group_id__n: z.string().exactOptional(),
        tenant_group__n: z.string().exactOptional(),
        tenant_id__n: z.string().exactOptional(),
        tenant__n: z.string().exactOptional(),
        interface_a_id__n: z.string().exactOptional(),
        interface_a_id__lte: z.string().exactOptional(),
        interface_a_id__lt: z.string().exactOptional(),
        interface_a_id__gte: z.string().exactOptional(),
        interface_a_id__gt: z.string().exactOptional(),
        interface_b_id__n: z.string().exactOptional(),
        interface_b_id__lte: z.string().exactOptional(),
        interface_b_id__lt: z.string().exactOptional(),
        interface_b_id__gte: z.string().exactOptional(),
        interface_b_id__gt: z.string().exactOptional(),
        status__n: z.string().exactOptional(),
        auth_type__n: z.string().exactOptional(),
        auth_cipher__n: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', WritableWirelessLinkSchema),
    (c) => { throw new Error('Not implemented') },
  )

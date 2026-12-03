import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(WirelessLANGroupSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          slug: v.string(),
          description: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          parent_id: v.string(),
          parent: v.string(),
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
          name__empty: v.string(),
          slug__n: v.string(),
          slug__ic: v.string(),
          slug__nic: v.string(),
          slug__iew: v.string(),
          slug__niew: v.string(),
          slug__isw: v.string(),
          slug__nisw: v.string(),
          slug__ie: v.string(),
          slug__nie: v.string(),
          slug__empty: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          parent_id__n: v.string(),
          parent__n: v.string(),
          ordering: v.string(),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(WirelessLANSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          ssid: v.string(),
          auth_psk: v.string(),
          description: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          tenant_group_id: v.string(),
          tenant_group: v.string(),
          tenant_id: v.string(),
          tenant: v.string(),
          group_id: v.string(),
          group: v.string(),
          status: v.string(),
          vlan_id: v.string(),
          auth_type: v.string(),
          auth_cipher: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          ssid__n: v.string(),
          ssid__ic: v.string(),
          ssid__nic: v.string(),
          ssid__iew: v.string(),
          ssid__niew: v.string(),
          ssid__isw: v.string(),
          ssid__nisw: v.string(),
          ssid__ie: v.string(),
          ssid__nie: v.string(),
          ssid__empty: v.string(),
          auth_psk__n: v.string(),
          auth_psk__ic: v.string(),
          auth_psk__nic: v.string(),
          auth_psk__iew: v.string(),
          auth_psk__niew: v.string(),
          auth_psk__isw: v.string(),
          auth_psk__nisw: v.string(),
          auth_psk__ie: v.string(),
          auth_psk__nie: v.string(),
          auth_psk__empty: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          tenant_group_id__n: v.string(),
          tenant_group__n: v.string(),
          tenant_id__n: v.string(),
          tenant__n: v.string(),
          group_id__n: v.string(),
          group__n: v.string(),
          status__n: v.string(),
          vlan_id__n: v.string(),
          auth_type__n: v.string(),
          auth_cipher__n: v.string(),
          ordering: v.string(),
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
                v.object({
                  count: v.pipe(v.number(), v.integer()),
                  next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
                  results: v.array(WirelessLinkSchema),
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
      v.partial(
        v.object({
          id: v.string(),
          ssid: v.string(),
          auth_psk: v.string(),
          description: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          tenant_group_id: v.string(),
          tenant_group: v.string(),
          tenant_id: v.string(),
          tenant: v.string(),
          interface_a_id: v.string(),
          interface_b_id: v.string(),
          status: v.string(),
          auth_type: v.string(),
          auth_cipher: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          ssid__n: v.string(),
          ssid__ic: v.string(),
          ssid__nic: v.string(),
          ssid__iew: v.string(),
          ssid__niew: v.string(),
          ssid__isw: v.string(),
          ssid__nisw: v.string(),
          ssid__ie: v.string(),
          ssid__nie: v.string(),
          ssid__empty: v.string(),
          auth_psk__n: v.string(),
          auth_psk__ic: v.string(),
          auth_psk__nic: v.string(),
          auth_psk__iew: v.string(),
          auth_psk__niew: v.string(),
          auth_psk__isw: v.string(),
          auth_psk__nisw: v.string(),
          auth_psk__ie: v.string(),
          auth_psk__nie: v.string(),
          auth_psk__empty: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          tenant_group_id__n: v.string(),
          tenant_group__n: v.string(),
          tenant_id__n: v.string(),
          tenant__n: v.string(),
          interface_a_id__n: v.string(),
          interface_a_id__lte: v.string(),
          interface_a_id__lt: v.string(),
          interface_a_id__gte: v.string(),
          interface_a_id__gt: v.string(),
          interface_b_id__n: v.string(),
          interface_b_id__lte: v.string(),
          interface_b_id__lt: v.string(),
          interface_b_id__gte: v.string(),
          interface_b_id__gt: v.string(),
          status__n: v.string(),
          auth_type__n: v.string(),
          auth_cipher__n: v.string(),
          ordering: v.string(),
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
    validator('json', WritableWirelessLinkSchema),
    (c) => { throw new Error('Not implemented') },
  )

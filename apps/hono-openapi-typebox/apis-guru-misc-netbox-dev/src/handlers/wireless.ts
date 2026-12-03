import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  WirelessLANSchema,
  WirelessLANGroupSchema,
  WirelessLinkSchema,
  WritableWirelessLANSchema,
  WritableWirelessLANGroupSchema,
  WritableWirelessLinkSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(WirelessLANGroupSchema),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          slug: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          created: Type.Optional(Type.String()),
          last_updated: Type.Optional(Type.String()),
          q: Type.Optional(Type.String()),
          tag: Type.Optional(Type.String()),
          parent_id: Type.Optional(Type.String()),
          parent: Type.Optional(Type.String()),
          id__n: Type.Optional(Type.String()),
          id__lte: Type.Optional(Type.String()),
          id__lt: Type.Optional(Type.String()),
          id__gte: Type.Optional(Type.String()),
          id__gt: Type.Optional(Type.String()),
          name__n: Type.Optional(Type.String()),
          name__ic: Type.Optional(Type.String()),
          name__nic: Type.Optional(Type.String()),
          name__iew: Type.Optional(Type.String()),
          name__niew: Type.Optional(Type.String()),
          name__isw: Type.Optional(Type.String()),
          name__nisw: Type.Optional(Type.String()),
          name__ie: Type.Optional(Type.String()),
          name__nie: Type.Optional(Type.String()),
          name__empty: Type.Optional(Type.String()),
          slug__n: Type.Optional(Type.String()),
          slug__ic: Type.Optional(Type.String()),
          slug__nic: Type.Optional(Type.String()),
          slug__iew: Type.Optional(Type.String()),
          slug__niew: Type.Optional(Type.String()),
          slug__isw: Type.Optional(Type.String()),
          slug__nisw: Type.Optional(Type.String()),
          slug__ie: Type.Optional(Type.String()),
          slug__nie: Type.Optional(Type.String()),
          slug__empty: Type.Optional(Type.String()),
          description__n: Type.Optional(Type.String()),
          description__ic: Type.Optional(Type.String()),
          description__nic: Type.Optional(Type.String()),
          description__iew: Type.Optional(Type.String()),
          description__niew: Type.Optional(Type.String()),
          description__isw: Type.Optional(Type.String()),
          description__nisw: Type.Optional(Type.String()),
          description__ie: Type.Optional(Type.String()),
          description__nie: Type.Optional(Type.String()),
          description__empty: Type.Optional(Type.String()),
          created__n: Type.Optional(Type.String()),
          created__lte: Type.Optional(Type.String()),
          created__lt: Type.Optional(Type.String()),
          created__gte: Type.Optional(Type.String()),
          created__gt: Type.Optional(Type.String()),
          last_updated__n: Type.Optional(Type.String()),
          last_updated__lte: Type.Optional(Type.String()),
          last_updated__lt: Type.Optional(Type.String()),
          last_updated__gte: Type.Optional(Type.String()),
          last_updated__gt: Type.Optional(Type.String()),
          tag__n: Type.Optional(Type.String()),
          parent_id__n: Type.Optional(Type.String()),
          parent__n: Type.Optional(Type.String()),
          ordering: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WirelessLANGroupSchema)) },
          },
          description: '',
        },
      },
      tags: ['wireless'],
    }),
    validator('json', toStandardSchemaV1(WritableWirelessLANGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wireless/wireless-lan-groups/',
    describeRoute({
      description: '',
      operationId: 'wireless_wireless-lan-groups_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WirelessLANGroupSchema)) },
          },
          description: '',
        },
      },
      tags: ['wireless'],
    }),
    validator('json', toStandardSchemaV1(WritableWirelessLANGroupSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WirelessLANGroupSchema)) },
          },
          description: '',
        },
      },
      tags: ['wireless'],
    }),
    validator('json', toStandardSchemaV1(WritableWirelessLANGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wireless/wireless-lan-groups/:id/',
    describeRoute({
      description: '',
      operationId: 'wireless_wireless-lan-groups_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WirelessLANGroupSchema)) },
          },
          description: '',
        },
      },
      tags: ['wireless'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WirelessLANGroupSchema)) },
          },
          description: '',
        },
      },
      tags: ['wireless'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(WritableWirelessLANGroupSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WirelessLANGroupSchema)) },
          },
          description: '',
        },
      },
      tags: ['wireless'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(WritableWirelessLANGroupSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(WirelessLANSchema),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          ssid: Type.Optional(Type.String()),
          auth_psk: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          created: Type.Optional(Type.String()),
          last_updated: Type.Optional(Type.String()),
          q: Type.Optional(Type.String()),
          tag: Type.Optional(Type.String()),
          tenant_group_id: Type.Optional(Type.String()),
          tenant_group: Type.Optional(Type.String()),
          tenant_id: Type.Optional(Type.String()),
          tenant: Type.Optional(Type.String()),
          group_id: Type.Optional(Type.String()),
          group: Type.Optional(Type.String()),
          status: Type.Optional(Type.String()),
          vlan_id: Type.Optional(Type.String()),
          auth_type: Type.Optional(Type.String()),
          auth_cipher: Type.Optional(Type.String()),
          id__n: Type.Optional(Type.String()),
          id__lte: Type.Optional(Type.String()),
          id__lt: Type.Optional(Type.String()),
          id__gte: Type.Optional(Type.String()),
          id__gt: Type.Optional(Type.String()),
          ssid__n: Type.Optional(Type.String()),
          ssid__ic: Type.Optional(Type.String()),
          ssid__nic: Type.Optional(Type.String()),
          ssid__iew: Type.Optional(Type.String()),
          ssid__niew: Type.Optional(Type.String()),
          ssid__isw: Type.Optional(Type.String()),
          ssid__nisw: Type.Optional(Type.String()),
          ssid__ie: Type.Optional(Type.String()),
          ssid__nie: Type.Optional(Type.String()),
          ssid__empty: Type.Optional(Type.String()),
          auth_psk__n: Type.Optional(Type.String()),
          auth_psk__ic: Type.Optional(Type.String()),
          auth_psk__nic: Type.Optional(Type.String()),
          auth_psk__iew: Type.Optional(Type.String()),
          auth_psk__niew: Type.Optional(Type.String()),
          auth_psk__isw: Type.Optional(Type.String()),
          auth_psk__nisw: Type.Optional(Type.String()),
          auth_psk__ie: Type.Optional(Type.String()),
          auth_psk__nie: Type.Optional(Type.String()),
          auth_psk__empty: Type.Optional(Type.String()),
          description__n: Type.Optional(Type.String()),
          description__ic: Type.Optional(Type.String()),
          description__nic: Type.Optional(Type.String()),
          description__iew: Type.Optional(Type.String()),
          description__niew: Type.Optional(Type.String()),
          description__isw: Type.Optional(Type.String()),
          description__nisw: Type.Optional(Type.String()),
          description__ie: Type.Optional(Type.String()),
          description__nie: Type.Optional(Type.String()),
          description__empty: Type.Optional(Type.String()),
          created__n: Type.Optional(Type.String()),
          created__lte: Type.Optional(Type.String()),
          created__lt: Type.Optional(Type.String()),
          created__gte: Type.Optional(Type.String()),
          created__gt: Type.Optional(Type.String()),
          last_updated__n: Type.Optional(Type.String()),
          last_updated__lte: Type.Optional(Type.String()),
          last_updated__lt: Type.Optional(Type.String()),
          last_updated__gte: Type.Optional(Type.String()),
          last_updated__gt: Type.Optional(Type.String()),
          tag__n: Type.Optional(Type.String()),
          tenant_group_id__n: Type.Optional(Type.String()),
          tenant_group__n: Type.Optional(Type.String()),
          tenant_id__n: Type.Optional(Type.String()),
          tenant__n: Type.Optional(Type.String()),
          group_id__n: Type.Optional(Type.String()),
          group__n: Type.Optional(Type.String()),
          status__n: Type.Optional(Type.String()),
          vlan_id__n: Type.Optional(Type.String()),
          auth_type__n: Type.Optional(Type.String()),
          auth_cipher__n: Type.Optional(Type.String()),
          ordering: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WirelessLANSchema)) },
          },
          description: '',
        },
      },
      tags: ['wireless'],
    }),
    validator('json', toStandardSchemaV1(WritableWirelessLANSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wireless/wireless-lans/',
    describeRoute({
      description: '',
      operationId: 'wireless_wireless-lans_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WirelessLANSchema)) },
          },
          description: '',
        },
      },
      tags: ['wireless'],
    }),
    validator('json', toStandardSchemaV1(WritableWirelessLANSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WirelessLANSchema)) },
          },
          description: '',
        },
      },
      tags: ['wireless'],
    }),
    validator('json', toStandardSchemaV1(WritableWirelessLANSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wireless/wireless-lans/:id/',
    describeRoute({
      description: '',
      operationId: 'wireless_wireless-lans_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WirelessLANSchema)) },
          },
          description: '',
        },
      },
      tags: ['wireless'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WirelessLANSchema)) },
          },
          description: '',
        },
      },
      tags: ['wireless'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(WritableWirelessLANSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WirelessLANSchema)) },
          },
          description: '',
        },
      },
      tags: ['wireless'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(WritableWirelessLANSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(WirelessLinkSchema),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          ssid: Type.Optional(Type.String()),
          auth_psk: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          created: Type.Optional(Type.String()),
          last_updated: Type.Optional(Type.String()),
          q: Type.Optional(Type.String()),
          tag: Type.Optional(Type.String()),
          tenant_group_id: Type.Optional(Type.String()),
          tenant_group: Type.Optional(Type.String()),
          tenant_id: Type.Optional(Type.String()),
          tenant: Type.Optional(Type.String()),
          interface_a_id: Type.Optional(Type.String()),
          interface_b_id: Type.Optional(Type.String()),
          status: Type.Optional(Type.String()),
          auth_type: Type.Optional(Type.String()),
          auth_cipher: Type.Optional(Type.String()),
          id__n: Type.Optional(Type.String()),
          id__lte: Type.Optional(Type.String()),
          id__lt: Type.Optional(Type.String()),
          id__gte: Type.Optional(Type.String()),
          id__gt: Type.Optional(Type.String()),
          ssid__n: Type.Optional(Type.String()),
          ssid__ic: Type.Optional(Type.String()),
          ssid__nic: Type.Optional(Type.String()),
          ssid__iew: Type.Optional(Type.String()),
          ssid__niew: Type.Optional(Type.String()),
          ssid__isw: Type.Optional(Type.String()),
          ssid__nisw: Type.Optional(Type.String()),
          ssid__ie: Type.Optional(Type.String()),
          ssid__nie: Type.Optional(Type.String()),
          ssid__empty: Type.Optional(Type.String()),
          auth_psk__n: Type.Optional(Type.String()),
          auth_psk__ic: Type.Optional(Type.String()),
          auth_psk__nic: Type.Optional(Type.String()),
          auth_psk__iew: Type.Optional(Type.String()),
          auth_psk__niew: Type.Optional(Type.String()),
          auth_psk__isw: Type.Optional(Type.String()),
          auth_psk__nisw: Type.Optional(Type.String()),
          auth_psk__ie: Type.Optional(Type.String()),
          auth_psk__nie: Type.Optional(Type.String()),
          auth_psk__empty: Type.Optional(Type.String()),
          description__n: Type.Optional(Type.String()),
          description__ic: Type.Optional(Type.String()),
          description__nic: Type.Optional(Type.String()),
          description__iew: Type.Optional(Type.String()),
          description__niew: Type.Optional(Type.String()),
          description__isw: Type.Optional(Type.String()),
          description__nisw: Type.Optional(Type.String()),
          description__ie: Type.Optional(Type.String()),
          description__nie: Type.Optional(Type.String()),
          description__empty: Type.Optional(Type.String()),
          created__n: Type.Optional(Type.String()),
          created__lte: Type.Optional(Type.String()),
          created__lt: Type.Optional(Type.String()),
          created__gte: Type.Optional(Type.String()),
          created__gt: Type.Optional(Type.String()),
          last_updated__n: Type.Optional(Type.String()),
          last_updated__lte: Type.Optional(Type.String()),
          last_updated__lt: Type.Optional(Type.String()),
          last_updated__gte: Type.Optional(Type.String()),
          last_updated__gt: Type.Optional(Type.String()),
          tag__n: Type.Optional(Type.String()),
          tenant_group_id__n: Type.Optional(Type.String()),
          tenant_group__n: Type.Optional(Type.String()),
          tenant_id__n: Type.Optional(Type.String()),
          tenant__n: Type.Optional(Type.String()),
          interface_a_id__n: Type.Optional(Type.String()),
          interface_a_id__lte: Type.Optional(Type.String()),
          interface_a_id__lt: Type.Optional(Type.String()),
          interface_a_id__gte: Type.Optional(Type.String()),
          interface_a_id__gt: Type.Optional(Type.String()),
          interface_b_id__n: Type.Optional(Type.String()),
          interface_b_id__lte: Type.Optional(Type.String()),
          interface_b_id__lt: Type.Optional(Type.String()),
          interface_b_id__gte: Type.Optional(Type.String()),
          interface_b_id__gt: Type.Optional(Type.String()),
          status__n: Type.Optional(Type.String()),
          auth_type__n: Type.Optional(Type.String()),
          auth_cipher__n: Type.Optional(Type.String()),
          ordering: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WirelessLinkSchema)) },
          },
          description: '',
        },
      },
      tags: ['wireless'],
    }),
    validator('json', toStandardSchemaV1(WritableWirelessLinkSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wireless/wireless-links/',
    describeRoute({
      description: '',
      operationId: 'wireless_wireless-links_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WirelessLinkSchema)) },
          },
          description: '',
        },
      },
      tags: ['wireless'],
    }),
    validator('json', toStandardSchemaV1(WritableWirelessLinkSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WirelessLinkSchema)) },
          },
          description: '',
        },
      },
      tags: ['wireless'],
    }),
    validator('json', toStandardSchemaV1(WritableWirelessLinkSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wireless/wireless-links/:id/',
    describeRoute({
      description: '',
      operationId: 'wireless_wireless-links_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WirelessLinkSchema)) },
          },
          description: '',
        },
      },
      tags: ['wireless'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WirelessLinkSchema)) },
          },
          description: '',
        },
      },
      tags: ['wireless'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(WritableWirelessLinkSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WirelessLinkSchema)) },
          },
          description: '',
        },
      },
      tags: ['wireless'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(WritableWirelessLinkSchema)),
    (c) => { throw new Error('Not implemented') },
  )

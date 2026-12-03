import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  BlankEnumSchema,
  DeviceSchema,
  PaginatedDeviceListSchema,
  TimezoneEnumSchema,
} from '../components'

export const devicesHandler = new Hono()
  .get(
    '/devices/',
    describeRoute({
      operationId: 'devices_list',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(PaginatedDeviceListSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(PaginatedDeviceListSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['devices'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          created_at__date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          created_at__date_or_isnull: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          created_at__gt: v.string(),
          created_at__gt_or_isnull: v.string(),
          created_at__gte: v.string(),
          created_at__gte_or_isnull: v.string(),
          created_at__lt: v.string(),
          created_at__lt_or_isnull: v.string(),
          created_at__lte: v.string(),
          created_at__lte_or_isnull: v.string(),
          cursor: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          format: v.picklist(['json', 'xlsx']),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          search: v.string(),
          user: v.string(),
          user__account_roles__account: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/',
    describeRoute({
      operationId: 'devices_create',
      responses: {
        '201': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(DeviceSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(DeviceSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['devices'],
    }),
    validator('query', v.partial(v.object({ format: v.picklist(['json', 'xlsx']) }))),
    validator('json', DeviceSchema),
    validator(
      'form',
      v.object({
        battery_level: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
                v.maxValue(2147483647),
              ),
            ),
          ),
        ),
        brand: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
        build_number: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        device_country: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(2)))),
        device_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
        device_locale: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
        free_disk_storage: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775808n),
              ),
            ),
          ),
        ),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        ios_app_tracking_permission: v.optional(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
        ),
        is_charging: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
          ),
        ),
        location_permission: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
        manufacturer: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
        model: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
        motion_permission: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
        notification_permission: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
        readable_version: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
        system_name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
        system_version: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
        timezone: v.optional(v.union([TimezoneEnumSchema, BlankEnumSchema])),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        user: v.pipe(v.string(), v.url()),
        version: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:id/',
    describeRoute({
      operationId: 'devices_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(DeviceSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(DeviceSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['devices'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ format: v.picklist(['json', 'xlsx']) }))),
    (c) => { throw new Error('Not implemented') },
  )

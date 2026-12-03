import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        created_at__date: z.iso.date().exactOptional(),
        created_at__date_or_isnull: z.iso.date().exactOptional(),
        created_at__gt: z.string().exactOptional(),
        created_at__gt_or_isnull: z.string().exactOptional(),
        created_at__gte: z.string().exactOptional(),
        created_at__gte_or_isnull: z.string().exactOptional(),
        created_at__lt: z.string().exactOptional(),
        created_at__lt_or_isnull: z.string().exactOptional(),
        created_at__lte: z.string().exactOptional(),
        created_at__lte_or_isnull: z.string().exactOptional(),
        cursor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        format: z.enum(['json', 'xlsx']).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        user: z.string().exactOptional(),
        user__account_roles__account: z.string().exactOptional(),
      }),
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
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    validator('json', DeviceSchema),
    validator(
      'form',
      z.object({
        battery_level: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(0).max(2147483647),
              )
              .nullable(),
          )
          .exactOptional(),
        brand: z.string().max(100).nullable().exactOptional(),
        build_number: z.string().max(100).nullable().exactOptional(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        device_country: z.string().max(2).nullable().exactOptional(),
        device_id: z.string().max(100).nullable().exactOptional(),
        device_locale: z.string().max(100).nullable().exactOptional(),
        free_disk_storage: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64().min(-9223372036854775808n).max(9223372036854775808n))
              .nullable(),
          )
          .exactOptional(),
        id: z.uuid().meta({ readOnly: true }),
        ios_app_tracking_permission: z.string().max(100).nullable().exactOptional(),
        is_charging: z
          .preprocess((val) => (val === 'null' ? null : val), z.stringbool().nullable())
          .exactOptional(),
        location_permission: z.string().max(100).nullable().exactOptional(),
        manufacturer: z.string().max(100).nullable().exactOptional(),
        model: z.string().max(100).nullable().exactOptional(),
        motion_permission: z.string().max(100).nullable().exactOptional(),
        notification_permission: z.string().max(100).nullable().exactOptional(),
        readable_version: z.string().max(100).nullable().exactOptional(),
        system_name: z.string().max(100).nullable().exactOptional(),
        system_version: z.string().max(100).nullable().exactOptional(),
        timezone: z.union([TimezoneEnumSchema, BlankEnumSchema]).exactOptional(),
        url: z.url().meta({ readOnly: true }),
        user: z.url(),
        version: z.string().max(100).nullable().exactOptional(),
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
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )

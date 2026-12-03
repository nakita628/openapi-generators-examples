import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  LocationTypeEnumSchema,
  PaginatedTimeLocationListSchema,
  TimeLocationSchema,
  TimeLocationStateEnumSchema,
} from '../components'

export const timeLocationsHandler = new Hono()
  .get(
    '/time_locations/',
    describeRoute({
      operationId: 'time_locations_list',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(PaginatedTimeLocationListSchema),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(PaginatedTimeLocationListSchema),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['time_locations'],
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
        state: z.enum(['unknown', 'stopped', 'moving']).exactOptional(),
        time__date: z.iso.date().exactOptional(),
        time__date_or_isnull: z.iso.date().exactOptional(),
        time__gt: z.string().exactOptional(),
        time__gt_or_isnull: z.string().exactOptional(),
        time__gte: z.string().exactOptional(),
        time__gte_or_isnull: z.string().exactOptional(),
        time__lt: z.string().exactOptional(),
        time__lt_or_isnull: z.string().exactOptional(),
        time__lte: z.string().exactOptional(),
        time__lte_or_isnull: z.string().exactOptional(),
        updated_at__date: z.iso.date().exactOptional(),
        updated_at__date_or_isnull: z.iso.date().exactOptional(),
        updated_at__gt: z.string().exactOptional(),
        updated_at__gt_or_isnull: z.string().exactOptional(),
        updated_at__gte: z.string().exactOptional(),
        updated_at__gte_or_isnull: z.string().exactOptional(),
        updated_at__lt: z.string().exactOptional(),
        updated_at__lt_or_isnull: z.string().exactOptional(),
        updated_at__lte: z.string().exactOptional(),
        updated_at__lte_or_isnull: z.string().exactOptional(),
        user: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/time_locations/',
    describeRoute({
      operationId: 'time_locations_create',
      responses: {
        '201': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(TimeLocationSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(TimeLocationSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['time_locations'],
    }),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    validator('json', TimeLocationSchema),
    validator(
      'form',
      z.object({
        accuracy: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(-2147483648).max(2147483647),
              )
              .nullable(),
          )
          .exactOptional(),
        altitude: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(-2147483648).max(2147483647),
              )
              .nullable(),
          )
          .exactOptional(),
        battery_level: z
          .string()
          .regex(/^-?\d{0,1}(?:\.\d{0,3})?$/)
          .nullable()
          .exactOptional(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        heading: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(-2147483648).max(2147483647),
              )
              .nullable(),
          )
          .exactOptional(),
        id: z.uuid().meta({ readOnly: true }),
        location: z.object({
          coordinates: z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
              )
              .length(2),
          ),
          type: LocationTypeEnumSchema,
        }),
        source: z.string().meta({ readOnly: true }),
        speed: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(-2147483648).max(2147483647),
              )
              .nullable(),
          )
          .exactOptional(),
        state: TimeLocationStateEnumSchema.exactOptional(),
        time: z.iso.datetime({ offset: true }),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
        user: z.url().meta({ readOnly: true }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/time_locations/:id/',
    describeRoute({
      operationId: 'time_locations_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(TimeLocationSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(TimeLocationSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['time_locations'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )

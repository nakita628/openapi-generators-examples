import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  LocationTypeEnumSchema,
  PaginatedTimeLocationFeatureListSchema,
  PatchedTimeLocationFeatureSchema,
  TimeLocationFeatureSchema,
  TimeLocationStateEnumSchema,
} from '../components'

export const timeLocationFeaturesHandler = new Hono()
  .get(
    '/time_location_features/',
    describeRoute({
      operationId: 'time_location_features_list',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(PaginatedTimeLocationFeatureListSchema),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(PaginatedTimeLocationFeatureListSchema),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['time_location_features'],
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
    '/time_location_features/',
    describeRoute({
      operationId: 'time_location_features_create',
      responses: {
        '201': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(TimeLocationFeatureSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(TimeLocationFeatureSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['time_location_features'],
    }),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    validator('json', TimeLocationFeatureSchema),
    validator(
      'form',
      z
        .object({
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
          model: z.string().meta({ readOnly: true }),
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
          user: z.url().meta({ readOnly: true }),
        })
        .meta({
          description:
            'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/time_location_features/:id/',
    describeRoute({
      operationId: 'time_location_features_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(TimeLocationFeatureSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(TimeLocationFeatureSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['time_location_features'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/time_location_features/:id/',
    describeRoute({
      operationId: 'time_location_features_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(TimeLocationFeatureSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(TimeLocationFeatureSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['time_location_features'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    validator('json', TimeLocationFeatureSchema),
    validator(
      'form',
      z
        .object({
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
          model: z.string().meta({ readOnly: true }),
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
          user: z.url().meta({ readOnly: true }),
        })
        .meta({
          description:
            'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/time_location_features/:id/',
    describeRoute({
      operationId: 'time_location_features_destroy',
      responses: { '204': { description: 'No response body' } },
      security: [{ tokenAuth: [] }],
      tags: ['time_location_features'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/time_location_features/:id/',
    describeRoute({
      operationId: 'time_location_features_partial_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(TimeLocationFeatureSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(TimeLocationFeatureSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['time_location_features'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    validator('json', PatchedTimeLocationFeatureSchema),
    validator(
      'form',
      z
        .object({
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
          created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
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
          id: z.uuid().meta({ readOnly: true }).exactOptional(),
          location: z
            .object({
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
            })
            .exactOptional(),
          model: z.string().meta({ readOnly: true }).exactOptional(),
          source: z.string().meta({ readOnly: true }).exactOptional(),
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
          time: z.iso.datetime({ offset: true }).exactOptional(),
          updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
          user: z.url().meta({ readOnly: true }).exactOptional(),
        })
        .meta({
          description:
            'A subclass of ModelSerializer\nthat outputs geojson-ready data as\nfeatures and feature collections',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

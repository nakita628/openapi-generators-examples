import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AssigneeProximityEnumSchema,
  LocationTypeEnumSchema,
  OrderSerializerV2Schema,
  PaginatedOrderSerializerV2ListSchema,
  PatchedOrderSerializerV2Schema,
  TaskCategoryEnumSchema,
  TaskStateEnumSchema,
} from '../components'

export const ordersHandler = new Hono()
  .get(
    '/orders/',
    describeRoute({
      operationId: 'orders_list',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(PaginatedOrderSerializerV2ListSchema),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['orders'],
    }),
    validator(
      'query',
      z.object({
        account: z.string().exactOptional(),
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
        external_id: z.string().exactOptional(),
        id: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        reference: z.string().exactOptional(),
        search: z.string().exactOptional(),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/',
    describeRoute({
      operationId: 'orders_create',
      responses: {
        '201': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(OrderSerializerV2Schema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['orders'],
    }),
    validator('json', OrderSerializerV2Schema),
    validator(
      'form',
      z.object({
        account: z.url(),
        auto_assign: z.stringbool().exactOptional(),
        client: z.url().exactOptional(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        created_by: z.url().meta({ readOnly: true }),
        description: z.string().exactOptional(),
        documents: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.url()),
          )
          .meta({ readOnly: true }),
        external_id: z.string().max(100).nullable().exactOptional(),
        id: z.uuid().nullable().exactOptional(),
        orderer: z
          .object({
            company: z.string().max(200).exactOptional(),
            emails: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().max(100)),
              )
              .exactOptional(),
            name: z.string().max(200).exactOptional(),
            notes: z.string().exactOptional(),
            phones: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().max(100)),
              )
              .exactOptional(),
          })
          .exactOptional(),
        reference: z.string().max(100).exactOptional(),
        tasks: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.url()),
          )
          .exactOptional(),
        tasks_data: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                account: z.url(),
                actions: z.record(z.string(), z.any()).meta({ readOnly: true }),
                address: z
                  .object({
                    apartment_number: z.string().max(100).nullable().exactOptional(),
                    city: z.string().max(100).exactOptional(),
                    country: z.string().max(100).exactOptional(),
                    country_code: z.string().max(2).exactOptional(),
                    formatted_address: z.string().max(250).exactOptional(),
                    geocode_failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
                    geocoded_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
                    google_place_id: z.string().max(250).exactOptional(),
                    house_number: z.string().max(100).exactOptional(),
                    location: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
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
                          .nullable(),
                      )
                      .exactOptional(),
                    point_of_interest: z.string().max(100).exactOptional(),
                    postal_code: z.string().max(100).exactOptional(),
                    raw_address: z.string().max(250).exactOptional(),
                    state: z.string().max(100).exactOptional(),
                    street: z.string().max(200).exactOptional(),
                  })
                  .exactOptional(),
                assignee: z.url().nullable().exactOptional(),
                assignee_proximity: AssigneeProximityEnumSchema.meta({ readOnly: true }),
                auto_assign: z.stringbool().exactOptional(),
                barcodes: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string().max(128)),
                  )
                  .exactOptional(),
                cancelled_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
                category: TaskCategoryEnumSchema.exactOptional(),
                complete_after: z.iso.datetime({ offset: true }).nullable().exactOptional(),
                complete_before: z.iso.datetime({ offset: true }).nullable().exactOptional(),
                completed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
                contact: z
                  .object({
                    company: z.string().max(200).exactOptional(),
                    emails: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().max(100)),
                      )
                      .exactOptional(),
                    name: z.string().max(200).exactOptional(),
                    notes: z.string().exactOptional(),
                    phones: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().max(100)),
                      )
                      .exactOptional(),
                  })
                  .exactOptional(),
                contact_address: z.url().nullable().meta({ writeOnly: true }).exactOptional(),
                contact_address_external_id: z
                  .string()
                  .nullable()
                  .meta({ writeOnly: true })
                  .exactOptional(),
                counts: z.record(z.string(), z.any()).meta({ readOnly: true }),
                created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
                description: z.string().exactOptional(),
                documents: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.url()),
                  )
                  .exactOptional(),
                duration: z
                  .preprocess((val) => (val === 'null' ? null : val), z.object({}).nullable())
                  .exactOptional(),
                external_id: z.string().max(100).nullable().exactOptional(),
                forms: z.record(z.string(), z.any()).meta({ readOnly: true }),
                id: z.uuid().nullable().exactOptional(),
                issues: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string().meta({ readOnly: true })),
                  )
                  .meta({ readOnly: true }),
                metafields: z.record(z.string(), z.any()).exactOptional(),
                order: z.url().nullable().exactOptional(),
                orderer: z.url().nullable().meta({ writeOnly: true }).exactOptional(),
                orderer_name: z.string().meta({ readOnly: true }),
                position: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().min(0).max(253402300799),
                      )
                      .nullable(),
                  )
                  .exactOptional(),
                priority: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(-2147483648).max(2147483647),
                  )
                  .exactOptional(),
                reference: z.string().max(100).exactOptional(),
                route: z.url().nullable().exactOptional(),
                scheduled_time: z.iso.datetime({ offset: true }).nullable().exactOptional(),
                signatures: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.url()),
                  )
                  .exactOptional(),
                size: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z.preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int().min(-2147483648).max(2147483647),
                          ),
                        ),
                      )
                      .nullable(),
                  )
                  .exactOptional(),
                state: TaskStateEnumSchema.meta({ readOnly: true }),
                trackers: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.url()),
                  )
                  .meta({ readOnly: true }),
                updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
                url: z.url().meta({ readOnly: true }),
              }),
            ),
          )
          .meta({ writeOnly: true })
          .exactOptional(),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orders/:id/',
    describeRoute({
      operationId: 'orders_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(OrderSerializerV2Schema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['orders'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:id/',
    describeRoute({
      operationId: 'orders_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(OrderSerializerV2Schema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['orders'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('json', OrderSerializerV2Schema),
    validator(
      'form',
      z.object({
        account: z.url(),
        auto_assign: z.stringbool().exactOptional(),
        client: z.url().exactOptional(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        created_by: z.url().meta({ readOnly: true }),
        description: z.string().exactOptional(),
        documents: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.url()),
          )
          .meta({ readOnly: true }),
        external_id: z.string().max(100).nullable().exactOptional(),
        id: z.uuid().nullable().exactOptional(),
        orderer: z
          .object({
            company: z.string().max(200).exactOptional(),
            emails: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().max(100)),
              )
              .exactOptional(),
            name: z.string().max(200).exactOptional(),
            notes: z.string().exactOptional(),
            phones: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().max(100)),
              )
              .exactOptional(),
          })
          .exactOptional(),
        reference: z.string().max(100).exactOptional(),
        tasks: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.url()),
          )
          .exactOptional(),
        tasks_data: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                account: z.url(),
                actions: z.record(z.string(), z.any()).meta({ readOnly: true }),
                address: z
                  .object({
                    apartment_number: z.string().max(100).nullable().exactOptional(),
                    city: z.string().max(100).exactOptional(),
                    country: z.string().max(100).exactOptional(),
                    country_code: z.string().max(2).exactOptional(),
                    formatted_address: z.string().max(250).exactOptional(),
                    geocode_failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
                    geocoded_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
                    google_place_id: z.string().max(250).exactOptional(),
                    house_number: z.string().max(100).exactOptional(),
                    location: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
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
                          .nullable(),
                      )
                      .exactOptional(),
                    point_of_interest: z.string().max(100).exactOptional(),
                    postal_code: z.string().max(100).exactOptional(),
                    raw_address: z.string().max(250).exactOptional(),
                    state: z.string().max(100).exactOptional(),
                    street: z.string().max(200).exactOptional(),
                  })
                  .exactOptional(),
                assignee: z.url().nullable().exactOptional(),
                assignee_proximity: AssigneeProximityEnumSchema.meta({ readOnly: true }),
                auto_assign: z.stringbool().exactOptional(),
                barcodes: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string().max(128)),
                  )
                  .exactOptional(),
                cancelled_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
                category: TaskCategoryEnumSchema.exactOptional(),
                complete_after: z.iso.datetime({ offset: true }).nullable().exactOptional(),
                complete_before: z.iso.datetime({ offset: true }).nullable().exactOptional(),
                completed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
                contact: z
                  .object({
                    company: z.string().max(200).exactOptional(),
                    emails: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().max(100)),
                      )
                      .exactOptional(),
                    name: z.string().max(200).exactOptional(),
                    notes: z.string().exactOptional(),
                    phones: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().max(100)),
                      )
                      .exactOptional(),
                  })
                  .exactOptional(),
                contact_address: z.url().nullable().meta({ writeOnly: true }).exactOptional(),
                contact_address_external_id: z
                  .string()
                  .nullable()
                  .meta({ writeOnly: true })
                  .exactOptional(),
                counts: z.record(z.string(), z.any()).meta({ readOnly: true }),
                created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
                description: z.string().exactOptional(),
                documents: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.url()),
                  )
                  .exactOptional(),
                duration: z
                  .preprocess((val) => (val === 'null' ? null : val), z.object({}).nullable())
                  .exactOptional(),
                external_id: z.string().max(100).nullable().exactOptional(),
                forms: z.record(z.string(), z.any()).meta({ readOnly: true }),
                id: z.uuid().nullable().exactOptional(),
                issues: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string().meta({ readOnly: true })),
                  )
                  .meta({ readOnly: true }),
                metafields: z.record(z.string(), z.any()).exactOptional(),
                order: z.url().nullable().exactOptional(),
                orderer: z.url().nullable().meta({ writeOnly: true }).exactOptional(),
                orderer_name: z.string().meta({ readOnly: true }),
                position: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().min(0).max(253402300799),
                      )
                      .nullable(),
                  )
                  .exactOptional(),
                priority: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(-2147483648).max(2147483647),
                  )
                  .exactOptional(),
                reference: z.string().max(100).exactOptional(),
                route: z.url().nullable().exactOptional(),
                scheduled_time: z.iso.datetime({ offset: true }).nullable().exactOptional(),
                signatures: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.url()),
                  )
                  .exactOptional(),
                size: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z.preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int().min(-2147483648).max(2147483647),
                          ),
                        ),
                      )
                      .nullable(),
                  )
                  .exactOptional(),
                state: TaskStateEnumSchema.meta({ readOnly: true }),
                trackers: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.url()),
                  )
                  .meta({ readOnly: true }),
                updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
                url: z.url().meta({ readOnly: true }),
              }),
            ),
          )
          .meta({ writeOnly: true })
          .exactOptional(),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/orders/:id/',
    describeRoute({
      operationId: 'orders_partial_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(OrderSerializerV2Schema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['orders'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('json', PatchedOrderSerializerV2Schema),
    validator(
      'form',
      z.object({
        account: z.url().exactOptional(),
        auto_assign: z.stringbool().exactOptional(),
        client: z.url().exactOptional(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        created_by: z.url().meta({ readOnly: true }).exactOptional(),
        description: z.string().exactOptional(),
        documents: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.url()),
          )
          .meta({ readOnly: true })
          .exactOptional(),
        external_id: z.string().max(100).nullable().exactOptional(),
        id: z.uuid().nullable().exactOptional(),
        orderer: z
          .object({
            company: z.string().max(200).exactOptional(),
            emails: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().max(100)),
              )
              .exactOptional(),
            name: z.string().max(200).exactOptional(),
            notes: z.string().exactOptional(),
            phones: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().max(100)),
              )
              .exactOptional(),
          })
          .exactOptional(),
        reference: z.string().max(100).exactOptional(),
        tasks: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.url()),
          )
          .exactOptional(),
        tasks_data: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                account: z.url(),
                actions: z.record(z.string(), z.any()).meta({ readOnly: true }),
                address: z
                  .object({
                    apartment_number: z.string().max(100).nullable().exactOptional(),
                    city: z.string().max(100).exactOptional(),
                    country: z.string().max(100).exactOptional(),
                    country_code: z.string().max(2).exactOptional(),
                    formatted_address: z.string().max(250).exactOptional(),
                    geocode_failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
                    geocoded_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
                    google_place_id: z.string().max(250).exactOptional(),
                    house_number: z.string().max(100).exactOptional(),
                    location: z
                      .preprocess(
                        (val) => (val === 'null' ? null : val),
                        z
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
                          .nullable(),
                      )
                      .exactOptional(),
                    point_of_interest: z.string().max(100).exactOptional(),
                    postal_code: z.string().max(100).exactOptional(),
                    raw_address: z.string().max(250).exactOptional(),
                    state: z.string().max(100).exactOptional(),
                    street: z.string().max(200).exactOptional(),
                  })
                  .exactOptional(),
                assignee: z.url().nullable().exactOptional(),
                assignee_proximity: AssigneeProximityEnumSchema.meta({ readOnly: true }),
                auto_assign: z.stringbool().exactOptional(),
                barcodes: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string().max(128)),
                  )
                  .exactOptional(),
                cancelled_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
                category: TaskCategoryEnumSchema.exactOptional(),
                complete_after: z.iso.datetime({ offset: true }).nullable().exactOptional(),
                complete_before: z.iso.datetime({ offset: true }).nullable().exactOptional(),
                completed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
                contact: z
                  .object({
                    company: z.string().max(200).exactOptional(),
                    emails: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().max(100)),
                      )
                      .exactOptional(),
                    name: z.string().max(200).exactOptional(),
                    notes: z.string().exactOptional(),
                    phones: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().max(100)),
                      )
                      .exactOptional(),
                  })
                  .exactOptional(),
                contact_address: z.url().nullable().meta({ writeOnly: true }).exactOptional(),
                contact_address_external_id: z
                  .string()
                  .nullable()
                  .meta({ writeOnly: true })
                  .exactOptional(),
                counts: z.record(z.string(), z.any()).meta({ readOnly: true }),
                created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
                description: z.string().exactOptional(),
                documents: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.url()),
                  )
                  .exactOptional(),
                duration: z
                  .preprocess((val) => (val === 'null' ? null : val), z.object({}).nullable())
                  .exactOptional(),
                external_id: z.string().max(100).nullable().exactOptional(),
                forms: z.record(z.string(), z.any()).meta({ readOnly: true }),
                id: z.uuid().nullable().exactOptional(),
                issues: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string().meta({ readOnly: true })),
                  )
                  .meta({ readOnly: true }),
                metafields: z.record(z.string(), z.any()).exactOptional(),
                order: z.url().nullable().exactOptional(),
                orderer: z.url().nullable().meta({ writeOnly: true }).exactOptional(),
                orderer_name: z.string().meta({ readOnly: true }),
                position: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().min(0).max(253402300799),
                      )
                      .nullable(),
                  )
                  .exactOptional(),
                priority: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(-2147483648).max(2147483647),
                  )
                  .exactOptional(),
                reference: z.string().max(100).exactOptional(),
                route: z.url().nullable().exactOptional(),
                scheduled_time: z.iso.datetime({ offset: true }).nullable().exactOptional(),
                signatures: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.url()),
                  )
                  .exactOptional(),
                size: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(
                          z.preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int().min(-2147483648).max(2147483647),
                          ),
                        ),
                      )
                      .nullable(),
                  )
                  .exactOptional(),
                state: TaskStateEnumSchema.meta({ readOnly: true }),
                trackers: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.url()),
                  )
                  .meta({ readOnly: true }),
                updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
                url: z.url().meta({ readOnly: true }),
              }),
            ),
          )
          .meta({ writeOnly: true })
          .exactOptional(),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

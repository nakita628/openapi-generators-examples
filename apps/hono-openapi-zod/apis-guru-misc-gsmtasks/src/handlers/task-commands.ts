import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ActionEnumSchema,
  LocationTypeEnumSchema,
  PaginatedTaskCommandListSchema,
  TaskCommandSchema,
  TaskCommandStateEnumSchema,
} from '../components'

export const taskCommandsHandler = new Hono()
  .get(
    '/task_commands/',
    describeRoute({
      operationId: 'task_commands_list',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(PaginatedTaskCommandListSchema),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(PaginatedTaskCommandListSchema),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['task_commands'],
    }),
    validator(
      'query',
      z.object({
        accepted_at__date: z.iso.date().exactOptional(),
        accepted_at__date_or_isnull: z.iso.date().exactOptional(),
        accepted_at__gt: z.string().exactOptional(),
        accepted_at__gt_or_isnull: z.string().exactOptional(),
        accepted_at__gte: z.string().exactOptional(),
        accepted_at__gte_or_isnull: z.string().exactOptional(),
        accepted_at__lt: z.string().exactOptional(),
        accepted_at__lt_or_isnull: z.string().exactOptional(),
        accepted_at__lte: z.string().exactOptional(),
        accepted_at__lte_or_isnull: z.string().exactOptional(),
        action: z
          .enum([
            'update',
            'reassign',
            'assign',
            'accept',
            'unaccept',
            'reject',
            'unassign',
            'transit',
            'activate',
            'complete',
            'fail',
            'cancel',
            'assignee_near',
            'assignee_away',
          ])
          .exactOptional(),
        assignee: z.string().exactOptional(),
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
        rejected_at__date: z.iso.date().exactOptional(),
        rejected_at__date_or_isnull: z.iso.date().exactOptional(),
        rejected_at__gt: z.string().exactOptional(),
        rejected_at__gt_or_isnull: z.string().exactOptional(),
        rejected_at__gte: z.string().exactOptional(),
        rejected_at__gte_or_isnull: z.string().exactOptional(),
        rejected_at__lt: z.string().exactOptional(),
        rejected_at__lt_or_isnull: z.string().exactOptional(),
        rejected_at__lte: z.string().exactOptional(),
        rejected_at__lte_or_isnull: z.string().exactOptional(),
        state: z.enum(['pending', 'accepted', 'rejected']).exactOptional(),
        task: z.string().exactOptional(),
        task__account: z.string().exactOptional(),
        time: z.string().exactOptional(),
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
    '/task_commands/',
    describeRoute({
      operationId: 'task_commands_create',
      responses: {
        '201': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(TaskCommandSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(TaskCommandSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['task_commands'],
    }),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    validator('json', TaskCommandSchema),
    validator(
      'form',
      z.object({
        accepted_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        account: z.url().meta({ readOnly: true }),
        action: ActionEnumSchema,
        assignee: z.url().nullable().exactOptional(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        error_message: z.string().exactOptional(),
        external_id: z.string().max(100).nullable().exactOptional(),
        id: z.uuid().meta({ readOnly: true }),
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
        notes: z.string().meta({ description: 'Task command notes' }).exactOptional(),
        rejected_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        state: TaskCommandStateEnumSchema.exactOptional(),
        task: z.url(),
        task_data: z
          .object({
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
            metafields: z.record(z.string(), z.any()).exactOptional(),
            position: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number().min(0).max(253402300799),
              )
              .exactOptional(),
            scheduled_time: z.iso.datetime({ offset: true }).exactOptional(),
          })
          .exactOptional(),
        time: z.iso.datetime({ offset: true }),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
        user: z.url().meta({ readOnly: true }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/task_commands/:id/',
    describeRoute({
      operationId: 'task_commands_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(TaskCommandSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(TaskCommandSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['task_commands'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/task_commands/:id/',
    describeRoute({
      operationId: 'task_commands_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(TaskCommandSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(TaskCommandSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['task_commands'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    validator('json', TaskCommandSchema),
    validator(
      'form',
      z.object({
        accepted_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        account: z.url().meta({ readOnly: true }),
        action: ActionEnumSchema,
        assignee: z.url().nullable().exactOptional(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        error_message: z.string().exactOptional(),
        external_id: z.string().max(100).nullable().exactOptional(),
        id: z.uuid().meta({ readOnly: true }),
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
        notes: z.string().meta({ description: 'Task command notes' }).exactOptional(),
        rejected_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        state: TaskCommandStateEnumSchema.exactOptional(),
        task: z.url(),
        task_data: z
          .object({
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
            metafields: z.record(z.string(), z.any()).exactOptional(),
            position: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number().min(0).max(253402300799),
              )
              .exactOptional(),
            scheduled_time: z.iso.datetime({ offset: true }).exactOptional(),
          })
          .exactOptional(),
        time: z.iso.datetime({ offset: true }),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
        user: z.url().meta({ readOnly: true }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

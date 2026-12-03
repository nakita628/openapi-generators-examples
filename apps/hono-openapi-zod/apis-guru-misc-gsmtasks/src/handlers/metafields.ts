import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  MetafieldSchema,
  PaginatedMetafieldListSchema,
  PatchedMetafieldSchema,
  ValueTypeEnumSchema,
} from '../components'

export const metafieldsHandler = new Hono()
  .get(
    '/metafields/',
    describeRoute({
      operationId: 'metafields_list',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(PaginatedMetafieldListSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(PaginatedMetafieldListSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['metafields'],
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
        format: z.enum(['json', 'xlsx']).exactOptional(),
        is_editable: z.string().exactOptional(),
        is_editable_assignee: z.string().exactOptional(),
        is_persistent: z.string().exactOptional(),
        is_required: z.string().exactOptional(),
        is_searchable: z.string().exactOptional(),
        key: z.string().exactOptional(),
        label: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        show_in_detail_view: z.string().exactOptional(),
        show_in_list_view: z.string().exactOptional(),
        show_in_mobile_app: z.string().exactOptional(),
        show_in_pod: z.string().exactOptional(),
        show_when_task_type_assignment: z.string().exactOptional(),
        show_when_task_type_drop_off: z.string().exactOptional(),
        show_when_task_type_pick_up: z.string().exactOptional(),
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
        value_type: z.enum(['string', 'integer', 'decimal', 'choice']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metafields/',
    describeRoute({
      operationId: 'metafields_create',
      responses: {
        '201': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(MetafieldSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(MetafieldSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['metafields'],
    }),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    validator('json', MetafieldSchema),
    validator(
      'form',
      z.object({
        account: z.url(),
        choices: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().max(100)),
              )
              .nullable(),
          )
          .exactOptional(),
        choices_url: z.url().max(200).nullable().exactOptional(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        field_name: z.string().meta({ readOnly: true }),
        id: z.uuid().meta({ readOnly: true }),
        is_editable: z.stringbool().meta({ description: 'Editable by manager' }).exactOptional(),
        is_editable_assignee: z
          .stringbool()
          .meta({ description: 'Editable by assignee' })
          .exactOptional(),
        is_persistent: z
          .stringbool()
          .meta({ description: 'Metadata, that will be copied to on recurrence.' })
          .exactOptional(),
        is_required: z.stringbool().exactOptional(),
        is_searchable: z.stringbool().exactOptional(),
        key: z
          .string()
          .regex(/[a-z0-9]+$/)
          .max(20),
        label: z.string().max(40).exactOptional(),
        namespace: z
          .string()
          .regex(/[a-z0-9]+$/)
          .max(20)
          .default('gsmtasks')
          .exactOptional(),
        ordering: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(2147483647),
          )
          .exactOptional(),
        show_in_detail_view: z.stringbool().exactOptional(),
        show_in_list_view: z.stringbool().exactOptional(),
        show_in_mobile_app: z.stringbool().exactOptional(),
        show_in_pod: z.stringbool().exactOptional(),
        show_when_task_type_assignment: z.stringbool().exactOptional(),
        show_when_task_type_drop_off: z.stringbool().exactOptional(),
        show_when_task_type_pick_up: z.stringbool().exactOptional(),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
        value_type: ValueTypeEnumSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metafields/:id/',
    describeRoute({
      operationId: 'metafields_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(MetafieldSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(MetafieldSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['metafields'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/metafields/:id/',
    describeRoute({
      operationId: 'metafields_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(MetafieldSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(MetafieldSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['metafields'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    validator('json', MetafieldSchema),
    validator(
      'form',
      z.object({
        account: z.url(),
        choices: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().max(100)),
              )
              .nullable(),
          )
          .exactOptional(),
        choices_url: z.url().max(200).nullable().exactOptional(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        field_name: z.string().meta({ readOnly: true }),
        id: z.uuid().meta({ readOnly: true }),
        is_editable: z.stringbool().meta({ description: 'Editable by manager' }).exactOptional(),
        is_editable_assignee: z
          .stringbool()
          .meta({ description: 'Editable by assignee' })
          .exactOptional(),
        is_persistent: z
          .stringbool()
          .meta({ description: 'Metadata, that will be copied to on recurrence.' })
          .exactOptional(),
        is_required: z.stringbool().exactOptional(),
        is_searchable: z.stringbool().exactOptional(),
        key: z
          .string()
          .regex(/[a-z0-9]+$/)
          .max(20),
        label: z.string().max(40).exactOptional(),
        namespace: z
          .string()
          .regex(/[a-z0-9]+$/)
          .max(20)
          .default('gsmtasks')
          .exactOptional(),
        ordering: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(2147483647),
          )
          .exactOptional(),
        show_in_detail_view: z.stringbool().exactOptional(),
        show_in_list_view: z.stringbool().exactOptional(),
        show_in_mobile_app: z.stringbool().exactOptional(),
        show_in_pod: z.stringbool().exactOptional(),
        show_when_task_type_assignment: z.stringbool().exactOptional(),
        show_when_task_type_drop_off: z.stringbool().exactOptional(),
        show_when_task_type_pick_up: z.stringbool().exactOptional(),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
        value_type: ValueTypeEnumSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/metafields/:id/',
    describeRoute({
      operationId: 'metafields_destroy',
      responses: { '204': { description: 'No response body' } },
      security: [{ tokenAuth: [] }],
      tags: ['metafields'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/metafields/:id/',
    describeRoute({
      operationId: 'metafields_partial_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(MetafieldSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(MetafieldSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['metafields'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    validator('json', PatchedMetafieldSchema),
    validator(
      'form',
      z.object({
        account: z.url().exactOptional(),
        choices: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().max(100)),
              )
              .nullable(),
          )
          .exactOptional(),
        choices_url: z.url().max(200).nullable().exactOptional(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        field_name: z.string().meta({ readOnly: true }).exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        is_editable: z.stringbool().meta({ description: 'Editable by manager' }).exactOptional(),
        is_editable_assignee: z
          .stringbool()
          .meta({ description: 'Editable by assignee' })
          .exactOptional(),
        is_persistent: z
          .stringbool()
          .meta({ description: 'Metadata, that will be copied to on recurrence.' })
          .exactOptional(),
        is_required: z.stringbool().exactOptional(),
        is_searchable: z.stringbool().exactOptional(),
        key: z
          .string()
          .regex(/[a-z0-9]+$/)
          .max(20)
          .exactOptional(),
        label: z.string().max(40).exactOptional(),
        namespace: z
          .string()
          .regex(/[a-z0-9]+$/)
          .max(20)
          .default('gsmtasks')
          .exactOptional(),
        ordering: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(2147483647),
          )
          .exactOptional(),
        show_in_detail_view: z.stringbool().exactOptional(),
        show_in_list_view: z.stringbool().exactOptional(),
        show_in_mobile_app: z.stringbool().exactOptional(),
        show_in_pod: z.stringbool().exactOptional(),
        show_when_task_type_assignment: z.stringbool().exactOptional(),
        show_when_task_type_drop_off: z.stringbool().exactOptional(),
        show_when_task_type_pick_up: z.stringbool().exactOptional(),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        value_type: ValueTypeEnumSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

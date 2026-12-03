import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ContactAddressBackgroundImportSchema,
  PaginatedContactAddressBackgroundImportListSchema,
  TasksBackgroundImportStateEnumSchema,
} from '../components'

export const contactAddressImportHandler = new Hono()
  .get(
    '/contact_address_import/',
    describeRoute({
      operationId: 'contact_address_import_list',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(PaginatedContactAddressBackgroundImportListSchema),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(PaginatedContactAddressBackgroundImportListSchema),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['contact_address_import'],
    }),
    validator(
      'query',
      z.object({
        account: z.string().exactOptional(),
        completed_at__date: z.iso.date().exactOptional(),
        completed_at__date_or_isnull: z.iso.date().exactOptional(),
        completed_at__gt: z.string().exactOptional(),
        completed_at__gt_or_isnull: z.string().exactOptional(),
        completed_at__gte: z.string().exactOptional(),
        completed_at__gte_or_isnull: z.string().exactOptional(),
        completed_at__lt: z.string().exactOptional(),
        completed_at__lt_or_isnull: z.string().exactOptional(),
        completed_at__lte: z.string().exactOptional(),
        completed_at__lte_or_isnull: z.string().exactOptional(),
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
        failed_at__date: z.iso.date().exactOptional(),
        failed_at__date_or_isnull: z.iso.date().exactOptional(),
        failed_at__gt: z.string().exactOptional(),
        failed_at__gt_or_isnull: z.string().exactOptional(),
        failed_at__gte: z.string().exactOptional(),
        failed_at__gte_or_isnull: z.string().exactOptional(),
        failed_at__lt: z.string().exactOptional(),
        failed_at__lt_or_isnull: z.string().exactOptional(),
        failed_at__lte: z.string().exactOptional(),
        failed_at__lte_or_isnull: z.string().exactOptional(),
        format: z.enum(['json', 'xlsx']).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        started_at__date: z.iso.date().exactOptional(),
        started_at__date_or_isnull: z.iso.date().exactOptional(),
        started_at__gt: z.string().exactOptional(),
        started_at__gt_or_isnull: z.string().exactOptional(),
        started_at__gte: z.string().exactOptional(),
        started_at__gte_or_isnull: z.string().exactOptional(),
        started_at__lt: z.string().exactOptional(),
        started_at__lt_or_isnull: z.string().exactOptional(),
        started_at__lte: z.string().exactOptional(),
        started_at__lte_or_isnull: z.string().exactOptional(),
        state: z.enum(['pending', 'started', 'completed', 'failed']).exactOptional(),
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
    '/contact_address_import/',
    describeRoute({
      operationId: 'contact_address_import_create',
      responses: {
        '201': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(ContactAddressBackgroundImportSchema),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(ContactAddressBackgroundImportSchema),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['contact_address_import'],
    }),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    validator('json', ContactAddressBackgroundImportSchema),
    validator(
      'form',
      z.object({
        account: z.url(),
        celery_task_id: z.string().meta({ readOnly: true }),
        completed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        contact_addresses_created: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.url()),
          )
          .meta({ readOnly: true }),
        contact_addresses_data: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.record(z.string(), z.any())),
          )
          .meta({ writeOnly: true }),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        created_by: z.url().meta({ readOnly: true }),
        errors: z.record(z.string(), z.any()).meta({ readOnly: true }),
        failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        id: z.uuid().meta({ readOnly: true }),
        started_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        state: TasksBackgroundImportStateEnumSchema.meta({ readOnly: true }),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contact_address_import/:id/',
    describeRoute({
      operationId: 'contact_address_import_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(ContactAddressBackgroundImportSchema),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(ContactAddressBackgroundImportSchema),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['contact_address_import'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )

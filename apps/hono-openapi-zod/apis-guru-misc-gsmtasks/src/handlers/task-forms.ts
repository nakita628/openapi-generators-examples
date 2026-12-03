import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { PaginatedTaskFormListSchema, PatchedTaskFormSchema, TaskFormSchema } from '../components'

export const taskFormsHandler = new Hono()
  .get(
    '/task_forms/',
    describeRoute({
      operationId: 'task_forms_list',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(PaginatedTaskFormListSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(PaginatedTaskFormListSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['task_forms'],
    }),
    validator(
      'query',
      z.object({
        completed: z.string().exactOptional(),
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
        task: z.string().exactOptional(),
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
    '/task_forms/',
    describeRoute({
      operationId: 'task_forms_create',
      responses: {
        '201': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(TaskFormSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(TaskFormSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['task_forms'],
    }),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    validator('json', TaskFormSchema),
    validator(
      'form',
      z.object({
        completed: z.stringbool().exactOptional(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        edit_url: z.url().max(200),
        id: z.uuid().meta({ readOnly: true }),
        link: z.url().meta({ readOnly: true }),
        name: z.string().max(50),
        pdf_url: z.url().max(200).exactOptional(),
        task: z.url(),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
        view_url: z.url().max(200).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/task_forms/:id/',
    describeRoute({
      operationId: 'task_forms_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(TaskFormSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(TaskFormSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['task_forms'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/task_forms/:id/',
    describeRoute({
      operationId: 'task_forms_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(TaskFormSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(TaskFormSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['task_forms'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    validator('json', TaskFormSchema),
    validator(
      'form',
      z.object({
        completed: z.stringbool().exactOptional(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        edit_url: z.url().max(200),
        id: z.uuid().meta({ readOnly: true }),
        link: z.url().meta({ readOnly: true }),
        name: z.string().max(50),
        pdf_url: z.url().max(200).exactOptional(),
        task: z.url(),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
        view_url: z.url().max(200).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/task_forms/:id/',
    describeRoute({
      operationId: 'task_forms_destroy',
      responses: { '204': { description: 'No response body' } },
      security: [{ tokenAuth: [] }],
      tags: ['task_forms'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/task_forms/:id/',
    describeRoute({
      operationId: 'task_forms_partial_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(TaskFormSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(TaskFormSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['task_forms'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    validator('json', PatchedTaskFormSchema),
    validator(
      'form',
      z.object({
        completed: z.stringbool().exactOptional(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        edit_url: z.url().max(200).exactOptional(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        link: z.url().meta({ readOnly: true }).exactOptional(),
        name: z.string().max(50).exactOptional(),
        pdf_url: z.url().max(200).exactOptional(),
        task: z.url().exactOptional(),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        view_url: z.url().max(200).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

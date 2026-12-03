import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { PaginatedWorkingStateListSchema, WorkingStateSchema } from '../components'

export const usersOnDutyLogHandler = new Hono()
  .get(
    '/users_on_duty_log/',
    describeRoute({
      operationId: 'users_on_duty_log_list',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(PaginatedWorkingStateListSchema),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(PaginatedWorkingStateListSchema),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['users_on_duty_log'],
    }),
    validator(
      'query',
      z.object({
        account: z.string().exactOptional(),
        account_role: z.string().exactOptional(),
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
        mode: z.enum(['online', 'offline']).exactOptional(),
        ordering: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        status: z.enum(['on_duty', 'off_duty']).exactOptional(),
        timestamp__date: z.iso.date().exactOptional(),
        timestamp__date_or_isnull: z.iso.date().exactOptional(),
        timestamp__gt: z.string().exactOptional(),
        timestamp__gt_or_isnull: z.string().exactOptional(),
        timestamp__gte: z.string().exactOptional(),
        timestamp__gte_or_isnull: z.string().exactOptional(),
        timestamp__lt: z.string().exactOptional(),
        timestamp__lt_or_isnull: z.string().exactOptional(),
        timestamp__lte: z.string().exactOptional(),
        timestamp__lte_or_isnull: z.string().exactOptional(),
        user: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users_on_duty_log/',
    describeRoute({
      operationId: 'users_on_duty_log_create',
      responses: {
        '201': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(WorkingStateSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(WorkingStateSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['users_on_duty_log'],
    }),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    validator('json', WorkingStateSchema),
    validator('form', WorkingStateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users_on_duty_log/:id/',
    describeRoute({
      operationId: 'users_on_duty_log_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(WorkingStateSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(WorkingStateSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['users_on_duty_log'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )

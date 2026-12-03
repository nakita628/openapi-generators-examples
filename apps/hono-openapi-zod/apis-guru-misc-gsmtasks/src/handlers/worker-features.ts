import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { PaginatedWorkerFeatureListSchema, WorkerFeatureSchema } from '../components'

export const workerFeaturesHandler = new Hono()
  .get(
    '/worker_features/',
    describeRoute({
      operationId: 'worker_features_list',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(PaginatedWorkerFeatureListSchema),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(PaginatedWorkerFeatureListSchema),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['worker_features'],
    }),
    validator(
      'query',
      z.object({
        account: z.uuid().exactOptional(),
        account__in: z.string().exactOptional(),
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
        user: z.uuid().exactOptional(),
        user__in: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/worker_features/:user_id/',
    describeRoute({
      operationId: 'worker_features_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(WorkerFeatureSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(WorkerFeatureSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['worker_features'],
    }),
    validator('param', z.object({ user_id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { RouteOptimizationSerializerV2Schema } from '../components'

export const routeOptimizationsHandler = new Hono()
  .get(
    '/route_optimizations/',
    sValidator(
      'query',
      z.object({
        account: z.string().exactOptional(),
        assignees__id__in: z.string().exactOptional(),
        commited_at__date: z.iso.date().exactOptional(),
        commited_at__date_or_isnull: z.iso.date().exactOptional(),
        commited_at__gt: z.string().exactOptional(),
        commited_at__gt_or_isnull: z.string().exactOptional(),
        commited_at__gte: z.string().exactOptional(),
        commited_at__gte_or_isnull: z.string().exactOptional(),
        commited_at__lt: z.string().exactOptional(),
        commited_at__lt_or_isnull: z.string().exactOptional(),
        commited_at__lte: z.string().exactOptional(),
        commited_at__lte_or_isnull: z.string().exactOptional(),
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
        format: z.enum(['json', 'xml']).exactOptional(),
        id: z.string().exactOptional(),
        objective: z.enum(['vehicles', 'transport_time', 'completion_time']).exactOptional(),
        objective__in: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ready_at__date: z.iso.date().exactOptional(),
        ready_at__date_or_isnull: z.iso.date().exactOptional(),
        ready_at__gt: z.string().exactOptional(),
        ready_at__gt_or_isnull: z.string().exactOptional(),
        ready_at__gte: z.string().exactOptional(),
        ready_at__gte_or_isnull: z.string().exactOptional(),
        ready_at__lt: z.string().exactOptional(),
        ready_at__lt_or_isnull: z.string().exactOptional(),
        ready_at__lte: z.string().exactOptional(),
        ready_at__lte_or_isnull: z.string().exactOptional(),
        scheduled_at__date: z.iso.date().exactOptional(),
        scheduled_at__date_or_isnull: z.iso.date().exactOptional(),
        scheduled_at__gt: z.string().exactOptional(),
        scheduled_at__gt_or_isnull: z.string().exactOptional(),
        scheduled_at__gte: z.string().exactOptional(),
        scheduled_at__gte_or_isnull: z.string().exactOptional(),
        scheduled_at__lt: z.string().exactOptional(),
        scheduled_at__lt_or_isnull: z.string().exactOptional(),
        scheduled_at__lte: z.string().exactOptional(),
        scheduled_at__lte_or_isnull: z.string().exactOptional(),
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
        state: z
          .enum(['pending', 'started', 'ready', 'completed', 'over_quota', 'failed'])
          .exactOptional(),
        state__in: z.string().exactOptional(),
        total_distance__gt: z.string().exactOptional(),
        total_distance__gte: z.string().exactOptional(),
        total_distance__lt: z.string().exactOptional(),
        total_distance__lte: z.string().exactOptional(),
        total_duration__gt: z.string().exactOptional(),
        total_duration__gte: z.string().exactOptional(),
        total_duration__lt: z.string().exactOptional(),
        total_duration__lte: z.string().exactOptional(),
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
    '/route_optimizations/',
    sValidator('query', z.object({ format: z.enum(['json', 'xml']).exactOptional() })),
    sValidator('json', RouteOptimizationSerializerV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/route_optimizations/:id/',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ format: z.enum(['json', 'xml']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/route_optimizations/:id/commit/',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ format: z.enum(['json', 'xml']).exactOptional() })),
    sValidator('json', RouteOptimizationSerializerV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/route_optimizations/:id/results/',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ format: z.enum(['json', 'xml']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/route_optimizations/:id/routes/',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ format: z.enum(['json', 'xml']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/route_optimizations/:id/routes/',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ format: z.enum(['json', 'xml']).exactOptional() })),
    sValidator('json', RouteOptimizationSerializerV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/route_optimizations/:id/schedule/',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ format: z.enum(['json', 'xml']).exactOptional() })),
    sValidator('json', RouteOptimizationSerializerV2Schema),
    (c) => { throw new Error('Not implemented') },
  )

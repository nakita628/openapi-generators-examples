import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { RouteOptimizationSerializerV2Schema } from '../components'

export const routeOptimizationsHandler = new Hono()
  .get(
    '/route_optimizations/',
    tbValidator(
      'query',
      Type.Object({
        account: Type.Optional(Type.String()),
        assignees__id__in: Type.Optional(Type.String()),
        commited_at__date: Type.Optional(Type.String({ format: 'date' })),
        commited_at__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
        commited_at__gt: Type.Optional(Type.String()),
        commited_at__gt_or_isnull: Type.Optional(Type.String()),
        commited_at__gte: Type.Optional(Type.String()),
        commited_at__gte_or_isnull: Type.Optional(Type.String()),
        commited_at__lt: Type.Optional(Type.String()),
        commited_at__lt_or_isnull: Type.Optional(Type.String()),
        commited_at__lte: Type.Optional(Type.String()),
        commited_at__lte_or_isnull: Type.Optional(Type.String()),
        completed_at__date: Type.Optional(Type.String({ format: 'date' })),
        completed_at__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
        completed_at__gt: Type.Optional(Type.String()),
        completed_at__gt_or_isnull: Type.Optional(Type.String()),
        completed_at__gte: Type.Optional(Type.String()),
        completed_at__gte_or_isnull: Type.Optional(Type.String()),
        completed_at__lt: Type.Optional(Type.String()),
        completed_at__lt_or_isnull: Type.Optional(Type.String()),
        completed_at__lte: Type.Optional(Type.String()),
        completed_at__lte_or_isnull: Type.Optional(Type.String()),
        created_at__date: Type.Optional(Type.String({ format: 'date' })),
        created_at__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
        created_at__gt: Type.Optional(Type.String()),
        created_at__gt_or_isnull: Type.Optional(Type.String()),
        created_at__gte: Type.Optional(Type.String()),
        created_at__gte_or_isnull: Type.Optional(Type.String()),
        created_at__lt: Type.Optional(Type.String()),
        created_at__lt_or_isnull: Type.Optional(Type.String()),
        created_at__lte: Type.Optional(Type.String()),
        created_at__lte_or_isnull: Type.Optional(Type.String()),
        cursor: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        failed_at__date: Type.Optional(Type.String({ format: 'date' })),
        failed_at__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
        failed_at__gt: Type.Optional(Type.String()),
        failed_at__gt_or_isnull: Type.Optional(Type.String()),
        failed_at__gte: Type.Optional(Type.String()),
        failed_at__gte_or_isnull: Type.Optional(Type.String()),
        failed_at__lt: Type.Optional(Type.String()),
        failed_at__lt_or_isnull: Type.Optional(Type.String()),
        failed_at__lte: Type.Optional(Type.String()),
        failed_at__lte_or_isnull: Type.Optional(Type.String()),
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
        id: Type.Optional(Type.String()),
        objective: Type.Optional(
          Type.Union([
            Type.Literal('vehicles'),
            Type.Literal('transport_time'),
            Type.Literal('completion_time'),
          ]),
        ),
        objective__in: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        ready_at__date: Type.Optional(Type.String({ format: 'date' })),
        ready_at__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
        ready_at__gt: Type.Optional(Type.String()),
        ready_at__gt_or_isnull: Type.Optional(Type.String()),
        ready_at__gte: Type.Optional(Type.String()),
        ready_at__gte_or_isnull: Type.Optional(Type.String()),
        ready_at__lt: Type.Optional(Type.String()),
        ready_at__lt_or_isnull: Type.Optional(Type.String()),
        ready_at__lte: Type.Optional(Type.String()),
        ready_at__lte_or_isnull: Type.Optional(Type.String()),
        scheduled_at__date: Type.Optional(Type.String({ format: 'date' })),
        scheduled_at__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
        scheduled_at__gt: Type.Optional(Type.String()),
        scheduled_at__gt_or_isnull: Type.Optional(Type.String()),
        scheduled_at__gte: Type.Optional(Type.String()),
        scheduled_at__gte_or_isnull: Type.Optional(Type.String()),
        scheduled_at__lt: Type.Optional(Type.String()),
        scheduled_at__lt_or_isnull: Type.Optional(Type.String()),
        scheduled_at__lte: Type.Optional(Type.String()),
        scheduled_at__lte_or_isnull: Type.Optional(Type.String()),
        started_at__date: Type.Optional(Type.String({ format: 'date' })),
        started_at__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
        started_at__gt: Type.Optional(Type.String()),
        started_at__gt_or_isnull: Type.Optional(Type.String()),
        started_at__gte: Type.Optional(Type.String()),
        started_at__gte_or_isnull: Type.Optional(Type.String()),
        started_at__lt: Type.Optional(Type.String()),
        started_at__lt_or_isnull: Type.Optional(Type.String()),
        started_at__lte: Type.Optional(Type.String()),
        started_at__lte_or_isnull: Type.Optional(Type.String()),
        state: Type.Optional(
          Type.Union([
            Type.Literal('pending'),
            Type.Literal('started'),
            Type.Literal('ready'),
            Type.Literal('completed'),
            Type.Literal('over_quota'),
            Type.Literal('failed'),
          ]),
        ),
        state__in: Type.Optional(Type.String()),
        total_distance__gt: Type.Optional(Type.String()),
        total_distance__gte: Type.Optional(Type.String()),
        total_distance__lt: Type.Optional(Type.String()),
        total_distance__lte: Type.Optional(Type.String()),
        total_duration__gt: Type.Optional(Type.String()),
        total_duration__gte: Type.Optional(Type.String()),
        total_duration__lt: Type.Optional(Type.String()),
        total_duration__lte: Type.Optional(Type.String()),
        updated_at__date: Type.Optional(Type.String({ format: 'date' })),
        updated_at__date_or_isnull: Type.Optional(Type.String({ format: 'date' })),
        updated_at__gt: Type.Optional(Type.String()),
        updated_at__gt_or_isnull: Type.Optional(Type.String()),
        updated_at__gte: Type.Optional(Type.String()),
        updated_at__gte_or_isnull: Type.Optional(Type.String()),
        updated_at__lt: Type.Optional(Type.String()),
        updated_at__lt_or_isnull: Type.Optional(Type.String()),
        updated_at__lte: Type.Optional(Type.String()),
        updated_at__lte_or_isnull: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/route_optimizations/',
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
      }),
    ),
    tbValidator('json', RouteOptimizationSerializerV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/route_optimizations/:id/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/route_optimizations/:id/commit/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
      }),
    ),
    tbValidator('json', RouteOptimizationSerializerV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/route_optimizations/:id/results/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/route_optimizations/:id/routes/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/route_optimizations/:id/routes/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
      }),
    ),
    tbValidator('json', RouteOptimizationSerializerV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/route_optimizations/:id/schedule/',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
      }),
    ),
    tbValidator('json', RouteOptimizationSerializerV2Schema),
    (c) => { throw new Error('Not implemented') },
  )

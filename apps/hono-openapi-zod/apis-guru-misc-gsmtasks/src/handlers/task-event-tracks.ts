import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { PaginatedTaskEventTrackListSchema, TaskEventTrackSchema } from '../components'

export const taskEventTracksHandler = new Hono()
  .get(
    '/task_event_tracks/',
    describeRoute({
      operationId: 'task_event_tracks_list',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(PaginatedTaskEventTrackListSchema),
            },
            'application/xlsx; version=2.4.13': {
              schema: resolver(PaginatedTaskEventTrackListSchema),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['task_event_tracks'],
    }),
    validator(
      'query',
      z.object({
        assignee: z.uuid().exactOptional(),
        assignee__in: z.string().exactOptional(),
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
        event: z
          .enum([
            'create',
            'assign',
            'unassign',
            'reject',
            'accept',
            'unaccept',
            'transit',
            'activate',
            'complete',
            'fail',
            'cancel',
            'assignee_near',
            'assignee_away',
            'updated',
          ])
          .exactOptional(),
        format: z.enum(['json', 'xlsx']).exactOptional(),
        from_state: z
          .enum([
            'unassigned',
            'assigned',
            'accepted',
            'transit',
            'active',
            'completed',
            'failed',
            'cancelled',
            'away',
            'near',
          ])
          .exactOptional(),
        ordering: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        task: z.uuid().exactOptional(),
        task__in: z.string().exactOptional(),
        to_state: z
          .enum([
            'unassigned',
            'assigned',
            'accepted',
            'transit',
            'active',
            'completed',
            'failed',
            'cancelled',
            'away',
            'near',
          ])
          .exactOptional(),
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
    '/task_event_tracks/:id/',
    describeRoute({
      operationId: 'task_event_tracks_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': { schema: resolver(TaskEventTrackSchema) },
            'application/xlsx; version=2.4.13': { schema: resolver(TaskEventTrackSchema) },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['task_event_tracks'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )

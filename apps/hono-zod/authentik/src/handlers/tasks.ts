import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  PatchedScheduleRequestSchema,
  ScheduleRequestSchema,
  TaskAggregatedStatusEnumSchema,
  TaskStatusEnumSchema,
} from '../components'

export const tasksHandler = new Hono()
  .get(
    '/tasks/schedules/',
    sValidator(
      'query',
      z.object({
        actor_name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        paused: z.stringbool().exactOptional(),
        rel_obj_content_type__app_label: z.string().exactOptional(),
        rel_obj_content_type__model: z.string().exactOptional(),
        rel_obj_id: z.string().exactOptional(),
        rel_obj_id__isnull: z.stringbool().exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/tasks/schedules/:id/', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/tasks/schedules/:id/',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', ScheduleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tasks/schedules/:id/',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', PatchedScheduleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/tasks/schedules/:id/send/', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/tasks/tasks/',
    sValidator(
      'query',
      z.object({
        actor_name: z.string().exactOptional(),
        aggregated_status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TaskAggregatedStatusEnumSchema),
          )
          .exactOptional(),
        message_id: z.uuid().exactOptional(),
        message_id__in: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        queue_name: z.string().exactOptional(),
        rel_obj_content_type__app_label: z.string().exactOptional(),
        rel_obj_content_type__model: z.string().exactOptional(),
        rel_obj_id: z.string().exactOptional(),
        rel_obj_id__isnull: z.stringbool().exactOptional(),
        search: z.string().exactOptional(),
        state: TaskStatusEnumSchema.meta({ description: 'Task status\n\n' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/tasks/:message_id/',
    sValidator('param', z.object({ message_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/tasks/:message_id/retry/',
    sValidator('param', z.object({ message_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/tasks/tasks/status/', (c) => { throw new Error('Not implemented') })
  .get('/tasks/workers/', (c) => { throw new Error('Not implemented') })

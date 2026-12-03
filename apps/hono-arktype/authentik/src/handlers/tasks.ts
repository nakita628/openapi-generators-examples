import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'actor_name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'paused?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'rel_obj_content_type__app_label?': 'string',
        'rel_obj_content_type__model?': 'string',
        'rel_obj_id?': 'string',
        'rel_obj_id__isnull?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/tasks/schedules/:id/', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/tasks/schedules/:id/',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', ScheduleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tasks/schedules/:id/',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', PatchedScheduleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/tasks/schedules/:id/send/', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/tasks/tasks/',
    sValidator(
      'query',
      type({
        'actor_name?': 'string',
        'aggregated_status?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(TaskAggregatedStatusEnumSchema).array(),
        ),
        'message_id?': 'string.uuid',
        'message_id__in?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'queue_name?': 'string',
        'rel_obj_content_type__app_label?': 'string',
        'rel_obj_content_type__model?': 'string',
        'rel_obj_id?': 'string',
        'rel_obj_id__isnull?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'search?': 'string',
        'state?': TaskStatusEnumSchema.describe('Task status\n\n'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/tasks/:message_id/',
    sValidator('param', type({ message_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/tasks/:message_id/retry/',
    sValidator('param', type({ message_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/tasks/tasks/status/', (c) => { throw new Error('Not implemented') })
  .get('/tasks/workers/', (c) => { throw new Error('Not implemented') })

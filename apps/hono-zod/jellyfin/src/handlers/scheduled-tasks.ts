import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TaskTriggerInfoSchema } from '../components'

export const scheduledTasksHandler = new Hono()
  .get(
    '/ScheduledTasks',
    sValidator(
      'query',
      z.object({
        isHidden: z.stringbool().exactOptional(),
        isEnabled: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ScheduledTasks/:taskId', sValidator('param', z.object({ taskId: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/ScheduledTasks/:taskId/Triggers',
    sValidator('param', z.object({ taskId: z.string() })),
    sValidator('json', z.array(TaskTriggerInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ScheduledTasks/Running/:taskId',
    sValidator('param', z.object({ taskId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ScheduledTasks/Running/:taskId',
    sValidator('param', z.object({ taskId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )

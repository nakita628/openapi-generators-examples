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
        isHidden: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter tasks that are hidden, or not.' }),
          )
          .exactOptional(),
        isEnabled: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({ description: 'Optional filter tasks that are enabled, or not.' }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ScheduledTasks/Running/:taskId',
    sValidator('param', z.object({ taskId: z.string().meta({ description: 'Task Id.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ScheduledTasks/Running/:taskId',
    sValidator('param', z.object({ taskId: z.string().meta({ description: 'Task Id.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ScheduledTasks/:taskId',
    sValidator('param', z.object({ taskId: z.string().meta({ description: 'Task Id.' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ScheduledTasks/:taskId/Triggers',
    sValidator('param', z.object({ taskId: z.string().meta({ description: 'Task Id.' }) })),
    sValidator('json', z.array(TaskTriggerInfoSchema).meta({ description: 'Triggers.' })),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TaskTriggerInfoSchema } from '../components'

export const scheduledTasksHandler = new Hono()
  .get(
    '/ScheduledTasks',
    sValidator(
      'query',
      type({
        'isHidden?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'isEnabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ScheduledTasks/:taskId', sValidator('param', type({ taskId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/ScheduledTasks/:taskId/Triggers',
    sValidator('param', type({ taskId: 'string' })),
    sValidator('json', type(TaskTriggerInfoSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ScheduledTasks/Running/:taskId',
    sValidator('param', type({ taskId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ScheduledTasks/Running/:taskId',
    sValidator('param', type({ taskId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TaskTriggerInfoSchema } from '../components'

export const scheduledTasksHandler = new Hono()
  .get(
    '/ScheduledTasks',
    sValidator(
      'query',
      v.partial(
        v.object({
          isHidden: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          isEnabled: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ScheduledTasks/:taskId', sValidator('param', v.object({ taskId: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/ScheduledTasks/:taskId/Triggers',
    sValidator('param', v.object({ taskId: v.string() })),
    sValidator('json', v.array(TaskTriggerInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ScheduledTasks/Running/:taskId',
    sValidator('param', v.object({ taskId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ScheduledTasks/Running/:taskId',
    sValidator('param', v.object({ taskId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )

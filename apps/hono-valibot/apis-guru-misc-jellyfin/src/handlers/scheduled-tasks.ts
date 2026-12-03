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
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Optional filter tasks that are hidden, or not.'),
          ),
          isEnabled: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Optional filter tasks that are enabled, or not.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ScheduledTasks/Running/:taskId',
    sValidator('param', v.object({ taskId: v.pipe(v.string(), v.description('Task Id.')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ScheduledTasks/Running/:taskId',
    sValidator('param', v.object({ taskId: v.pipe(v.string(), v.description('Task Id.')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ScheduledTasks/:taskId',
    sValidator('param', v.object({ taskId: v.pipe(v.string(), v.description('Task Id.')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ScheduledTasks/:taskId/Triggers',
    sValidator('param', v.object({ taskId: v.pipe(v.string(), v.description('Task Id.')) })),
    sValidator('json', v.pipe(v.array(TaskTriggerInfoSchema), v.description('Triggers.'))),
    (c) => { throw new Error('Not implemented') },
  )

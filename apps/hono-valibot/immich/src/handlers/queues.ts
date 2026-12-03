import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  QueueDeleteDtoSchema,
  QueueJobStatusSchema,
  QueueNameSchema,
  QueueUpdateDtoSchema,
} from '../components'

export const queuesHandler = new Hono()
  .get('/queues', (c) => { throw new Error('Not implemented') })
  .get('/queues/:name', sValidator('param', v.object({ name: QueueNameSchema })), (c) => { throw new Error('Not implemented') })
  .put(
    '/queues/:name',
    sValidator('param', v.object({ name: QueueNameSchema })),
    sValidator('json', QueueUpdateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/queues/:name/jobs',
    sValidator('param', v.object({ name: QueueNameSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          status: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(QueueJobStatusSchema),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/queues/:name/jobs',
    sValidator('param', v.object({ name: QueueNameSchema })),
    sValidator('json', QueueDeleteDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )

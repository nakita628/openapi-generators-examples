import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  QueueDeleteDtoSchema,
  QueueJobStatusSchema,
  QueueNameSchema,
  QueueUpdateDtoSchema,
} from '../components'

export const queuesHandler = new Hono()
  .get('/queues', (c) => { throw new Error('Not implemented') })
  .get('/queues/:name', sValidator('param', type({ name: QueueNameSchema })), (c) => { throw new Error('Not implemented') })
  .put(
    '/queues/:name',
    sValidator('param', type({ name: QueueNameSchema })),
    sValidator('json', QueueUpdateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/queues/:name/jobs',
    sValidator('param', type({ name: QueueNameSchema })),
    sValidator(
      'query',
      type({
        'status?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(QueueJobStatusSchema).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/queues/:name/jobs',
    sValidator('param', type({ name: QueueNameSchema })),
    sValidator('json', QueueDeleteDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )

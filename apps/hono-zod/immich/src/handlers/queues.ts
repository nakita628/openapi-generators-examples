import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  QueueDeleteDtoSchema,
  QueueJobStatusSchema,
  QueueNameSchema,
  QueueUpdateDtoSchema,
} from '../components'

export const queuesHandler = new Hono()
  .get('/queues', (c) => { throw new Error('Not implemented') })
  .get('/queues/:name', sValidator('param', z.object({ name: QueueNameSchema })), (c) => { throw new Error('Not implemented') })
  .put(
    '/queues/:name',
    sValidator('param', z.object({ name: QueueNameSchema })),
    sValidator('json', QueueUpdateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/queues/:name/jobs',
    sValidator('param', z.object({ name: QueueNameSchema })),
    sValidator(
      'query',
      z.object({
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(QueueJobStatusSchema),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/queues/:name/jobs',
    sValidator('param', z.object({ name: QueueNameSchema })),
    sValidator('json', QueueDeleteDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )

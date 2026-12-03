import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  QueueDeleteDtoSchema,
  QueueJobStatusSchema,
  QueueNameSchema,
  QueueUpdateDtoSchema,
} from '../components'

export const queuesHandler = new Hono()
  .get('/queues', (c) => { throw new Error('Not implemented') })
  .get('/queues/:name', tbValidator('param', Type.Object({ name: QueueNameSchema })), (c) => { throw new Error('Not implemented') })
  .put(
    '/queues/:name',
    tbValidator('param', Type.Object({ name: QueueNameSchema })),
    tbValidator('json', QueueUpdateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/queues/:name/jobs',
    tbValidator('param', Type.Object({ name: QueueNameSchema })),
    tbValidator('query', Type.Object({ status: Type.Optional(Type.Array(QueueJobStatusSchema)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/queues/:name/jobs',
    tbValidator('param', Type.Object({ name: QueueNameSchema })),
    tbValidator('json', QueueDeleteDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { JobCreateDtoSchema, QueueCommandDtoSchema, QueueNameSchema } from '../components'

export const jobsHandler = new Hono()
  .get('/jobs', (c) => { throw new Error('Not implemented') })
  .post('/jobs', tbValidator('json', JobCreateDtoSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/jobs/:name',
    tbValidator('param', Type.Object({ name: QueueNameSchema })),
    tbValidator('json', QueueCommandDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )

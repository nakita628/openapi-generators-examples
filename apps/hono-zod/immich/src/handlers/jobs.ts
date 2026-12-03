import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { JobCreateDtoSchema, QueueCommandDtoSchema, QueueNameSchema } from '../components'

export const jobsHandler = new Hono()
  .get('/jobs', (c) => { throw new Error('Not implemented') })
  .post('/jobs', sValidator('json', JobCreateDtoSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/jobs/:name',
    sValidator('param', z.object({ name: QueueNameSchema })),
    sValidator('json', QueueCommandDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { JobCreateDtoSchema, QueueCommandDtoSchema, QueueNameSchema } from '../components'

export const jobsHandler = new Hono()
  .get('/jobs', (c) => { throw new Error('Not implemented') })
  .post('/jobs', sValidator('json', JobCreateDtoSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/jobs/:name',
    sValidator('param', v.object({ name: QueueNameSchema })),
    sValidator('json', QueueCommandDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )

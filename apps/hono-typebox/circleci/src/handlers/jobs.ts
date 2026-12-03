import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const jobsHandler = new Hono()
  .post(
    '/jobs/:job-id/cancel',
    tbValidator('param', Type.Object({ 'job-id': Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/jobs/:job_id',
    tbValidator('param', Type.Object({ job_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )

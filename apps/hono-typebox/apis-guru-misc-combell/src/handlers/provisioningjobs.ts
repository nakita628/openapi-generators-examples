import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const provisioningjobsHandler = new Hono().get(
  '/provisioningjobs/:jobId',
  tbValidator('param', Type.Object({ jobId: Type.String() })),
  tbValidator('query', Type.Object({ job_id: Type.String({ format: 'uuid' }) })),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const jobsHandler = new Hono()
  .get('/jobs/export', (c) => { throw new Error('Not implemented') })
  .get(
    '/jobs/export/:export_id',
    tbValidator('param', Type.Object({ export_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )

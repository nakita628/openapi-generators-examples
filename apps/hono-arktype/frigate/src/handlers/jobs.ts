import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const jobsHandler = new Hono()
  .get('/jobs/export', (c) => { throw new Error('Not implemented') })
  .get('/jobs/export/:export_id', sValidator('param', type({ export_id: 'string' })), (c) => { throw new Error('Not implemented') })

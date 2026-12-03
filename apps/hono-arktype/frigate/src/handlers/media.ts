import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { MediaSyncBodySchema } from '../components'

export const mediaHandler = new Hono()
  .post('/media/sync', sValidator('json', MediaSyncBodySchema), (c) => { throw new Error('Not implemented') })
  .get('/media/sync/current', (c) => { throw new Error('Not implemented') })
  .get('/media/sync/status/:job_id', sValidator('param', type({ job_id: 'string' })), (c) => { throw new Error('Not implemented') })

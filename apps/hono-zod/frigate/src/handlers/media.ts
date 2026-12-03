import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { MediaSyncBodySchema } from '../components'

export const mediaHandler = new Hono()
  .post('/media/sync', sValidator('json', MediaSyncBodySchema), (c) => { throw new Error('Not implemented') })
  .get('/media/sync/current', (c) => { throw new Error('Not implemented') })
  .get(
    '/media/sync/status/:job_id',
    sValidator('param', z.object({ job_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )

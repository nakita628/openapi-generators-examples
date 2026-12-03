import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { MediaSyncBodySchema } from '../components'

export const mediaHandler = new Hono()
  .post('/media/sync', tbValidator('json', MediaSyncBodySchema), (c) => { throw new Error('Not implemented') })
  .get('/media/sync/current', (c) => { throw new Error('Not implemented') })
  .get(
    '/media/sync/status/:job_id',
    tbValidator('param', Type.Object({ job_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )

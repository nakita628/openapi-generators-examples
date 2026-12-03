import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { MediaSyncBodySchema } from '../components'

export const mediaHandler = new Hono()
  .post(
    '/media/sync',
    sValidator('json', Schema.toStandardSchemaV1(MediaSyncBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/media/sync/current', (c) => { throw new Error('Not implemented') })
  .get(
    '/media/sync/status/:job_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ job_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )

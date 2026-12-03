import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { NewVolumeSchema } from '../components'

export const volumesHandler = new Hono()
  .get('/volumes', (c) => { throw new Error('Not implemented') })
  .post('/volumes', sValidator('json', Schema.toStandardSchemaV1(NewVolumeSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/volumes/:volumeID',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ volumeID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/volumes/:volumeID',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ volumeID: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )

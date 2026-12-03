import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { VersionSchema } from '../components'

export const versionHandler = new Hono()
  .get('/version', (c) => { throw new Error('Not implemented') })
  .post('/version', sValidator('json', Schema.toStandardSchemaV1(VersionSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/version/:versionId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ versionId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/version/:versionId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ versionId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(VersionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/version/:versionId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ versionId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )

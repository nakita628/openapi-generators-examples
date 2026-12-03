import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ExportRequestSchema } from '../components'

export const exportsHandler = new Hono()
  .post('/exports', sValidator('json', Schema.toStandardSchemaV1(ExportRequestSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/exports/:exportId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ exportId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/exports/:exportId/download',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ exportId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const dbaasServiceHandler = new Hono()
  .get('/dbaas-service', (c) => { throw new Error('Not implemented') })
  .delete(
    '/dbaas-service/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )

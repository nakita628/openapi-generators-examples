import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const dbaasServiceTypeHandler = new Hono()
  .get('/dbaas-service-type', (c) => { throw new Error('Not implemented') })
  .get(
    '/dbaas-service-type/:service-type-name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ 'service-type-name': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )

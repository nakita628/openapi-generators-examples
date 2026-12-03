import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const mosaikHandler = new Hono()
  .get('/mosaik/babelfee/', (c) => { throw new Error('Not implemented') })
  .get('/mosaik/babelfee/newoffer', (c) => { throw new Error('Not implemented') })
  .post(
    '/mosaik/babelfee/newoffer/doit',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({})))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mosaik/babelfee/newoffer/new-input',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({})))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/mosaik/babelfee/notificationcheck', (c) => { throw new Error('Not implemented') })
  .get('/mosaik/boxconsolidation/', (c) => { throw new Error('Not implemented') })
  .get(
    '/mosaik/boxconsolidation/consolidate/:p2pkaddress',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ p2pkaddress: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/mosaik/tokenburn', (c) => { throw new Error('Not implemented') })
  .get(
    '/mosaik/tokenburn/get/:uuid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mosaik/tokenburn/prepare',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Struct({})))),
    (c) => { throw new Error('Not implemented') },
  )

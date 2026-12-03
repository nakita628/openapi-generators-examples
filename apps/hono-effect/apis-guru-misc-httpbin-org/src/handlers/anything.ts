import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const anythingHandler = new Hono()
  .get('/anything', (c) => { throw new Error('Not implemented') })
  .put('/anything', (c) => { throw new Error('Not implemented') })
  .post('/anything', (c) => { throw new Error('Not implemented') })
  .delete('/anything', (c) => { throw new Error('Not implemented') })
  .patch('/anything', (c) => { throw new Error('Not implemented') })
  .on('TRACE', '/anything', (c) => { throw new Error('Not implemented') })
  .get(
    '/anything/:anything',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ anything: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/anything/:anything',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ anything: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/:anything',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ anything: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/anything/:anything',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ anything: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/anything/:anything',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ anything: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'TRACE',
    '/anything/:anything',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ anything: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )

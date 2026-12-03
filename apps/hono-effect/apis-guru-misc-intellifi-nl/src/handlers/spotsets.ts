import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SpotSetCreateSchema, SpotSetUpdateSchema } from '../components'

export const spotsetsHandler = new Hono()
  .get('/spotsets', (c) => { throw new Error('Not implemented') })
  .post('/spotsets', sValidator('json', Schema.toStandardSchemaV1(SpotSetCreateSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/spotsets/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spotsets/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(SpotSetUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )

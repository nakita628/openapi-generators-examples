import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { BusinessLineInfoSchema, BusinessLineInfoUpdateSchema } from '../components'

export const businessLinesHandler = new Hono()
  .post(
    '/businessLines',
    sValidator('json', Schema.toStandardSchemaV1(BusinessLineInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/businessLines/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/businessLines/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/businessLines/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(BusinessLineInfoUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const validateHandler = new Hono()
  .get(
    '/validate/name/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ 'user-agent': Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/validate/uuid/:uuid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String }))),
    sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ 'user-agent': Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )

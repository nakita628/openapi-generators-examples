import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const getServiceDetailsByIdHandler = new Hono().get(
  '/getServiceDetailsByID/:serviceID',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ serviceID: Schema.String }))),
  sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)

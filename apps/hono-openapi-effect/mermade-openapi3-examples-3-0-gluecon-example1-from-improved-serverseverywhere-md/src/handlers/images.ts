import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const imagesHandler = new Hono()
  .get(
    '/images/:filename',
    describeRoute({ responses: { '200': { description: 'Ok' } } }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/images/:filename',
    describeRoute({ responses: { '200': { description: 'Ok' } } }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/images/:filename',
    describeRoute({ responses: { '200': { description: 'Ok' } } }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )

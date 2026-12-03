import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const passportsHandler = new Hono()
  .get(
    '/passports/:id',
    describeRoute({ responses: { '200': { description: 'Ok' } } }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/passports/:id',
    describeRoute({
      servers: [{ url: 'https://supersecure-api.example.com' }],
      responses: { '200': { description: 'Ok' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(Schema.Unknown)),
    (c) => { throw new Error('Not implemented') },
  )

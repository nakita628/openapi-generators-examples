import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const apiHandler = new Hono()
  .get(
    '/api/v1/cloud-plugin',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ input: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/llm-api',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ input: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )

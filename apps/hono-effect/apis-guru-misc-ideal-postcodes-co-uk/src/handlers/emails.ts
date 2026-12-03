import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ApiKeyParamSchema } from '../components'

export const emailsHandler = new Hono().get(
  '/emails',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ api_key: ApiKeyParamSchema, query: Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)

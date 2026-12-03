import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { TagRemoveRequestSchema } from '../components'

export const tagHandler = new Hono()
  .get(
    '/tag',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ tag: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tag/remove',
    sValidator('json', Schema.toStandardSchemaV1(TagRemoveRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )

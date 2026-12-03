import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { EmbeddedEditUrlRequestSchema } from '../components'

export const embeddedHandler = new Hono()
  .post(
    '/embedded/edit_url/:template_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(EmbeddedEditUrlRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/embedded/sign_url/:signature_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ signature_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )

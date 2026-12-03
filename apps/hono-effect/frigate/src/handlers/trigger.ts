import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { TriggerEmbeddingBodySchema } from '../components'

export const triggerHandler = new Hono()
  .post(
    '/trigger/embedding',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ camera_name: Schema.String, name: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TriggerEmbeddingBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/trigger/embedding/:camera_name/:name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ camera_name: Schema.String, name: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TriggerEmbeddingBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/trigger/embedding/:camera_name/:name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ camera_name: Schema.String, name: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )

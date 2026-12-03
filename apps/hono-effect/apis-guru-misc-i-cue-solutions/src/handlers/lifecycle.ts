import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { LifecycleManyToOneRequestSchema, LifecycleOneToOneRequestSchema } from '../components'

export const lifecycleHandler = new Hono()
  .post(
    '/lifecycle/many-to-one',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(LifecycleManyToOneRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lifecycle/one-to-one',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(LifecycleOneToOneRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )

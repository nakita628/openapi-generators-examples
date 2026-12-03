import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const buildsHandler = new Hono()
  .get(
    '/builds/:build_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ build_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/builds/:build_id/log',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ build_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/builds/:build_id/start',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ build_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          buildbot_version: Schema.optionalKey(Schema.String),
          build_version: Schema.optionalKey(Schema.String),
          task_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { UserSchema } from '../components'

export const parameterExamplesHandler = new Hono()
  .get(
    '/parameterExamples/:param1/:param2',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ param1: Schema.String, param2: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/parameterExamples/:param1/:param2',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ param1: Schema.String, param2: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/parameterExamples/:param1/:param2',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ param1: Schema.String, param2: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          param3: Schema.optionalKey(Schema.String),
          param4: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ param5: Schema.String, param6: Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserSchema)),
    (c) => { throw new Error('Not implemented') },
  )

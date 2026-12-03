import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const swaggerHandler = new Hono()
  .post(
    '/swagger',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          swagger: Schema.optionalKey(
            Schema.instanceOf(File).annotate({ description: 'Swagger file' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/swagger/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          swagger: Schema.optionalKey(
            Schema.instanceOf(File).annotate({ description: 'Swagger file' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/swagger/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )

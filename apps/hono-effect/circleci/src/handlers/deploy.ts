import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const deployHandler = new Hono()
  .get(
    '/deploy/environments',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'org-id': Schema.String.check(Schema.isUUID()),
          'page-size': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'page-token': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/deploy/environments/:environment_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ environment_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/deploy/components',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'org-id': Schema.String.check(Schema.isUUID()),
          'project-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          'page-size': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'page-token': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/deploy/components/:component_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ component_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/deploy/components/:component_id/versions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ component_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'environment-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

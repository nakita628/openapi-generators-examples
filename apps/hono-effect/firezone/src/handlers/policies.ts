import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { PolicyCreateRequestSchema, PolicyUpdateRequestSchema } from '../components'

export const policiesHandler = new Hono()
  .get(
    '/policies/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/policies/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PolicyUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/policies/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/policies/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PolicyUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          page_cursor: Schema.optionalKey(Schema.String),
          group_id: Schema.optionalKey(Schema.String),
          resource_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/policies',
    sValidator('json', Schema.toStandardSchemaV1(PolicyCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )

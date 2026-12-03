import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  CreateSuppressionOptionsSchema,
  BatchAddSuppressionsOptionsSchema,
  BatchRemoveSuppressionsOptionsSchema,
} from '../components'

export const suppressionsHandler = new Hono()
  .get(
    '/suppressions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          origin: Schema.optionalKey(Schema.Literals(['bounce', 'complaint', 'manual'])),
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
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/suppressions',
    sValidator('json', Schema.toStandardSchemaV1(CreateSuppressionOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/suppressions/batch/add',
    sValidator('json', Schema.toStandardSchemaV1(BatchAddSuppressionsOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/suppressions/batch/remove',
    sValidator('json', Schema.toStandardSchemaV1(BatchRemoveSuppressionsOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suppressions/:suppression',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ suppression: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/suppressions/:suppression',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ suppression: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )

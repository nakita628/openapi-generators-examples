import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { TypesTaskIdSchema } from '../components'

export const deleteByQueryHandler = new Hono().post(
  '/_delete_by_query/:task_id/_rethrottle',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ task_id: TypesTaskIdSchema }))),
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        requests_per_second: Schema.String.check(
          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        ).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const jobsHandler = new Hono()
  .get('/jobs/db_clock', (c) => { throw new Error('Not implemented') })
  .get(
    '/jobs/completed/count_by_tag',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          horizon_secs: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          workspace_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

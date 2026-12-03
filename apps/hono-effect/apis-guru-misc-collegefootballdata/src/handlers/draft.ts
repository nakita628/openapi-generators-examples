import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const draftHandler = new Hono()
  .get(
    '/draft/picks',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year: Schema.optionalKey(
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
          nflTeam: Schema.optionalKey(Schema.String),
          college: Schema.optionalKey(Schema.String),
          conference: Schema.optionalKey(Schema.String),
          position: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/draft/positions', (c) => { throw new Error('Not implemented') })
  .get('/draft/teams', (c) => { throw new Error('Not implemented') })

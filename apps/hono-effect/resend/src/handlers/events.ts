import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  CreateEventRequestSchema,
  UpdateEventRequestSchema,
  SendEventRequestSchema,
} from '../components'

export const eventsHandler = new Hono()
  .get(
    '/events',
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
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events',
    sValidator('json', Schema.toStandardSchemaV1(CreateEventRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/send',
    sValidator('json', Schema.toStandardSchemaV1(SendEventRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/:identifier',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ identifier: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events/:identifier',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ identifier: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/events/:identifier',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ identifier: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdateEventRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { EventFilterSchema } from '../components'

export const eventsHandler = new Hono()
  .post(
    '/events/paged',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EventFilterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/:eventId/overview',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ eventId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/:eventId/parameters',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ eventId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )

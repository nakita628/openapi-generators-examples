import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const eventsHandler = new Hono()
  .get(
    '/events',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_servicename: Schema.optionalKey(Schema.String),
          source_hostid: Schema.optionalKey(Schema.String),
          event_type: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[a-z0-9-_.*]+$/))),
          resource_type: Schema.optionalKey(Schema.String),
          resource_id: Schema.optionalKey(Schema.String),
          level: Schema.optionalKey(Schema.String),
          since: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-anchore-account': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          before: Schema.optionalKey(Schema.String),
          since: Schema.optionalKey(Schema.String),
          level: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-anchore-account': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/:eventId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ eventId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-anchore-account': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events/:eventId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ eventId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-anchore-account': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

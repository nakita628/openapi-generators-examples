import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { IPListEntrySchema } from '../components'

export const iplistsHandler = new Hono()
  .get(
    '/iplists/:type',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3])))
            .annotate({
              description:
                'IP List types:\n  * `1` - allow list\n  * `2` - defender\n  * `3` - rate limiter safe list\n',
            }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.String),
          from: Schema.optionalKey(Schema.String),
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
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          order: Schema.optionalKey(
            Schema.Literals(['ASC', 'DESC']).annotate({ jsonSchemaExamples: ['ASC'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/iplists/:type',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3])))
            .annotate({
              description:
                'IP List types:\n  * `1` - allow list\n  * `2` - defender\n  * `3` - rate limiter safe list\n',
            }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(IPListEntrySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/iplists/:type/:ipornet',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3])))
            .annotate({
              description:
                'IP List types:\n  * `1` - allow list\n  * `2` - defender\n  * `3` - rate limiter safe list\n',
            }),
          ipornet: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/iplists/:type/:ipornet',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3])))
            .annotate({
              description:
                'IP List types:\n  * `1` - allow list\n  * `2` - defender\n  * `3` - rate limiter safe list\n',
            }),
          ipornet: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(IPListEntrySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/iplists/:type/:ipornet',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3])))
            .annotate({
              description:
                'IP List types:\n  * `1` - allow list\n  * `2` - defender\n  * `3` - rate limiter safe list\n',
            }),
          ipornet: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

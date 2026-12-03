import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { CustomPageSchema } from '../components'

export const custompagesHandler = new Hono()
  .get(
    '/custompages',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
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
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/custompages', sValidator('json', Schema.toStandardSchemaV1(CustomPageSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/custompages/:slug',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/custompages/:slug',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CustomPageSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/custompages/:slug',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const programmesHandler = new Hono()
  .get(
    '/programmes/:pid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pid: Schema.String.check(
            Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
            Schema.makeFilter((input) => [...input].length >= 8, {
              expected: 'a string of at least 8 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rights: Schema.Literals(['mobile', 'tv', 'web']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('web')),
          ),
          availability: Schema.Literals(['all', 'available']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('available')),
          ),
          initial_child_count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(4))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(4))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/programmes/:pid/episodes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pid: Schema.String.check(
            Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
            Schema.makeFilter((input) => [...input].length >= 8, {
              expected: 'a string of at least 8 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rights: Schema.Literals(['mobile', 'tv', 'web']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('web')),
          ),
          availability: Schema.Literals(['all', 'available']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('available')),
          ),
          initial_child_count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(4))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(4))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

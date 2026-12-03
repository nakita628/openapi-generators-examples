import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { LabelSchema, IdSchema } from '../components'

export const labelsHandler = new Hono()
  .get(
    '/labels/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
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
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          length: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          ordering: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['-changed'] }),
          ),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/labels/', sValidator('json', Schema.toStandardSchemaV1(LabelSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/labels/:id/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/labels/:id/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(LabelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/labels/:id/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/labels/:id/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(LabelSchema)),
    (c) => { throw new Error('Not implemented') },
  )

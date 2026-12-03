import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { SigninSchema } from '../components'

export const signinHandler = new Hono()
  .post('/signin', sValidator('json', Schema.toStandardSchemaV1(SigninSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/signin/:signinId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          signinId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/signin/:signinId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          signinId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SigninSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/signin/:signinId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          signinId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

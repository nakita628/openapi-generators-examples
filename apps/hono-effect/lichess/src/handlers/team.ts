import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const teamHandler = new Hono()
  .post(
    '/team/:teamId/join',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ teamId: Schema.String.annotate({ jsonSchemaExamples: ['coders'] }) }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 30, {
                expected: 'a string of at least 30 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ).annotate({ description: 'Required if team manually reviews admission requests.' }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({ description: 'Optional password, if the team requires one.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/team/:teamId/quit',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ teamId: Schema.String.annotate({ jsonSchemaExamples: ['coders'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/updates',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
            .annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/updates/:teamId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ teamId: Schema.String.annotate({ jsonSchemaExamples: ['coders'] }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
            .annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/team/:teamId/pm-all',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ teamId: Schema.String.annotate({ jsonSchemaExamples: ['coders'] }) }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The message to send to all your team members.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

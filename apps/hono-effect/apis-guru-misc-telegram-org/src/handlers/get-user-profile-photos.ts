import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const getUserProfilePhotosHandler = new Hono().post(
  '/getUserProfilePhotos',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        limit: Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(100),
        )
          .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
          .annotate({
            description:
              'Limits the number of photos to be retrieved. Values between 1-100 are accepted. Defaults to 100.',
          }),
        offset: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Sequential number of the first photo to be returned. By default, all photos are returned.',
          }),
        ),
        user_id: Schema.Number.check(Schema.isInt()).annotate({
          description: 'Unique identifier of the target user',
        }),
      }),
    ),
  ),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
          .annotate({
            description:
              'Limits the number of photos to be retrieved. Values between 1-100 are accepted. Defaults to 100.',
          }),
        offset: Schema.optionalKey(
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
            .annotate({
              description:
                'Sequential number of the first photo to be returned. By default, all photos are returned.',
            }),
        ),
        user_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ description: 'Unique identifier of the target user' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

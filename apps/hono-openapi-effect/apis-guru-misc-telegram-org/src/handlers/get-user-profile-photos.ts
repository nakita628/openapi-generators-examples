import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { ErrorSchema, UserProfilePhotosSchema } from '../components'

export const getUserProfilePhotosHandler = new Hono().post(
  '/getUserProfilePhotos',
  describeRoute({
    description:
      'Use this method to get a list of profile pictures for a user. Returns a [UserProfilePhotos](https://core.telegram.org/bots/api/#userprofilephotos) object.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#getuserprofilephotos' },
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  ok: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
                  result: UserProfilePhotosSchema,
                }),
              ),
            ),
          },
        },
        description: '',
      },
      default: {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: '',
      },
    },
  }),
  validator(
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
  validator(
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

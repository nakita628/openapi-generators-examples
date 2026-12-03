import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { ErrorSchema } from '../components'

export const setStickerPositionInSetHandler = new Hono().post(
  '/setStickerPositionInSet',
  describeRoute({
    description:
      'Use this method to move a sticker in a set created by the bot to a specific position. Returns *True* on success.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#setstickerpositioninset' },
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  ok: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
                  result: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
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
        position: Schema.Number.check(Schema.isInt()).annotate({
          description: 'New sticker position in the set, zero-based',
        }),
        sticker: Schema.String.annotate({ description: 'File identifier of the sticker' }),
      }),
    ),
  ),
  validator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        position: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ description: 'New sticker position in the set, zero-based' }),
        sticker: Schema.String.annotate({ description: 'File identifier of the sticker' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

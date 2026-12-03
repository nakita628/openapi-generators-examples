import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { ErrorSchema } from '../components'

export const deleteStickerFromSetHandler = new Hono().post(
  '/deleteStickerFromSet',
  describeRoute({
    description:
      'Use this method to delete a sticker from a set created by the bot. Returns *True* on success.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#deletestickerfromset' },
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
        sticker: Schema.String.annotate({ description: 'File identifier of the sticker' }),
      }),
    ),
  ),
  validator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        sticker: Schema.String.annotate({ description: 'File identifier of the sticker' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

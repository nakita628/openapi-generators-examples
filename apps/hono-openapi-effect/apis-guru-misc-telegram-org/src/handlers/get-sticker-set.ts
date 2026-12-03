import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { ErrorSchema, StickerSetSchema } from '../components'

export const getStickerSetHandler = new Hono().post(
  '/getStickerSet',
  describeRoute({
    description:
      'Use this method to get a sticker set. On success, a [StickerSet](https://core.telegram.org/bots/api/#stickerset) object is returned.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#getstickerset' },
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  ok: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
                  result: StickerSetSchema,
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
      Schema.Struct({ name: Schema.String.annotate({ description: 'Name of the sticker set' }) }),
    ),
  ),
  validator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({ name: Schema.String.annotate({ description: 'Name of the sticker set' }) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

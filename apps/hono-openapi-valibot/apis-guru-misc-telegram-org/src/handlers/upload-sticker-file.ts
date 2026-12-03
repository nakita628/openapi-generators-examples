import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ErrorSchema, FileSchema, InputFileSchema } from '../components'

export const uploadStickerFileHandler = new Hono().post(
  '/uploadStickerFile',
  describeRoute({
    description:
      'Use this method to upload a .PNG file with a sticker for later use in *createNewStickerSet* and *addStickerToSet* methods (can be used multiple times). Returns the uploaded [File](https://core.telegram.org/bots/api/#file) on success.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#uploadstickerfile' },
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(v.object({ ok: v.optional(v.boolean(), true), result: FileSchema })),
          },
        },
        description: '',
      },
      default: {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: '',
      },
    },
  }),
  validator(
    'form',
    v.object({
      png_sticker: InputFileSchema,
      user_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('User identifier of sticker file owner'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

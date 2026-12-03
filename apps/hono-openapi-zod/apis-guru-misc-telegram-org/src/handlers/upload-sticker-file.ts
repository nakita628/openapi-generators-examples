import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
            schema: resolver(z.object({ ok: z.boolean().default(true), result: FileSchema })),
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
    z.object({
      png_sticker: InputFileSchema,
      user_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'User identifier of sticker file owner' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

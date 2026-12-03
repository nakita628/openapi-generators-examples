import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorSchema, InputFileSchema } from '../components'

export const addStickerToSetHandler = new Hono().post(
  '/addStickerToSet',
  describeRoute({
    description:
      'Use this method to add a new sticker to a set created by the bot. You **must** use exactly one of the fields *png\\_sticker* or *tgs\\_sticker*. Animated stickers can be added to animated sticker sets and only to them. Animated sticker sets can have up to 50 stickers. Static sticker sets can have up to 120 stickers. Returns *True* on success.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#addstickertoset' },
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({ ok: z.boolean().default(true), result: z.boolean().default(true) }),
            ),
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
      emojis: z.string().meta({ description: 'One or more emoji corresponding to the sticker' }),
      mask_position: z
        .object({
          point: z
            .enum(['forehead', 'eyes', 'mouth', 'chin'])
            .meta({
              description:
                'The part of the face relative to which the mask should be placed. One of “forehead”, “eyes”, “mouth”, or “chin”.',
            }),
          scale: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({ description: 'Mask scaling coefficient. For example, 2.0 means double size.' }),
          x_shift: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({
              description:
                'Shift by X-axis measured in widths of the mask scaled to the face size, from left to right. For example, choosing -1.0 will place mask just to the left of the default mask position.',
            }),
          y_shift: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .meta({
              description:
                'Shift by Y-axis measured in heights of the mask scaled to the face size, from top to bottom. For example, 1.0 will place the mask just below the default mask position.',
            }),
        })
        .meta({
          description:
            'This object describes the position on faces where a mask should be placed by default.',
          externalDocs: { url: 'https://core.telegram.org/bots/api/#maskposition' },
        })
        .exactOptional(),
      name: z.string().meta({ description: 'Sticker set name' }),
      png_sticker: z
        .union([InputFileSchema, z.string()])
        .meta({
          description:
            '**PNG** image with the sticker, must be up to 512 kilobytes in size, dimensions must not exceed 512px, and either width or height must be exactly 512px. Pass a *file\\_id* as a String to send a file that already exists on the Telegram servers, pass an HTTP URL as a String for Telegram to get a file from the Internet, or upload a new one using multipart/form-data. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
        })
        .exactOptional(),
      tgs_sticker: InputFileSchema.exactOptional(),
      user_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'User identifier of sticker set owner' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

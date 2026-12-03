import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ErrorSchema, InputFileSchema } from '../components'

export const createNewStickerSetHandler = new Hono().post(
  '/createNewStickerSet',
  describeRoute({
    description:
      'Use this method to create a new sticker set owned by a user. The bot will be able to edit the sticker set thus created. You **must** use exactly one of the fields *png\\_sticker* or *tgs\\_sticker*. Returns *True* on success.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#createnewstickerset' },
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.object({
                ok: v.optional(v.boolean(), true),
                result: v.optional(v.boolean(), true),
              }),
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
    v.object({
      contains_masks: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Pass *True*, if a set of mask stickers should be created'),
        ),
      ),
      emojis: v.pipe(v.string(), v.description('One or more emoji corresponding to the sticker')),
      mask_position: v.optional(
        v.pipe(
          v.object({
            point: v.pipe(
              v.picklist(['forehead', 'eyes', 'mouth', 'chin']),
              v.description(
                'The part of the face relative to which the mask should be placed. One of “forehead”, “eyes”, “mouth”, or “chin”.',
              ),
            ),
            scale: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.description('Mask scaling coefficient. For example, 2.0 means double size.'),
            ),
            x_shift: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.description(
                'Shift by X-axis measured in widths of the mask scaled to the face size, from left to right. For example, choosing -1.0 will place mask just to the left of the default mask position.',
              ),
            ),
            y_shift: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              v.description(
                'Shift by Y-axis measured in heights of the mask scaled to the face size, from top to bottom. For example, 1.0 will place the mask just below the default mask position.',
              ),
            ),
          }),
          v.description(
            'This object describes the position on faces where a mask should be placed by default.',
          ),
          v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#maskposition' } }),
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          "Short name of sticker set, to be used in `t.me/addstickers/` URLs (e.g., *animals*). Can contain only english letters, digits and underscores. Must begin with a letter, can't contain consecutive underscores and must end in *“\\_by\\_<bot username>”*. *<bot\\_username>* is case insensitive. 1-64 characters.",
        ),
      ),
      png_sticker: v.optional(
        v.pipe(
          v.union([InputFileSchema, v.string()]),
          v.description(
            '**PNG** image with the sticker, must be up to 512 kilobytes in size, dimensions must not exceed 512px, and either width or height must be exactly 512px. Pass a *file\\_id* as a String to send a file that already exists on the Telegram servers, pass an HTTP URL as a String for Telegram to get a file from the Internet, or upload a new one using multipart/form-data. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
          ),
        ),
      ),
      tgs_sticker: v.optional(InputFileSchema),
      title: v.pipe(v.string(), v.description('Sticker set title, 1-64 characters')),
      user_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('User identifier of created sticker set owner'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

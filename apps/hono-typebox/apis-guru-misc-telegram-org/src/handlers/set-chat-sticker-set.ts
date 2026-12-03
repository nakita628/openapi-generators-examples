import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const setChatStickerSetHandler = new Hono().post(
  '/setChatStickerSet',
  tbValidator(
    'json',
    Type.Object({
      chat_id: Type.Union([Type.Integer(), Type.String()], {
        description:
          'Unique identifier for the target chat or username of the target supergroup (in the format `@supergroupusername`)',
      }),
      sticker_set_name: Type.String({
        description: 'Name of the sticker set to be set as the group sticker set',
      }),
    }),
  ),
  tbValidator(
    'form',
    Type.Object({
      chat_id: Type.Union(
        [
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          Type.String(),
        ],
        {
          description:
            'Unique identifier for the target chat or username of the target supergroup (in the format `@supergroupusername`)',
        },
      ),
      sticker_set_name: Type.String({
        description: 'Name of the sticker set to be set as the group sticker set',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

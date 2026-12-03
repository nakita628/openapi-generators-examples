import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { InputFileSchema } from '../components'

export const setChatPhotoHandler = new Hono().post(
  '/setChatPhoto',
  sValidator(
    'form',
    z.object({
      chat_id: z
        .union([
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          z.string(),
        ])
        .meta({
          description:
            'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        }),
      photo: InputFileSchema,
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

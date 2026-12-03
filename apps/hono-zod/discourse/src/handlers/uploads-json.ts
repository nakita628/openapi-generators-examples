import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const uploadsJsonHandler = new Hono().post(
  '/uploads.json',
  sValidator(
    'form',
    z.strictObject({
      upload_type: z.enum([
        'avatar',
        'profile_background',
        'card_background',
        'custom_emoji',
        'composer',
      ]),
      user_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'required if uploading an avatar' })
        .exactOptional(),
      synchronous: z
        .stringbool()
        .meta({ description: 'Use this flag to return an id and url' })
        .exactOptional(),
      file: z.file().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

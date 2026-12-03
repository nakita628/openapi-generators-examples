import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const usersSetPhotoHandler = new Hono().post(
  '/users.setPhoto',
  sValidator(
    'form',
    z.object({
      crop_w: z
        .string()
        .meta({ description: 'Width/height of crop box (always square)' })
        .exactOptional(),
      crop_x: z
        .string()
        .meta({ description: 'X coordinate of top-left corner of crop box' })
        .exactOptional(),
      crop_y: z
        .string()
        .meta({ description: 'Y coordinate of top-left corner of crop box' })
        .exactOptional(),
      image: z
        .string()
        .meta({ description: 'File contents via `multipart/form-data`.' })
        .exactOptional(),
      token: z
        .string()
        .meta({ description: 'Authentication token. Requires scope: `users.profile:write`' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

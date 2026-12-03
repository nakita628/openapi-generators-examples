import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const usersSetPhotoHandler = new Hono().post(
  '/users.setPhoto',
  sValidator(
    'form',
    v.object({
      crop_w: v.optional(
        v.pipe(v.string(), v.description('Width/height of crop box (always square)')),
      ),
      crop_x: v.optional(
        v.pipe(v.string(), v.description('X coordinate of top-left corner of crop box')),
      ),
      crop_y: v.optional(
        v.pipe(v.string(), v.description('Y coordinate of top-left corner of crop box')),
      ),
      image: v.optional(
        v.pipe(v.string(), v.description('File contents via `multipart/form-data`.')),
      ),
      token: v.pipe(
        v.string(),
        v.description('Authentication token. Requires scope: `users.profile:write`'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

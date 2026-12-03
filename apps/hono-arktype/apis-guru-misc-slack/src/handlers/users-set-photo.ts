import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const usersSetPhotoHandler = new Hono().post(
  '/users.setPhoto',
  sValidator(
    'form',
    type({
      'crop_w?': type('string').describe('Width/height of crop box (always square)'),
      'crop_x?': type('string').describe('X coordinate of top-left corner of crop box'),
      'crop_y?': type('string').describe('Y coordinate of top-left corner of crop box'),
      'image?': type('string').describe('File contents via `multipart/form-data`.'),
      token: type('string').describe('Authentication token. Requires scope: `users.profile:write`'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

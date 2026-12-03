import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const usersSetPhotoHandler = new Hono().post(
  '/users.setPhoto',
  tbValidator(
    'form',
    Type.Object({
      crop_w: Type.Optional(
        Type.String({ description: 'Width/height of crop box (always square)' }),
      ),
      crop_x: Type.Optional(
        Type.String({ description: 'X coordinate of top-left corner of crop box' }),
      ),
      crop_y: Type.Optional(
        Type.String({ description: 'Y coordinate of top-left corner of crop box' }),
      ),
      image: Type.Optional(
        Type.String({ description: 'File contents via `multipart/form-data`.' }),
      ),
      token: Type.String({
        description: 'Authentication token. Requires scope: `users.profile:write`',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const usersSetPhotoHandler = new Hono().post(
  '/users.setPhoto',
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        crop_w: Schema.optionalKey(
          Schema.String.annotate({ description: 'Width/height of crop box (always square)' }),
        ),
        crop_x: Schema.optionalKey(
          Schema.String.annotate({ description: 'X coordinate of top-left corner of crop box' }),
        ),
        crop_y: Schema.optionalKey(
          Schema.String.annotate({ description: 'Y coordinate of top-left corner of crop box' }),
        ),
        image: Schema.optionalKey(
          Schema.String.annotate({ description: 'File contents via `multipart/form-data`.' }),
        ),
        token: Schema.String.annotate({
          description: 'Authentication token. Requires scope: `users.profile:write`',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

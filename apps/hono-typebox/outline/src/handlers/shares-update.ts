import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const sharesUpdateHandler = new Hono().post(
  '/shares.update',
  tbValidator(
    'json',
    Type.Object({
      id: Type.String({ format: 'uuid' }),
      published: Type.Boolean(),
      title: Type.Optional(
        Type.Union([
          Type.String({
            maxLength: 255,
            description:
              'Override title displayed on the publicly shared page. If not set the source document or collection title is used.',
          }),
          Type.Null(),
        ]),
      ),
      iconUrl: Type.Optional(
        Type.Union([
          Type.String({
            format: 'uri',
            maxLength: 4096,
            description:
              'URL of an icon to display on the publicly shared page, overriding the workspace branding.',
          }),
          Type.Null(),
        ]),
      ),
      expiresAt: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description:
              'Date and time when the share link should expire and no longer be usable. Set to `null` to remove an existing expiry.',
          }),
          Type.Null(),
        ]),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

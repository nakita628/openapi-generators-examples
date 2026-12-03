import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const sharesUpdateHandler = new Hono().post(
  '/shares.update',
  sValidator(
    'json',
    z.object({
      id: z.uuid(),
      published: z.boolean(),
      title: z
        .string()
        .max(255)
        .nullable()
        .meta({
          description:
            'Override title displayed on the publicly shared page. If not set the source document or collection title is used.',
        })
        .exactOptional(),
      iconUrl: z
        .url()
        .max(4096)
        .nullable()
        .meta({
          description:
            'URL of an icon to display on the publicly shared page, overriding the workspace branding.',
        })
        .exactOptional(),
      expiresAt: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description:
            'Date and time when the share link should expire and no longer be usable. Set to `null` to remove an existing expiry.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

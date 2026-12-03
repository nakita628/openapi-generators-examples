import { t, type UnwrapSchema } from 'elysia'
import { PolicySchema, ShareSchema } from '../../components/schemas'

export const SharesUpdateModel = {
  sharesUpdateBody: t.Object({
    id: t.String({ format: 'uuid' }),
    published: t.Boolean(),
    title: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description:
            'Override title displayed on the publicly shared page. If not set the source document or collection title is used.',
        }),
        t.Null(),
      ]),
    ),
    iconUrl: t.Optional(
      t.Union([
        t.String({
          format: 'uri',
          maxLength: 4096,
          description:
            'URL of an icon to display on the publicly shared page, overriding the workspace branding.',
        }),
        t.Null(),
      ]),
    ),
    expiresAt: t.Optional(
      t.Union([
        t.Date({
          description:
            'Date and time when the share link should expire and no longer be usable. Set to `null` to remove an existing expiry.',
        }),
        t.Null(),
      ]),
    ),
  }),
  sharesUpdateResponse200: t.Object({
    data: t.Optional(ShareSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  sharesUpdateResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type SharesUpdateModel = {
  [k in keyof typeof SharesUpdateModel]: UnwrapSchema<(typeof SharesUpdateModel)[k]>
}

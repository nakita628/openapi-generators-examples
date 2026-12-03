import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const AdminEmojiAddModel = {
  admin_emoji_addBody: t.Object({
    name: t.String({
      description:
        'The name of the emoji to be removed. Colons (`:myemoji:`) around the value are not required, although they may be included.',
    }),
    token: t.String({ description: 'Authentication token. Requires scope: `admin.teams:write`' }),
    url: t.String({
      description:
        'The URL of a file to use as an image for the emoji. Square images under 128KB and with transparent backgrounds work best.',
    }),
  }),
  admin_emoji_addResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  admin_emoji_addResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type AdminEmojiAddModel = {
  [k in keyof typeof AdminEmojiAddModel]: UnwrapSchema<(typeof AdminEmojiAddModel)[k]>
}

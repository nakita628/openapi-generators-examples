import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const AdminEmojiRemoveModel = {
  admin_emoji_removeBody: t.Object({
    name: t.String({
      description:
        'The name of the emoji to be removed. Colons (`:myemoji:`) around the value are not required, although they may be included.',
    }),
    token: t.String({ description: 'Authentication token. Requires scope: `admin.teams:write`' }),
  }),
  admin_emoji_removeResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  admin_emoji_removeResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type AdminEmojiRemoveModel = {
  [k in keyof typeof AdminEmojiRemoveModel]: UnwrapSchema<(typeof AdminEmojiRemoveModel)[k]>
}

import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const AdminEmojiRenameModel = {
  admin_emoji_renameBody: t.Object({
    name: t.String({
      description:
        'The name of the emoji to be renamed. Colons (`:myemoji:`) around the value are not required, although they may be included.',
    }),
    new_name: t.String({ description: 'The new name of the emoji.' }),
    token: t.String({ description: 'Authentication token. Requires scope: `admin.teams:write`' }),
  }),
  admin_emoji_renameResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  admin_emoji_renameResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type AdminEmojiRenameModel = {
  [k in keyof typeof AdminEmojiRenameModel]: UnwrapSchema<(typeof AdminEmojiRenameModel)[k]>
}

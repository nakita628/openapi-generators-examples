import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const AdminEmojiAddaliasModel = {
  admin_emoji_addAliasBody: t.Object({
    alias_for: t.String({ description: 'The alias of the emoji.' }),
    name: t.String({
      description:
        'The name of the emoji to be aliased. Colons (`:myemoji:`) around the value are not required, although they may be included.',
    }),
    token: t.String({ description: 'Authentication token. Requires scope: `admin.teams:write`' }),
  }),
  admin_emoji_addAliasResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  admin_emoji_addAliasResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type AdminEmojiAddaliasModel = {
  [k in keyof typeof AdminEmojiAddaliasModel]: UnwrapSchema<(typeof AdminEmojiAddaliasModel)[k]>
}

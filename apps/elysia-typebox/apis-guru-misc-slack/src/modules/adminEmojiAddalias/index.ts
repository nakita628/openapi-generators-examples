import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AdminEmojiAddaliasModel } from './model'

export const adminEmojiAddalias = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/admin.emoji.addAlias', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminEmojiAddaliasModel.admin_emoji_addAliasBody,
    response: {
      200: AdminEmojiAddaliasModel.admin_emoji_addAliasResponse200,
      default: AdminEmojiAddaliasModel.admin_emoji_addAliasResponsedefault,
    },
    detail: {
      tags: ['admin.emoji', 'admin'],
      description: 'Add an emoji alias.',
      operationId: 'admin_emoji_addAlias',
      security: [{ slackAuth: ['admin.teams:write'] }],
    },
  })

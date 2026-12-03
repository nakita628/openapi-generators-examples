import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AdminEmojiRenameModel } from './model'

export const adminEmojiRename = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/admin.emoji.rename', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminEmojiRenameModel.admin_emoji_renameBody,
    response: {
      200: AdminEmojiRenameModel.admin_emoji_renameResponse200,
      default: AdminEmojiRenameModel.admin_emoji_renameResponsedefault,
    },
    detail: {
      tags: ['admin.emoji', 'admin'],
      description: 'Rename an emoji.',
      operationId: 'admin_emoji_rename',
      security: [{ slackAuth: ['admin.teams:write'] }],
    },
  })

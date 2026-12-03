import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AdminEmojiListModel } from './model'

export const adminEmojiList = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .get('/admin.emoji.list', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminEmojiListModel.admin_emoji_listQuery,
    response: {
      200: AdminEmojiListModel.admin_emoji_listResponse200,
      default: AdminEmojiListModel.admin_emoji_listResponsedefault,
    },
    detail: {
      tags: ['admin.emoji', 'admin'],
      description: 'List emoji for an Enterprise Grid organization.',
      operationId: 'admin_emoji_list',
      security: [{ slackAuth: ['admin.teams:read'] }],
    },
  })

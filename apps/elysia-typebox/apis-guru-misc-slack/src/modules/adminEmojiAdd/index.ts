import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AdminEmojiAddModel } from './model'

export const adminEmojiAdd = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/admin.emoji.add', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminEmojiAddModel.admin_emoji_addBody,
    response: {
      200: AdminEmojiAddModel.admin_emoji_addResponse200,
      default: AdminEmojiAddModel.admin_emoji_addResponsedefault,
    },
    detail: {
      tags: ['admin.emoji', 'admin'],
      description: 'Add an emoji.',
      operationId: 'admin_emoji_add',
      security: [{ slackAuth: ['admin.teams:write'] }],
    },
  })

import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { AdminEmojiRemoveModel } from './model'

export const adminEmojiRemove = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/admin.emoji.remove', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminEmojiRemoveModel.admin_emoji_removeBody,
    response: {
      200: AdminEmojiRemoveModel.admin_emoji_removeResponse200,
      default: AdminEmojiRemoveModel.admin_emoji_removeResponsedefault,
    },
    detail: {
      tags: ['admin.emoji', 'admin'],
      description: 'Remove an emoji across an Enterprise Grid organization',
      operationId: 'admin_emoji_remove',
      security: [{ slackAuth: ['admin.teams:write'] }],
    },
  })

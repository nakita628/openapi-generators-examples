import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { EmojiListModel } from './model'

export const emojiList = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .get('/emoji.list', ({ query }) => { throw new Error('Not implemented') }, {
    query: EmojiListModel.emoji_listQuery,
    response: {
      200: EmojiListModel.emoji_listResponse200,
      default: EmojiListModel.emoji_listResponsedefault,
    },
    detail: {
      tags: ['emoji'],
      description: 'Lists custom emoji for a team.',
      operationId: 'emoji_list',
      security: [{ slackAuth: ['emoji:read'] }],
    },
  })

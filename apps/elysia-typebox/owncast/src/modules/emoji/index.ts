import { Elysia } from 'elysia'
import { EmojiSchema, EmojisSchema, ErrorSchema } from '../../components/schemas'
import { EmojiModel } from './model'

export const emoji = new Elysia()
  .model({ Emoji: EmojiSchema, Emojis: EmojisSchema, Error: ErrorSchema })
  .get('/emoji', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Emojis', 500: 'Error' },
    detail: {
      tags: ['Internal', 'Chat'],
      summary: 'Get list of custom emojis supported in the chat',
      operationId: 'GetCustomEmojiList',
    },
  })

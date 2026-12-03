import { Elysia } from 'elysia'
import { EmojiSchema } from '../../components/schemas'
import { EmojiModel } from './model'

export const emoji = new Elysia()
  .model({ Emoji: EmojiSchema })
  .get('/emoji', ({ query }) => { throw new Error('Not implemented') }, {
    query: EmojiModel.emojiQuery,
    response: { 200: 'Emoji' },
    detail: {
      tags: [],
      summary: 'List available Emoji',
      description: 'List available Emoji',
      operationId: 'emoji',
      security: [{ OAuth2: [] }],
    },
  })

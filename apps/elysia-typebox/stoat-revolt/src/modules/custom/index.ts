import { Elysia, t } from 'elysia'
import {
  DataCreateEmojiSchema,
  DataEditEmojiSchema,
  EmojiSchema,
  EmojiParentSchema,
  ErrorSchema,
} from '../../components/schemas'
import { CustomModel } from './model'

export const custom = new Elysia()
  .model({
    DataCreateEmoji: DataCreateEmojiSchema,
    DataEditEmoji: DataEditEmojiSchema,
    Emoji: EmojiSchema,
    EmojiParent: EmojiParentSchema,
    Error: ErrorSchema,
  })
  .get('/custom/emoji/:emoji_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CustomModel.emoji_fetch_fetch_emojiParams,
    response: { 200: 'Emoji', default: 'Error' },
    detail: {
      tags: ['Emojis'],
      summary: 'Fetch Emoji',
      description: 'Fetch an emoji by its id.',
      operationId: 'emoji_fetch_fetch_emoji',
    },
  })
  .put('/custom/emoji/:emoji_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: CustomModel.emoji_create_create_emojiParams,
    headers: CustomModel.emoji_create_create_emojiHeaders,
    body: 'DataCreateEmoji',
    response: { 200: 'Emoji', default: 'Error' },
    detail: {
      tags: ['Emojis'],
      summary: 'Create New Emoji',
      description: 'Create an emoji by its Autumn upload id.',
      operationId: 'emoji_create_create_emoji',
      security: [{ 'Session Token': [] }],
    },
  })
  .delete('/custom/emoji/:emoji_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CustomModel.emoji_delete_delete_emojiParams,
    headers: CustomModel.emoji_delete_delete_emojiHeaders,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Emojis'],
      summary: 'Delete Emoji',
      description: 'Delete an emoji by its id.',
      operationId: 'emoji_delete_delete_emoji',
      security: [{ 'Session Token': [] }],
    },
  })
  .patch('/custom/emoji/:emoji_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: CustomModel.emoji_edit_edit_emojiParams,
    headers: CustomModel.emoji_edit_edit_emojiHeaders,
    body: 'DataEditEmoji',
    response: { 200: 'Emoji', default: 'Error' },
    detail: {
      tags: ['Emojis'],
      summary: 'Edit Emoji',
      description: 'Edit an emoji by its id.',
      operationId: 'emoji_edit_edit_emoji',
      security: [{ 'Session Token': [] }],
    },
  })

import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { EmojisSchema, _500Response } from '../components'

export const emojiHandler = new Hono().get(
  '/emoji',
  describeRoute({
    summary: 'Get list of custom emojis supported in the chat',
    operationId: 'GetCustomEmojiList',
    tags: ['Internal', 'Chat'],
    responses: {
      '200': {
        description: 'List of valid emojis',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(EmojisSchema)) },
        },
      },
      '500': _500Response,
    },
  }),
  (c) => { throw new Error('Not implemented') },
)

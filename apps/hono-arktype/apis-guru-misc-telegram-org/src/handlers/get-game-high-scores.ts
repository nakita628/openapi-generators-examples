import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getGameHighScoresHandler = new Hono().post(
  '/getGameHighScores',
  sValidator(
    'json',
    type({
      'chat_id?': type('number.integer').describe(
        'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat',
      ),
      'inline_message_id?': type('string').describe(
        'Required if *chat\\_id* and *message\\_id* are not specified. Identifier of the inline message',
      ),
      'message_id?': type('number.integer').describe(
        'Required if *inline\\_message\\_id* is not specified. Identifier of the sent message',
      ),
      user_id: type('number.integer').describe('Target user id'),
    }),
  ),
  sValidator(
    'form',
    type({
      'chat_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat',
        ),
      'inline_message_id?': type('string').describe(
        'Required if *chat\\_id* and *message\\_id* are not specified. Identifier of the inline message',
      ),
      'message_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          'Required if *inline\\_message\\_id* is not specified. Identifier of the sent message',
        ),
      user_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Target user id'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

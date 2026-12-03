import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ErrorSchema, MessageSchema } from '../components'

export const setGameScoreHandler = new Hono().post(
  '/setGameScore',
  describeRoute({
    description:
      "Use this method to set the score of the specified user in a game. On success, if the message was sent by the bot, returns the edited [Message](https://core.telegram.org/bots/api/#message), otherwise returns *True*. Returns an error, if the new score is not greater than the user's current score in the chat and *force* is *False*.",
    externalDocs: { url: 'https://core.telegram.org/bots/api/#setgamescore' },
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(type({ ok: 'boolean', result: type(MessageSchema).or('boolean') })),
          },
        },
        description: '',
      },
      default: {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: '',
      },
    },
  }),
  validator(
    'json',
    type({
      'chat_id?': type('number.integer').describe(
        'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat',
      ),
      'disable_edit_message?': type('boolean').describe(
        'Pass True, if the game message should not be automatically edited to include the current scoreboard',
      ),
      'force?': type('boolean').describe(
        'Pass True, if the high score is allowed to decrease. This can be useful when fixing mistakes or banning cheaters',
      ),
      'inline_message_id?': type('string').describe(
        'Required if *chat\\_id* and *message\\_id* are not specified. Identifier of the inline message',
      ),
      'message_id?': type('number.integer').describe(
        'Required if *inline\\_message\\_id* is not specified. Identifier of the sent message',
      ),
      score: type('number.integer').describe('New score, must be non-negative'),
      user_id: type('number.integer').describe('User identifier'),
    }),
  ),
  validator(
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
      'disable_edit_message?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Pass True, if the game message should not be automatically edited to include the current scoreboard',
        ),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Pass True, if the high score is allowed to decrease. This can be useful when fixing mistakes or banning cheaters',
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
      score: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('New score, must be non-negative'),
      user_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('User identifier'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

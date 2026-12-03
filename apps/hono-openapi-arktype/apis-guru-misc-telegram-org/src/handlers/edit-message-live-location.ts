import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CallbackGameSchema,
  ErrorSchema,
  InlineKeyboardMarkupSchema,
  MessageSchema,
} from '../components'

export const editMessageLiveLocationHandler = new Hono().post(
  '/editMessageLiveLocation',
  describeRoute({
    description:
      'Use this method to edit live location messages. A location can be edited until its *live\\_period* expires or editing is explicitly disabled by a call to [stopMessageLiveLocation](https://core.telegram.org/bots/api/#stopmessagelivelocation). On success, if the edited message is not an inline message, the edited [Message](https://core.telegram.org/bots/api/#message) is returned, otherwise *True* is returned.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#editmessagelivelocation' },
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
      'chat_id?': type('number.integer | string').describe(
        'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
      ),
      'heading?': type('number.integer').describe(
        'Direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
      ),
      'horizontal_accuracy?': type('number').describe(
        'The radius of uncertainty for the location, measured in meters; 0-1500',
      ),
      'inline_message_id?': type('string').describe(
        'Required if *chat\\_id* and *message\\_id* are not specified. Identifier of the inline message',
      ),
      latitude: type('number').describe('Latitude of new location'),
      longitude: type('number').describe('Longitude of new location'),
      'message_id?': type('number.integer').describe(
        'Required if *inline\\_message\\_id* is not specified. Identifier of the message to edit',
      ),
      'proximity_alert_radius?': type('number.integer').describe(
        'Maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
      ),
      'reply_markup?': InlineKeyboardMarkupSchema,
    }),
  ),
  validator(
    'form',
    type({
      'chat_id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            type('string'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        ),
      'heading?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          'Direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
        ),
      'horizontal_accuracy?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('The radius of uncertainty for the location, measured in meters; 0-1500'),
      'inline_message_id?': type('string').describe(
        'Required if *chat\\_id* and *message\\_id* are not specified. Identifier of the inline message',
      ),
      latitude: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Latitude of new location'),
      longitude: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Longitude of new location'),
      'message_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          'Required if *inline\\_message\\_id* is not specified. Identifier of the message to edit',
        ),
      'proximity_alert_radius?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          'Maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
        ),
      'reply_markup?': type({
        inline_keyboard: type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    'callback_data?': type('string').describe(
                      '*Optional*. Data to be sent in a [callback query](https://core.telegram.org/bots/api/#callbackquery) to the bot when button is pressed, 1-64 bytes',
                    ),
                    'callback_game?': CallbackGameSchema,
                    'login_url?': type({
                      'bot_username?': type('string').describe(
                        "*Optional*. Username of a bot, which will be used for user authorization. See [Setting up a bot](https://core.telegram.org/widgets/login#setting-up-a-bot) for more details. If not specified, the current bot's username will be assumed. The *url*'s domain must be the same as the domain linked with the bot. See [Linking your domain to the bot](https://core.telegram.org/widgets/login#linking-your-domain-to-the-bot) for more details.",
                      ),
                      'forward_text?': type('string').describe(
                        '*Optional*. New text of the button in forwarded messages.',
                      ),
                      'request_write_access?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      )
                        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                        .describe(
                          '*Optional*. Pass True to request the permission for your bot to send messages to the user.',
                        ),
                      url: type('string').describe(
                        'An HTTP URL to be opened with user authorization data added to the query string when the button is pressed. If the user refuses to provide authorization data, the original URL without information about the user will be opened. The data added is the same as described in [Receiving authorization data](https://core.telegram.org/widgets/login#receiving-authorization-data).  \n\n**NOTE:** You **must** always check the hash of the received data to verify the authentication and the integrity of the data as described in [Checking authorization](https://core.telegram.org/widgets/login#checking-authorization).',
                      ),
                    }).describe(
                      'This object represents a parameter of the inline keyboard button used to automatically authorize a user. Serves as a great replacement for the [Telegram Login Widget](https://core.telegram.org/widgets/login) when the user is coming from Telegram. All the user needs to do is tap/click a button and confirm that they want to log in:\n\nTelegram apps support these buttons as of [version 5.7](https://telegram.org/blog/privacy-discussions-web-bots#meet-seamless-web-bots).\n\nSample bot: [@discussbot](https://t.me/discussbot)',
                    ),
                    'pay?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                      .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                      .describe(
                        '*Optional*. Specify True, to send a [Pay button](https://core.telegram.org/bots/api/#payments).  \n\n**NOTE:** This type of button **must** always be the first button in the first row.',
                      ),
                    'switch_inline_query?': type('string').describe(
                      "*Optional*. If set, pressing the button will prompt the user to select one of their chats, open that chat and insert the bot's username and the specified inline query in the input field. Can be empty, in which case just the bot's username will be inserted.  \n\n**Note:** This offers an easy way for users to start using your bot in [inline mode](/bots/inline) when they are currently in a private chat with it. Especially useful when combined with [*switch\\_pm…*](https://core.telegram.org/bots/api/#answerinlinequery) actions – in this case the user will be automatically returned to the chat they switched from, skipping the chat selection screen.",
                    ),
                    'switch_inline_query_current_chat?': type('string').describe(
                      "*Optional*. If set, pressing the button will insert the bot's username and the specified inline query in the current chat's input field. Can be empty, in which case only the bot's username will be inserted.  \n\nThis offers a quick way for the user to open your bot in inline mode in the same chat – good for selecting something from multiple options.",
                    ),
                    text: type('string').describe('Label text on the button'),
                    'url?': type('string').describe(
                      '*Optional*. HTTP or tg:// url to be opened when button is pressed',
                    ),
                  }).describe(
                    'This object represents one button of an inline keyboard. You **must** use exactly one of the optional fields.',
                  ),
                ).array(),
              ),
            ).array(),
          )
          .describe(
            'Array of button rows, each represented by an Array of [InlineKeyboardButton](https://core.telegram.org/bots/api/#inlinekeyboardbutton) objects',
          ),
      }).describe(
        'This object represents an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating) that appears right next to the message it belongs to.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

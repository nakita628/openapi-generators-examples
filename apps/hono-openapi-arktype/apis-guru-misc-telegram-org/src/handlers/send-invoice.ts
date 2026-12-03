import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CallbackGameSchema,
  ErrorSchema,
  InlineKeyboardMarkupSchema,
  LabeledPriceSchema,
  MessageSchema,
} from '../components'

export const sendInvoiceHandler = new Hono().post(
  '/sendInvoice',
  describeRoute({
    description:
      'Use this method to send invoices. On success, the sent [Message](https://core.telegram.org/bots/api/#message) is returned.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#sendinvoice' },
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(type({ ok: 'boolean', result: MessageSchema })) },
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
      'allow_sending_without_reply?': type('boolean').describe(
        'Pass *True*, if the message should be sent even if the specified replied-to message is not found',
      ),
      chat_id: type('number.integer').describe('Unique identifier for the target private chat'),
      currency: type('string').describe(
        'Three-letter ISO 4217 currency code, see [more on currencies](/bots/payments#supported-currencies)',
      ),
      description: type('string').describe('Product description, 1-255 characters'),
      'disable_notification?': type('boolean').describe(
        'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
      ),
      'is_flexible?': type('boolean').describe(
        'Pass *True*, if the final price depends on the shipping method',
      ),
      'need_email?': type('boolean').describe(
        "Pass *True*, if you require the user's email address to complete the order",
      ),
      'need_name?': type('boolean').describe(
        "Pass *True*, if you require the user's full name to complete the order",
      ),
      'need_phone_number?': type('boolean').describe(
        "Pass *True*, if you require the user's phone number to complete the order",
      ),
      'need_shipping_address?': type('boolean').describe(
        "Pass *True*, if you require the user's shipping address to complete the order",
      ),
      payload: type('string').describe(
        'Bot-defined invoice payload, 1-128 bytes. This will not be displayed to the user, use for your internal processes.',
      ),
      'photo_height?': type('number.integer').describe('Photo height'),
      'photo_size?': type('number.integer').describe('Photo size'),
      'photo_url?': type('string').describe(
        'URL of the product photo for the invoice. Can be a photo of the goods or a marketing image for a service. People like it better when they see what they are paying for.',
      ),
      'photo_width?': type('number.integer').describe('Photo width'),
      prices: type(LabeledPriceSchema)
        .array()
        .describe(
          'Price breakdown, a JSON-serialized list of components (e.g. product price, tax, discount, delivery cost, delivery tax, bonus, etc.)',
        ),
      'provider_data?': type('string').describe(
        'A JSON-serialized data about the invoice, which will be shared with the payment provider. A detailed description of required fields should be provided by the payment provider.',
      ),
      provider_token: type('string').describe(
        'Payments provider token, obtained via [Botfather](https://t.me/botfather)',
      ),
      'reply_markup?': InlineKeyboardMarkupSchema,
      'reply_to_message_id?': type('number.integer').describe(
        'If the message is a reply, ID of the original message',
      ),
      'send_email_to_provider?': type('boolean').describe(
        "Pass *True*, if user's email address should be sent to provider",
      ),
      'send_phone_number_to_provider?': type('boolean').describe(
        "Pass *True*, if user's phone number should be sent to provider",
      ),
      start_parameter: type('string').describe(
        'Unique deep-linking parameter that can be used to generate this invoice when used as a start parameter',
      ),
      title: type('string').describe('Product name, 1-32 characters'),
    }),
  ),
  validator(
    'form',
    type({
      'allow_sending_without_reply?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      )
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Pass *True*, if the message should be sent even if the specified replied-to message is not found',
        ),
      chat_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Unique identifier for the target private chat'),
      currency: type('string').describe(
        'Three-letter ISO 4217 currency code, see [more on currencies](/bots/payments#supported-currencies)',
      ),
      description: type('string').describe('Product description, 1-255 characters'),
      'disable_notification?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
        ),
      'is_flexible?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Pass *True*, if the final price depends on the shipping method'),
      'need_email?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe("Pass *True*, if you require the user's email address to complete the order"),
      'need_name?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe("Pass *True*, if you require the user's full name to complete the order"),
      'need_phone_number?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe("Pass *True*, if you require the user's phone number to complete the order"),
      'need_shipping_address?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe("Pass *True*, if you require the user's shipping address to complete the order"),
      payload: type('string').describe(
        'Bot-defined invoice payload, 1-128 bytes. This will not be displayed to the user, use for your internal processes.',
      ),
      'photo_height?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Photo height'),
      'photo_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Photo size'),
      'photo_url?': type('string').describe(
        'URL of the product photo for the invoice. Can be a photo of the goods or a marketing image for a service. People like it better when they see what they are paying for.',
      ),
      'photo_width?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Photo width'),
      prices: type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              amount: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe(
                  'Price of the product in the *smallest units* of the [currency](/bots/payments#supported-currencies) (integer, **not** float/double). For example, for a price of `US$ 1.45` pass `amount = 145`. See the *exp* parameter in [currencies.json](https://core.telegram.org/bots/payments/currencies.json), it shows the number of digits past the decimal point for each currency (2 for the majority of currencies).',
                ),
              label: type('string').describe('Portion label'),
            }).describe('This object represents a portion of the price for goods or services.'),
          ).array(),
        )
        .describe(
          'Price breakdown, a JSON-serialized list of components (e.g. product price, tax, discount, delivery cost, delivery tax, bonus, etc.)',
        ),
      'provider_data?': type('string').describe(
        'A JSON-serialized data about the invoice, which will be shared with the payment provider. A detailed description of required fields should be provided by the payment provider.',
      ),
      provider_token: type('string').describe(
        'Payments provider token, obtained via [Botfather](https://t.me/botfather)',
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
      'reply_to_message_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('If the message is a reply, ID of the original message'),
      'send_email_to_provider?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe("Pass *True*, if user's email address should be sent to provider"),
      'send_phone_number_to_provider?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      )
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe("Pass *True*, if user's phone number should be sent to provider"),
      start_parameter: type('string').describe(
        'Unique deep-linking parameter that can be used to generate this invoice when used as a start parameter',
      ),
      title: type('string').describe('Product name, 1-32 characters'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

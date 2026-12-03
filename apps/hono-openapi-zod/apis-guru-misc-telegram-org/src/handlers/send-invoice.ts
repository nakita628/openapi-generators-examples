import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          'application/json': {
            schema: resolver(z.object({ ok: z.boolean().default(true), result: MessageSchema })),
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
    z.object({
      allow_sending_without_reply: z
        .boolean()
        .meta({
          description:
            'Pass *True*, if the message should be sent even if the specified replied-to message is not found',
        })
        .exactOptional(),
      chat_id: z.int().meta({ description: 'Unique identifier for the target private chat' }),
      currency: z
        .string()
        .meta({
          description:
            'Three-letter ISO 4217 currency code, see [more on currencies](/bots/payments#supported-currencies)',
        }),
      description: z.string().meta({ description: 'Product description, 1-255 characters' }),
      disable_notification: z
        .boolean()
        .meta({
          description:
            'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
        })
        .exactOptional(),
      is_flexible: z
        .boolean()
        .meta({ description: 'Pass *True*, if the final price depends on the shipping method' })
        .exactOptional(),
      need_email: z
        .boolean()
        .meta({
          description: "Pass *True*, if you require the user's email address to complete the order",
        })
        .exactOptional(),
      need_name: z
        .boolean()
        .meta({
          description: "Pass *True*, if you require the user's full name to complete the order",
        })
        .exactOptional(),
      need_phone_number: z
        .boolean()
        .meta({
          description: "Pass *True*, if you require the user's phone number to complete the order",
        })
        .exactOptional(),
      need_shipping_address: z
        .boolean()
        .meta({
          description:
            "Pass *True*, if you require the user's shipping address to complete the order",
        })
        .exactOptional(),
      payload: z
        .string()
        .meta({
          description:
            'Bot-defined invoice payload, 1-128 bytes. This will not be displayed to the user, use for your internal processes.',
        }),
      photo_height: z.int().meta({ description: 'Photo height' }).exactOptional(),
      photo_size: z.int().meta({ description: 'Photo size' }).exactOptional(),
      photo_url: z
        .string()
        .meta({
          description:
            'URL of the product photo for the invoice. Can be a photo of the goods or a marketing image for a service. People like it better when they see what they are paying for.',
        })
        .exactOptional(),
      photo_width: z.int().meta({ description: 'Photo width' }).exactOptional(),
      prices: z
        .array(LabeledPriceSchema)
        .meta({
          description:
            'Price breakdown, a JSON-serialized list of components (e.g. product price, tax, discount, delivery cost, delivery tax, bonus, etc.)',
        }),
      provider_data: z
        .string()
        .meta({
          description:
            'A JSON-serialized data about the invoice, which will be shared with the payment provider. A detailed description of required fields should be provided by the payment provider.',
        })
        .exactOptional(),
      provider_token: z
        .string()
        .meta({
          description: 'Payments provider token, obtained via [Botfather](https://t.me/botfather)',
        }),
      reply_markup: InlineKeyboardMarkupSchema.exactOptional(),
      reply_to_message_id: z
        .int()
        .meta({ description: 'If the message is a reply, ID of the original message' })
        .exactOptional(),
      send_email_to_provider: z
        .boolean()
        .meta({ description: "Pass *True*, if user's email address should be sent to provider" })
        .exactOptional(),
      send_phone_number_to_provider: z
        .boolean()
        .meta({ description: "Pass *True*, if user's phone number should be sent to provider" })
        .exactOptional(),
      start_parameter: z
        .string()
        .meta({
          description:
            'Unique deep-linking parameter that can be used to generate this invoice when used as a start parameter',
        }),
      title: z.string().meta({ description: 'Product name, 1-32 characters' }),
    }),
  ),
  validator(
    'form',
    z.object({
      allow_sending_without_reply: z
        .stringbool()
        .meta({
          description:
            'Pass *True*, if the message should be sent even if the specified replied-to message is not found',
        })
        .exactOptional(),
      chat_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Unique identifier for the target private chat' }),
      currency: z
        .string()
        .meta({
          description:
            'Three-letter ISO 4217 currency code, see [more on currencies](/bots/payments#supported-currencies)',
        }),
      description: z.string().meta({ description: 'Product description, 1-255 characters' }),
      disable_notification: z
        .stringbool()
        .meta({
          description:
            'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
        })
        .exactOptional(),
      is_flexible: z
        .stringbool()
        .meta({ description: 'Pass *True*, if the final price depends on the shipping method' })
        .exactOptional(),
      need_email: z
        .stringbool()
        .meta({
          description: "Pass *True*, if you require the user's email address to complete the order",
        })
        .exactOptional(),
      need_name: z
        .stringbool()
        .meta({
          description: "Pass *True*, if you require the user's full name to complete the order",
        })
        .exactOptional(),
      need_phone_number: z
        .stringbool()
        .meta({
          description: "Pass *True*, if you require the user's phone number to complete the order",
        })
        .exactOptional(),
      need_shipping_address: z
        .stringbool()
        .meta({
          description:
            "Pass *True*, if you require the user's shipping address to complete the order",
        })
        .exactOptional(),
      payload: z
        .string()
        .meta({
          description:
            'Bot-defined invoice payload, 1-128 bytes. This will not be displayed to the user, use for your internal processes.',
        }),
      photo_height: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Photo height' })
        .exactOptional(),
      photo_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Photo size' })
        .exactOptional(),
      photo_url: z
        .string()
        .meta({
          description:
            'URL of the product photo for the invoice. Can be a photo of the goods or a marketing image for a service. People like it better when they see what they are paying for.',
        })
        .exactOptional(),
      photo_width: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Photo width' })
        .exactOptional(),
      prices: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .object({
                amount: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({
                    description:
                      'Price of the product in the *smallest units* of the [currency](/bots/payments#supported-currencies) (integer, **not** float/double). For example, for a price of `US$ 1.45` pass `amount = 145`. See the *exp* parameter in [currencies.json](https://core.telegram.org/bots/payments/currencies.json), it shows the number of digits past the decimal point for each currency (2 for the majority of currencies).',
                  }),
                label: z.string().meta({ description: 'Portion label' }),
              })
              .meta({
                description: 'This object represents a portion of the price for goods or services.',
                externalDocs: { url: 'https://core.telegram.org/bots/api/#labeledprice' },
              }),
          ),
        )
        .meta({
          description:
            'Price breakdown, a JSON-serialized list of components (e.g. product price, tax, discount, delivery cost, delivery tax, bonus, etc.)',
        }),
      provider_data: z
        .string()
        .meta({
          description:
            'A JSON-serialized data about the invoice, which will be shared with the payment provider. A detailed description of required fields should be provided by the payment provider.',
        })
        .exactOptional(),
      provider_token: z
        .string()
        .meta({
          description: 'Payments provider token, obtained via [Botfather](https://t.me/botfather)',
        }),
      reply_markup: z
        .object({
          inline_keyboard: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z
                      .object({
                        callback_data: z
                          .string()
                          .meta({
                            description:
                              '*Optional*. Data to be sent in a [callback query](https://core.telegram.org/bots/api/#callbackquery) to the bot when button is pressed, 1-64 bytes',
                          })
                          .exactOptional(),
                        callback_game: CallbackGameSchema.exactOptional(),
                        login_url: z
                          .object({
                            bot_username: z
                              .string()
                              .meta({
                                description:
                                  "*Optional*. Username of a bot, which will be used for user authorization. See [Setting up a bot](https://core.telegram.org/widgets/login#setting-up-a-bot) for more details. If not specified, the current bot's username will be assumed. The *url*'s domain must be the same as the domain linked with the bot. See [Linking your domain to the bot](https://core.telegram.org/widgets/login#linking-your-domain-to-the-bot) for more details.",
                              })
                              .exactOptional(),
                            forward_text: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. New text of the button in forwarded messages.',
                              })
                              .exactOptional(),
                            request_write_access: z
                              .stringbool()
                              .meta({
                                description:
                                  '*Optional*. Pass True to request the permission for your bot to send messages to the user.',
                              })
                              .exactOptional(),
                            url: z
                              .string()
                              .meta({
                                description:
                                  'An HTTP URL to be opened with user authorization data added to the query string when the button is pressed. If the user refuses to provide authorization data, the original URL without information about the user will be opened. The data added is the same as described in [Receiving authorization data](https://core.telegram.org/widgets/login#receiving-authorization-data).  \n\n**NOTE:** You **must** always check the hash of the received data to verify the authentication and the integrity of the data as described in [Checking authorization](https://core.telegram.org/widgets/login#checking-authorization).',
                              }),
                          })
                          .meta({
                            description:
                              'This object represents a parameter of the inline keyboard button used to automatically authorize a user. Serves as a great replacement for the [Telegram Login Widget](https://core.telegram.org/widgets/login) when the user is coming from Telegram. All the user needs to do is tap/click a button and confirm that they want to log in:\n\nTelegram apps support these buttons as of [version 5.7](https://telegram.org/blog/privacy-discussions-web-bots#meet-seamless-web-bots).\n\nSample bot: [@discussbot](https://t.me/discussbot)',
                            externalDocs: { url: 'https://core.telegram.org/bots/api/#loginurl' },
                          })
                          .exactOptional(),
                        pay: z
                          .stringbool()
                          .meta({
                            description:
                              '*Optional*. Specify True, to send a [Pay button](https://core.telegram.org/bots/api/#payments).  \n\n**NOTE:** This type of button **must** always be the first button in the first row.',
                          })
                          .exactOptional(),
                        switch_inline_query: z
                          .string()
                          .meta({
                            description:
                              "*Optional*. If set, pressing the button will prompt the user to select one of their chats, open that chat and insert the bot's username and the specified inline query in the input field. Can be empty, in which case just the bot's username will be inserted.  \n\n**Note:** This offers an easy way for users to start using your bot in [inline mode](/bots/inline) when they are currently in a private chat with it. Especially useful when combined with [*switch\\_pm…*](https://core.telegram.org/bots/api/#answerinlinequery) actions – in this case the user will be automatically returned to the chat they switched from, skipping the chat selection screen.",
                          })
                          .exactOptional(),
                        switch_inline_query_current_chat: z
                          .string()
                          .meta({
                            description:
                              "*Optional*. If set, pressing the button will insert the bot's username and the specified inline query in the current chat's input field. Can be empty, in which case only the bot's username will be inserted.  \n\nThis offers a quick way for the user to open your bot in inline mode in the same chat – good for selecting something from multiple options.",
                          })
                          .exactOptional(),
                        text: z.string().meta({ description: 'Label text on the button' }),
                        url: z
                          .string()
                          .meta({
                            description:
                              '*Optional*. HTTP or tg:// url to be opened when button is pressed',
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'This object represents one button of an inline keyboard. You **must** use exactly one of the optional fields.',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inlinekeyboardbutton',
                        },
                      }),
                  ),
                ),
              ),
            )
            .meta({
              description:
                'Array of button rows, each represented by an Array of [InlineKeyboardButton](https://core.telegram.org/bots/api/#inlinekeyboardbutton) objects',
            }),
        })
        .meta({
          description:
            'This object represents an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating) that appears right next to the message it belongs to.',
          externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup' },
        })
        .exactOptional(),
      reply_to_message_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'If the message is a reply, ID of the original message' })
        .exactOptional(),
      send_email_to_provider: z
        .stringbool()
        .meta({ description: "Pass *True*, if user's email address should be sent to provider" })
        .exactOptional(),
      send_phone_number_to_provider: z
        .stringbool()
        .meta({ description: "Pass *True*, if user's phone number should be sent to provider" })
        .exactOptional(),
      start_parameter: z
        .string()
        .meta({
          description:
            'Unique deep-linking parameter that can be used to generate this invoice when used as a start parameter',
        }),
      title: z.string().meta({ description: 'Product name, 1-32 characters' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

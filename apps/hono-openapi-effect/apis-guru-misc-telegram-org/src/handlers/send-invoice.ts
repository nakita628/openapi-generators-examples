import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  ok: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
                  result: MessageSchema,
                }),
              ),
            ),
          },
        },
        description: '',
      },
      default: {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: '',
      },
    },
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        allow_sending_without_reply: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Pass *True*, if the message should be sent even if the specified replied-to message is not found',
          }),
        ),
        chat_id: Schema.Number.check(Schema.isInt()).annotate({
          description: 'Unique identifier for the target private chat',
        }),
        currency: Schema.String.annotate({
          description:
            'Three-letter ISO 4217 currency code, see [more on currencies](/bots/payments#supported-currencies)',
        }),
        description: Schema.String.annotate({
          description: 'Product description, 1-255 characters',
        }),
        disable_notification: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
          }),
        ),
        is_flexible: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Pass *True*, if the final price depends on the shipping method',
          }),
        ),
        need_email: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              "Pass *True*, if you require the user's email address to complete the order",
          }),
        ),
        need_name: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: "Pass *True*, if you require the user's full name to complete the order",
          }),
        ),
        need_phone_number: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              "Pass *True*, if you require the user's phone number to complete the order",
          }),
        ),
        need_shipping_address: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              "Pass *True*, if you require the user's shipping address to complete the order",
          }),
        ),
        payload: Schema.String.annotate({
          description:
            'Bot-defined invoice payload, 1-128 bytes. This will not be displayed to the user, use for your internal processes.',
        }),
        photo_height: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Photo height' }),
        ),
        photo_size: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Photo size' }),
        ),
        photo_url: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'URL of the product photo for the invoice. Can be a photo of the goods or a marketing image for a service. People like it better when they see what they are paying for.',
          }),
        ),
        photo_width: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Photo width' }),
        ),
        prices: Schema.Array(LabeledPriceSchema).annotate({
          description:
            'Price breakdown, a JSON-serialized list of components (e.g. product price, tax, discount, delivery cost, delivery tax, bonus, etc.)',
        }),
        provider_data: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'A JSON-serialized data about the invoice, which will be shared with the payment provider. A detailed description of required fields should be provided by the payment provider.',
          }),
        ),
        provider_token: Schema.String.annotate({
          description: 'Payments provider token, obtained via [Botfather](https://t.me/botfather)',
        }),
        reply_markup: Schema.optionalKey(InlineKeyboardMarkupSchema),
        reply_to_message_id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'If the message is a reply, ID of the original message',
          }),
        ),
        send_email_to_provider: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: "Pass *True*, if user's email address should be sent to provider",
          }),
        ),
        send_phone_number_to_provider: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: "Pass *True*, if user's phone number should be sent to provider",
          }),
        ),
        start_parameter: Schema.String.annotate({
          description:
            'Unique deep-linking parameter that can be used to generate this invoice when used as a start parameter',
        }),
        title: Schema.String.annotate({ description: 'Product name, 1-32 characters' }),
      }),
    ),
  ),
  validator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        allow_sending_without_reply: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description:
                'Pass *True*, if the message should be sent even if the specified replied-to message is not found',
            }),
        ),
        chat_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Unique identifier for the target private chat' }),
        currency: Schema.String.annotate({
          description:
            'Three-letter ISO 4217 currency code, see [more on currencies](/bots/payments#supported-currencies)',
        }),
        description: Schema.String.annotate({
          description: 'Product description, 1-255 characters',
        }),
        disable_notification: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description:
                'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
            }),
        ),
        is_flexible: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description: 'Pass *True*, if the final price depends on the shipping method',
            }),
        ),
        need_email: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description:
                "Pass *True*, if you require the user's email address to complete the order",
            }),
        ),
        need_name: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description: "Pass *True*, if you require the user's full name to complete the order",
            }),
        ),
        need_phone_number: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description:
                "Pass *True*, if you require the user's phone number to complete the order",
            }),
        ),
        need_shipping_address: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description:
                "Pass *True*, if you require the user's shipping address to complete the order",
            }),
        ),
        payload: Schema.String.annotate({
          description:
            'Bot-defined invoice payload, 1-128 bytes. This will not be displayed to the user, use for your internal processes.',
        }),
        photo_height: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({ description: 'Photo height' }),
        ),
        photo_size: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({ description: 'Photo size' }),
        ),
        photo_url: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'URL of the product photo for the invoice. Can be a photo of the goods or a marketing image for a service. People like it better when they see what they are paying for.',
          }),
        ),
        photo_width: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({ description: 'Photo width' }),
        ),
        prices: Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Struct({
                amount: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt())
                  .annotate({
                    description:
                      'Price of the product in the *smallest units* of the [currency](/bots/payments#supported-currencies) (integer, **not** float/double). For example, for a price of `US$ 1.45` pass `amount = 145`. See the *exp* parameter in [currencies.json](https://core.telegram.org/bots/payments/currencies.json), it shows the number of digits past the decimal point for each currency (2 for the majority of currencies).',
                  }),
                label: Schema.String.annotate({ description: 'Portion label' }),
              }).annotate({
                description: 'This object represents a portion of the price for goods or services.',
                jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#labeledprice' },
              }),
            ),
          ),
        ).annotate({
          description:
            'Price breakdown, a JSON-serialized list of components (e.g. product price, tax, discount, delivery cost, delivery tax, bonus, etc.)',
        }),
        provider_data: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'A JSON-serialized data about the invoice, which will be shared with the payment provider. A detailed description of required fields should be provided by the payment provider.',
          }),
        ),
        provider_token: Schema.String.annotate({
          description: 'Payments provider token, obtained via [Botfather](https://t.me/botfather)',
        }),
        reply_markup: Schema.optionalKey(
          Schema.Struct({
            inline_keyboard: Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.Struct({
                          callback_data: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                '*Optional*. Data to be sent in a [callback query](https://core.telegram.org/bots/api/#callbackquery) to the bot when button is pressed, 1-64 bytes',
                            }),
                          ),
                          callback_game: Schema.optionalKey(CallbackGameSchema),
                          login_url: Schema.optionalKey(
                            Schema.Struct({
                              bot_username: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "*Optional*. Username of a bot, which will be used for user authorization. See [Setting up a bot](https://core.telegram.org/widgets/login#setting-up-a-bot) for more details. If not specified, the current bot's username will be assumed. The *url*'s domain must be the same as the domain linked with the bot. See [Linking your domain to the bot](https://core.telegram.org/widgets/login#linking-your-domain-to-the-bot) for more details.",
                                }),
                              ),
                              forward_text: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    '*Optional*. New text of the button in forwarded messages.',
                                }),
                              ),
                              request_write_access: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                )
                                  .pipe(
                                    Schema.decodeTo(
                                      Schema.Boolean,
                                      SchemaTransformation.transform({
                                        decode: (input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                        encode: (output) => (output ? 'true' : 'false'),
                                      }),
                                    ),
                                  )
                                  .annotate({
                                    description:
                                      '*Optional*. Pass True to request the permission for your bot to send messages to the user.',
                                  }),
                              ),
                              url: Schema.String.annotate({
                                description:
                                  'An HTTP URL to be opened with user authorization data added to the query string when the button is pressed. If the user refuses to provide authorization data, the original URL without information about the user will be opened. The data added is the same as described in [Receiving authorization data](https://core.telegram.org/widgets/login#receiving-authorization-data).  \n\n**NOTE:** You **must** always check the hash of the received data to verify the authentication and the integrity of the data as described in [Checking authorization](https://core.telegram.org/widgets/login#checking-authorization).',
                              }),
                            }).annotate({
                              description:
                                'This object represents a parameter of the inline keyboard button used to automatically authorize a user. Serves as a great replacement for the [Telegram Login Widget](https://core.telegram.org/widgets/login) when the user is coming from Telegram. All the user needs to do is tap/click a button and confirm that they want to log in:\n\nTelegram apps support these buttons as of [version 5.7](https://telegram.org/blog/privacy-discussions-web-bots#meet-seamless-web-bots).\n\nSample bot: [@discussbot](https://t.me/discussbot)',
                              jsonSchemaExternalDocs: {
                                url: 'https://core.telegram.org/bots/api/#loginurl',
                              },
                            }),
                          ),
                          pay: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
                            )
                              .pipe(
                                Schema.decodeTo(
                                  Schema.Boolean,
                                  SchemaTransformation.transform({
                                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                    encode: (output) => (output ? 'true' : 'false'),
                                  }),
                                ),
                              )
                              .annotate({
                                description:
                                  '*Optional*. Specify True, to send a [Pay button](https://core.telegram.org/bots/api/#payments).  \n\n**NOTE:** This type of button **must** always be the first button in the first row.',
                              }),
                          ),
                          switch_inline_query: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                "*Optional*. If set, pressing the button will prompt the user to select one of their chats, open that chat and insert the bot's username and the specified inline query in the input field. Can be empty, in which case just the bot's username will be inserted.  \n\n**Note:** This offers an easy way for users to start using your bot in [inline mode](/bots/inline) when they are currently in a private chat with it. Especially useful when combined with [*switch\\_pm…*](https://core.telegram.org/bots/api/#answerinlinequery) actions – in this case the user will be automatically returned to the chat they switched from, skipping the chat selection screen.",
                            }),
                          ),
                          switch_inline_query_current_chat: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                "*Optional*. If set, pressing the button will insert the bot's username and the specified inline query in the current chat's input field. Can be empty, in which case only the bot's username will be inserted.  \n\nThis offers a quick way for the user to open your bot in inline mode in the same chat – good for selecting something from multiple options.",
                            }),
                          ),
                          text: Schema.String.annotate({ description: 'Label text on the button' }),
                          url: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                '*Optional*. HTTP or tg:// url to be opened when button is pressed',
                            }),
                          ),
                        }).annotate({
                          description:
                            'This object represents one button of an inline keyboard. You **must** use exactly one of the optional fields.',
                          jsonSchemaExternalDocs: {
                            url: 'https://core.telegram.org/bots/api/#inlinekeyboardbutton',
                          },
                        }),
                      ),
                    ),
                  ),
                ),
              ),
            ).annotate({
              description:
                'Array of button rows, each represented by an Array of [InlineKeyboardButton](https://core.telegram.org/bots/api/#inlinekeyboardbutton) objects',
            }),
          }).annotate({
            description:
              'This object represents an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating) that appears right next to the message it belongs to.',
            jsonSchemaExternalDocs: {
              url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
            },
          }),
        ),
        reply_to_message_id: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({ description: 'If the message is a reply, ID of the original message' }),
        ),
        send_email_to_provider: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description: "Pass *True*, if user's email address should be sent to provider",
            }),
        ),
        send_phone_number_to_provider: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description: "Pass *True*, if user's phone number should be sent to provider",
            }),
        ),
        start_parameter: Schema.String.annotate({
          description:
            'Unique deep-linking parameter that can be used to generate this invoice when used as a start parameter',
        }),
        title: Schema.String.annotate({ description: 'Product name, 1-32 characters' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

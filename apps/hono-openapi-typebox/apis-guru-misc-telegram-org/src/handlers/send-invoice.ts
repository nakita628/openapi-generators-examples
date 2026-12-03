import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CallbackGameSchema,
  ErrorSchema,
  InlineKeyboardMarkupSchema,
  LabeledPriceSchema,
  MessageSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              toStandardSchemaV1(
                Type.Object({
                  ok: Type.Optional(Type.Boolean({ default: true })),
                  result: MessageSchema,
                }),
              ),
            ),
          },
        },
        description: '',
      },
      default: {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        description: '',
      },
    },
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        allow_sending_without_reply: Type.Optional(
          Type.Boolean({
            description:
              'Pass *True*, if the message should be sent even if the specified replied-to message is not found',
          }),
        ),
        chat_id: Type.Integer({ description: 'Unique identifier for the target private chat' }),
        currency: Type.String({
          description:
            'Three-letter ISO 4217 currency code, see [more on currencies](/bots/payments#supported-currencies)',
        }),
        description: Type.String({ description: 'Product description, 1-255 characters' }),
        disable_notification: Type.Optional(
          Type.Boolean({
            description:
              'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
          }),
        ),
        is_flexible: Type.Optional(
          Type.Boolean({
            description: 'Pass *True*, if the final price depends on the shipping method',
          }),
        ),
        need_email: Type.Optional(
          Type.Boolean({
            description:
              "Pass *True*, if you require the user's email address to complete the order",
          }),
        ),
        need_name: Type.Optional(
          Type.Boolean({
            description: "Pass *True*, if you require the user's full name to complete the order",
          }),
        ),
        need_phone_number: Type.Optional(
          Type.Boolean({
            description:
              "Pass *True*, if you require the user's phone number to complete the order",
          }),
        ),
        need_shipping_address: Type.Optional(
          Type.Boolean({
            description:
              "Pass *True*, if you require the user's shipping address to complete the order",
          }),
        ),
        payload: Type.String({
          description:
            'Bot-defined invoice payload, 1-128 bytes. This will not be displayed to the user, use for your internal processes.',
        }),
        photo_height: Type.Optional(Type.Integer({ description: 'Photo height' })),
        photo_size: Type.Optional(Type.Integer({ description: 'Photo size' })),
        photo_url: Type.Optional(
          Type.String({
            description:
              'URL of the product photo for the invoice. Can be a photo of the goods or a marketing image for a service. People like it better when they see what they are paying for.',
          }),
        ),
        photo_width: Type.Optional(Type.Integer({ description: 'Photo width' })),
        prices: Type.Array(LabeledPriceSchema, {
          description:
            'Price breakdown, a JSON-serialized list of components (e.g. product price, tax, discount, delivery cost, delivery tax, bonus, etc.)',
        }),
        provider_data: Type.Optional(
          Type.String({
            description:
              'A JSON-serialized data about the invoice, which will be shared with the payment provider. A detailed description of required fields should be provided by the payment provider.',
          }),
        ),
        provider_token: Type.String({
          description: 'Payments provider token, obtained via [Botfather](https://t.me/botfather)',
        }),
        reply_markup: Type.Optional(InlineKeyboardMarkupSchema),
        reply_to_message_id: Type.Optional(
          Type.Integer({ description: 'If the message is a reply, ID of the original message' }),
        ),
        send_email_to_provider: Type.Optional(
          Type.Boolean({
            description: "Pass *True*, if user's email address should be sent to provider",
          }),
        ),
        send_phone_number_to_provider: Type.Optional(
          Type.Boolean({
            description: "Pass *True*, if user's phone number should be sent to provider",
          }),
        ),
        start_parameter: Type.String({
          description:
            'Unique deep-linking parameter that can be used to generate this invoice when used as a start parameter',
        }),
        title: Type.String({ description: 'Product name, 1-32 characters' }),
      }),
    ),
  ),
  validator(
    'form',
    toStandardSchemaV1(
      Type.Object({
        allow_sending_without_reply: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        chat_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        currency: Type.String({
          description:
            'Three-letter ISO 4217 currency code, see [more on currencies](/bots/payments#supported-currencies)',
        }),
        description: Type.String({ description: 'Product description, 1-255 characters' }),
        disable_notification: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        is_flexible: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        need_email: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        need_name: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        need_phone_number: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        need_shipping_address: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        payload: Type.String({
          description:
            'Bot-defined invoice payload, 1-128 bytes. This will not be displayed to the user, use for your internal processes.',
        }),
        photo_height: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        photo_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        photo_url: Type.Optional(
          Type.String({
            description:
              'URL of the product photo for the invoice. Can be a photo of the goods or a marketing image for a service. People like it better when they see what they are paying for.',
          }),
        ),
        photo_width: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        prices: Type.Array(
          Type.Object(
            {
              amount: Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              label: Type.String({ description: 'Portion label' }),
            },
            {
              description: 'This object represents a portion of the price for goods or services.',
              externalDocs: { url: 'https://core.telegram.org/bots/api/#labeledprice' },
            },
          ),
          {
            description:
              'Price breakdown, a JSON-serialized list of components (e.g. product price, tax, discount, delivery cost, delivery tax, bonus, etc.)',
          },
        ),
        provider_data: Type.Optional(
          Type.String({
            description:
              'A JSON-serialized data about the invoice, which will be shared with the payment provider. A detailed description of required fields should be provided by the payment provider.',
          }),
        ),
        provider_token: Type.String({
          description: 'Payments provider token, obtained via [Botfather](https://t.me/botfather)',
        }),
        reply_markup: Type.Optional(
          Type.Object(
            {
              inline_keyboard: Type.Array(
                Type.Array(
                  Type.Object(
                    {
                      callback_data: Type.Optional(
                        Type.String({
                          description:
                            '*Optional*. Data to be sent in a [callback query](https://core.telegram.org/bots/api/#callbackquery) to the bot when button is pressed, 1-64 bytes',
                        }),
                      ),
                      callback_game: Type.Optional(CallbackGameSchema),
                      login_url: Type.Optional(
                        Type.Object(
                          {
                            bot_username: Type.Optional(
                              Type.String({
                                description:
                                  "*Optional*. Username of a bot, which will be used for user authorization. See [Setting up a bot](https://core.telegram.org/widgets/login#setting-up-a-bot) for more details. If not specified, the current bot's username will be assumed. The *url*'s domain must be the same as the domain linked with the bot. See [Linking your domain to the bot](https://core.telegram.org/widgets/login#linking-your-domain-to-the-bot) for more details.",
                              }),
                            ),
                            forward_text: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. New text of the button in forwarded messages.',
                              }),
                            ),
                            request_write_access: Type.Optional(
                              Codec(
                                Type.String({
                                  pattern:
                                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                }),
                              )
                                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                .Encode((value) => (value ? 'true' : 'false')),
                            ),
                            url: Type.String({
                              description:
                                'An HTTP URL to be opened with user authorization data added to the query string when the button is pressed. If the user refuses to provide authorization data, the original URL without information about the user will be opened. The data added is the same as described in [Receiving authorization data](https://core.telegram.org/widgets/login#receiving-authorization-data).  \n\n**NOTE:** You **must** always check the hash of the received data to verify the authentication and the integrity of the data as described in [Checking authorization](https://core.telegram.org/widgets/login#checking-authorization).',
                            }),
                          },
                          {
                            description:
                              'This object represents a parameter of the inline keyboard button used to automatically authorize a user. Serves as a great replacement for the [Telegram Login Widget](https://core.telegram.org/widgets/login) when the user is coming from Telegram. All the user needs to do is tap/click a button and confirm that they want to log in:\n\nTelegram apps support these buttons as of [version 5.7](https://telegram.org/blog/privacy-discussions-web-bots#meet-seamless-web-bots).\n\nSample bot: [@discussbot](https://t.me/discussbot)',
                            externalDocs: { url: 'https://core.telegram.org/bots/api/#loginurl' },
                          },
                        ),
                      ),
                      pay: Type.Optional(
                        Codec(
                          Type.String({
                            pattern:
                              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                          }),
                        )
                          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                          .Encode((value) => (value ? 'true' : 'false')),
                      ),
                      switch_inline_query: Type.Optional(
                        Type.String({
                          description:
                            "*Optional*. If set, pressing the button will prompt the user to select one of their chats, open that chat and insert the bot's username and the specified inline query in the input field. Can be empty, in which case just the bot's username will be inserted.  \n\n**Note:** This offers an easy way for users to start using your bot in [inline mode](/bots/inline) when they are currently in a private chat with it. Especially useful when combined with [*switch\\_pm…*](https://core.telegram.org/bots/api/#answerinlinequery) actions – in this case the user will be automatically returned to the chat they switched from, skipping the chat selection screen.",
                        }),
                      ),
                      switch_inline_query_current_chat: Type.Optional(
                        Type.String({
                          description:
                            "*Optional*. If set, pressing the button will insert the bot's username and the specified inline query in the current chat's input field. Can be empty, in which case only the bot's username will be inserted.  \n\nThis offers a quick way for the user to open your bot in inline mode in the same chat – good for selecting something from multiple options.",
                        }),
                      ),
                      text: Type.String({ description: 'Label text on the button' }),
                      url: Type.Optional(
                        Type.String({
                          description:
                            '*Optional*. HTTP or tg:// url to be opened when button is pressed',
                        }),
                      ),
                    },
                    {
                      description:
                        'This object represents one button of an inline keyboard. You **must** use exactly one of the optional fields.',
                      externalDocs: {
                        url: 'https://core.telegram.org/bots/api/#inlinekeyboardbutton',
                      },
                    },
                  ),
                ),
                {
                  description:
                    'Array of button rows, each represented by an Array of [InlineKeyboardButton](https://core.telegram.org/bots/api/#inlinekeyboardbutton) objects',
                },
              ),
            },
            {
              description:
                'This object represents an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating) that appears right next to the message it belongs to.',
              externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup' },
            },
          ),
        ),
        reply_to_message_id: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        send_email_to_provider: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        send_phone_number_to_provider: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        start_parameter: Type.String({
          description:
            'Unique deep-linking parameter that can be used to generate this invoice when used as a start parameter',
        }),
        title: Type.String({ description: 'Product name, 1-32 characters' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

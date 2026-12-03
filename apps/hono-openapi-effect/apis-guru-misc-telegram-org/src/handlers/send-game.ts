import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  CallbackGameSchema,
  ErrorSchema,
  InlineKeyboardMarkupSchema,
  MessageSchema,
} from '../components'

export const sendGameHandler = new Hono().post(
  '/sendGame',
  describeRoute({
    description:
      'Use this method to send a game. On success, the sent [Message](https://core.telegram.org/bots/api/#message) is returned.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#sendgame' },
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
          description: 'Unique identifier for the target chat',
        }),
        disable_notification: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
          }),
        ),
        game_short_name: Schema.String.annotate({
          description:
            'Short name of the game, serves as the unique identifier for the game. Set up your games via [Botfather](https://t.me/botfather).',
        }),
        reply_markup: Schema.optionalKey(InlineKeyboardMarkupSchema),
        reply_to_message_id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'If the message is a reply, ID of the original message',
          }),
        ),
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
          .annotate({ description: 'Unique identifier for the target chat' }),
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
        game_short_name: Schema.String.annotate({
          description:
            'Short name of the game, serves as the unique identifier for the game. Set up your games via [Botfather](https://t.me/botfather).',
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
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

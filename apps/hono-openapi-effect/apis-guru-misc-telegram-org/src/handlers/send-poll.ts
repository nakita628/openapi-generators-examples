import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  CallbackGameSchema,
  ErrorSchema,
  ForceReplySchema,
  InlineKeyboardMarkupSchema,
  KeyboardButtonPollTypeSchema,
  MessageSchema,
  MessageEntitySchema,
  ReplyKeyboardMarkupSchema,
  ReplyKeyboardRemoveSchema,
} from '../components'

export const sendPollHandler = new Hono().post(
  '/sendPoll',
  describeRoute({
    description:
      'Use this method to send a native poll. On success, the sent [Message](https://core.telegram.org/bots/api/#message) is returned.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#sendpoll' },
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
        allows_multiple_answers: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'True, if the poll allows multiple answers, ignored for polls in quiz mode, defaults to *False*',
          }),
        ),
        chat_id: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String]).annotate({
          description:
            'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        }),
        close_date: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              "Point in time (Unix timestamp) when the poll will be automatically closed. Must be at least 5 and no more than 600 seconds in the future. Can't be used together with *open\\_period*.",
          }),
        ),
        correct_option_id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              '0-based identifier of the correct answer option, required for polls in quiz mode',
          }),
        ),
        disable_notification: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
          }),
        ),
        explanation: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Text that is shown when a user chooses an incorrect answer or taps on the lamp icon in a quiz-style poll, 0-200 characters with at most 2 line feeds after entities parsing',
          }),
        ),
        explanation_entities: Schema.optionalKey(
          Schema.Array(MessageEntitySchema).annotate({
            description:
              'List of special entities that appear in the poll explanation, which can be specified instead of *parse\\_mode*',
          }),
        ),
        explanation_parse_mode: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Mode for parsing entities in the explanation. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
          }),
        ),
        is_anonymous: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'True, if the poll needs to be anonymous, defaults to *True*',
          }),
        ),
        is_closed: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Pass *True*, if the poll needs to be immediately closed. This can be useful for poll preview.',
          }),
        ),
        open_period: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              "Amount of time in seconds the poll will be active after creation, 5-600. Can't be used together with *close\\_date*.",
          }),
        ),
        options: Schema.Array(Schema.String).annotate({
          description:
            'A JSON-serialized list of answer options, 2-10 strings 1-100 characters each',
        }),
        question: Schema.String.annotate({ description: 'Poll question, 1-300 characters' }),
        reply_markup: Schema.optionalKey(
          Schema.Union([
            InlineKeyboardMarkupSchema,
            ReplyKeyboardMarkupSchema,
            ReplyKeyboardRemoveSchema,
            ForceReplySchema,
          ]).annotate({
            description:
              'Additional interface options. A JSON-serialized object for an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating), [custom reply keyboard](https://core.telegram.org/bots#keyboards), instructions to remove reply keyboard or to force a reply from the user.',
          }),
        ),
        reply_to_message_id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'If the message is a reply, ID of the original message',
          }),
        ),
        type: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Poll type, “quiz” or “regular”, defaults to “regular”',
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
        allows_multiple_answers: Schema.optionalKey(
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
                'True, if the poll allows multiple answers, ignored for polls in quiz mode, defaults to *False*',
            }),
        ),
        chat_id: Schema.Union([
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
            .check(Schema.isInt()),
          Schema.String,
        ]).annotate({
          description:
            'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        }),
        close_date: Schema.optionalKey(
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
            .annotate({
              description:
                "Point in time (Unix timestamp) when the poll will be automatically closed. Must be at least 5 and no more than 600 seconds in the future. Can't be used together with *open\\_period*.",
            }),
        ),
        correct_option_id: Schema.optionalKey(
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
            .annotate({
              description:
                '0-based identifier of the correct answer option, required for polls in quiz mode',
            }),
        ),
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
        explanation: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Text that is shown when a user chooses an incorrect answer or taps on the lamp icon in a quiz-style poll, 0-200 characters with at most 2 line feeds after entities parsing',
          }),
        ),
        explanation_entities: Schema.optionalKey(
          Schema.Unknown.pipe(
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
                  language: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        '*Optional*. For “pre” only, the programming language of the entity text',
                    }),
                  ),
                  length: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                    .annotate({ description: 'Length of the entity in UTF-16 code units' }),
                  offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                      description: 'Offset in UTF-16 code units to the start of the entity',
                    }),
                  type: Schema.Literals([
                    'mention',
                    'hashtag',
                    'cashtag',
                    'bot_command',
                    'url',
                    'email',
                    'phone_number',
                    'bold',
                    'italic',
                    'underline',
                    'strikethrough',
                    'code',
                    'pre',
                    'text_link',
                    'text_mention',
                  ]).annotate({
                    description:
                      'Type of the entity. Can be “mention” (`@username`), “hashtag” (`#hashtag`), “cashtag” (`$USD`), “bot\\_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone\\_number” (`+1-212-555-0123`), “bold” (**bold text**), “italic” (*italic text*), “underline” (underlined text), “strikethrough” (strikethrough text), “code” (monowidth string), “pre” (monowidth block), “text\\_link” (for clickable text URLs), “text\\_mention” (for users [without usernames](https://telegram.org/blog/edit#new-mentions))',
                  }),
                  url: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        '*Optional*. For “text\\_link” only, url that will be opened after user taps on the text',
                    }),
                  ),
                  user: Schema.optionalKey(
                    Schema.Struct({
                      can_join_groups: Schema.optionalKey(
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
                              '*Optional*. True, if the bot can be invited to groups. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
                          }),
                      ),
                      can_read_all_group_messages: Schema.optionalKey(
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
                              '*Optional*. True, if [privacy mode](https://core.telegram.org/bots#privacy-mode) is disabled for the bot. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
                          }),
                      ),
                      first_name: Schema.String.annotate({
                        description: "User's or bot's first name",
                      }),
                      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                        .annotate({ description: 'Unique identifier for this user or bot' }),
                      is_bot: Schema.String.check(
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
                        .annotate({ description: 'True, if this user is a bot' }),
                      language_code: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            "*Optional*. [IETF language tag](https://en.wikipedia.org/wiki/IETF_language_tag) of the user's language",
                        }),
                      ),
                      last_name: Schema.optionalKey(
                        Schema.String.annotate({
                          description: "*Optional*. User's or bot's last name",
                        }),
                      ),
                      supports_inline_queries: Schema.optionalKey(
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
                              '*Optional*. True, if the bot supports inline queries. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
                          }),
                      ),
                      username: Schema.optionalKey(
                        Schema.String.annotate({
                          description: "*Optional*. User's or bot's username",
                        }),
                      ),
                    }).annotate({
                      description: 'This object represents a Telegram user or bot.',
                      jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#user' },
                    }),
                  ),
                }).annotate({
                  description:
                    'This object represents one special entity in a text message. For example, hashtags, usernames, URLs, etc.',
                  jsonSchemaExternalDocs: {
                    url: 'https://core.telegram.org/bots/api/#messageentity',
                  },
                }),
              ),
            ),
          ).annotate({
            description:
              'List of special entities that appear in the poll explanation, which can be specified instead of *parse\\_mode*',
          }),
        ),
        explanation_parse_mode: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Mode for parsing entities in the explanation. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
          }),
        ),
        is_anonymous: Schema.optionalKey(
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
              description: 'True, if the poll needs to be anonymous, defaults to *True*',
            }),
        ),
        is_closed: Schema.optionalKey(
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
                'Pass *True*, if the poll needs to be immediately closed. This can be useful for poll preview.',
            }),
        ),
        open_period: Schema.optionalKey(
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
            .annotate({
              description:
                "Amount of time in seconds the poll will be active after creation, 5-600. Can't be used together with *close\\_date*.",
            }),
        ),
        options: Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ).annotate({
          description:
            'A JSON-serialized list of answer options, 2-10 strings 1-100 characters each',
        }),
        question: Schema.String.annotate({ description: 'Poll question, 1-300 characters' }),
        reply_markup: Schema.Union([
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
          Schema.Struct({
            keyboard: Schema.Unknown.pipe(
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
                          request_contact: Schema.optionalKey(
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
                                  "*Optional*. If *True*, the user's phone number will be sent as a contact when the button is pressed. Available in private chats only",
                              }),
                          ),
                          request_location: Schema.optionalKey(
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
                                  "*Optional*. If *True*, the user's current location will be sent when the button is pressed. Available in private chats only",
                              }),
                          ),
                          request_poll: Schema.optionalKey(KeyboardButtonPollTypeSchema),
                          text: Schema.String.annotate({
                            description:
                              'Text of the button. If none of the optional fields are used, it will be sent as a message when the button is pressed',
                          }),
                        }).annotate({
                          description:
                            'This object represents one button of the reply keyboard. For simple text buttons *String* can be used instead of this object to specify text of the button. Optional fields *request\\_contact*, *request\\_location*, and *request\\_poll* are mutually exclusive.',
                          jsonSchemaExternalDocs: {
                            url: 'https://core.telegram.org/bots/api/#keyboardbutton',
                          },
                        }),
                      ),
                    ),
                  ),
                ),
              ),
            ).annotate({
              description:
                'Array of button rows, each represented by an Array of [KeyboardButton](https://core.telegram.org/bots/api/#keyboardbutton) objects',
            }),
            one_time_keyboard: Schema.String.check(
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
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
              .annotate({
                description:
                  "*Optional*. Requests clients to hide the keyboard as soon as it's been used. The keyboard will still be available, but clients will automatically display the usual letter-keyboard in the chat – the user can press a special button in the input field to see the custom keyboard again. Defaults to *false*.",
              }),
            resize_keyboard: Schema.String.check(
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
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
              .annotate({
                description:
                  "*Optional*. Requests clients to resize the keyboard vertically for optimal fit (e.g., make the keyboard smaller if there are just two rows of buttons). Defaults to *false*, in which case the custom keyboard is always of the same height as the app's standard keyboard.",
              }),
            selective: Schema.optionalKey(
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
                    "*Optional*. Use this parameter if you want to show the keyboard to specific users only. Targets: 1) users that are @mentioned in the *text* of the [Message](https://core.telegram.org/bots/api/#message) object; 2) if the bot's message is a reply (has *reply\\_to\\_message\\_id*), sender of the original message.  \n\n*Example:* A user requests to change the bot's language, bot replies to the request with a keyboard to select the new language. Other users in the group don't see the keyboard.",
                }),
            ),
          }).annotate({
            description:
              'This object represents a [custom keyboard](https://core.telegram.org/bots#keyboards) with reply options (see [Introduction to bots](https://core.telegram.org/bots#keyboards) for details and examples).',
            jsonSchemaExternalDocs: {
              url: 'https://core.telegram.org/bots/api/#replykeyboardmarkup',
            },
          }),
          Schema.Struct({
            remove_keyboard: Schema.String.check(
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
                  'Requests clients to remove the custom keyboard (user will not be able to summon this keyboard; if you want to hide the keyboard from sight but keep it accessible, use *one\\_time\\_keyboard* in [ReplyKeyboardMarkup](https://core.telegram.org/bots/api/#replykeyboardmarkup))',
              }),
            selective: Schema.optionalKey(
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
                    "*Optional*. Use this parameter if you want to remove the keyboard for specific users only. Targets: 1) users that are @mentioned in the *text* of the [Message](https://core.telegram.org/bots/api/#message) object; 2) if the bot's message is a reply (has *reply\\_to\\_message\\_id*), sender of the original message.  \n\n*Example:* A user votes in a poll, bot returns confirmation message in reply to the vote and removes the keyboard for that user, while still showing the keyboard with poll options to users who haven't voted yet.",
                }),
            ),
          }).annotate({
            description:
              'Upon receiving a message with this object, Telegram clients will remove the current custom keyboard and display the default letter-keyboard. By default, custom keyboards are displayed until a new keyboard is sent by a bot. An exception is made for one-time keyboards that are hidden immediately after the user presses a button (see [ReplyKeyboardMarkup](https://core.telegram.org/bots/api/#replykeyboardmarkup)).',
            jsonSchemaExternalDocs: {
              url: 'https://core.telegram.org/bots/api/#replykeyboardremove',
            },
          }),
          Schema.Struct({
            force_reply: Schema.String.check(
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
                  "Shows reply interface to the user, as if they manually selected the bot's message and tapped 'Reply'",
              }),
            selective: Schema.optionalKey(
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
                    "*Optional*. Use this parameter if you want to force reply from specific users only. Targets: 1) users that are @mentioned in the *text* of the [Message](https://core.telegram.org/bots/api/#message) object; 2) if the bot's message is a reply (has *reply\\_to\\_message\\_id*), sender of the original message.",
                }),
            ),
          }).annotate({
            description:
              "Upon receiving a message with this object, Telegram clients will display a reply interface to the user (act as if the user has selected the bot's message and tapped 'Reply'). This can be extremely useful if you want to create user-friendly step-by-step interfaces without having to sacrifice [privacy mode](/bots#privacy-mode).",
            jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#forcereply' },
          }),
        ]).annotate({
          description:
            'Additional interface options. A JSON-serialized object for an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating), [custom reply keyboard](https://core.telegram.org/bots#keyboards), instructions to remove reply keyboard or to force a reply from the user.',
        }),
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
        type: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Poll type, “quiz” or “regular”, defaults to “regular”',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

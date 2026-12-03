import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  CallbackGameSchema,
  ErrorSchema,
  InlineQueryResultSchema,
  InputContactMessageContentSchema,
} from '../components'

export const answerInlineQueryHandler = new Hono().post(
  '/answerInlineQuery',
  describeRoute({
    description:
      'Use this method to send answers to an inline query. On success, *True* is returned.  \nNo more than **50** results per query are allowed.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#answerinlinequery' },
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  ok: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
                  result: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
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
        cache_time: Schema.Number.check(Schema.isInt())
          .pipe(Schema.withDecodingDefault(Effect.succeed(300)))
          .annotate({
            description:
              'The maximum amount of time in seconds that the result of the inline query may be cached on the server. Defaults to 300.',
          }),
        inline_query_id: Schema.String.annotate({
          description: 'Unique identifier for the answered query',
        }),
        is_personal: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Pass *True*, if results may be cached on the server side only for the user that sent the query. By default, results may be returned to any user who sends the same query',
          }),
        ),
        next_offset: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Pass the offset that a client should send in the next query with the same text to receive more results. Pass an empty string if there are no more results or if you don't support pagination. Offset length can't exceed 64 bytes.",
          }),
        ),
        results: Schema.Array(InlineQueryResultSchema).annotate({
          description: 'A JSON-serialized array of results for the inline query',
        }),
        switch_pm_parameter: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "[Deep-linking](/bots#deep-linking) parameter for the /start message sent to the bot when user presses the switch button. 1-64 characters, only `A-Z`, `a-z`, `0-9`, `_` and `-` are allowed.  \n\n*Example:* An inline bot that sends YouTube videos can ask the user to connect the bot to their YouTube account to adapt search results accordingly. To do this, it displays a 'Connect your YouTube account' button above the results, or even before showing any. The user presses the button, switches to a private chat with the bot and, in doing so, passes a start parameter that instructs the bot to return an oauth link. Once done, the bot can offer a [*switch\\_inline*](https://core.telegram.org/bots/api/#inlinekeyboardmarkup) button so that the user can easily return to the chat where they wanted to use the bot's inline capabilities.",
          }),
        ),
        switch_pm_text: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'If passed, clients will display a button with specified text that switches the user to a private chat with the bot and sends the bot a start message with the parameter *switch\\_pm\\_parameter*',
          }),
        ),
      }),
    ),
  ),
  validator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        cache_time: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(300)))
          .annotate({
            description:
              'The maximum amount of time in seconds that the result of the inline query may be cached on the server. Defaults to 300.',
          }),
        inline_query_id: Schema.String.annotate({
          description: 'Unique identifier for the answered query',
        }),
        is_personal: Schema.optionalKey(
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
                'Pass *True*, if results may be cached on the server side only for the user that sent the query. By default, results may be returned to any user who sends the same query',
            }),
        ),
        next_offset: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Pass the offset that a client should send in the next query with the same text to receive more results. Pass an empty string if there are no more results or if you don't support pagination. Offset length can't exceed 64 bytes.",
          }),
        ),
        results: Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Union([
                Schema.Struct({
                  audio_file_id: Schema.String.annotate({
                    description: 'A valid file identifier for the audio file',
                  }),
                  caption: Schema.optionalKey(
                    Schema.String.annotate({
                      description: '*Optional*. Caption, 0-1024 characters after entities parsing',
                    }),
                  ),
                  caption_entities: Schema.optionalKey(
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
                              .annotate({
                                description: 'Length of the entity in UTF-16 code units',
                              }),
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
                                description:
                                  'Offset in UTF-16 code units to the start of the entity',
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
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                  .annotate({
                                    description: 'Unique identifier for this user or bot',
                                  }),
                                is_bot: Schema.String.check(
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
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                jsonSchemaExternalDocs: {
                                  url: 'https://core.telegram.org/bots/api/#user',
                                },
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
                        '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
                    }),
                  ),
                  id: Schema.String.annotate({
                    description: 'Unique identifier for this result, 1-64 bytes',
                  }),
                  input_message_content: Schema.optionalKey(
                    Schema.Union([
                      Schema.Struct({
                        disable_web_page_preview: Schema.optionalKey(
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
                                '*Optional*. Disables link previews for links in the sent message',
                            }),
                        ),
                        entities: Schema.optionalKey(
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
                                  language: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        '*Optional*. For “pre” only, the programming language of the entity text',
                                    }),
                                  ),
                                  length: Schema.String.check(
                                    Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                  )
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
                                      description: 'Length of the entity in UTF-16 code units',
                                    }),
                                  offset: Schema.String.check(
                                    Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                  )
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
                                        'Offset in UTF-16 code units to the start of the entity',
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
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                      id: Schema.String.check(
                                        Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                      )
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
                                          description: 'Unique identifier for this user or bot',
                                        }),
                                      is_bot: Schema.String.check(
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
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                      jsonSchemaExternalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#user',
                                      },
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
                              '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                          }),
                        ),
                        message_text: Schema.String.annotate({
                          description: 'Text of the message to be sent, 1-4096 characters',
                        }),
                        parse_mode: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                          }),
                        ),
                      }).annotate({
                        description:
                          'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                        jsonSchemaExternalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                        },
                      }),
                      Schema.Struct({
                        heading: Schema.optionalKey(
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
                                '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                            }),
                        ),
                        horizontal_accuracy: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          )
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .annotate({
                              description:
                                '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                            }),
                        ),
                        latitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Latitude of the location in degrees' }),
                        live_period: Schema.optionalKey(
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
                                '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                            }),
                        ),
                        longitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Longitude of the location in degrees' }),
                        proximity_alert_radius: Schema.optionalKey(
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
                                '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                            }),
                        ),
                      }).annotate({
                        description:
                          'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                        jsonSchemaExternalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                        },
                      }),
                      Schema.Struct({
                        address: Schema.String.annotate({ description: 'Address of the venue' }),
                        foursquare_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: '*Optional*. Foursquare identifier of the venue, if known',
                          }),
                        ),
                        foursquare_type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                          }),
                        ),
                        google_place_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: '*Optional*. Google Places identifier of the venue',
                          }),
                        ),
                        google_place_type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                          }),
                        ),
                        latitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Latitude of the venue in degrees' }),
                        longitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Longitude of the venue in degrees' }),
                        title: Schema.String.annotate({ description: 'Name of the venue' }),
                      }).annotate({
                        description:
                          'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                        jsonSchemaExternalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                        },
                      }),
                      InputContactMessageContentSchema,
                    ]).annotate({
                      description:
                        'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                      jsonSchemaExternalDocs: {
                        url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                      },
                    }),
                  ),
                  parse_mode: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        '*Optional*. Mode for parsing entities in the audio caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                    }),
                  ),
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
                                              decode: (input) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                    text: Schema.String.annotate({
                                      description: 'Label text on the button',
                                    }),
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
                  type: Schema.String.annotate({
                    description: 'Type of the result, must be *audio*',
                  }),
                }).annotate({
                  description:
                    'Represents a link to an MP3 audio file stored on the Telegram servers. By default, this audio file will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the audio.',
                  jsonSchemaExternalDocs: {
                    url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedaudio',
                  },
                }),
                Schema.Struct({
                  caption: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        '*Optional*. Caption of the document to be sent, 0-1024 characters after entities parsing',
                    }),
                  ),
                  caption_entities: Schema.optionalKey(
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
                              .annotate({
                                description: 'Length of the entity in UTF-16 code units',
                              }),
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
                                description:
                                  'Offset in UTF-16 code units to the start of the entity',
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
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                  .annotate({
                                    description: 'Unique identifier for this user or bot',
                                  }),
                                is_bot: Schema.String.check(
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
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                jsonSchemaExternalDocs: {
                                  url: 'https://core.telegram.org/bots/api/#user',
                                },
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
                        '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
                    }),
                  ),
                  description: Schema.optionalKey(
                    Schema.String.annotate({
                      description: '*Optional*. Short description of the result',
                    }),
                  ),
                  document_file_id: Schema.String.annotate({
                    description: 'A valid file identifier for the file',
                  }),
                  id: Schema.String.annotate({
                    description: 'Unique identifier for this result, 1-64 bytes',
                  }),
                  input_message_content: Schema.optionalKey(
                    Schema.Union([
                      Schema.Struct({
                        disable_web_page_preview: Schema.optionalKey(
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
                                '*Optional*. Disables link previews for links in the sent message',
                            }),
                        ),
                        entities: Schema.optionalKey(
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
                                  language: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        '*Optional*. For “pre” only, the programming language of the entity text',
                                    }),
                                  ),
                                  length: Schema.String.check(
                                    Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                  )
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
                                      description: 'Length of the entity in UTF-16 code units',
                                    }),
                                  offset: Schema.String.check(
                                    Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                  )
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
                                        'Offset in UTF-16 code units to the start of the entity',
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
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                      id: Schema.String.check(
                                        Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                      )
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
                                          description: 'Unique identifier for this user or bot',
                                        }),
                                      is_bot: Schema.String.check(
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
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                      jsonSchemaExternalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#user',
                                      },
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
                              '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                          }),
                        ),
                        message_text: Schema.String.annotate({
                          description: 'Text of the message to be sent, 1-4096 characters',
                        }),
                        parse_mode: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                          }),
                        ),
                      }).annotate({
                        description:
                          'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                        jsonSchemaExternalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                        },
                      }),
                      Schema.Struct({
                        heading: Schema.optionalKey(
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
                                '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                            }),
                        ),
                        horizontal_accuracy: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          )
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .annotate({
                              description:
                                '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                            }),
                        ),
                        latitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Latitude of the location in degrees' }),
                        live_period: Schema.optionalKey(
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
                                '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                            }),
                        ),
                        longitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Longitude of the location in degrees' }),
                        proximity_alert_radius: Schema.optionalKey(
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
                                '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                            }),
                        ),
                      }).annotate({
                        description:
                          'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                        jsonSchemaExternalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                        },
                      }),
                      Schema.Struct({
                        address: Schema.String.annotate({ description: 'Address of the venue' }),
                        foursquare_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: '*Optional*. Foursquare identifier of the venue, if known',
                          }),
                        ),
                        foursquare_type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                          }),
                        ),
                        google_place_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: '*Optional*. Google Places identifier of the venue',
                          }),
                        ),
                        google_place_type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                          }),
                        ),
                        latitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Latitude of the venue in degrees' }),
                        longitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Longitude of the venue in degrees' }),
                        title: Schema.String.annotate({ description: 'Name of the venue' }),
                      }).annotate({
                        description:
                          'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                        jsonSchemaExternalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                        },
                      }),
                      InputContactMessageContentSchema,
                    ]).annotate({
                      description:
                        'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                      jsonSchemaExternalDocs: {
                        url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                      },
                    }),
                  ),
                  parse_mode: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        '*Optional*. Mode for parsing entities in the document caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                    }),
                  ),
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
                                              decode: (input) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                    text: Schema.String.annotate({
                                      description: 'Label text on the button',
                                    }),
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
                  title: Schema.String.annotate({ description: 'Title for the result' }),
                  type: Schema.String.annotate({
                    description: 'Type of the result, must be *document*',
                  }),
                }).annotate({
                  description:
                    'Represents a link to a file stored on the Telegram servers. By default, this file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the file.',
                  jsonSchemaExternalDocs: {
                    url: 'https://core.telegram.org/bots/api/#inlinequeryresultcacheddocument',
                  },
                }),
                Schema.Struct({
                  caption: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        '*Optional*. Caption of the GIF file to be sent, 0-1024 characters after entities parsing',
                    }),
                  ),
                  caption_entities: Schema.optionalKey(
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
                              .annotate({
                                description: 'Length of the entity in UTF-16 code units',
                              }),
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
                                description:
                                  'Offset in UTF-16 code units to the start of the entity',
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
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                  .annotate({
                                    description: 'Unique identifier for this user or bot',
                                  }),
                                is_bot: Schema.String.check(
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
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                jsonSchemaExternalDocs: {
                                  url: 'https://core.telegram.org/bots/api/#user',
                                },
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
                        '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
                    }),
                  ),
                  gif_file_id: Schema.String.annotate({
                    description: 'A valid file identifier for the GIF file',
                  }),
                  id: Schema.String.annotate({
                    description: 'Unique identifier for this result, 1-64 bytes',
                  }),
                  input_message_content: Schema.optionalKey(
                    Schema.Union([
                      Schema.Struct({
                        disable_web_page_preview: Schema.optionalKey(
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
                                '*Optional*. Disables link previews for links in the sent message',
                            }),
                        ),
                        entities: Schema.optionalKey(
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
                                  language: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        '*Optional*. For “pre” only, the programming language of the entity text',
                                    }),
                                  ),
                                  length: Schema.String.check(
                                    Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                  )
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
                                      description: 'Length of the entity in UTF-16 code units',
                                    }),
                                  offset: Schema.String.check(
                                    Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                  )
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
                                        'Offset in UTF-16 code units to the start of the entity',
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
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                      id: Schema.String.check(
                                        Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                      )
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
                                          description: 'Unique identifier for this user or bot',
                                        }),
                                      is_bot: Schema.String.check(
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
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                      jsonSchemaExternalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#user',
                                      },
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
                              '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                          }),
                        ),
                        message_text: Schema.String.annotate({
                          description: 'Text of the message to be sent, 1-4096 characters',
                        }),
                        parse_mode: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                          }),
                        ),
                      }).annotate({
                        description:
                          'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                        jsonSchemaExternalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                        },
                      }),
                      Schema.Struct({
                        heading: Schema.optionalKey(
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
                                '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                            }),
                        ),
                        horizontal_accuracy: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          )
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .annotate({
                              description:
                                '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                            }),
                        ),
                        latitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Latitude of the location in degrees' }),
                        live_period: Schema.optionalKey(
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
                                '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                            }),
                        ),
                        longitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Longitude of the location in degrees' }),
                        proximity_alert_radius: Schema.optionalKey(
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
                                '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                            }),
                        ),
                      }).annotate({
                        description:
                          'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                        jsonSchemaExternalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                        },
                      }),
                      Schema.Struct({
                        address: Schema.String.annotate({ description: 'Address of the venue' }),
                        foursquare_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: '*Optional*. Foursquare identifier of the venue, if known',
                          }),
                        ),
                        foursquare_type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                          }),
                        ),
                        google_place_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: '*Optional*. Google Places identifier of the venue',
                          }),
                        ),
                        google_place_type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                          }),
                        ),
                        latitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Latitude of the venue in degrees' }),
                        longitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Longitude of the venue in degrees' }),
                        title: Schema.String.annotate({ description: 'Name of the venue' }),
                      }).annotate({
                        description:
                          'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                        jsonSchemaExternalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                        },
                      }),
                      InputContactMessageContentSchema,
                    ]).annotate({
                      description:
                        'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                      jsonSchemaExternalDocs: {
                        url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                      },
                    }),
                  ),
                  parse_mode: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        '*Optional*. Mode for parsing entities in the caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                    }),
                  ),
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
                                              decode: (input) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                    text: Schema.String.annotate({
                                      description: 'Label text on the button',
                                    }),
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
                  title: Schema.optionalKey(
                    Schema.String.annotate({ description: '*Optional*. Title for the result' }),
                  ),
                  type: Schema.String.annotate({
                    description: 'Type of the result, must be *gif*',
                  }),
                }).annotate({
                  description:
                    'Represents a link to an animated GIF file stored on the Telegram servers. By default, this animated GIF file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with specified content instead of the animation.',
                  jsonSchemaExternalDocs: {
                    url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedgif',
                  },
                }),
                Schema.Struct({
                  caption: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        '*Optional*. Caption of the MPEG-4 file to be sent, 0-1024 characters after entities parsing',
                    }),
                  ),
                  caption_entities: Schema.optionalKey(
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
                              .annotate({
                                description: 'Length of the entity in UTF-16 code units',
                              }),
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
                                description:
                                  'Offset in UTF-16 code units to the start of the entity',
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
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                  .annotate({
                                    description: 'Unique identifier for this user or bot',
                                  }),
                                is_bot: Schema.String.check(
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
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                jsonSchemaExternalDocs: {
                                  url: 'https://core.telegram.org/bots/api/#user',
                                },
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
                        '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
                    }),
                  ),
                  id: Schema.String.annotate({
                    description: 'Unique identifier for this result, 1-64 bytes',
                  }),
                  input_message_content: Schema.optionalKey(
                    Schema.Union([
                      Schema.Struct({
                        disable_web_page_preview: Schema.optionalKey(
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
                                '*Optional*. Disables link previews for links in the sent message',
                            }),
                        ),
                        entities: Schema.optionalKey(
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
                                  language: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        '*Optional*. For “pre” only, the programming language of the entity text',
                                    }),
                                  ),
                                  length: Schema.String.check(
                                    Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                  )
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
                                      description: 'Length of the entity in UTF-16 code units',
                                    }),
                                  offset: Schema.String.check(
                                    Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                  )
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
                                        'Offset in UTF-16 code units to the start of the entity',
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
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                      id: Schema.String.check(
                                        Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                      )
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
                                          description: 'Unique identifier for this user or bot',
                                        }),
                                      is_bot: Schema.String.check(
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
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                      jsonSchemaExternalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#user',
                                      },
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
                              '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                          }),
                        ),
                        message_text: Schema.String.annotate({
                          description: 'Text of the message to be sent, 1-4096 characters',
                        }),
                        parse_mode: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                          }),
                        ),
                      }).annotate({
                        description:
                          'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                        jsonSchemaExternalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                        },
                      }),
                      Schema.Struct({
                        heading: Schema.optionalKey(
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
                                '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                            }),
                        ),
                        horizontal_accuracy: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          )
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .annotate({
                              description:
                                '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                            }),
                        ),
                        latitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Latitude of the location in degrees' }),
                        live_period: Schema.optionalKey(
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
                                '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                            }),
                        ),
                        longitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Longitude of the location in degrees' }),
                        proximity_alert_radius: Schema.optionalKey(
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
                                '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                            }),
                        ),
                      }).annotate({
                        description:
                          'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                        jsonSchemaExternalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                        },
                      }),
                      Schema.Struct({
                        address: Schema.String.annotate({ description: 'Address of the venue' }),
                        foursquare_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: '*Optional*. Foursquare identifier of the venue, if known',
                          }),
                        ),
                        foursquare_type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                          }),
                        ),
                        google_place_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: '*Optional*. Google Places identifier of the venue',
                          }),
                        ),
                        google_place_type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                          }),
                        ),
                        latitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Latitude of the venue in degrees' }),
                        longitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Longitude of the venue in degrees' }),
                        title: Schema.String.annotate({ description: 'Name of the venue' }),
                      }).annotate({
                        description:
                          'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                        jsonSchemaExternalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                        },
                      }),
                      InputContactMessageContentSchema,
                    ]).annotate({
                      description:
                        'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                      jsonSchemaExternalDocs: {
                        url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                      },
                    }),
                  ),
                  mpeg4_file_id: Schema.String.annotate({
                    description: 'A valid file identifier for the MP4 file',
                  }),
                  parse_mode: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        '*Optional*. Mode for parsing entities in the caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                    }),
                  ),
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
                                              decode: (input) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                    text: Schema.String.annotate({
                                      description: 'Label text on the button',
                                    }),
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
                  title: Schema.optionalKey(
                    Schema.String.annotate({ description: '*Optional*. Title for the result' }),
                  ),
                  type: Schema.String.annotate({
                    description: 'Type of the result, must be *mpeg4\\_gif*',
                  }),
                }).annotate({
                  description:
                    'Represents a link to a video animation (H.264/MPEG-4 AVC video without sound) stored on the Telegram servers. By default, this animated MPEG-4 file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the animation.',
                  jsonSchemaExternalDocs: {
                    url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedmpeg4gif',
                  },
                }),
                Schema.Struct({
                  caption: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        '*Optional*. Caption of the photo to be sent, 0-1024 characters after entities parsing',
                    }),
                  ),
                  caption_entities: Schema.optionalKey(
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
                              .annotate({
                                description: 'Length of the entity in UTF-16 code units',
                              }),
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
                                description:
                                  'Offset in UTF-16 code units to the start of the entity',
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
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                  .annotate({
                                    description: 'Unique identifier for this user or bot',
                                  }),
                                is_bot: Schema.String.check(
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
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                jsonSchemaExternalDocs: {
                                  url: 'https://core.telegram.org/bots/api/#user',
                                },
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
                        '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
                    }),
                  ),
                  description: Schema.optionalKey(
                    Schema.String.annotate({
                      description: '*Optional*. Short description of the result',
                    }),
                  ),
                  id: Schema.String.annotate({
                    description: 'Unique identifier for this result, 1-64 bytes',
                  }),
                  input_message_content: Schema.optionalKey(
                    Schema.Union([
                      Schema.Struct({
                        disable_web_page_preview: Schema.optionalKey(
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
                                '*Optional*. Disables link previews for links in the sent message',
                            }),
                        ),
                        entities: Schema.optionalKey(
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
                                  language: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        '*Optional*. For “pre” only, the programming language of the entity text',
                                    }),
                                  ),
                                  length: Schema.String.check(
                                    Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                  )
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
                                      description: 'Length of the entity in UTF-16 code units',
                                    }),
                                  offset: Schema.String.check(
                                    Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                  )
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
                                        'Offset in UTF-16 code units to the start of the entity',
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
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                      id: Schema.String.check(
                                        Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                      )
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
                                          description: 'Unique identifier for this user or bot',
                                        }),
                                      is_bot: Schema.String.check(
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
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                      jsonSchemaExternalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#user',
                                      },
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
                              '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                          }),
                        ),
                        message_text: Schema.String.annotate({
                          description: 'Text of the message to be sent, 1-4096 characters',
                        }),
                        parse_mode: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                          }),
                        ),
                      }).annotate({
                        description:
                          'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                        jsonSchemaExternalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                        },
                      }),
                      Schema.Struct({
                        heading: Schema.optionalKey(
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
                                '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                            }),
                        ),
                        horizontal_accuracy: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          )
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .annotate({
                              description:
                                '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                            }),
                        ),
                        latitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Latitude of the location in degrees' }),
                        live_period: Schema.optionalKey(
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
                                '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                            }),
                        ),
                        longitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Longitude of the location in degrees' }),
                        proximity_alert_radius: Schema.optionalKey(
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
                                '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                            }),
                        ),
                      }).annotate({
                        description:
                          'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                        jsonSchemaExternalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                        },
                      }),
                      Schema.Struct({
                        address: Schema.String.annotate({ description: 'Address of the venue' }),
                        foursquare_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: '*Optional*. Foursquare identifier of the venue, if known',
                          }),
                        ),
                        foursquare_type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                          }),
                        ),
                        google_place_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: '*Optional*. Google Places identifier of the venue',
                          }),
                        ),
                        google_place_type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                          }),
                        ),
                        latitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Latitude of the venue in degrees' }),
                        longitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Longitude of the venue in degrees' }),
                        title: Schema.String.annotate({ description: 'Name of the venue' }),
                      }).annotate({
                        description:
                          'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                        jsonSchemaExternalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                        },
                      }),
                      InputContactMessageContentSchema,
                    ]).annotate({
                      description:
                        'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                      jsonSchemaExternalDocs: {
                        url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                      },
                    }),
                  ),
                  parse_mode: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        '*Optional*. Mode for parsing entities in the photo caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                    }),
                  ),
                  photo_file_id: Schema.String.annotate({
                    description: 'A valid file identifier of the photo',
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
                                              decode: (input) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                    text: Schema.String.annotate({
                                      description: 'Label text on the button',
                                    }),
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
                  title: Schema.optionalKey(
                    Schema.String.annotate({ description: '*Optional*. Title for the result' }),
                  ),
                  type: Schema.String.annotate({
                    description: 'Type of the result, must be *photo*',
                  }),
                }).annotate({
                  description:
                    'Represents a link to a photo stored on the Telegram servers. By default, this photo will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the photo.',
                  jsonSchemaExternalDocs: {
                    url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedphoto',
                  },
                }),
                Schema.Struct({
                  id: Schema.String.annotate({
                    description: 'Unique identifier for this result, 1-64 bytes',
                  }),
                  input_message_content: Schema.optionalKey(
                    Schema.Union([
                      Schema.Struct({
                        disable_web_page_preview: Schema.optionalKey(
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
                                '*Optional*. Disables link previews for links in the sent message',
                            }),
                        ),
                        entities: Schema.optionalKey(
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
                                  language: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        '*Optional*. For “pre” only, the programming language of the entity text',
                                    }),
                                  ),
                                  length: Schema.String.check(
                                    Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                  )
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
                                      description: 'Length of the entity in UTF-16 code units',
                                    }),
                                  offset: Schema.String.check(
                                    Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                  )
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
                                        'Offset in UTF-16 code units to the start of the entity',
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
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                      id: Schema.String.check(
                                        Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                      )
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
                                          description: 'Unique identifier for this user or bot',
                                        }),
                                      is_bot: Schema.String.check(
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
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                      jsonSchemaExternalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#user',
                                      },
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
                              '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                          }),
                        ),
                        message_text: Schema.String.annotate({
                          description: 'Text of the message to be sent, 1-4096 characters',
                        }),
                        parse_mode: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                          }),
                        ),
                      }).annotate({
                        description:
                          'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                        jsonSchemaExternalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                        },
                      }),
                      Schema.Struct({
                        heading: Schema.optionalKey(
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
                                '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                            }),
                        ),
                        horizontal_accuracy: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          )
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .annotate({
                              description:
                                '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                            }),
                        ),
                        latitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Latitude of the location in degrees' }),
                        live_period: Schema.optionalKey(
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
                                '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                            }),
                        ),
                        longitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Longitude of the location in degrees' }),
                        proximity_alert_radius: Schema.optionalKey(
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
                                '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                            }),
                        ),
                      }).annotate({
                        description:
                          'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                        jsonSchemaExternalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                        },
                      }),
                      Schema.Struct({
                        address: Schema.String.annotate({ description: 'Address of the venue' }),
                        foursquare_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: '*Optional*. Foursquare identifier of the venue, if known',
                          }),
                        ),
                        foursquare_type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                          }),
                        ),
                        google_place_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: '*Optional*. Google Places identifier of the venue',
                          }),
                        ),
                        google_place_type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                          }),
                        ),
                        latitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Latitude of the venue in degrees' }),
                        longitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Longitude of the venue in degrees' }),
                        title: Schema.String.annotate({ description: 'Name of the venue' }),
                      }).annotate({
                        description:
                          'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                        jsonSchemaExternalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                        },
                      }),
                      InputContactMessageContentSchema,
                    ]).annotate({
                      description:
                        'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                      jsonSchemaExternalDocs: {
                        url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                      },
                    }),
                  ),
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
                                              decode: (input) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                    text: Schema.String.annotate({
                                      description: 'Label text on the button',
                                    }),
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
                  sticker_file_id: Schema.String.annotate({
                    description: 'A valid file identifier of the sticker',
                  }),
                  type: Schema.String.annotate({
                    description: 'Type of the result, must be *sticker*',
                  }),
                }).annotate({
                  description:
                    'Represents a link to a sticker stored on the Telegram servers. By default, this sticker will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the sticker.',
                  jsonSchemaExternalDocs: {
                    url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedsticker',
                  },
                }),
                Schema.Struct({
                  caption: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        '*Optional*. Caption of the video to be sent, 0-1024 characters after entities parsing',
                    }),
                  ),
                  caption_entities: Schema.optionalKey(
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
                              .annotate({
                                description: 'Length of the entity in UTF-16 code units',
                              }),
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
                                description:
                                  'Offset in UTF-16 code units to the start of the entity',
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
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                  .annotate({
                                    description: 'Unique identifier for this user or bot',
                                  }),
                                is_bot: Schema.String.check(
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
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                jsonSchemaExternalDocs: {
                                  url: 'https://core.telegram.org/bots/api/#user',
                                },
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
                        '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
                    }),
                  ),
                  description: Schema.optionalKey(
                    Schema.String.annotate({
                      description: '*Optional*. Short description of the result',
                    }),
                  ),
                  id: Schema.String.annotate({
                    description: 'Unique identifier for this result, 1-64 bytes',
                  }),
                  input_message_content: Schema.optionalKey(
                    Schema.Union([
                      Schema.Struct({
                        disable_web_page_preview: Schema.optionalKey(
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
                                '*Optional*. Disables link previews for links in the sent message',
                            }),
                        ),
                        entities: Schema.optionalKey(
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
                                  language: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        '*Optional*. For “pre” only, the programming language of the entity text',
                                    }),
                                  ),
                                  length: Schema.String.check(
                                    Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                  )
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
                                      description: 'Length of the entity in UTF-16 code units',
                                    }),
                                  offset: Schema.String.check(
                                    Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                  )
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
                                        'Offset in UTF-16 code units to the start of the entity',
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
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                      id: Schema.String.check(
                                        Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                      )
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
                                          description: 'Unique identifier for this user or bot',
                                        }),
                                      is_bot: Schema.String.check(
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
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                      jsonSchemaExternalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#user',
                                      },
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
                              '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                          }),
                        ),
                        message_text: Schema.String.annotate({
                          description: 'Text of the message to be sent, 1-4096 characters',
                        }),
                        parse_mode: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                          }),
                        ),
                      }).annotate({
                        description:
                          'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                        jsonSchemaExternalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                        },
                      }),
                      Schema.Struct({
                        heading: Schema.optionalKey(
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
                                '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                            }),
                        ),
                        horizontal_accuracy: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          )
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .annotate({
                              description:
                                '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                            }),
                        ),
                        latitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Latitude of the location in degrees' }),
                        live_period: Schema.optionalKey(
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
                                '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                            }),
                        ),
                        longitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Longitude of the location in degrees' }),
                        proximity_alert_radius: Schema.optionalKey(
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
                                '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                            }),
                        ),
                      }).annotate({
                        description:
                          'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                        jsonSchemaExternalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                        },
                      }),
                      Schema.Struct({
                        address: Schema.String.annotate({ description: 'Address of the venue' }),
                        foursquare_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: '*Optional*. Foursquare identifier of the venue, if known',
                          }),
                        ),
                        foursquare_type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                          }),
                        ),
                        google_place_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: '*Optional*. Google Places identifier of the venue',
                          }),
                        ),
                        google_place_type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                          }),
                        ),
                        latitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Latitude of the venue in degrees' }),
                        longitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Longitude of the venue in degrees' }),
                        title: Schema.String.annotate({ description: 'Name of the venue' }),
                      }).annotate({
                        description:
                          'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                        jsonSchemaExternalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                        },
                      }),
                      InputContactMessageContentSchema,
                    ]).annotate({
                      description:
                        'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                      jsonSchemaExternalDocs: {
                        url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                      },
                    }),
                  ),
                  parse_mode: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        '*Optional*. Mode for parsing entities in the video caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                    }),
                  ),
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
                                              decode: (input) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                    text: Schema.String.annotate({
                                      description: 'Label text on the button',
                                    }),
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
                  title: Schema.String.annotate({ description: 'Title for the result' }),
                  type: Schema.String.annotate({
                    description: 'Type of the result, must be *video*',
                  }),
                  video_file_id: Schema.String.annotate({
                    description: 'A valid file identifier for the video file',
                  }),
                }).annotate({
                  description:
                    'Represents a link to a video file stored on the Telegram servers. By default, this video file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the video.',
                  jsonSchemaExternalDocs: {
                    url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedvideo',
                  },
                }),
                Schema.Struct({
                  caption: Schema.optionalKey(
                    Schema.String.annotate({
                      description: '*Optional*. Caption, 0-1024 characters after entities parsing',
                    }),
                  ),
                  caption_entities: Schema.optionalKey(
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
                              .annotate({
                                description: 'Length of the entity in UTF-16 code units',
                              }),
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
                                description:
                                  'Offset in UTF-16 code units to the start of the entity',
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
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                  .annotate({
                                    description: 'Unique identifier for this user or bot',
                                  }),
                                is_bot: Schema.String.check(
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
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                jsonSchemaExternalDocs: {
                                  url: 'https://core.telegram.org/bots/api/#user',
                                },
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
                        '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
                    }),
                  ),
                  id: Schema.String.annotate({
                    description: 'Unique identifier for this result, 1-64 bytes',
                  }),
                  input_message_content: Schema.optionalKey(
                    Schema.Union([
                      Schema.Struct({
                        disable_web_page_preview: Schema.optionalKey(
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
                                '*Optional*. Disables link previews for links in the sent message',
                            }),
                        ),
                        entities: Schema.optionalKey(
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
                                  language: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        '*Optional*. For “pre” only, the programming language of the entity text',
                                    }),
                                  ),
                                  length: Schema.String.check(
                                    Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                  )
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
                                      description: 'Length of the entity in UTF-16 code units',
                                    }),
                                  offset: Schema.String.check(
                                    Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                  )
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
                                        'Offset in UTF-16 code units to the start of the entity',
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
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                      id: Schema.String.check(
                                        Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                      )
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
                                          description: 'Unique identifier for this user or bot',
                                        }),
                                      is_bot: Schema.String.check(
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
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                      jsonSchemaExternalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#user',
                                      },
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
                              '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                          }),
                        ),
                        message_text: Schema.String.annotate({
                          description: 'Text of the message to be sent, 1-4096 characters',
                        }),
                        parse_mode: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                          }),
                        ),
                      }).annotate({
                        description:
                          'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                        jsonSchemaExternalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                        },
                      }),
                      Schema.Struct({
                        heading: Schema.optionalKey(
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
                                '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                            }),
                        ),
                        horizontal_accuracy: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          )
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .annotate({
                              description:
                                '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                            }),
                        ),
                        latitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Latitude of the location in degrees' }),
                        live_period: Schema.optionalKey(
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
                                '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                            }),
                        ),
                        longitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Longitude of the location in degrees' }),
                        proximity_alert_radius: Schema.optionalKey(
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
                                '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                            }),
                        ),
                      }).annotate({
                        description:
                          'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                        jsonSchemaExternalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                        },
                      }),
                      Schema.Struct({
                        address: Schema.String.annotate({ description: 'Address of the venue' }),
                        foursquare_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: '*Optional*. Foursquare identifier of the venue, if known',
                          }),
                        ),
                        foursquare_type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                          }),
                        ),
                        google_place_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: '*Optional*. Google Places identifier of the venue',
                          }),
                        ),
                        google_place_type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                          }),
                        ),
                        latitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Latitude of the venue in degrees' }),
                        longitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Longitude of the venue in degrees' }),
                        title: Schema.String.annotate({ description: 'Name of the venue' }),
                      }).annotate({
                        description:
                          'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                        jsonSchemaExternalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                        },
                      }),
                      InputContactMessageContentSchema,
                    ]).annotate({
                      description:
                        'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                      jsonSchemaExternalDocs: {
                        url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                      },
                    }),
                  ),
                  parse_mode: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        '*Optional*. Mode for parsing entities in the voice message caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                    }),
                  ),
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
                                              decode: (input) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                    text: Schema.String.annotate({
                                      description: 'Label text on the button',
                                    }),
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
                  title: Schema.String.annotate({ description: 'Voice message title' }),
                  type: Schema.String.annotate({
                    description: 'Type of the result, must be *voice*',
                  }),
                  voice_file_id: Schema.String.annotate({
                    description: 'A valid file identifier for the voice message',
                  }),
                }).annotate({
                  description:
                    'Represents a link to a voice message stored on the Telegram servers. By default, this voice message will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the voice message.',
                  jsonSchemaExternalDocs: {
                    url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedvoice',
                  },
                }),
                Schema.Struct({
                  description: Schema.optionalKey(
                    Schema.String.annotate({
                      description: '*Optional*. Short description of the result',
                    }),
                  ),
                  hide_url: Schema.optionalKey(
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
                          "*Optional*. Pass *True*, if you don't want the URL to be shown in the message",
                      }),
                  ),
                  id: Schema.String.annotate({
                    description: 'Unique identifier for this result, 1-64 Bytes',
                  }),
                  input_message_content: Schema.Union([
                    Schema.Struct({
                      disable_web_page_preview: Schema.optionalKey(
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
                              '*Optional*. Disables link previews for links in the sent message',
                          }),
                      ),
                      entities: Schema.optionalKey(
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
                                  .annotate({
                                    description: 'Length of the entity in UTF-16 code units',
                                  }),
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
                                    description:
                                      'Offset in UTF-16 code units to the start of the entity',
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
                                              decode: (input) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                              decode: (input) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                      .annotate({
                                        description: 'Unique identifier for this user or bot',
                                      }),
                                    is_bot: Schema.String.check(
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
                                              decode: (input) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                    jsonSchemaExternalDocs: {
                                      url: 'https://core.telegram.org/bots/api/#user',
                                    },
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
                            '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                        }),
                      ),
                      message_text: Schema.String.annotate({
                        description: 'Text of the message to be sent, 1-4096 characters',
                      }),
                      parse_mode: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                        }),
                      ),
                    }).annotate({
                      description:
                        'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                      jsonSchemaExternalDocs: {
                        url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                      },
                    }),
                    Schema.Struct({
                      heading: Schema.optionalKey(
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
                              '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                          }),
                      ),
                      horizontal_accuracy: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({
                            description:
                              '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                          }),
                      ),
                      latitude: Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({ description: 'Latitude of the location in degrees' }),
                      live_period: Schema.optionalKey(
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
                              '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                          }),
                      ),
                      longitude: Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({ description: 'Longitude of the location in degrees' }),
                      proximity_alert_radius: Schema.optionalKey(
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
                              '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                          }),
                      ),
                    }).annotate({
                      description:
                        'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                      jsonSchemaExternalDocs: {
                        url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                      },
                    }),
                    Schema.Struct({
                      address: Schema.String.annotate({ description: 'Address of the venue' }),
                      foursquare_id: Schema.optionalKey(
                        Schema.String.annotate({
                          description: '*Optional*. Foursquare identifier of the venue, if known',
                        }),
                      ),
                      foursquare_type: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                        }),
                      ),
                      google_place_id: Schema.optionalKey(
                        Schema.String.annotate({
                          description: '*Optional*. Google Places identifier of the venue',
                        }),
                      ),
                      google_place_type: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                        }),
                      ),
                      latitude: Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({ description: 'Latitude of the venue in degrees' }),
                      longitude: Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .annotate({ description: 'Longitude of the venue in degrees' }),
                      title: Schema.String.annotate({ description: 'Name of the venue' }),
                    }).annotate({
                      description:
                        'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                      jsonSchemaExternalDocs: {
                        url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                      },
                    }),
                    InputContactMessageContentSchema,
                  ]).annotate({
                    description:
                      'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                    jsonSchemaExternalDocs: {
                      url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                    },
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
                                              decode: (input) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                    text: Schema.String.annotate({
                                      description: 'Label text on the button',
                                    }),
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
                  thumb_height: Schema.optionalKey(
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
                      .annotate({ description: '*Optional*. Thumbnail height' }),
                  ),
                  thumb_url: Schema.optionalKey(
                    Schema.String.annotate({
                      description: '*Optional*. Url of the thumbnail for the result',
                    }),
                  ),
                  thumb_width: Schema.optionalKey(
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
                      .annotate({ description: '*Optional*. Thumbnail width' }),
                  ),
                  title: Schema.String.annotate({ description: 'Title of the result' }),
                  type: Schema.String.annotate({
                    description: 'Type of the result, must be *article*',
                  }),
                  url: Schema.optionalKey(
                    Schema.String.annotate({ description: '*Optional*. URL of the result' }),
                  ),
                }).annotate({
                  description: 'Represents a link to an article or web page.',
                  jsonSchemaExternalDocs: {
                    url: 'https://core.telegram.org/bots/api/#inlinequeryresultarticle',
                  },
                }),
                Schema.Struct({
                  audio_duration: Schema.optionalKey(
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
                      .annotate({ description: '*Optional*. Audio duration in seconds' }),
                  ),
                  audio_url: Schema.String.annotate({
                    description: 'A valid URL for the audio file',
                  }),
                  caption: Schema.optionalKey(
                    Schema.String.annotate({
                      description: '*Optional*. Caption, 0-1024 characters after entities parsing',
                    }),
                  ),
                  caption_entities: Schema.optionalKey(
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
                              .annotate({
                                description: 'Length of the entity in UTF-16 code units',
                              }),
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
                                description:
                                  'Offset in UTF-16 code units to the start of the entity',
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
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                  .annotate({
                                    description: 'Unique identifier for this user or bot',
                                  }),
                                is_bot: Schema.String.check(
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
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                jsonSchemaExternalDocs: {
                                  url: 'https://core.telegram.org/bots/api/#user',
                                },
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
                        '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
                    }),
                  ),
                  id: Schema.String.annotate({
                    description: 'Unique identifier for this result, 1-64 bytes',
                  }),
                  input_message_content: Schema.optionalKey(
                    Schema.Union([
                      Schema.Struct({
                        disable_web_page_preview: Schema.optionalKey(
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
                                '*Optional*. Disables link previews for links in the sent message',
                            }),
                        ),
                        entities: Schema.optionalKey(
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
                                  language: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        '*Optional*. For “pre” only, the programming language of the entity text',
                                    }),
                                  ),
                                  length: Schema.String.check(
                                    Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                  )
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
                                      description: 'Length of the entity in UTF-16 code units',
                                    }),
                                  offset: Schema.String.check(
                                    Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                  )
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
                                        'Offset in UTF-16 code units to the start of the entity',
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
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                      id: Schema.String.check(
                                        Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                      )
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
                                          description: 'Unique identifier for this user or bot',
                                        }),
                                      is_bot: Schema.String.check(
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
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                      jsonSchemaExternalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#user',
                                      },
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
                              '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                          }),
                        ),
                        message_text: Schema.String.annotate({
                          description: 'Text of the message to be sent, 1-4096 characters',
                        }),
                        parse_mode: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                          }),
                        ),
                      }).annotate({
                        description:
                          'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                        jsonSchemaExternalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                        },
                      }),
                      Schema.Struct({
                        heading: Schema.optionalKey(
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
                                '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                            }),
                        ),
                        horizontal_accuracy: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          )
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .annotate({
                              description:
                                '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                            }),
                        ),
                        latitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Latitude of the location in degrees' }),
                        live_period: Schema.optionalKey(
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
                                '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                            }),
                        ),
                        longitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Longitude of the location in degrees' }),
                        proximity_alert_radius: Schema.optionalKey(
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
                                '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                            }),
                        ),
                      }).annotate({
                        description:
                          'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                        jsonSchemaExternalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                        },
                      }),
                      Schema.Struct({
                        address: Schema.String.annotate({ description: 'Address of the venue' }),
                        foursquare_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: '*Optional*. Foursquare identifier of the venue, if known',
                          }),
                        ),
                        foursquare_type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                          }),
                        ),
                        google_place_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: '*Optional*. Google Places identifier of the venue',
                          }),
                        ),
                        google_place_type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                          }),
                        ),
                        latitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Latitude of the venue in degrees' }),
                        longitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Longitude of the venue in degrees' }),
                        title: Schema.String.annotate({ description: 'Name of the venue' }),
                      }).annotate({
                        description:
                          'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                        jsonSchemaExternalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                        },
                      }),
                      InputContactMessageContentSchema,
                    ]).annotate({
                      description:
                        'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                      jsonSchemaExternalDocs: {
                        url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                      },
                    }),
                  ),
                  parse_mode: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        '*Optional*. Mode for parsing entities in the audio caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                    }),
                  ),
                  performer: Schema.optionalKey(
                    Schema.String.annotate({ description: '*Optional*. Performer' }),
                  ),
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
                                              decode: (input) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                    text: Schema.String.annotate({
                                      description: 'Label text on the button',
                                    }),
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
                  title: Schema.String.annotate({ description: 'Title' }),
                  type: Schema.String.annotate({
                    description: 'Type of the result, must be *audio*',
                  }),
                }).annotate({
                  description:
                    'Represents a link to an MP3 audio file. By default, this audio file will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the audio.',
                  jsonSchemaExternalDocs: {
                    url: 'https://core.telegram.org/bots/api/#inlinequeryresultaudio',
                  },
                }),
                Schema.Struct({
                  first_name: Schema.String.annotate({ description: "Contact's first name" }),
                  id: Schema.String.annotate({
                    description: 'Unique identifier for this result, 1-64 Bytes',
                  }),
                  input_message_content: Schema.optionalKey(
                    Schema.Union([
                      Schema.Struct({
                        disable_web_page_preview: Schema.optionalKey(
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
                                '*Optional*. Disables link previews for links in the sent message',
                            }),
                        ),
                        entities: Schema.optionalKey(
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
                                  language: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        '*Optional*. For “pre” only, the programming language of the entity text',
                                    }),
                                  ),
                                  length: Schema.String.check(
                                    Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                  )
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
                                      description: 'Length of the entity in UTF-16 code units',
                                    }),
                                  offset: Schema.String.check(
                                    Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                  )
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
                                        'Offset in UTF-16 code units to the start of the entity',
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
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                      id: Schema.String.check(
                                        Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                      )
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
                                          description: 'Unique identifier for this user or bot',
                                        }),
                                      is_bot: Schema.String.check(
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
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                      jsonSchemaExternalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#user',
                                      },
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
                              '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                          }),
                        ),
                        message_text: Schema.String.annotate({
                          description: 'Text of the message to be sent, 1-4096 characters',
                        }),
                        parse_mode: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                          }),
                        ),
                      }).annotate({
                        description:
                          'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                        jsonSchemaExternalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                        },
                      }),
                      Schema.Struct({
                        heading: Schema.optionalKey(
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
                                '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                            }),
                        ),
                        horizontal_accuracy: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          )
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .annotate({
                              description:
                                '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                            }),
                        ),
                        latitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Latitude of the location in degrees' }),
                        live_period: Schema.optionalKey(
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
                                '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                            }),
                        ),
                        longitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Longitude of the location in degrees' }),
                        proximity_alert_radius: Schema.optionalKey(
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
                                '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                            }),
                        ),
                      }).annotate({
                        description:
                          'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                        jsonSchemaExternalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                        },
                      }),
                      Schema.Struct({
                        address: Schema.String.annotate({ description: 'Address of the venue' }),
                        foursquare_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: '*Optional*. Foursquare identifier of the venue, if known',
                          }),
                        ),
                        foursquare_type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                          }),
                        ),
                        google_place_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: '*Optional*. Google Places identifier of the venue',
                          }),
                        ),
                        google_place_type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                          }),
                        ),
                        latitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Latitude of the venue in degrees' }),
                        longitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Longitude of the venue in degrees' }),
                        title: Schema.String.annotate({ description: 'Name of the venue' }),
                      }).annotate({
                        description:
                          'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                        jsonSchemaExternalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                        },
                      }),
                      InputContactMessageContentSchema,
                    ]).annotate({
                      description:
                        'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                      jsonSchemaExternalDocs: {
                        url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                      },
                    }),
                  ),
                  last_name: Schema.optionalKey(
                    Schema.String.annotate({ description: "*Optional*. Contact's last name" }),
                  ),
                  phone_number: Schema.String.annotate({ description: "Contact's phone number" }),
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
                                              decode: (input) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                    text: Schema.String.annotate({
                                      description: 'Label text on the button',
                                    }),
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
                  thumb_height: Schema.optionalKey(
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
                      .annotate({ description: '*Optional*. Thumbnail height' }),
                  ),
                  thumb_url: Schema.optionalKey(
                    Schema.String.annotate({
                      description: '*Optional*. Url of the thumbnail for the result',
                    }),
                  ),
                  thumb_width: Schema.optionalKey(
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
                      .annotate({ description: '*Optional*. Thumbnail width' }),
                  ),
                  type: Schema.String.annotate({
                    description: 'Type of the result, must be *contact*',
                  }),
                  vcard: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        '*Optional*. Additional data about the contact in the form of a [vCard](https://en.wikipedia.org/wiki/VCard), 0-2048 bytes',
                    }),
                  ),
                }).annotate({
                  description:
                    'Represents a contact with a phone number. By default, this contact will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the contact.',
                  jsonSchemaExternalDocs: {
                    url: 'https://core.telegram.org/bots/api/#inlinequeryresultcontact',
                  },
                }),
                Schema.Struct({
                  game_short_name: Schema.String.annotate({
                    description: 'Short name of the game',
                  }),
                  id: Schema.String.annotate({
                    description: 'Unique identifier for this result, 1-64 bytes',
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
                                              decode: (input) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                    text: Schema.String.annotate({
                                      description: 'Label text on the button',
                                    }),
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
                  type: Schema.String.annotate({
                    description: 'Type of the result, must be *game*',
                  }),
                }).annotate({
                  description: 'Represents a [Game](https://core.telegram.org/bots/api/#games).',
                  jsonSchemaExternalDocs: {
                    url: 'https://core.telegram.org/bots/api/#inlinequeryresultgame',
                  },
                }),
                Schema.Struct({
                  caption: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        '*Optional*. Caption of the document to be sent, 0-1024 characters after entities parsing',
                    }),
                  ),
                  caption_entities: Schema.optionalKey(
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
                              .annotate({
                                description: 'Length of the entity in UTF-16 code units',
                              }),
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
                                description:
                                  'Offset in UTF-16 code units to the start of the entity',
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
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                  .annotate({
                                    description: 'Unique identifier for this user or bot',
                                  }),
                                is_bot: Schema.String.check(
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
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                jsonSchemaExternalDocs: {
                                  url: 'https://core.telegram.org/bots/api/#user',
                                },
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
                        '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
                    }),
                  ),
                  description: Schema.optionalKey(
                    Schema.String.annotate({
                      description: '*Optional*. Short description of the result',
                    }),
                  ),
                  document_url: Schema.String.annotate({ description: 'A valid URL for the file' }),
                  id: Schema.String.annotate({
                    description: 'Unique identifier for this result, 1-64 bytes',
                  }),
                  input_message_content: Schema.optionalKey(
                    Schema.Union([
                      Schema.Struct({
                        disable_web_page_preview: Schema.optionalKey(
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
                                '*Optional*. Disables link previews for links in the sent message',
                            }),
                        ),
                        entities: Schema.optionalKey(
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
                                  language: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        '*Optional*. For “pre” only, the programming language of the entity text',
                                    }),
                                  ),
                                  length: Schema.String.check(
                                    Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                  )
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
                                      description: 'Length of the entity in UTF-16 code units',
                                    }),
                                  offset: Schema.String.check(
                                    Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                  )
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
                                        'Offset in UTF-16 code units to the start of the entity',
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
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                      id: Schema.String.check(
                                        Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                      )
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
                                          description: 'Unique identifier for this user or bot',
                                        }),
                                      is_bot: Schema.String.check(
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
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                      jsonSchemaExternalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#user',
                                      },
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
                              '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                          }),
                        ),
                        message_text: Schema.String.annotate({
                          description: 'Text of the message to be sent, 1-4096 characters',
                        }),
                        parse_mode: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                          }),
                        ),
                      }).annotate({
                        description:
                          'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                        jsonSchemaExternalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                        },
                      }),
                      Schema.Struct({
                        heading: Schema.optionalKey(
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
                                '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                            }),
                        ),
                        horizontal_accuracy: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          )
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .annotate({
                              description:
                                '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                            }),
                        ),
                        latitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Latitude of the location in degrees' }),
                        live_period: Schema.optionalKey(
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
                                '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                            }),
                        ),
                        longitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Longitude of the location in degrees' }),
                        proximity_alert_radius: Schema.optionalKey(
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
                                '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                            }),
                        ),
                      }).annotate({
                        description:
                          'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                        jsonSchemaExternalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                        },
                      }),
                      Schema.Struct({
                        address: Schema.String.annotate({ description: 'Address of the venue' }),
                        foursquare_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: '*Optional*. Foursquare identifier of the venue, if known',
                          }),
                        ),
                        foursquare_type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                          }),
                        ),
                        google_place_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: '*Optional*. Google Places identifier of the venue',
                          }),
                        ),
                        google_place_type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                          }),
                        ),
                        latitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Latitude of the venue in degrees' }),
                        longitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Longitude of the venue in degrees' }),
                        title: Schema.String.annotate({ description: 'Name of the venue' }),
                      }).annotate({
                        description:
                          'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                        jsonSchemaExternalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                        },
                      }),
                      InputContactMessageContentSchema,
                    ]).annotate({
                      description:
                        'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                      jsonSchemaExternalDocs: {
                        url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                      },
                    }),
                  ),
                  mime_type: Schema.Literals(['application/pdf', 'application/zip']).annotate({
                    description:
                      'Mime type of the content of the file, either “application/pdf” or “application/zip”',
                  }),
                  parse_mode: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        '*Optional*. Mode for parsing entities in the document caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                    }),
                  ),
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
                                              decode: (input) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                    text: Schema.String.annotate({
                                      description: 'Label text on the button',
                                    }),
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
                  thumb_height: Schema.optionalKey(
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
                      .annotate({ description: '*Optional*. Thumbnail height' }),
                  ),
                  thumb_url: Schema.optionalKey(
                    Schema.String.annotate({
                      description: '*Optional*. URL of the thumbnail (jpeg only) for the file',
                    }),
                  ),
                  thumb_width: Schema.optionalKey(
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
                      .annotate({ description: '*Optional*. Thumbnail width' }),
                  ),
                  title: Schema.String.annotate({ description: 'Title for the result' }),
                  type: Schema.String.annotate({
                    description: 'Type of the result, must be *document*',
                  }),
                }).annotate({
                  description:
                    'Represents a link to a file. By default, this file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the file. Currently, only **.PDF** and **.ZIP** files can be sent using this method.',
                  jsonSchemaExternalDocs: {
                    url: 'https://core.telegram.org/bots/api/#inlinequeryresultdocument',
                  },
                }),
                Schema.Struct({
                  caption: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        '*Optional*. Caption of the GIF file to be sent, 0-1024 characters after entities parsing',
                    }),
                  ),
                  caption_entities: Schema.optionalKey(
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
                              .annotate({
                                description: 'Length of the entity in UTF-16 code units',
                              }),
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
                                description:
                                  'Offset in UTF-16 code units to the start of the entity',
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
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                  .annotate({
                                    description: 'Unique identifier for this user or bot',
                                  }),
                                is_bot: Schema.String.check(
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
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                jsonSchemaExternalDocs: {
                                  url: 'https://core.telegram.org/bots/api/#user',
                                },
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
                        '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
                    }),
                  ),
                  gif_duration: Schema.optionalKey(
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
                      .annotate({ description: '*Optional*. Duration of the GIF' }),
                  ),
                  gif_height: Schema.optionalKey(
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
                      .annotate({ description: '*Optional*. Height of the GIF' }),
                  ),
                  gif_url: Schema.String.annotate({
                    description: 'A valid URL for the GIF file. File size must not exceed 1MB',
                  }),
                  gif_width: Schema.optionalKey(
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
                      .annotate({ description: '*Optional*. Width of the GIF' }),
                  ),
                  id: Schema.String.annotate({
                    description: 'Unique identifier for this result, 1-64 bytes',
                  }),
                  input_message_content: Schema.optionalKey(
                    Schema.Union([
                      Schema.Struct({
                        disable_web_page_preview: Schema.optionalKey(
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
                                '*Optional*. Disables link previews for links in the sent message',
                            }),
                        ),
                        entities: Schema.optionalKey(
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
                                  language: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        '*Optional*. For “pre” only, the programming language of the entity text',
                                    }),
                                  ),
                                  length: Schema.String.check(
                                    Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                  )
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
                                      description: 'Length of the entity in UTF-16 code units',
                                    }),
                                  offset: Schema.String.check(
                                    Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                  )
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
                                        'Offset in UTF-16 code units to the start of the entity',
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
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                      id: Schema.String.check(
                                        Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                      )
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
                                          description: 'Unique identifier for this user or bot',
                                        }),
                                      is_bot: Schema.String.check(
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
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                      jsonSchemaExternalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#user',
                                      },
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
                              '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                          }),
                        ),
                        message_text: Schema.String.annotate({
                          description: 'Text of the message to be sent, 1-4096 characters',
                        }),
                        parse_mode: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                          }),
                        ),
                      }).annotate({
                        description:
                          'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                        jsonSchemaExternalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                        },
                      }),
                      Schema.Struct({
                        heading: Schema.optionalKey(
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
                                '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                            }),
                        ),
                        horizontal_accuracy: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          )
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .annotate({
                              description:
                                '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                            }),
                        ),
                        latitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Latitude of the location in degrees' }),
                        live_period: Schema.optionalKey(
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
                                '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                            }),
                        ),
                        longitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Longitude of the location in degrees' }),
                        proximity_alert_radius: Schema.optionalKey(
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
                                '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                            }),
                        ),
                      }).annotate({
                        description:
                          'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                        jsonSchemaExternalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                        },
                      }),
                      Schema.Struct({
                        address: Schema.String.annotate({ description: 'Address of the venue' }),
                        foursquare_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: '*Optional*. Foursquare identifier of the venue, if known',
                          }),
                        ),
                        foursquare_type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                          }),
                        ),
                        google_place_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: '*Optional*. Google Places identifier of the venue',
                          }),
                        ),
                        google_place_type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                          }),
                        ),
                        latitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Latitude of the venue in degrees' }),
                        longitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Longitude of the venue in degrees' }),
                        title: Schema.String.annotate({ description: 'Name of the venue' }),
                      }).annotate({
                        description:
                          'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                        jsonSchemaExternalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                        },
                      }),
                      InputContactMessageContentSchema,
                    ]).annotate({
                      description:
                        'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                      jsonSchemaExternalDocs: {
                        url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                      },
                    }),
                  ),
                  parse_mode: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        '*Optional*. Mode for parsing entities in the caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                    }),
                  ),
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
                                              decode: (input) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                    text: Schema.String.annotate({
                                      description: 'Label text on the button',
                                    }),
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
                  thumb_mime_type: Schema.Literals(['image/jpeg', 'image/gif', 'video/mp4'])
                    .pipe(Schema.withDecodingDefaultType(Effect.succeed('image/jpeg')))
                    .annotate({
                      description:
                        '*Optional*. MIME type of the thumbnail, must be one of “image/jpeg”, “image/gif”, or “video/mp4”. Defaults to “image/jpeg”',
                    }),
                  thumb_url: Schema.String.annotate({
                    description:
                      'URL of the static (JPEG or GIF) or animated (MPEG4) thumbnail for the result',
                  }),
                  title: Schema.optionalKey(
                    Schema.String.annotate({ description: '*Optional*. Title for the result' }),
                  ),
                  type: Schema.String.annotate({
                    description: 'Type of the result, must be *gif*',
                  }),
                }).annotate({
                  description:
                    'Represents a link to an animated GIF file. By default, this animated GIF file will be sent by the user with optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the animation.',
                  jsonSchemaExternalDocs: {
                    url: 'https://core.telegram.org/bots/api/#inlinequeryresultgif',
                  },
                }),
                Schema.Struct({
                  heading: Schema.optionalKey(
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
                          '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                      }),
                  ),
                  horizontal_accuracy: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    )
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .annotate({
                        description:
                          '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                      }),
                  ),
                  id: Schema.String.annotate({
                    description: 'Unique identifier for this result, 1-64 Bytes',
                  }),
                  input_message_content: Schema.optionalKey(
                    Schema.Union([
                      Schema.Struct({
                        disable_web_page_preview: Schema.optionalKey(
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
                                '*Optional*. Disables link previews for links in the sent message',
                            }),
                        ),
                        entities: Schema.optionalKey(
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
                                  language: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        '*Optional*. For “pre” only, the programming language of the entity text',
                                    }),
                                  ),
                                  length: Schema.String.check(
                                    Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                  )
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
                                      description: 'Length of the entity in UTF-16 code units',
                                    }),
                                  offset: Schema.String.check(
                                    Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                  )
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
                                        'Offset in UTF-16 code units to the start of the entity',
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
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                      id: Schema.String.check(
                                        Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                      )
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
                                          description: 'Unique identifier for this user or bot',
                                        }),
                                      is_bot: Schema.String.check(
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
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                      jsonSchemaExternalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#user',
                                      },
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
                              '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                          }),
                        ),
                        message_text: Schema.String.annotate({
                          description: 'Text of the message to be sent, 1-4096 characters',
                        }),
                        parse_mode: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                          }),
                        ),
                      }).annotate({
                        description:
                          'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                        jsonSchemaExternalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                        },
                      }),
                      Schema.Struct({
                        heading: Schema.optionalKey(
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
                                '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                            }),
                        ),
                        horizontal_accuracy: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          )
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .annotate({
                              description:
                                '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                            }),
                        ),
                        latitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Latitude of the location in degrees' }),
                        live_period: Schema.optionalKey(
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
                                '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                            }),
                        ),
                        longitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Longitude of the location in degrees' }),
                        proximity_alert_radius: Schema.optionalKey(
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
                                '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                            }),
                        ),
                      }).annotate({
                        description:
                          'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                        jsonSchemaExternalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                        },
                      }),
                      Schema.Struct({
                        address: Schema.String.annotate({ description: 'Address of the venue' }),
                        foursquare_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: '*Optional*. Foursquare identifier of the venue, if known',
                          }),
                        ),
                        foursquare_type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                          }),
                        ),
                        google_place_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: '*Optional*. Google Places identifier of the venue',
                          }),
                        ),
                        google_place_type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                          }),
                        ),
                        latitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Latitude of the venue in degrees' }),
                        longitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Longitude of the venue in degrees' }),
                        title: Schema.String.annotate({ description: 'Name of the venue' }),
                      }).annotate({
                        description:
                          'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                        jsonSchemaExternalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                        },
                      }),
                      InputContactMessageContentSchema,
                    ]).annotate({
                      description:
                        'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                      jsonSchemaExternalDocs: {
                        url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                      },
                    }),
                  ),
                  latitude: Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .annotate({ description: 'Location latitude in degrees' }),
                  live_period: Schema.optionalKey(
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
                          '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                      }),
                  ),
                  longitude: Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .annotate({ description: 'Location longitude in degrees' }),
                  proximity_alert_radius: Schema.optionalKey(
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
                          '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                      }),
                  ),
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
                                              decode: (input) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                    text: Schema.String.annotate({
                                      description: 'Label text on the button',
                                    }),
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
                  thumb_height: Schema.optionalKey(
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
                      .annotate({ description: '*Optional*. Thumbnail height' }),
                  ),
                  thumb_url: Schema.optionalKey(
                    Schema.String.annotate({
                      description: '*Optional*. Url of the thumbnail for the result',
                    }),
                  ),
                  thumb_width: Schema.optionalKey(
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
                      .annotate({ description: '*Optional*. Thumbnail width' }),
                  ),
                  title: Schema.String.annotate({ description: 'Location title' }),
                  type: Schema.String.annotate({
                    description: 'Type of the result, must be *location*',
                  }),
                }).annotate({
                  description:
                    'Represents a location on a map. By default, the location will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the location.',
                  jsonSchemaExternalDocs: {
                    url: 'https://core.telegram.org/bots/api/#inlinequeryresultlocation',
                  },
                }),
                Schema.Struct({
                  caption: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        '*Optional*. Caption of the MPEG-4 file to be sent, 0-1024 characters after entities parsing',
                    }),
                  ),
                  caption_entities: Schema.optionalKey(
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
                              .annotate({
                                description: 'Length of the entity in UTF-16 code units',
                              }),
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
                                description:
                                  'Offset in UTF-16 code units to the start of the entity',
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
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                  .annotate({
                                    description: 'Unique identifier for this user or bot',
                                  }),
                                is_bot: Schema.String.check(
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
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                jsonSchemaExternalDocs: {
                                  url: 'https://core.telegram.org/bots/api/#user',
                                },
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
                        '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
                    }),
                  ),
                  id: Schema.String.annotate({
                    description: 'Unique identifier for this result, 1-64 bytes',
                  }),
                  input_message_content: Schema.optionalKey(
                    Schema.Union([
                      Schema.Struct({
                        disable_web_page_preview: Schema.optionalKey(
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
                                '*Optional*. Disables link previews for links in the sent message',
                            }),
                        ),
                        entities: Schema.optionalKey(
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
                                  language: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        '*Optional*. For “pre” only, the programming language of the entity text',
                                    }),
                                  ),
                                  length: Schema.String.check(
                                    Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                  )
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
                                      description: 'Length of the entity in UTF-16 code units',
                                    }),
                                  offset: Schema.String.check(
                                    Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                  )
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
                                        'Offset in UTF-16 code units to the start of the entity',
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
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                      id: Schema.String.check(
                                        Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                      )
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
                                          description: 'Unique identifier for this user or bot',
                                        }),
                                      is_bot: Schema.String.check(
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
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                      jsonSchemaExternalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#user',
                                      },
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
                              '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                          }),
                        ),
                        message_text: Schema.String.annotate({
                          description: 'Text of the message to be sent, 1-4096 characters',
                        }),
                        parse_mode: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                          }),
                        ),
                      }).annotate({
                        description:
                          'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                        jsonSchemaExternalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                        },
                      }),
                      Schema.Struct({
                        heading: Schema.optionalKey(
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
                                '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                            }),
                        ),
                        horizontal_accuracy: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          )
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .annotate({
                              description:
                                '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                            }),
                        ),
                        latitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Latitude of the location in degrees' }),
                        live_period: Schema.optionalKey(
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
                                '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                            }),
                        ),
                        longitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Longitude of the location in degrees' }),
                        proximity_alert_radius: Schema.optionalKey(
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
                                '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                            }),
                        ),
                      }).annotate({
                        description:
                          'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                        jsonSchemaExternalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                        },
                      }),
                      Schema.Struct({
                        address: Schema.String.annotate({ description: 'Address of the venue' }),
                        foursquare_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: '*Optional*. Foursquare identifier of the venue, if known',
                          }),
                        ),
                        foursquare_type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                          }),
                        ),
                        google_place_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: '*Optional*. Google Places identifier of the venue',
                          }),
                        ),
                        google_place_type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                          }),
                        ),
                        latitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Latitude of the venue in degrees' }),
                        longitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Longitude of the venue in degrees' }),
                        title: Schema.String.annotate({ description: 'Name of the venue' }),
                      }).annotate({
                        description:
                          'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                        jsonSchemaExternalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                        },
                      }),
                      InputContactMessageContentSchema,
                    ]).annotate({
                      description:
                        'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                      jsonSchemaExternalDocs: {
                        url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                      },
                    }),
                  ),
                  mpeg4_duration: Schema.optionalKey(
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
                      .annotate({ description: '*Optional*. Video duration' }),
                  ),
                  mpeg4_height: Schema.optionalKey(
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
                      .annotate({ description: '*Optional*. Video height' }),
                  ),
                  mpeg4_url: Schema.String.annotate({
                    description: 'A valid URL for the MP4 file. File size must not exceed 1MB',
                  }),
                  mpeg4_width: Schema.optionalKey(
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
                      .annotate({ description: '*Optional*. Video width' }),
                  ),
                  parse_mode: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        '*Optional*. Mode for parsing entities in the caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                    }),
                  ),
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
                                              decode: (input) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                    text: Schema.String.annotate({
                                      description: 'Label text on the button',
                                    }),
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
                  thumb_mime_type: Schema.Literals(['image/jpeg', 'image/gif', 'video/mp4'])
                    .pipe(Schema.withDecodingDefaultType(Effect.succeed('image/jpeg')))
                    .annotate({
                      description:
                        '*Optional*. MIME type of the thumbnail, must be one of “image/jpeg”, “image/gif”, or “video/mp4”. Defaults to “image/jpeg”',
                    }),
                  thumb_url: Schema.String.annotate({
                    description:
                      'URL of the static (JPEG or GIF) or animated (MPEG4) thumbnail for the result',
                  }),
                  title: Schema.optionalKey(
                    Schema.String.annotate({ description: '*Optional*. Title for the result' }),
                  ),
                  type: Schema.String.annotate({
                    description: 'Type of the result, must be *mpeg4\\_gif*',
                  }),
                }).annotate({
                  description:
                    'Represents a link to a video animation (H.264/MPEG-4 AVC video without sound). By default, this animated MPEG-4 file will be sent by the user with optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the animation.',
                  jsonSchemaExternalDocs: {
                    url: 'https://core.telegram.org/bots/api/#inlinequeryresultmpeg4gif',
                  },
                }),
                Schema.Struct({
                  caption: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        '*Optional*. Caption of the photo to be sent, 0-1024 characters after entities parsing',
                    }),
                  ),
                  caption_entities: Schema.optionalKey(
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
                              .annotate({
                                description: 'Length of the entity in UTF-16 code units',
                              }),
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
                                description:
                                  'Offset in UTF-16 code units to the start of the entity',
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
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                  .annotate({
                                    description: 'Unique identifier for this user or bot',
                                  }),
                                is_bot: Schema.String.check(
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
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                jsonSchemaExternalDocs: {
                                  url: 'https://core.telegram.org/bots/api/#user',
                                },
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
                        '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
                    }),
                  ),
                  description: Schema.optionalKey(
                    Schema.String.annotate({
                      description: '*Optional*. Short description of the result',
                    }),
                  ),
                  id: Schema.String.annotate({
                    description: 'Unique identifier for this result, 1-64 bytes',
                  }),
                  input_message_content: Schema.optionalKey(
                    Schema.Union([
                      Schema.Struct({
                        disable_web_page_preview: Schema.optionalKey(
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
                                '*Optional*. Disables link previews for links in the sent message',
                            }),
                        ),
                        entities: Schema.optionalKey(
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
                                  language: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        '*Optional*. For “pre” only, the programming language of the entity text',
                                    }),
                                  ),
                                  length: Schema.String.check(
                                    Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                  )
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
                                      description: 'Length of the entity in UTF-16 code units',
                                    }),
                                  offset: Schema.String.check(
                                    Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                  )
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
                                        'Offset in UTF-16 code units to the start of the entity',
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
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                      id: Schema.String.check(
                                        Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                      )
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
                                          description: 'Unique identifier for this user or bot',
                                        }),
                                      is_bot: Schema.String.check(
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
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                      jsonSchemaExternalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#user',
                                      },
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
                              '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                          }),
                        ),
                        message_text: Schema.String.annotate({
                          description: 'Text of the message to be sent, 1-4096 characters',
                        }),
                        parse_mode: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                          }),
                        ),
                      }).annotate({
                        description:
                          'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                        jsonSchemaExternalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                        },
                      }),
                      Schema.Struct({
                        heading: Schema.optionalKey(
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
                                '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                            }),
                        ),
                        horizontal_accuracy: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          )
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .annotate({
                              description:
                                '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                            }),
                        ),
                        latitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Latitude of the location in degrees' }),
                        live_period: Schema.optionalKey(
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
                                '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                            }),
                        ),
                        longitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Longitude of the location in degrees' }),
                        proximity_alert_radius: Schema.optionalKey(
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
                                '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                            }),
                        ),
                      }).annotate({
                        description:
                          'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                        jsonSchemaExternalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                        },
                      }),
                      Schema.Struct({
                        address: Schema.String.annotate({ description: 'Address of the venue' }),
                        foursquare_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: '*Optional*. Foursquare identifier of the venue, if known',
                          }),
                        ),
                        foursquare_type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                          }),
                        ),
                        google_place_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: '*Optional*. Google Places identifier of the venue',
                          }),
                        ),
                        google_place_type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                          }),
                        ),
                        latitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Latitude of the venue in degrees' }),
                        longitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Longitude of the venue in degrees' }),
                        title: Schema.String.annotate({ description: 'Name of the venue' }),
                      }).annotate({
                        description:
                          'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                        jsonSchemaExternalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                        },
                      }),
                      InputContactMessageContentSchema,
                    ]).annotate({
                      description:
                        'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                      jsonSchemaExternalDocs: {
                        url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                      },
                    }),
                  ),
                  parse_mode: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        '*Optional*. Mode for parsing entities in the photo caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                    }),
                  ),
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
                      .annotate({ description: '*Optional*. Height of the photo' }),
                  ),
                  photo_url: Schema.String.annotate({
                    description:
                      'A valid URL of the photo. Photo must be in **jpeg** format. Photo size must not exceed 5MB',
                  }),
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
                      .annotate({ description: '*Optional*. Width of the photo' }),
                  ),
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
                                              decode: (input) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                    text: Schema.String.annotate({
                                      description: 'Label text on the button',
                                    }),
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
                  thumb_url: Schema.String.annotate({
                    description: 'URL of the thumbnail for the photo',
                  }),
                  title: Schema.optionalKey(
                    Schema.String.annotate({ description: '*Optional*. Title for the result' }),
                  ),
                  type: Schema.String.annotate({
                    description: 'Type of the result, must be *photo*',
                  }),
                }).annotate({
                  description:
                    'Represents a link to a photo. By default, this photo will be sent by the user with optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the photo.',
                  jsonSchemaExternalDocs: {
                    url: 'https://core.telegram.org/bots/api/#inlinequeryresultphoto',
                  },
                }),
                Schema.Struct({
                  address: Schema.String.annotate({ description: 'Address of the venue' }),
                  foursquare_id: Schema.optionalKey(
                    Schema.String.annotate({
                      description: '*Optional*. Foursquare identifier of the venue if known',
                    }),
                  ),
                  foursquare_type: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                    }),
                  ),
                  google_place_id: Schema.optionalKey(
                    Schema.String.annotate({
                      description: '*Optional*. Google Places identifier of the venue',
                    }),
                  ),
                  google_place_type: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                    }),
                  ),
                  id: Schema.String.annotate({
                    description: 'Unique identifier for this result, 1-64 Bytes',
                  }),
                  input_message_content: Schema.optionalKey(
                    Schema.Union([
                      Schema.Struct({
                        disable_web_page_preview: Schema.optionalKey(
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
                                '*Optional*. Disables link previews for links in the sent message',
                            }),
                        ),
                        entities: Schema.optionalKey(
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
                                  language: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        '*Optional*. For “pre” only, the programming language of the entity text',
                                    }),
                                  ),
                                  length: Schema.String.check(
                                    Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                  )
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
                                      description: 'Length of the entity in UTF-16 code units',
                                    }),
                                  offset: Schema.String.check(
                                    Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                  )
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
                                        'Offset in UTF-16 code units to the start of the entity',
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
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                      id: Schema.String.check(
                                        Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                      )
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
                                          description: 'Unique identifier for this user or bot',
                                        }),
                                      is_bot: Schema.String.check(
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
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                      jsonSchemaExternalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#user',
                                      },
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
                              '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                          }),
                        ),
                        message_text: Schema.String.annotate({
                          description: 'Text of the message to be sent, 1-4096 characters',
                        }),
                        parse_mode: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                          }),
                        ),
                      }).annotate({
                        description:
                          'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                        jsonSchemaExternalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                        },
                      }),
                      Schema.Struct({
                        heading: Schema.optionalKey(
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
                                '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                            }),
                        ),
                        horizontal_accuracy: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          )
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .annotate({
                              description:
                                '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                            }),
                        ),
                        latitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Latitude of the location in degrees' }),
                        live_period: Schema.optionalKey(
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
                                '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                            }),
                        ),
                        longitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Longitude of the location in degrees' }),
                        proximity_alert_radius: Schema.optionalKey(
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
                                '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                            }),
                        ),
                      }).annotate({
                        description:
                          'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                        jsonSchemaExternalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                        },
                      }),
                      Schema.Struct({
                        address: Schema.String.annotate({ description: 'Address of the venue' }),
                        foursquare_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: '*Optional*. Foursquare identifier of the venue, if known',
                          }),
                        ),
                        foursquare_type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                          }),
                        ),
                        google_place_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: '*Optional*. Google Places identifier of the venue',
                          }),
                        ),
                        google_place_type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                          }),
                        ),
                        latitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Latitude of the venue in degrees' }),
                        longitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Longitude of the venue in degrees' }),
                        title: Schema.String.annotate({ description: 'Name of the venue' }),
                      }).annotate({
                        description:
                          'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                        jsonSchemaExternalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                        },
                      }),
                      InputContactMessageContentSchema,
                    ]).annotate({
                      description:
                        'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                      jsonSchemaExternalDocs: {
                        url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                      },
                    }),
                  ),
                  latitude: Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .annotate({ description: 'Latitude of the venue location in degrees' }),
                  longitude: Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .annotate({ description: 'Longitude of the venue location in degrees' }),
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
                                              decode: (input) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                    text: Schema.String.annotate({
                                      description: 'Label text on the button',
                                    }),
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
                  thumb_height: Schema.optionalKey(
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
                      .annotate({ description: '*Optional*. Thumbnail height' }),
                  ),
                  thumb_url: Schema.optionalKey(
                    Schema.String.annotate({
                      description: '*Optional*. Url of the thumbnail for the result',
                    }),
                  ),
                  thumb_width: Schema.optionalKey(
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
                      .annotate({ description: '*Optional*. Thumbnail width' }),
                  ),
                  title: Schema.String.annotate({ description: 'Title of the venue' }),
                  type: Schema.String.annotate({
                    description: 'Type of the result, must be *venue*',
                  }),
                }).annotate({
                  description:
                    'Represents a venue. By default, the venue will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the venue.',
                  jsonSchemaExternalDocs: {
                    url: 'https://core.telegram.org/bots/api/#inlinequeryresultvenue',
                  },
                }),
                Schema.Struct({
                  caption: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        '*Optional*. Caption of the video to be sent, 0-1024 characters after entities parsing',
                    }),
                  ),
                  caption_entities: Schema.optionalKey(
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
                              .annotate({
                                description: 'Length of the entity in UTF-16 code units',
                              }),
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
                                description:
                                  'Offset in UTF-16 code units to the start of the entity',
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
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                  .annotate({
                                    description: 'Unique identifier for this user or bot',
                                  }),
                                is_bot: Schema.String.check(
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
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                jsonSchemaExternalDocs: {
                                  url: 'https://core.telegram.org/bots/api/#user',
                                },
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
                        '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
                    }),
                  ),
                  description: Schema.optionalKey(
                    Schema.String.annotate({
                      description: '*Optional*. Short description of the result',
                    }),
                  ),
                  id: Schema.String.annotate({
                    description: 'Unique identifier for this result, 1-64 bytes',
                  }),
                  input_message_content: Schema.optionalKey(
                    Schema.Union([
                      Schema.Struct({
                        disable_web_page_preview: Schema.optionalKey(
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
                                '*Optional*. Disables link previews for links in the sent message',
                            }),
                        ),
                        entities: Schema.optionalKey(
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
                                  language: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        '*Optional*. For “pre” only, the programming language of the entity text',
                                    }),
                                  ),
                                  length: Schema.String.check(
                                    Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                  )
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
                                      description: 'Length of the entity in UTF-16 code units',
                                    }),
                                  offset: Schema.String.check(
                                    Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                  )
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
                                        'Offset in UTF-16 code units to the start of the entity',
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
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                      id: Schema.String.check(
                                        Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                      )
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
                                          description: 'Unique identifier for this user or bot',
                                        }),
                                      is_bot: Schema.String.check(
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
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                      jsonSchemaExternalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#user',
                                      },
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
                              '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                          }),
                        ),
                        message_text: Schema.String.annotate({
                          description: 'Text of the message to be sent, 1-4096 characters',
                        }),
                        parse_mode: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                          }),
                        ),
                      }).annotate({
                        description:
                          'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                        jsonSchemaExternalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                        },
                      }),
                      Schema.Struct({
                        heading: Schema.optionalKey(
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
                                '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                            }),
                        ),
                        horizontal_accuracy: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          )
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .annotate({
                              description:
                                '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                            }),
                        ),
                        latitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Latitude of the location in degrees' }),
                        live_period: Schema.optionalKey(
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
                                '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                            }),
                        ),
                        longitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Longitude of the location in degrees' }),
                        proximity_alert_radius: Schema.optionalKey(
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
                                '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                            }),
                        ),
                      }).annotate({
                        description:
                          'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                        jsonSchemaExternalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                        },
                      }),
                      Schema.Struct({
                        address: Schema.String.annotate({ description: 'Address of the venue' }),
                        foursquare_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: '*Optional*. Foursquare identifier of the venue, if known',
                          }),
                        ),
                        foursquare_type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                          }),
                        ),
                        google_place_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: '*Optional*. Google Places identifier of the venue',
                          }),
                        ),
                        google_place_type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                          }),
                        ),
                        latitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Latitude of the venue in degrees' }),
                        longitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Longitude of the venue in degrees' }),
                        title: Schema.String.annotate({ description: 'Name of the venue' }),
                      }).annotate({
                        description:
                          'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                        jsonSchemaExternalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                        },
                      }),
                      InputContactMessageContentSchema,
                    ]).annotate({
                      description:
                        'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                      jsonSchemaExternalDocs: {
                        url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                      },
                    }),
                  ),
                  mime_type: Schema.String.annotate({
                    description:
                      'Mime type of the content of video url, “text/html” or “video/mp4”',
                  }),
                  parse_mode: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        '*Optional*. Mode for parsing entities in the video caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                    }),
                  ),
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
                                              decode: (input) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                    text: Schema.String.annotate({
                                      description: 'Label text on the button',
                                    }),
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
                  thumb_url: Schema.String.annotate({
                    description: 'URL of the thumbnail (jpeg only) for the video',
                  }),
                  title: Schema.String.annotate({ description: 'Title for the result' }),
                  type: Schema.String.annotate({
                    description: 'Type of the result, must be *video*',
                  }),
                  video_duration: Schema.optionalKey(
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
                      .annotate({ description: '*Optional*. Video duration in seconds' }),
                  ),
                  video_height: Schema.optionalKey(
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
                      .annotate({ description: '*Optional*. Video height' }),
                  ),
                  video_url: Schema.String.annotate({
                    description: 'A valid URL for the embedded video player or video file',
                  }),
                  video_width: Schema.optionalKey(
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
                      .annotate({ description: '*Optional*. Video width' }),
                  ),
                }).annotate({
                  description:
                    'Represents a link to a page containing an embedded video player or a video file. By default, this video file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the video.\n\nIf an InlineQueryResultVideo message contains an embedded video (e.g., YouTube), you **must** replace its content using *input\\_message\\_content*.',
                  jsonSchemaExternalDocs: {
                    url: 'https://core.telegram.org/bots/api/#inlinequeryresultvideo',
                  },
                }),
                Schema.Struct({
                  caption: Schema.optionalKey(
                    Schema.String.annotate({
                      description: '*Optional*. Caption, 0-1024 characters after entities parsing',
                    }),
                  ),
                  caption_entities: Schema.optionalKey(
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
                              .annotate({
                                description: 'Length of the entity in UTF-16 code units',
                              }),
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
                                description:
                                  'Offset in UTF-16 code units to the start of the entity',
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
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                  .annotate({
                                    description: 'Unique identifier for this user or bot',
                                  }),
                                is_bot: Schema.String.check(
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
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                jsonSchemaExternalDocs: {
                                  url: 'https://core.telegram.org/bots/api/#user',
                                },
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
                        '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
                    }),
                  ),
                  id: Schema.String.annotate({
                    description: 'Unique identifier for this result, 1-64 bytes',
                  }),
                  input_message_content: Schema.optionalKey(
                    Schema.Union([
                      Schema.Struct({
                        disable_web_page_preview: Schema.optionalKey(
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
                                '*Optional*. Disables link previews for links in the sent message',
                            }),
                        ),
                        entities: Schema.optionalKey(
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
                                  language: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        '*Optional*. For “pre” only, the programming language of the entity text',
                                    }),
                                  ),
                                  length: Schema.String.check(
                                    Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                  )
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
                                      description: 'Length of the entity in UTF-16 code units',
                                    }),
                                  offset: Schema.String.check(
                                    Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                  )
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
                                        'Offset in UTF-16 code units to the start of the entity',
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
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                      id: Schema.String.check(
                                        Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
                                      )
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
                                          description: 'Unique identifier for this user or bot',
                                        }),
                                      is_bot: Schema.String.check(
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
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                      jsonSchemaExternalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#user',
                                      },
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
                              '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                          }),
                        ),
                        message_text: Schema.String.annotate({
                          description: 'Text of the message to be sent, 1-4096 characters',
                        }),
                        parse_mode: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                          }),
                        ),
                      }).annotate({
                        description:
                          'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                        jsonSchemaExternalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                        },
                      }),
                      Schema.Struct({
                        heading: Schema.optionalKey(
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
                                '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                            }),
                        ),
                        horizontal_accuracy: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          )
                            .pipe(
                              Schema.decodeTo(
                                Schema.Finite,
                                SchemaTransformation.transform({
                                  decode: (input) => Number(input),
                                  encode: (output) => String(output),
                                }),
                              ),
                            )
                            .annotate({
                              description:
                                '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                            }),
                        ),
                        latitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Latitude of the location in degrees' }),
                        live_period: Schema.optionalKey(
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
                                '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                            }),
                        ),
                        longitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Longitude of the location in degrees' }),
                        proximity_alert_radius: Schema.optionalKey(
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
                                '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                            }),
                        ),
                      }).annotate({
                        description:
                          'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                        jsonSchemaExternalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                        },
                      }),
                      Schema.Struct({
                        address: Schema.String.annotate({ description: 'Address of the venue' }),
                        foursquare_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: '*Optional*. Foursquare identifier of the venue, if known',
                          }),
                        ),
                        foursquare_type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                          }),
                        ),
                        google_place_id: Schema.optionalKey(
                          Schema.String.annotate({
                            description: '*Optional*. Google Places identifier of the venue',
                          }),
                        ),
                        google_place_type: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                          }),
                        ),
                        latitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Latitude of the venue in degrees' }),
                        longitude: Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ description: 'Longitude of the venue in degrees' }),
                        title: Schema.String.annotate({ description: 'Name of the venue' }),
                      }).annotate({
                        description:
                          'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                        jsonSchemaExternalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                        },
                      }),
                      InputContactMessageContentSchema,
                    ]).annotate({
                      description:
                        'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                      jsonSchemaExternalDocs: {
                        url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                      },
                    }),
                  ),
                  parse_mode: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        '*Optional*. Mode for parsing entities in the voice message caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                    }),
                  ),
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
                                              decode: (input) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                    text: Schema.String.annotate({
                                      description: 'Label text on the button',
                                    }),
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
                  title: Schema.String.annotate({ description: 'Recording title' }),
                  type: Schema.String.annotate({
                    description: 'Type of the result, must be *voice*',
                  }),
                  voice_duration: Schema.optionalKey(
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
                      .annotate({ description: '*Optional*. Recording duration in seconds' }),
                  ),
                  voice_url: Schema.String.annotate({
                    description: 'A valid URL for the voice recording',
                  }),
                }).annotate({
                  description:
                    'Represents a link to a voice recording in an .OGG container encoded with OPUS. By default, this voice recording will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the the voice message.',
                  jsonSchemaExternalDocs: {
                    url: 'https://core.telegram.org/bots/api/#inlinequeryresultvoice',
                  },
                }),
              ]).annotate({
                description:
                  'This object represents one result of an inline query. Telegram clients currently support results of the following 20 types:',
                jsonSchemaExternalDocs: {
                  url: 'https://core.telegram.org/bots/api/#inlinequeryresult',
                },
              }),
            ),
          ),
        ).annotate({ description: 'A JSON-serialized array of results for the inline query' }),
        switch_pm_parameter: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "[Deep-linking](/bots#deep-linking) parameter for the /start message sent to the bot when user presses the switch button. 1-64 characters, only `A-Z`, `a-z`, `0-9`, `_` and `-` are allowed.  \n\n*Example:* An inline bot that sends YouTube videos can ask the user to connect the bot to their YouTube account to adapt search results accordingly. To do this, it displays a 'Connect your YouTube account' button above the results, or even before showing any. The user presses the button, switches to a private chat with the bot and, in doing so, passes a start parameter that instructs the bot to return an oauth link. Once done, the bot can offer a [*switch\\_inline*](https://core.telegram.org/bots/api/#inlinekeyboardmarkup) button so that the user can easily return to the chat where they wanted to use the bot's inline capabilities.",
          }),
        ),
        switch_pm_text: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'If passed, clients will display a button with specified text that switches the user to a private chat with the bot and sends the bot a start message with the parameter *switch\\_pm\\_parameter*',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

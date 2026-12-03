import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { ErrorSchema, InputFileSchema, MessageSchema } from '../components'

export const sendMediaGroupHandler = new Hono().post(
  '/sendMediaGroup',
  describeRoute({
    description:
      'Use this method to send a group of photos, videos, documents or audios as an album. Documents and audio files can be only grouped in an album with messages of the same type. On success, an array of [Messages](https://core.telegram.org/bots/api/#message) that were sent is returned.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#sendmediagroup' },
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  ok: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
                  result: Schema.Array(MessageSchema),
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
                'Sends messages [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
            }),
        ),
        media: Schema.Unknown.pipe(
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
                  caption: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        '*Optional*. Caption of the audio to be sent, 0-1024 characters after entities parsing',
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
                  duration: Schema.optionalKey(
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
                      .annotate({ description: '*Optional*. Duration of the audio in seconds' }),
                  ),
                  media: Schema.String.annotate({
                    description:
                      'File to send. Pass a file\\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\\_attach\\_name>” to upload a new one using multipart/form-data under <file\\_attach\\_name> name. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
                  }),
                  parse_mode: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        '*Optional*. Mode for parsing entities in the audio caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                    }),
                  ),
                  performer: Schema.optionalKey(
                    Schema.String.annotate({ description: '*Optional*. Performer of the audio' }),
                  ),
                  thumb: Schema.optionalKey(
                    Schema.Union([InputFileSchema, Schema.String]).annotate({
                      description:
                        "*Optional*. Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can be only uploaded as a new file, so you can pass “attach://<file\\_attach\\_name>” if the thumbnail was uploaded using multipart/form-data under <file\\_attach\\_name>. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)",
                    }),
                  ),
                  title: Schema.optionalKey(
                    Schema.String.annotate({ description: '*Optional*. Title of the audio' }),
                  ),
                  type: Schema.String.annotate({
                    description: 'Type of the result, must be *audio*',
                  }),
                }).annotate({
                  description: 'Represents an audio file to be treated as music to be sent.',
                  jsonSchemaExternalDocs: {
                    url: 'https://core.telegram.org/bots/api/#inputmediaaudio',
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
                  disable_content_type_detection: Schema.optionalKey(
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
                          '*Optional*. Disables automatic server-side content type detection for files uploaded using multipart/form-data. Always true, if the document is sent as part of an album.',
                      }),
                  ),
                  media: Schema.String.annotate({
                    description:
                      'File to send. Pass a file\\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\\_attach\\_name>” to upload a new one using multipart/form-data under <file\\_attach\\_name> name. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
                  }),
                  parse_mode: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        '*Optional*. Mode for parsing entities in the document caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                    }),
                  ),
                  thumb: Schema.optionalKey(
                    Schema.Union([InputFileSchema, Schema.String]).annotate({
                      description:
                        "*Optional*. Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can be only uploaded as a new file, so you can pass “attach://<file\\_attach\\_name>” if the thumbnail was uploaded using multipart/form-data under <file\\_attach\\_name>. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)",
                    }),
                  ),
                  type: Schema.String.annotate({
                    description: 'Type of the result, must be *document*',
                  }),
                }).annotate({
                  description: 'Represents a general file to be sent.',
                  jsonSchemaExternalDocs: {
                    url: 'https://core.telegram.org/bots/api/#inputmediadocument',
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
                  media: Schema.String.annotate({
                    description:
                      'File to send. Pass a file\\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\\_attach\\_name>” to upload a new one using multipart/form-data under <file\\_attach\\_name> name. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
                  }),
                  parse_mode: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        '*Optional*. Mode for parsing entities in the photo caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                    }),
                  ),
                  type: Schema.String.annotate({
                    description: 'Type of the result, must be *photo*',
                  }),
                }).annotate({
                  description: 'Represents a photo to be sent.',
                  jsonSchemaExternalDocs: {
                    url: 'https://core.telegram.org/bots/api/#inputmediaphoto',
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
                  duration: Schema.optionalKey(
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
                  height: Schema.optionalKey(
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
                  media: Schema.String.annotate({
                    description:
                      'File to send. Pass a file\\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\\_attach\\_name>” to upload a new one using multipart/form-data under <file\\_attach\\_name> name. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
                  }),
                  parse_mode: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        '*Optional*. Mode for parsing entities in the video caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                    }),
                  ),
                  supports_streaming: Schema.optionalKey(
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
                          '*Optional*. Pass *True*, if the uploaded video is suitable for streaming',
                      }),
                  ),
                  thumb: Schema.optionalKey(
                    Schema.Union([InputFileSchema, Schema.String]).annotate({
                      description:
                        "*Optional*. Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can be only uploaded as a new file, so you can pass “attach://<file\\_attach\\_name>” if the thumbnail was uploaded using multipart/form-data under <file\\_attach\\_name>. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)",
                    }),
                  ),
                  type: Schema.String.annotate({
                    description: 'Type of the result, must be *video*',
                  }),
                  width: Schema.optionalKey(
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
                  description: 'Represents a video to be sent.',
                  jsonSchemaExternalDocs: {
                    url: 'https://core.telegram.org/bots/api/#inputmediavideo',
                  },
                }),
              ]),
            ),
          ),
        ).annotate({
          description:
            'A JSON-serialized array describing messages to be sent, must include 2-10 items',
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
            .annotate({ description: 'If the messages are a reply, ID of the original message' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

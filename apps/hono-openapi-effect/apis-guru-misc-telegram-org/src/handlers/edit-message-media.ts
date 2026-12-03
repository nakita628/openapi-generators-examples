import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { CallbackGameSchema, ErrorSchema, InputFileSchema, MessageSchema } from '../components'

export const editMessageMediaHandler = new Hono().post(
  '/editMessageMedia',
  describeRoute({
    description:
      "Use this method to edit animation, audio, document, photo, or video messages. If a message is part of a message album, then it can be edited only to an audio for audio albums, only to a document for document albums and to a photo or a video otherwise. When an inline message is edited, a new file can't be uploaded. Use a previously uploaded file via its file\\_id or specify a URL. On success, if the edited message was sent by the bot, the edited [Message](https://core.telegram.org/bots/api/#message) is returned, otherwise *True* is returned.",
    externalDocs: { url: 'https://core.telegram.org/bots/api/#editmessagemedia' },
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  ok: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
                  result: Schema.Union([
                    MessageSchema,
                    Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
                  ]),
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
        chat_id: Schema.optionalKey(
          Schema.Union([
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
              'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
          }),
        ),
        inline_message_id: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Required if *chat\\_id* and *message\\_id* are not specified. Identifier of the inline message',
          }),
        ),
        media: Schema.Union([
          Schema.Struct({
            caption: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  '*Optional*. Caption of the animation to be sent, 0-1024 characters after entities parsing',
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
                .annotate({ description: '*Optional*. Animation duration' }),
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
                .annotate({ description: '*Optional*. Animation height' }),
            ),
            media: Schema.String.annotate({
              description:
                'File to send. Pass a file\\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\\_attach\\_name>” to upload a new one using multipart/form-data under <file\\_attach\\_name> name. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
            }),
            parse_mode: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  '*Optional*. Mode for parsing entities in the animation caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
              }),
            ),
            thumb: Schema.optionalKey(
              Schema.Union([InputFileSchema, Schema.String]).annotate({
                description:
                  "*Optional*. Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can be only uploaded as a new file, so you can pass “attach://<file\\_attach\\_name>” if the thumbnail was uploaded using multipart/form-data under <file\\_attach\\_name>. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)",
              }),
            ),
            type: Schema.String.annotate({
              description: 'Type of the result, must be *animation*',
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
                .annotate({ description: '*Optional*. Animation width' }),
            ),
          }).annotate({
            description:
              'Represents an animation file (GIF or H.264/MPEG-4 AVC video without sound) to be sent.',
            jsonSchemaExternalDocs: {
              url: 'https://core.telegram.org/bots/api/#inputmediaanimation',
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
            type: Schema.String.annotate({ description: 'Type of the result, must be *document*' }),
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
            type: Schema.String.annotate({ description: 'Type of the result, must be *audio*' }),
          }).annotate({
            description: 'Represents an audio file to be treated as music to be sent.',
            jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#inputmediaaudio' },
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
            type: Schema.String.annotate({ description: 'Type of the result, must be *photo*' }),
          }).annotate({
            description: 'Represents a photo to be sent.',
            jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#inputmediaphoto' },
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
            type: Schema.String.annotate({ description: 'Type of the result, must be *video*' }),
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
            jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#inputmediavideo' },
          }),
        ]).annotate({
          description:
            'This object represents the content of a media message to be sent. It should be one of',
          jsonSchemaExternalDocs: { url: 'https://core.telegram.org/bots/api/#inputmedia' },
        }),
        message_id: Schema.optionalKey(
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
                'Required if *inline\\_message\\_id* is not specified. Identifier of the message to edit',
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
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      'inline_message_id?': type('string').describe(
        'Required if *chat\\_id* and *message\\_id* are not specified. Identifier of the inline message',
      ),
      media: type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type({
              'caption?': type('string').describe(
                '*Optional*. Caption of the animation to be sent, 0-1024 characters after entities parsing',
              ),
              'caption_entities?': type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type({
                      'language?': type('string').describe(
                        '*Optional*. For “pre” only, the programming language of the entity text',
                      ),
                      length: type('string')
                        .pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        })
                        .describe('Length of the entity in UTF-16 code units'),
                      offset: type('string')
                        .pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        })
                        .describe('Offset in UTF-16 code units to the start of the entity'),
                      type: type(
                        "'mention' | 'hashtag' | 'cashtag' | 'bot_command' | 'url' | 'email' | 'phone_number' | 'bold' | 'italic' | 'underline' | 'strikethrough' | 'code' | 'pre' | 'text_link' | 'text_mention'",
                      ).describe(
                        'Type of the entity. Can be “mention” (`@username`), “hashtag” (`#hashtag`), “cashtag” (`$USD`), “bot\\_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone\\_number” (`+1-212-555-0123`), “bold” (**bold text**), “italic” (*italic text*), “underline” (underlined text), “strikethrough” (strikethrough text), “code” (monowidth string), “pre” (monowidth block), “text\\_link” (for clickable text URLs), “text\\_mention” (for users [without usernames](https://telegram.org/blog/edit#new-mentions))',
                      ),
                      'url?': type('string').describe(
                        '*Optional*. For “text\\_link” only, url that will be opened after user taps on the text',
                      ),
                      'user?': type({
                        'can_join_groups?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        )
                          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                          .describe(
                            '*Optional*. True, if the bot can be invited to groups. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
                          ),
                        'can_read_all_group_messages?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        )
                          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                          .describe(
                            '*Optional*. True, if [privacy mode](https://core.telegram.org/bots#privacy-mode) is disabled for the bot. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
                          ),
                        first_name: type('string').describe("User's or bot's first name"),
                        id: type('string')
                          .pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          })
                          .describe('Unique identifier for this user or bot'),
                        is_bot: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                          .describe('True, if this user is a bot'),
                        'language_code?': type('string').describe(
                          "*Optional*. [IETF language tag](https://en.wikipedia.org/wiki/IETF_language_tag) of the user's language",
                        ),
                        'last_name?': type('string').describe(
                          "*Optional*. User's or bot's last name",
                        ),
                        'supports_inline_queries?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        )
                          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                          .describe(
                            '*Optional*. True, if the bot supports inline queries. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
                          ),
                        'username?': type('string').describe(
                          "*Optional*. User's or bot's username",
                        ),
                      }).describe('This object represents a Telegram user or bot.'),
                    }).describe(
                      'This object represents one special entity in a text message. For example, hashtags, usernames, URLs, etc.',
                    ),
                  ).array(),
                )
                .describe(
                  '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
                ),
              'duration?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('*Optional*. Animation duration'),
              'height?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('*Optional*. Animation height'),
              media: type('string').describe(
                'File to send. Pass a file\\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\\_attach\\_name>” to upload a new one using multipart/form-data under <file\\_attach\\_name> name. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
              ),
              'parse_mode?': type('string').describe(
                '*Optional*. Mode for parsing entities in the animation caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
              ),
              'thumb?': type(InputFileSchema)
                .or('string')
                .describe(
                  "*Optional*. Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can be only uploaded as a new file, so you can pass “attach://<file\\_attach\\_name>” if the thumbnail was uploaded using multipart/form-data under <file\\_attach\\_name>. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)",
                ),
              type: type('string').describe('Type of the result, must be *animation*'),
              'width?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('*Optional*. Animation width'),
            }).describe(
              'Represents an animation file (GIF or H.264/MPEG-4 AVC video without sound) to be sent.',
            ),
            type({
              'caption?': type('string').describe(
                '*Optional*. Caption of the document to be sent, 0-1024 characters after entities parsing',
              ),
              'caption_entities?': type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type({
                      'language?': type('string').describe(
                        '*Optional*. For “pre” only, the programming language of the entity text',
                      ),
                      length: type('string')
                        .pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        })
                        .describe('Length of the entity in UTF-16 code units'),
                      offset: type('string')
                        .pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        })
                        .describe('Offset in UTF-16 code units to the start of the entity'),
                      type: type(
                        "'mention' | 'hashtag' | 'cashtag' | 'bot_command' | 'url' | 'email' | 'phone_number' | 'bold' | 'italic' | 'underline' | 'strikethrough' | 'code' | 'pre' | 'text_link' | 'text_mention'",
                      ).describe(
                        'Type of the entity. Can be “mention” (`@username`), “hashtag” (`#hashtag`), “cashtag” (`$USD`), “bot\\_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone\\_number” (`+1-212-555-0123`), “bold” (**bold text**), “italic” (*italic text*), “underline” (underlined text), “strikethrough” (strikethrough text), “code” (monowidth string), “pre” (monowidth block), “text\\_link” (for clickable text URLs), “text\\_mention” (for users [without usernames](https://telegram.org/blog/edit#new-mentions))',
                      ),
                      'url?': type('string').describe(
                        '*Optional*. For “text\\_link” only, url that will be opened after user taps on the text',
                      ),
                      'user?': type({
                        'can_join_groups?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        )
                          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                          .describe(
                            '*Optional*. True, if the bot can be invited to groups. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
                          ),
                        'can_read_all_group_messages?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        )
                          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                          .describe(
                            '*Optional*. True, if [privacy mode](https://core.telegram.org/bots#privacy-mode) is disabled for the bot. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
                          ),
                        first_name: type('string').describe("User's or bot's first name"),
                        id: type('string')
                          .pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          })
                          .describe('Unique identifier for this user or bot'),
                        is_bot: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                          .describe('True, if this user is a bot'),
                        'language_code?': type('string').describe(
                          "*Optional*. [IETF language tag](https://en.wikipedia.org/wiki/IETF_language_tag) of the user's language",
                        ),
                        'last_name?': type('string').describe(
                          "*Optional*. User's or bot's last name",
                        ),
                        'supports_inline_queries?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        )
                          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                          .describe(
                            '*Optional*. True, if the bot supports inline queries. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
                          ),
                        'username?': type('string').describe(
                          "*Optional*. User's or bot's username",
                        ),
                      }).describe('This object represents a Telegram user or bot.'),
                    }).describe(
                      'This object represents one special entity in a text message. For example, hashtags, usernames, URLs, etc.',
                    ),
                  ).array(),
                )
                .describe(
                  '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
                ),
              'disable_content_type_detection?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  '*Optional*. Disables automatic server-side content type detection for files uploaded using multipart/form-data. Always true, if the document is sent as part of an album.',
                ),
              media: type('string').describe(
                'File to send. Pass a file\\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\\_attach\\_name>” to upload a new one using multipart/form-data under <file\\_attach\\_name> name. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
              ),
              'parse_mode?': type('string').describe(
                '*Optional*. Mode for parsing entities in the document caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
              ),
              'thumb?': type(InputFileSchema)
                .or('string')
                .describe(
                  "*Optional*. Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can be only uploaded as a new file, so you can pass “attach://<file\\_attach\\_name>” if the thumbnail was uploaded using multipart/form-data under <file\\_attach\\_name>. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)",
                ),
              type: type('string').describe('Type of the result, must be *document*'),
            }).describe('Represents a general file to be sent.'),
            type({
              'caption?': type('string').describe(
                '*Optional*. Caption of the audio to be sent, 0-1024 characters after entities parsing',
              ),
              'caption_entities?': type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type({
                      'language?': type('string').describe(
                        '*Optional*. For “pre” only, the programming language of the entity text',
                      ),
                      length: type('string')
                        .pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        })
                        .describe('Length of the entity in UTF-16 code units'),
                      offset: type('string')
                        .pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        })
                        .describe('Offset in UTF-16 code units to the start of the entity'),
                      type: type(
                        "'mention' | 'hashtag' | 'cashtag' | 'bot_command' | 'url' | 'email' | 'phone_number' | 'bold' | 'italic' | 'underline' | 'strikethrough' | 'code' | 'pre' | 'text_link' | 'text_mention'",
                      ).describe(
                        'Type of the entity. Can be “mention” (`@username`), “hashtag” (`#hashtag`), “cashtag” (`$USD`), “bot\\_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone\\_number” (`+1-212-555-0123`), “bold” (**bold text**), “italic” (*italic text*), “underline” (underlined text), “strikethrough” (strikethrough text), “code” (monowidth string), “pre” (monowidth block), “text\\_link” (for clickable text URLs), “text\\_mention” (for users [without usernames](https://telegram.org/blog/edit#new-mentions))',
                      ),
                      'url?': type('string').describe(
                        '*Optional*. For “text\\_link” only, url that will be opened after user taps on the text',
                      ),
                      'user?': type({
                        'can_join_groups?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        )
                          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                          .describe(
                            '*Optional*. True, if the bot can be invited to groups. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
                          ),
                        'can_read_all_group_messages?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        )
                          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                          .describe(
                            '*Optional*. True, if [privacy mode](https://core.telegram.org/bots#privacy-mode) is disabled for the bot. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
                          ),
                        first_name: type('string').describe("User's or bot's first name"),
                        id: type('string')
                          .pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          })
                          .describe('Unique identifier for this user or bot'),
                        is_bot: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                          .describe('True, if this user is a bot'),
                        'language_code?': type('string').describe(
                          "*Optional*. [IETF language tag](https://en.wikipedia.org/wiki/IETF_language_tag) of the user's language",
                        ),
                        'last_name?': type('string').describe(
                          "*Optional*. User's or bot's last name",
                        ),
                        'supports_inline_queries?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        )
                          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                          .describe(
                            '*Optional*. True, if the bot supports inline queries. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
                          ),
                        'username?': type('string').describe(
                          "*Optional*. User's or bot's username",
                        ),
                      }).describe('This object represents a Telegram user or bot.'),
                    }).describe(
                      'This object represents one special entity in a text message. For example, hashtags, usernames, URLs, etc.',
                    ),
                  ).array(),
                )
                .describe(
                  '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
                ),
              'duration?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('*Optional*. Duration of the audio in seconds'),
              media: type('string').describe(
                'File to send. Pass a file\\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\\_attach\\_name>” to upload a new one using multipart/form-data under <file\\_attach\\_name> name. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
              ),
              'parse_mode?': type('string').describe(
                '*Optional*. Mode for parsing entities in the audio caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
              ),
              'performer?': type('string').describe('*Optional*. Performer of the audio'),
              'thumb?': type(InputFileSchema)
                .or('string')
                .describe(
                  "*Optional*. Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can be only uploaded as a new file, so you can pass “attach://<file\\_attach\\_name>” if the thumbnail was uploaded using multipart/form-data under <file\\_attach\\_name>. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)",
                ),
              'title?': type('string').describe('*Optional*. Title of the audio'),
              type: type('string').describe('Type of the result, must be *audio*'),
            }).describe('Represents an audio file to be treated as music to be sent.'),
            type({
              'caption?': type('string').describe(
                '*Optional*. Caption of the photo to be sent, 0-1024 characters after entities parsing',
              ),
              'caption_entities?': type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type({
                      'language?': type('string').describe(
                        '*Optional*. For “pre” only, the programming language of the entity text',
                      ),
                      length: type('string')
                        .pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        })
                        .describe('Length of the entity in UTF-16 code units'),
                      offset: type('string')
                        .pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        })
                        .describe('Offset in UTF-16 code units to the start of the entity'),
                      type: type(
                        "'mention' | 'hashtag' | 'cashtag' | 'bot_command' | 'url' | 'email' | 'phone_number' | 'bold' | 'italic' | 'underline' | 'strikethrough' | 'code' | 'pre' | 'text_link' | 'text_mention'",
                      ).describe(
                        'Type of the entity. Can be “mention” (`@username`), “hashtag” (`#hashtag`), “cashtag” (`$USD`), “bot\\_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone\\_number” (`+1-212-555-0123`), “bold” (**bold text**), “italic” (*italic text*), “underline” (underlined text), “strikethrough” (strikethrough text), “code” (monowidth string), “pre” (monowidth block), “text\\_link” (for clickable text URLs), “text\\_mention” (for users [without usernames](https://telegram.org/blog/edit#new-mentions))',
                      ),
                      'url?': type('string').describe(
                        '*Optional*. For “text\\_link” only, url that will be opened after user taps on the text',
                      ),
                      'user?': type({
                        'can_join_groups?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        )
                          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                          .describe(
                            '*Optional*. True, if the bot can be invited to groups. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
                          ),
                        'can_read_all_group_messages?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        )
                          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                          .describe(
                            '*Optional*. True, if [privacy mode](https://core.telegram.org/bots#privacy-mode) is disabled for the bot. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
                          ),
                        first_name: type('string').describe("User's or bot's first name"),
                        id: type('string')
                          .pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          })
                          .describe('Unique identifier for this user or bot'),
                        is_bot: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                          .describe('True, if this user is a bot'),
                        'language_code?': type('string').describe(
                          "*Optional*. [IETF language tag](https://en.wikipedia.org/wiki/IETF_language_tag) of the user's language",
                        ),
                        'last_name?': type('string').describe(
                          "*Optional*. User's or bot's last name",
                        ),
                        'supports_inline_queries?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        )
                          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                          .describe(
                            '*Optional*. True, if the bot supports inline queries. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
                          ),
                        'username?': type('string').describe(
                          "*Optional*. User's or bot's username",
                        ),
                      }).describe('This object represents a Telegram user or bot.'),
                    }).describe(
                      'This object represents one special entity in a text message. For example, hashtags, usernames, URLs, etc.',
                    ),
                  ).array(),
                )
                .describe(
                  '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
                ),
              media: type('string').describe(
                'File to send. Pass a file\\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\\_attach\\_name>” to upload a new one using multipart/form-data under <file\\_attach\\_name> name. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
              ),
              'parse_mode?': type('string').describe(
                '*Optional*. Mode for parsing entities in the photo caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
              ),
              type: type('string').describe('Type of the result, must be *photo*'),
            }).describe('Represents a photo to be sent.'),
            type({
              'caption?': type('string').describe(
                '*Optional*. Caption of the video to be sent, 0-1024 characters after entities parsing',
              ),
              'caption_entities?': type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type({
                      'language?': type('string').describe(
                        '*Optional*. For “pre” only, the programming language of the entity text',
                      ),
                      length: type('string')
                        .pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        })
                        .describe('Length of the entity in UTF-16 code units'),
                      offset: type('string')
                        .pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        })
                        .describe('Offset in UTF-16 code units to the start of the entity'),
                      type: type(
                        "'mention' | 'hashtag' | 'cashtag' | 'bot_command' | 'url' | 'email' | 'phone_number' | 'bold' | 'italic' | 'underline' | 'strikethrough' | 'code' | 'pre' | 'text_link' | 'text_mention'",
                      ).describe(
                        'Type of the entity. Can be “mention” (`@username`), “hashtag” (`#hashtag`), “cashtag” (`$USD`), “bot\\_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone\\_number” (`+1-212-555-0123`), “bold” (**bold text**), “italic” (*italic text*), “underline” (underlined text), “strikethrough” (strikethrough text), “code” (monowidth string), “pre” (monowidth block), “text\\_link” (for clickable text URLs), “text\\_mention” (for users [without usernames](https://telegram.org/blog/edit#new-mentions))',
                      ),
                      'url?': type('string').describe(
                        '*Optional*. For “text\\_link” only, url that will be opened after user taps on the text',
                      ),
                      'user?': type({
                        'can_join_groups?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        )
                          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                          .describe(
                            '*Optional*. True, if the bot can be invited to groups. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
                          ),
                        'can_read_all_group_messages?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        )
                          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                          .describe(
                            '*Optional*. True, if [privacy mode](https://core.telegram.org/bots#privacy-mode) is disabled for the bot. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
                          ),
                        first_name: type('string').describe("User's or bot's first name"),
                        id: type('string')
                          .pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          })
                          .describe('Unique identifier for this user or bot'),
                        is_bot: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                          .describe('True, if this user is a bot'),
                        'language_code?': type('string').describe(
                          "*Optional*. [IETF language tag](https://en.wikipedia.org/wiki/IETF_language_tag) of the user's language",
                        ),
                        'last_name?': type('string').describe(
                          "*Optional*. User's or bot's last name",
                        ),
                        'supports_inline_queries?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        )
                          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                          .describe(
                            '*Optional*. True, if the bot supports inline queries. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
                          ),
                        'username?': type('string').describe(
                          "*Optional*. User's or bot's username",
                        ),
                      }).describe('This object represents a Telegram user or bot.'),
                    }).describe(
                      'This object represents one special entity in a text message. For example, hashtags, usernames, URLs, etc.',
                    ),
                  ).array(),
                )
                .describe(
                  '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
                ),
              'duration?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('*Optional*. Video duration'),
              'height?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('*Optional*. Video height'),
              media: type('string').describe(
                'File to send. Pass a file\\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\\_attach\\_name>” to upload a new one using multipart/form-data under <file\\_attach\\_name> name. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
              ),
              'parse_mode?': type('string').describe(
                '*Optional*. Mode for parsing entities in the video caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
              ),
              'supports_streaming?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  '*Optional*. Pass *True*, if the uploaded video is suitable for streaming',
                ),
              'thumb?': type(InputFileSchema)
                .or('string')
                .describe(
                  "*Optional*. Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can be only uploaded as a new file, so you can pass “attach://<file\\_attach\\_name>” if the thumbnail was uploaded using multipart/form-data under <file\\_attach\\_name>. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)",
                ),
              type: type('string').describe('Type of the result, must be *video*'),
              'width?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('*Optional*. Video width'),
            }).describe('Represents a video to be sent.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'This object represents the content of a media message to be sent. It should be one of',
        ),
      'message_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          'Required if *inline\\_message\\_id* is not specified. Identifier of the message to edit',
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

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
            schema: resolver(type({ ok: 'boolean', result: type(MessageSchema).array() })),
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
      'allow_sending_without_reply?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      )
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Pass *True*, if the message should be sent even if the specified replied-to message is not found',
        ),
      chat_id: type('unknown')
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
          'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        ),
      'disable_notification?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Sends messages [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
        ),
      media: type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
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
                              const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                ? Number(data)
                                : Number.NaN
                              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                            })
                            .describe('Length of the entity in UTF-16 code units'),
                          offset: type('string')
                            .pipe((data, ctx) => {
                              const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                ? Number(data)
                                : Number.NaN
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
                              const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                ? Number(data)
                                : Number.NaN
                              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                            })
                            .describe('Length of the entity in UTF-16 code units'),
                          offset: type('string')
                            .pipe((data, ctx) => {
                              const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                ? Number(data)
                                : Number.NaN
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
                              const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                ? Number(data)
                                : Number.NaN
                              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                            })
                            .describe('Length of the entity in UTF-16 code units'),
                          offset: type('string')
                            .pipe((data, ctx) => {
                              const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                ? Number(data)
                                : Number.NaN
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
                              const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                ? Number(data)
                                : Number.NaN
                              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                            })
                            .describe('Length of the entity in UTF-16 code units'),
                          offset: type('string')
                            .pipe((data, ctx) => {
                              const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                ? Number(data)
                                : Number.NaN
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
            }),
          ).array(),
        )
        .describe(
          'A JSON-serialized array describing messages to be sent, must include 2-10 items',
        ),
      'reply_to_message_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('If the messages are a reply, ID of the original message'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

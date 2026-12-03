import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.object({ ok: v.optional(v.boolean(), true), result: v.array(MessageSchema) }),
            ),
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
    v.object({
      allow_sending_without_reply: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description(
            'Pass *True*, if the message should be sent even if the specified replied-to message is not found',
          ),
        ),
      ),
      chat_id: v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.string(),
        ]),
        v.description(
          'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        ),
      ),
      disable_notification: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description(
            'Sends messages [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
          ),
        ),
      ),
      media: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.union([
              v.pipe(
                v.object({
                  caption: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        '*Optional*. Caption of the audio to be sent, 0-1024 characters after entities parsing',
                      ),
                    ),
                  ),
                  caption_entities: v.optional(
                    v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.object({
                              language: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. For “pre” only, the programming language of the entity text',
                                  ),
                                ),
                              ),
                              length: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({ type: 'integer' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.safeInteger(),
                                ),
                                v.description('Length of the entity in UTF-16 code units'),
                              ),
                              offset: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({ type: 'integer' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.safeInteger(),
                                ),
                                v.description(
                                  'Offset in UTF-16 code units to the start of the entity',
                                ),
                              ),
                              type: v.pipe(
                                v.picklist([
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
                                ]),
                                v.description(
                                  'Type of the entity. Can be “mention” (`@username`), “hashtag” (`#hashtag`), “cashtag” (`$USD`), “bot\\_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone\\_number” (`+1-212-555-0123`), “bold” (**bold text**), “italic” (*italic text*), “underline” (underlined text), “strikethrough” (strikethrough text), “code” (monowidth string), “pre” (monowidth block), “text\\_link” (for clickable text URLs), “text\\_mention” (for users [without usernames](https://telegram.org/blog/edit#new-mentions))',
                                ),
                              ),
                              url: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. For “text\\_link” only, url that will be opened after user taps on the text',
                                  ),
                                ),
                              ),
                              user: v.optional(
                                v.pipe(
                                  v.object({
                                    can_join_groups: v.optional(
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                          ),
                                          v.transform((input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          ),
                                        ),
                                        v.description(
                                          '*Optional*. True, if the bot can be invited to groups. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
                                        ),
                                      ),
                                    ),
                                    can_read_all_group_messages: v.optional(
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                          ),
                                          v.transform((input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          ),
                                        ),
                                        v.description(
                                          '*Optional*. True, if [privacy mode](https://core.telegram.org/bots#privacy-mode) is disabled for the bot. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
                                        ),
                                      ),
                                    ),
                                    first_name: v.pipe(
                                      v.string(),
                                      v.description("User's or bot's first name"),
                                    ),
                                    id: v.pipe(
                                      v.pipe(
                                        v.string(),
                                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                                        v.metadata({ type: 'integer' }),
                                        v.transform((input) => Number(input)),
                                        v.number(),
                                        v.safeInteger(),
                                      ),
                                      v.description('Unique identifier for this user or bot'),
                                    ),
                                    is_bot: v.pipe(
                                      v.pipe(
                                        v.string(),
                                        v.regex(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                        v.transform((input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                        ),
                                      ),
                                      v.description('True, if this user is a bot'),
                                    ),
                                    language_code: v.optional(
                                      v.pipe(
                                        v.string(),
                                        v.description(
                                          "*Optional*. [IETF language tag](https://en.wikipedia.org/wiki/IETF_language_tag) of the user's language",
                                        ),
                                      ),
                                    ),
                                    last_name: v.optional(
                                      v.pipe(
                                        v.string(),
                                        v.description("*Optional*. User's or bot's last name"),
                                      ),
                                    ),
                                    supports_inline_queries: v.optional(
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                          ),
                                          v.transform((input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          ),
                                        ),
                                        v.description(
                                          '*Optional*. True, if the bot supports inline queries. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
                                        ),
                                      ),
                                    ),
                                    username: v.optional(
                                      v.pipe(
                                        v.string(),
                                        v.description("*Optional*. User's or bot's username"),
                                      ),
                                    ),
                                  }),
                                  v.description('This object represents a Telegram user or bot.'),
                                  v.metadata({
                                    externalDocs: {
                                      url: 'https://core.telegram.org/bots/api/#user',
                                    },
                                  }),
                                ),
                              ),
                            }),
                            v.description(
                              'This object represents one special entity in a text message. For example, hashtags, usernames, URLs, etc.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#messageentity',
                              },
                            }),
                          ),
                        ),
                      ),
                      v.description(
                        '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
                      ),
                    ),
                  ),
                  duration: v.optional(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                      v.description('*Optional*. Duration of the audio in seconds'),
                    ),
                  ),
                  media: v.pipe(
                    v.string(),
                    v.description(
                      'File to send. Pass a file\\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\\_attach\\_name>” to upload a new one using multipart/form-data under <file\\_attach\\_name> name. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
                    ),
                  ),
                  parse_mode: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        '*Optional*. Mode for parsing entities in the audio caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                      ),
                    ),
                  ),
                  performer: v.optional(
                    v.pipe(v.string(), v.description('*Optional*. Performer of the audio')),
                  ),
                  thumb: v.optional(
                    v.pipe(
                      v.union([InputFileSchema, v.string()]),
                      v.description(
                        "*Optional*. Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can be only uploaded as a new file, so you can pass “attach://<file\\_attach\\_name>” if the thumbnail was uploaded using multipart/form-data under <file\\_attach\\_name>. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)",
                      ),
                    ),
                  ),
                  title: v.optional(
                    v.pipe(v.string(), v.description('*Optional*. Title of the audio')),
                  ),
                  type: v.pipe(v.string(), v.description('Type of the result, must be *audio*')),
                }),
                v.description('Represents an audio file to be treated as music to be sent.'),
                v.metadata({
                  externalDocs: { url: 'https://core.telegram.org/bots/api/#inputmediaaudio' },
                }),
              ),
              v.pipe(
                v.object({
                  caption: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        '*Optional*. Caption of the document to be sent, 0-1024 characters after entities parsing',
                      ),
                    ),
                  ),
                  caption_entities: v.optional(
                    v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.object({
                              language: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. For “pre” only, the programming language of the entity text',
                                  ),
                                ),
                              ),
                              length: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({ type: 'integer' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.safeInteger(),
                                ),
                                v.description('Length of the entity in UTF-16 code units'),
                              ),
                              offset: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({ type: 'integer' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.safeInteger(),
                                ),
                                v.description(
                                  'Offset in UTF-16 code units to the start of the entity',
                                ),
                              ),
                              type: v.pipe(
                                v.picklist([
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
                                ]),
                                v.description(
                                  'Type of the entity. Can be “mention” (`@username`), “hashtag” (`#hashtag`), “cashtag” (`$USD`), “bot\\_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone\\_number” (`+1-212-555-0123`), “bold” (**bold text**), “italic” (*italic text*), “underline” (underlined text), “strikethrough” (strikethrough text), “code” (monowidth string), “pre” (monowidth block), “text\\_link” (for clickable text URLs), “text\\_mention” (for users [without usernames](https://telegram.org/blog/edit#new-mentions))',
                                ),
                              ),
                              url: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. For “text\\_link” only, url that will be opened after user taps on the text',
                                  ),
                                ),
                              ),
                              user: v.optional(
                                v.pipe(
                                  v.object({
                                    can_join_groups: v.optional(
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                          ),
                                          v.transform((input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          ),
                                        ),
                                        v.description(
                                          '*Optional*. True, if the bot can be invited to groups. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
                                        ),
                                      ),
                                    ),
                                    can_read_all_group_messages: v.optional(
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                          ),
                                          v.transform((input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          ),
                                        ),
                                        v.description(
                                          '*Optional*. True, if [privacy mode](https://core.telegram.org/bots#privacy-mode) is disabled for the bot. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
                                        ),
                                      ),
                                    ),
                                    first_name: v.pipe(
                                      v.string(),
                                      v.description("User's or bot's first name"),
                                    ),
                                    id: v.pipe(
                                      v.pipe(
                                        v.string(),
                                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                                        v.metadata({ type: 'integer' }),
                                        v.transform((input) => Number(input)),
                                        v.number(),
                                        v.safeInteger(),
                                      ),
                                      v.description('Unique identifier for this user or bot'),
                                    ),
                                    is_bot: v.pipe(
                                      v.pipe(
                                        v.string(),
                                        v.regex(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                        v.transform((input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                        ),
                                      ),
                                      v.description('True, if this user is a bot'),
                                    ),
                                    language_code: v.optional(
                                      v.pipe(
                                        v.string(),
                                        v.description(
                                          "*Optional*. [IETF language tag](https://en.wikipedia.org/wiki/IETF_language_tag) of the user's language",
                                        ),
                                      ),
                                    ),
                                    last_name: v.optional(
                                      v.pipe(
                                        v.string(),
                                        v.description("*Optional*. User's or bot's last name"),
                                      ),
                                    ),
                                    supports_inline_queries: v.optional(
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                          ),
                                          v.transform((input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          ),
                                        ),
                                        v.description(
                                          '*Optional*. True, if the bot supports inline queries. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
                                        ),
                                      ),
                                    ),
                                    username: v.optional(
                                      v.pipe(
                                        v.string(),
                                        v.description("*Optional*. User's or bot's username"),
                                      ),
                                    ),
                                  }),
                                  v.description('This object represents a Telegram user or bot.'),
                                  v.metadata({
                                    externalDocs: {
                                      url: 'https://core.telegram.org/bots/api/#user',
                                    },
                                  }),
                                ),
                              ),
                            }),
                            v.description(
                              'This object represents one special entity in a text message. For example, hashtags, usernames, URLs, etc.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#messageentity',
                              },
                            }),
                          ),
                        ),
                      ),
                      v.description(
                        '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
                      ),
                    ),
                  ),
                  disable_content_type_detection: v.optional(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.description(
                        '*Optional*. Disables automatic server-side content type detection for files uploaded using multipart/form-data. Always true, if the document is sent as part of an album.',
                      ),
                    ),
                  ),
                  media: v.pipe(
                    v.string(),
                    v.description(
                      'File to send. Pass a file\\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\\_attach\\_name>” to upload a new one using multipart/form-data under <file\\_attach\\_name> name. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
                    ),
                  ),
                  parse_mode: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        '*Optional*. Mode for parsing entities in the document caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                      ),
                    ),
                  ),
                  thumb: v.optional(
                    v.pipe(
                      v.union([InputFileSchema, v.string()]),
                      v.description(
                        "*Optional*. Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can be only uploaded as a new file, so you can pass “attach://<file\\_attach\\_name>” if the thumbnail was uploaded using multipart/form-data under <file\\_attach\\_name>. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)",
                      ),
                    ),
                  ),
                  type: v.pipe(v.string(), v.description('Type of the result, must be *document*')),
                }),
                v.description('Represents a general file to be sent.'),
                v.metadata({
                  externalDocs: { url: 'https://core.telegram.org/bots/api/#inputmediadocument' },
                }),
              ),
              v.pipe(
                v.object({
                  caption: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        '*Optional*. Caption of the photo to be sent, 0-1024 characters after entities parsing',
                      ),
                    ),
                  ),
                  caption_entities: v.optional(
                    v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.object({
                              language: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. For “pre” only, the programming language of the entity text',
                                  ),
                                ),
                              ),
                              length: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({ type: 'integer' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.safeInteger(),
                                ),
                                v.description('Length of the entity in UTF-16 code units'),
                              ),
                              offset: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({ type: 'integer' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.safeInteger(),
                                ),
                                v.description(
                                  'Offset in UTF-16 code units to the start of the entity',
                                ),
                              ),
                              type: v.pipe(
                                v.picklist([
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
                                ]),
                                v.description(
                                  'Type of the entity. Can be “mention” (`@username`), “hashtag” (`#hashtag`), “cashtag” (`$USD`), “bot\\_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone\\_number” (`+1-212-555-0123`), “bold” (**bold text**), “italic” (*italic text*), “underline” (underlined text), “strikethrough” (strikethrough text), “code” (monowidth string), “pre” (monowidth block), “text\\_link” (for clickable text URLs), “text\\_mention” (for users [without usernames](https://telegram.org/blog/edit#new-mentions))',
                                ),
                              ),
                              url: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. For “text\\_link” only, url that will be opened after user taps on the text',
                                  ),
                                ),
                              ),
                              user: v.optional(
                                v.pipe(
                                  v.object({
                                    can_join_groups: v.optional(
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                          ),
                                          v.transform((input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          ),
                                        ),
                                        v.description(
                                          '*Optional*. True, if the bot can be invited to groups. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
                                        ),
                                      ),
                                    ),
                                    can_read_all_group_messages: v.optional(
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                          ),
                                          v.transform((input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          ),
                                        ),
                                        v.description(
                                          '*Optional*. True, if [privacy mode](https://core.telegram.org/bots#privacy-mode) is disabled for the bot. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
                                        ),
                                      ),
                                    ),
                                    first_name: v.pipe(
                                      v.string(),
                                      v.description("User's or bot's first name"),
                                    ),
                                    id: v.pipe(
                                      v.pipe(
                                        v.string(),
                                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                                        v.metadata({ type: 'integer' }),
                                        v.transform((input) => Number(input)),
                                        v.number(),
                                        v.safeInteger(),
                                      ),
                                      v.description('Unique identifier for this user or bot'),
                                    ),
                                    is_bot: v.pipe(
                                      v.pipe(
                                        v.string(),
                                        v.regex(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                        v.transform((input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                        ),
                                      ),
                                      v.description('True, if this user is a bot'),
                                    ),
                                    language_code: v.optional(
                                      v.pipe(
                                        v.string(),
                                        v.description(
                                          "*Optional*. [IETF language tag](https://en.wikipedia.org/wiki/IETF_language_tag) of the user's language",
                                        ),
                                      ),
                                    ),
                                    last_name: v.optional(
                                      v.pipe(
                                        v.string(),
                                        v.description("*Optional*. User's or bot's last name"),
                                      ),
                                    ),
                                    supports_inline_queries: v.optional(
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                          ),
                                          v.transform((input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          ),
                                        ),
                                        v.description(
                                          '*Optional*. True, if the bot supports inline queries. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
                                        ),
                                      ),
                                    ),
                                    username: v.optional(
                                      v.pipe(
                                        v.string(),
                                        v.description("*Optional*. User's or bot's username"),
                                      ),
                                    ),
                                  }),
                                  v.description('This object represents a Telegram user or bot.'),
                                  v.metadata({
                                    externalDocs: {
                                      url: 'https://core.telegram.org/bots/api/#user',
                                    },
                                  }),
                                ),
                              ),
                            }),
                            v.description(
                              'This object represents one special entity in a text message. For example, hashtags, usernames, URLs, etc.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#messageentity',
                              },
                            }),
                          ),
                        ),
                      ),
                      v.description(
                        '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
                      ),
                    ),
                  ),
                  media: v.pipe(
                    v.string(),
                    v.description(
                      'File to send. Pass a file\\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\\_attach\\_name>” to upload a new one using multipart/form-data under <file\\_attach\\_name> name. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
                    ),
                  ),
                  parse_mode: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        '*Optional*. Mode for parsing entities in the photo caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                      ),
                    ),
                  ),
                  type: v.pipe(v.string(), v.description('Type of the result, must be *photo*')),
                }),
                v.description('Represents a photo to be sent.'),
                v.metadata({
                  externalDocs: { url: 'https://core.telegram.org/bots/api/#inputmediaphoto' },
                }),
              ),
              v.pipe(
                v.object({
                  caption: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        '*Optional*. Caption of the video to be sent, 0-1024 characters after entities parsing',
                      ),
                    ),
                  ),
                  caption_entities: v.optional(
                    v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.object({
                              language: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. For “pre” only, the programming language of the entity text',
                                  ),
                                ),
                              ),
                              length: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({ type: 'integer' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.safeInteger(),
                                ),
                                v.description('Length of the entity in UTF-16 code units'),
                              ),
                              offset: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({ type: 'integer' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.safeInteger(),
                                ),
                                v.description(
                                  'Offset in UTF-16 code units to the start of the entity',
                                ),
                              ),
                              type: v.pipe(
                                v.picklist([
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
                                ]),
                                v.description(
                                  'Type of the entity. Can be “mention” (`@username`), “hashtag” (`#hashtag`), “cashtag” (`$USD`), “bot\\_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone\\_number” (`+1-212-555-0123`), “bold” (**bold text**), “italic” (*italic text*), “underline” (underlined text), “strikethrough” (strikethrough text), “code” (monowidth string), “pre” (monowidth block), “text\\_link” (for clickable text URLs), “text\\_mention” (for users [without usernames](https://telegram.org/blog/edit#new-mentions))',
                                ),
                              ),
                              url: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. For “text\\_link” only, url that will be opened after user taps on the text',
                                  ),
                                ),
                              ),
                              user: v.optional(
                                v.pipe(
                                  v.object({
                                    can_join_groups: v.optional(
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                          ),
                                          v.transform((input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          ),
                                        ),
                                        v.description(
                                          '*Optional*. True, if the bot can be invited to groups. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
                                        ),
                                      ),
                                    ),
                                    can_read_all_group_messages: v.optional(
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                          ),
                                          v.transform((input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          ),
                                        ),
                                        v.description(
                                          '*Optional*. True, if [privacy mode](https://core.telegram.org/bots#privacy-mode) is disabled for the bot. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
                                        ),
                                      ),
                                    ),
                                    first_name: v.pipe(
                                      v.string(),
                                      v.description("User's or bot's first name"),
                                    ),
                                    id: v.pipe(
                                      v.pipe(
                                        v.string(),
                                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                                        v.metadata({ type: 'integer' }),
                                        v.transform((input) => Number(input)),
                                        v.number(),
                                        v.safeInteger(),
                                      ),
                                      v.description('Unique identifier for this user or bot'),
                                    ),
                                    is_bot: v.pipe(
                                      v.pipe(
                                        v.string(),
                                        v.regex(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                        v.transform((input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                        ),
                                      ),
                                      v.description('True, if this user is a bot'),
                                    ),
                                    language_code: v.optional(
                                      v.pipe(
                                        v.string(),
                                        v.description(
                                          "*Optional*. [IETF language tag](https://en.wikipedia.org/wiki/IETF_language_tag) of the user's language",
                                        ),
                                      ),
                                    ),
                                    last_name: v.optional(
                                      v.pipe(
                                        v.string(),
                                        v.description("*Optional*. User's or bot's last name"),
                                      ),
                                    ),
                                    supports_inline_queries: v.optional(
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                          ),
                                          v.transform((input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          ),
                                        ),
                                        v.description(
                                          '*Optional*. True, if the bot supports inline queries. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
                                        ),
                                      ),
                                    ),
                                    username: v.optional(
                                      v.pipe(
                                        v.string(),
                                        v.description("*Optional*. User's or bot's username"),
                                      ),
                                    ),
                                  }),
                                  v.description('This object represents a Telegram user or bot.'),
                                  v.metadata({
                                    externalDocs: {
                                      url: 'https://core.telegram.org/bots/api/#user',
                                    },
                                  }),
                                ),
                              ),
                            }),
                            v.description(
                              'This object represents one special entity in a text message. For example, hashtags, usernames, URLs, etc.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#messageentity',
                              },
                            }),
                          ),
                        ),
                      ),
                      v.description(
                        '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
                      ),
                    ),
                  ),
                  duration: v.optional(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                      v.description('*Optional*. Video duration'),
                    ),
                  ),
                  height: v.optional(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                      v.description('*Optional*. Video height'),
                    ),
                  ),
                  media: v.pipe(
                    v.string(),
                    v.description(
                      'File to send. Pass a file\\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\\_attach\\_name>” to upload a new one using multipart/form-data under <file\\_attach\\_name> name. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
                    ),
                  ),
                  parse_mode: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        '*Optional*. Mode for parsing entities in the video caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                      ),
                    ),
                  ),
                  supports_streaming: v.optional(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.description(
                        '*Optional*. Pass *True*, if the uploaded video is suitable for streaming',
                      ),
                    ),
                  ),
                  thumb: v.optional(
                    v.pipe(
                      v.union([InputFileSchema, v.string()]),
                      v.description(
                        "*Optional*. Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can be only uploaded as a new file, so you can pass “attach://<file\\_attach\\_name>” if the thumbnail was uploaded using multipart/form-data under <file\\_attach\\_name>. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)",
                      ),
                    ),
                  ),
                  type: v.pipe(v.string(), v.description('Type of the result, must be *video*')),
                  width: v.optional(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                      v.description('*Optional*. Video width'),
                    ),
                  ),
                }),
                v.description('Represents a video to be sent.'),
                v.metadata({
                  externalDocs: { url: 'https://core.telegram.org/bots/api/#inputmediavideo' },
                }),
              ),
            ]),
          ),
        ),
        v.description(
          'A JSON-serialized array describing messages to be sent, must include 2-10 items',
        ),
      ),
      reply_to_message_id: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('If the messages are a reply, ID of the original message'),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

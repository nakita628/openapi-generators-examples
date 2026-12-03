import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.object({
                ok: v.optional(v.boolean(), true),
                result: v.union([MessageSchema, v.optional(v.boolean(), true)]),
              }),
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
      chat_id: v.optional(
        v.pipe(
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
            'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
          ),
        ),
      ),
      inline_message_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Required if *chat\\_id* and *message\\_id* are not specified. Identifier of the inline message',
          ),
        ),
      ),
      media: v.pipe(
        v.union([
          v.pipe(
            v.object({
              caption: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    '*Optional*. Caption of the animation to be sent, 0-1024 characters after entities parsing',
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
                            v.description('Offset in UTF-16 code units to the start of the entity'),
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
                                externalDocs: { url: 'https://core.telegram.org/bots/api/#user' },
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
                  v.description('*Optional*. Animation duration'),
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
                  v.description('*Optional*. Animation height'),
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
                    '*Optional*. Mode for parsing entities in the animation caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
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
              type: v.pipe(v.string(), v.description('Type of the result, must be *animation*')),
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
                  v.description('*Optional*. Animation width'),
                ),
              ),
            }),
            v.description(
              'Represents an animation file (GIF or H.264/MPEG-4 AVC video without sound) to be sent.',
            ),
            v.metadata({
              externalDocs: { url: 'https://core.telegram.org/bots/api/#inputmediaanimation' },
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
                            v.description('Offset in UTF-16 code units to the start of the entity'),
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
                                externalDocs: { url: 'https://core.telegram.org/bots/api/#user' },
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
                            v.description('Offset in UTF-16 code units to the start of the entity'),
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
                                externalDocs: { url: 'https://core.telegram.org/bots/api/#user' },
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
                            v.description('Offset in UTF-16 code units to the start of the entity'),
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
                                externalDocs: { url: 'https://core.telegram.org/bots/api/#user' },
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
                            v.description('Offset in UTF-16 code units to the start of the entity'),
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
                                externalDocs: { url: 'https://core.telegram.org/bots/api/#user' },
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
        v.description(
          'This object represents the content of a media message to be sent. It should be one of',
        ),
        v.metadata({ externalDocs: { url: 'https://core.telegram.org/bots/api/#inputmedia' } }),
      ),
      message_id: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'Required if *inline\\_message\\_id* is not specified. Identifier of the message to edit',
          ),
        ),
      ),
      reply_markup: v.optional(
        v.pipe(
          v.object({
            inline_keyboard: v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.object({
                          callback_data: v.optional(
                            v.pipe(
                              v.string(),
                              v.description(
                                '*Optional*. Data to be sent in a [callback query](https://core.telegram.org/bots/api/#callbackquery) to the bot when button is pressed, 1-64 bytes',
                              ),
                            ),
                          ),
                          callback_game: v.optional(CallbackGameSchema),
                          login_url: v.optional(
                            v.pipe(
                              v.object({
                                bot_username: v.optional(
                                  v.pipe(
                                    v.string(),
                                    v.description(
                                      "*Optional*. Username of a bot, which will be used for user authorization. See [Setting up a bot](https://core.telegram.org/widgets/login#setting-up-a-bot) for more details. If not specified, the current bot's username will be assumed. The *url*'s domain must be the same as the domain linked with the bot. See [Linking your domain to the bot](https://core.telegram.org/widgets/login#linking-your-domain-to-the-bot) for more details.",
                                    ),
                                  ),
                                ),
                                forward_text: v.optional(
                                  v.pipe(
                                    v.string(),
                                    v.description(
                                      '*Optional*. New text of the button in forwarded messages.',
                                    ),
                                  ),
                                ),
                                request_write_access: v.optional(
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
                                      '*Optional*. Pass True to request the permission for your bot to send messages to the user.',
                                    ),
                                  ),
                                ),
                                url: v.pipe(
                                  v.string(),
                                  v.description(
                                    'An HTTP URL to be opened with user authorization data added to the query string when the button is pressed. If the user refuses to provide authorization data, the original URL without information about the user will be opened. The data added is the same as described in [Receiving authorization data](https://core.telegram.org/widgets/login#receiving-authorization-data).  \n\n**NOTE:** You **must** always check the hash of the received data to verify the authentication and the integrity of the data as described in [Checking authorization](https://core.telegram.org/widgets/login#checking-authorization).',
                                  ),
                                ),
                              }),
                              v.description(
                                'This object represents a parameter of the inline keyboard button used to automatically authorize a user. Serves as a great replacement for the [Telegram Login Widget](https://core.telegram.org/widgets/login) when the user is coming from Telegram. All the user needs to do is tap/click a button and confirm that they want to log in:\n\nTelegram apps support these buttons as of [version 5.7](https://telegram.org/blog/privacy-discussions-web-bots#meet-seamless-web-bots).\n\nSample bot: [@discussbot](https://t.me/discussbot)',
                              ),
                              v.metadata({
                                externalDocs: {
                                  url: 'https://core.telegram.org/bots/api/#loginurl',
                                },
                              }),
                            ),
                          ),
                          pay: v.optional(
                            v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              v.description(
                                '*Optional*. Specify True, to send a [Pay button](https://core.telegram.org/bots/api/#payments).  \n\n**NOTE:** This type of button **must** always be the first button in the first row.',
                              ),
                            ),
                          ),
                          switch_inline_query: v.optional(
                            v.pipe(
                              v.string(),
                              v.description(
                                "*Optional*. If set, pressing the button will prompt the user to select one of their chats, open that chat and insert the bot's username and the specified inline query in the input field. Can be empty, in which case just the bot's username will be inserted.  \n\n**Note:** This offers an easy way for users to start using your bot in [inline mode](/bots/inline) when they are currently in a private chat with it. Especially useful when combined with [*switch\\_pm…*](https://core.telegram.org/bots/api/#answerinlinequery) actions – in this case the user will be automatically returned to the chat they switched from, skipping the chat selection screen.",
                              ),
                            ),
                          ),
                          switch_inline_query_current_chat: v.optional(
                            v.pipe(
                              v.string(),
                              v.description(
                                "*Optional*. If set, pressing the button will insert the bot's username and the specified inline query in the current chat's input field. Can be empty, in which case only the bot's username will be inserted.  \n\nThis offers a quick way for the user to open your bot in inline mode in the same chat – good for selecting something from multiple options.",
                              ),
                            ),
                          ),
                          text: v.pipe(v.string(), v.description('Label text on the button')),
                          url: v.optional(
                            v.pipe(
                              v.string(),
                              v.description(
                                '*Optional*. HTTP or tg:// url to be opened when button is pressed',
                              ),
                            ),
                          ),
                        }),
                        v.description(
                          'This object represents one button of an inline keyboard. You **must** use exactly one of the optional fields.',
                        ),
                        v.metadata({
                          externalDocs: {
                            url: 'https://core.telegram.org/bots/api/#inlinekeyboardbutton',
                          },
                        }),
                      ),
                    ),
                  ),
                ),
              ),
              v.description(
                'Array of button rows, each represented by an Array of [InlineKeyboardButton](https://core.telegram.org/bots/api/#inlinekeyboardbutton) objects',
              ),
            ),
          }),
          v.description(
            'This object represents an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating) that appears right next to the message it belongs to.',
          ),
          v.metadata({
            externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup' },
          }),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z.object({ ok: z.boolean().default(true), result: z.array(MessageSchema) }),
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
    z.object({
      allow_sending_without_reply: z
        .stringbool()
        .meta({
          description:
            'Pass *True*, if the message should be sent even if the specified replied-to message is not found',
        })
        .exactOptional(),
      chat_id: z
        .union([
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          z.string(),
        ])
        .meta({
          description:
            'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        }),
      disable_notification: z
        .stringbool()
        .meta({
          description:
            'Sends messages [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
        })
        .exactOptional(),
      media: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.union([
              z
                .object({
                  caption: z
                    .string()
                    .meta({
                      description:
                        '*Optional*. Caption of the audio to be sent, 0-1024 characters after entities parsing',
                    })
                    .exactOptional(),
                  caption_entities: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z
                          .object({
                            language: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. For “pre” only, the programming language of the entity text',
                              })
                              .exactOptional(),
                            length: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({ description: 'Length of the entity in UTF-16 code units' }),
                            offset: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  'Offset in UTF-16 code units to the start of the entity',
                              }),
                            type: z
                              .enum([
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
                              ])
                              .meta({
                                description:
                                  'Type of the entity. Can be “mention” (`@username`), “hashtag” (`#hashtag`), “cashtag” (`$USD`), “bot\\_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone\\_number” (`+1-212-555-0123`), “bold” (**bold text**), “italic” (*italic text*), “underline” (underlined text), “strikethrough” (strikethrough text), “code” (monowidth string), “pre” (monowidth block), “text\\_link” (for clickable text URLs), “text\\_mention” (for users [without usernames](https://telegram.org/blog/edit#new-mentions))',
                              }),
                            url: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. For “text\\_link” only, url that will be opened after user taps on the text',
                              })
                              .exactOptional(),
                            user: z
                              .object({
                                can_join_groups: z
                                  .stringbool()
                                  .meta({
                                    description:
                                      '*Optional*. True, if the bot can be invited to groups. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
                                  })
                                  .exactOptional(),
                                can_read_all_group_messages: z
                                  .stringbool()
                                  .meta({
                                    description:
                                      '*Optional*. True, if [privacy mode](https://core.telegram.org/bots#privacy-mode) is disabled for the bot. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
                                  })
                                  .exactOptional(),
                                first_name: z
                                  .string()
                                  .meta({ description: "User's or bot's first name" }),
                                id: z
                                  .preprocess(
                                    (val) =>
                                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                        ? Number(val)
                                        : val,
                                    z.number().int(),
                                  )
                                  .meta({ description: 'Unique identifier for this user or bot' }),
                                is_bot: z
                                  .stringbool()
                                  .meta({ description: 'True, if this user is a bot' }),
                                language_code: z
                                  .string()
                                  .meta({
                                    description:
                                      "*Optional*. [IETF language tag](https://en.wikipedia.org/wiki/IETF_language_tag) of the user's language",
                                  })
                                  .exactOptional(),
                                last_name: z
                                  .string()
                                  .meta({ description: "*Optional*. User's or bot's last name" })
                                  .exactOptional(),
                                supports_inline_queries: z
                                  .stringbool()
                                  .meta({
                                    description:
                                      '*Optional*. True, if the bot supports inline queries. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
                                  })
                                  .exactOptional(),
                                username: z
                                  .string()
                                  .meta({ description: "*Optional*. User's or bot's username" })
                                  .exactOptional(),
                              })
                              .meta({
                                description: 'This object represents a Telegram user or bot.',
                                externalDocs: { url: 'https://core.telegram.org/bots/api/#user' },
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'This object represents one special entity in a text message. For example, hashtags, usernames, URLs, etc.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#messageentity',
                            },
                          }),
                      ),
                    )
                    .meta({
                      description:
                        '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
                    })
                    .exactOptional(),
                  duration: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .meta({ description: '*Optional*. Duration of the audio in seconds' })
                    .exactOptional(),
                  media: z
                    .string()
                    .meta({
                      description:
                        'File to send. Pass a file\\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\\_attach\\_name>” to upload a new one using multipart/form-data under <file\\_attach\\_name> name. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
                    }),
                  parse_mode: z
                    .string()
                    .meta({
                      description:
                        '*Optional*. Mode for parsing entities in the audio caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                    })
                    .exactOptional(),
                  performer: z
                    .string()
                    .meta({ description: '*Optional*. Performer of the audio' })
                    .exactOptional(),
                  thumb: z
                    .union([InputFileSchema, z.string()])
                    .meta({
                      description:
                        "*Optional*. Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can be only uploaded as a new file, so you can pass “attach://<file\\_attach\\_name>” if the thumbnail was uploaded using multipart/form-data under <file\\_attach\\_name>. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)",
                    })
                    .exactOptional(),
                  title: z
                    .string()
                    .meta({ description: '*Optional*. Title of the audio' })
                    .exactOptional(),
                  type: z.string().meta({ description: 'Type of the result, must be *audio*' }),
                })
                .meta({
                  description: 'Represents an audio file to be treated as music to be sent.',
                  externalDocs: { url: 'https://core.telegram.org/bots/api/#inputmediaaudio' },
                }),
              z
                .object({
                  caption: z
                    .string()
                    .meta({
                      description:
                        '*Optional*. Caption of the document to be sent, 0-1024 characters after entities parsing',
                    })
                    .exactOptional(),
                  caption_entities: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z
                          .object({
                            language: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. For “pre” only, the programming language of the entity text',
                              })
                              .exactOptional(),
                            length: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({ description: 'Length of the entity in UTF-16 code units' }),
                            offset: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  'Offset in UTF-16 code units to the start of the entity',
                              }),
                            type: z
                              .enum([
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
                              ])
                              .meta({
                                description:
                                  'Type of the entity. Can be “mention” (`@username`), “hashtag” (`#hashtag`), “cashtag” (`$USD`), “bot\\_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone\\_number” (`+1-212-555-0123`), “bold” (**bold text**), “italic” (*italic text*), “underline” (underlined text), “strikethrough” (strikethrough text), “code” (monowidth string), “pre” (monowidth block), “text\\_link” (for clickable text URLs), “text\\_mention” (for users [without usernames](https://telegram.org/blog/edit#new-mentions))',
                              }),
                            url: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. For “text\\_link” only, url that will be opened after user taps on the text',
                              })
                              .exactOptional(),
                            user: z
                              .object({
                                can_join_groups: z
                                  .stringbool()
                                  .meta({
                                    description:
                                      '*Optional*. True, if the bot can be invited to groups. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
                                  })
                                  .exactOptional(),
                                can_read_all_group_messages: z
                                  .stringbool()
                                  .meta({
                                    description:
                                      '*Optional*. True, if [privacy mode](https://core.telegram.org/bots#privacy-mode) is disabled for the bot. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
                                  })
                                  .exactOptional(),
                                first_name: z
                                  .string()
                                  .meta({ description: "User's or bot's first name" }),
                                id: z
                                  .preprocess(
                                    (val) =>
                                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                        ? Number(val)
                                        : val,
                                    z.number().int(),
                                  )
                                  .meta({ description: 'Unique identifier for this user or bot' }),
                                is_bot: z
                                  .stringbool()
                                  .meta({ description: 'True, if this user is a bot' }),
                                language_code: z
                                  .string()
                                  .meta({
                                    description:
                                      "*Optional*. [IETF language tag](https://en.wikipedia.org/wiki/IETF_language_tag) of the user's language",
                                  })
                                  .exactOptional(),
                                last_name: z
                                  .string()
                                  .meta({ description: "*Optional*. User's or bot's last name" })
                                  .exactOptional(),
                                supports_inline_queries: z
                                  .stringbool()
                                  .meta({
                                    description:
                                      '*Optional*. True, if the bot supports inline queries. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
                                  })
                                  .exactOptional(),
                                username: z
                                  .string()
                                  .meta({ description: "*Optional*. User's or bot's username" })
                                  .exactOptional(),
                              })
                              .meta({
                                description: 'This object represents a Telegram user or bot.',
                                externalDocs: { url: 'https://core.telegram.org/bots/api/#user' },
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'This object represents one special entity in a text message. For example, hashtags, usernames, URLs, etc.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#messageentity',
                            },
                          }),
                      ),
                    )
                    .meta({
                      description:
                        '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
                    })
                    .exactOptional(),
                  disable_content_type_detection: z
                    .stringbool()
                    .meta({
                      description:
                        '*Optional*. Disables automatic server-side content type detection for files uploaded using multipart/form-data. Always true, if the document is sent as part of an album.',
                    })
                    .exactOptional(),
                  media: z
                    .string()
                    .meta({
                      description:
                        'File to send. Pass a file\\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\\_attach\\_name>” to upload a new one using multipart/form-data under <file\\_attach\\_name> name. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
                    }),
                  parse_mode: z
                    .string()
                    .meta({
                      description:
                        '*Optional*. Mode for parsing entities in the document caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                    })
                    .exactOptional(),
                  thumb: z
                    .union([InputFileSchema, z.string()])
                    .meta({
                      description:
                        "*Optional*. Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can be only uploaded as a new file, so you can pass “attach://<file\\_attach\\_name>” if the thumbnail was uploaded using multipart/form-data under <file\\_attach\\_name>. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)",
                    })
                    .exactOptional(),
                  type: z.string().meta({ description: 'Type of the result, must be *document*' }),
                })
                .meta({
                  description: 'Represents a general file to be sent.',
                  externalDocs: { url: 'https://core.telegram.org/bots/api/#inputmediadocument' },
                }),
              z
                .object({
                  caption: z
                    .string()
                    .meta({
                      description:
                        '*Optional*. Caption of the photo to be sent, 0-1024 characters after entities parsing',
                    })
                    .exactOptional(),
                  caption_entities: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z
                          .object({
                            language: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. For “pre” only, the programming language of the entity text',
                              })
                              .exactOptional(),
                            length: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({ description: 'Length of the entity in UTF-16 code units' }),
                            offset: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  'Offset in UTF-16 code units to the start of the entity',
                              }),
                            type: z
                              .enum([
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
                              ])
                              .meta({
                                description:
                                  'Type of the entity. Can be “mention” (`@username`), “hashtag” (`#hashtag`), “cashtag” (`$USD`), “bot\\_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone\\_number” (`+1-212-555-0123`), “bold” (**bold text**), “italic” (*italic text*), “underline” (underlined text), “strikethrough” (strikethrough text), “code” (monowidth string), “pre” (monowidth block), “text\\_link” (for clickable text URLs), “text\\_mention” (for users [without usernames](https://telegram.org/blog/edit#new-mentions))',
                              }),
                            url: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. For “text\\_link” only, url that will be opened after user taps on the text',
                              })
                              .exactOptional(),
                            user: z
                              .object({
                                can_join_groups: z
                                  .stringbool()
                                  .meta({
                                    description:
                                      '*Optional*. True, if the bot can be invited to groups. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
                                  })
                                  .exactOptional(),
                                can_read_all_group_messages: z
                                  .stringbool()
                                  .meta({
                                    description:
                                      '*Optional*. True, if [privacy mode](https://core.telegram.org/bots#privacy-mode) is disabled for the bot. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
                                  })
                                  .exactOptional(),
                                first_name: z
                                  .string()
                                  .meta({ description: "User's or bot's first name" }),
                                id: z
                                  .preprocess(
                                    (val) =>
                                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                        ? Number(val)
                                        : val,
                                    z.number().int(),
                                  )
                                  .meta({ description: 'Unique identifier for this user or bot' }),
                                is_bot: z
                                  .stringbool()
                                  .meta({ description: 'True, if this user is a bot' }),
                                language_code: z
                                  .string()
                                  .meta({
                                    description:
                                      "*Optional*. [IETF language tag](https://en.wikipedia.org/wiki/IETF_language_tag) of the user's language",
                                  })
                                  .exactOptional(),
                                last_name: z
                                  .string()
                                  .meta({ description: "*Optional*. User's or bot's last name" })
                                  .exactOptional(),
                                supports_inline_queries: z
                                  .stringbool()
                                  .meta({
                                    description:
                                      '*Optional*. True, if the bot supports inline queries. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
                                  })
                                  .exactOptional(),
                                username: z
                                  .string()
                                  .meta({ description: "*Optional*. User's or bot's username" })
                                  .exactOptional(),
                              })
                              .meta({
                                description: 'This object represents a Telegram user or bot.',
                                externalDocs: { url: 'https://core.telegram.org/bots/api/#user' },
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'This object represents one special entity in a text message. For example, hashtags, usernames, URLs, etc.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#messageentity',
                            },
                          }),
                      ),
                    )
                    .meta({
                      description:
                        '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
                    })
                    .exactOptional(),
                  media: z
                    .string()
                    .meta({
                      description:
                        'File to send. Pass a file\\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\\_attach\\_name>” to upload a new one using multipart/form-data under <file\\_attach\\_name> name. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
                    }),
                  parse_mode: z
                    .string()
                    .meta({
                      description:
                        '*Optional*. Mode for parsing entities in the photo caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                    })
                    .exactOptional(),
                  type: z.string().meta({ description: 'Type of the result, must be *photo*' }),
                })
                .meta({
                  description: 'Represents a photo to be sent.',
                  externalDocs: { url: 'https://core.telegram.org/bots/api/#inputmediaphoto' },
                }),
              z
                .object({
                  caption: z
                    .string()
                    .meta({
                      description:
                        '*Optional*. Caption of the video to be sent, 0-1024 characters after entities parsing',
                    })
                    .exactOptional(),
                  caption_entities: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z
                          .object({
                            language: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. For “pre” only, the programming language of the entity text',
                              })
                              .exactOptional(),
                            length: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({ description: 'Length of the entity in UTF-16 code units' }),
                            offset: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  'Offset in UTF-16 code units to the start of the entity',
                              }),
                            type: z
                              .enum([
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
                              ])
                              .meta({
                                description:
                                  'Type of the entity. Can be “mention” (`@username`), “hashtag” (`#hashtag`), “cashtag” (`$USD`), “bot\\_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone\\_number” (`+1-212-555-0123`), “bold” (**bold text**), “italic” (*italic text*), “underline” (underlined text), “strikethrough” (strikethrough text), “code” (monowidth string), “pre” (monowidth block), “text\\_link” (for clickable text URLs), “text\\_mention” (for users [without usernames](https://telegram.org/blog/edit#new-mentions))',
                              }),
                            url: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. For “text\\_link” only, url that will be opened after user taps on the text',
                              })
                              .exactOptional(),
                            user: z
                              .object({
                                can_join_groups: z
                                  .stringbool()
                                  .meta({
                                    description:
                                      '*Optional*. True, if the bot can be invited to groups. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
                                  })
                                  .exactOptional(),
                                can_read_all_group_messages: z
                                  .stringbool()
                                  .meta({
                                    description:
                                      '*Optional*. True, if [privacy mode](https://core.telegram.org/bots#privacy-mode) is disabled for the bot. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
                                  })
                                  .exactOptional(),
                                first_name: z
                                  .string()
                                  .meta({ description: "User's or bot's first name" }),
                                id: z
                                  .preprocess(
                                    (val) =>
                                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                        ? Number(val)
                                        : val,
                                    z.number().int(),
                                  )
                                  .meta({ description: 'Unique identifier for this user or bot' }),
                                is_bot: z
                                  .stringbool()
                                  .meta({ description: 'True, if this user is a bot' }),
                                language_code: z
                                  .string()
                                  .meta({
                                    description:
                                      "*Optional*. [IETF language tag](https://en.wikipedia.org/wiki/IETF_language_tag) of the user's language",
                                  })
                                  .exactOptional(),
                                last_name: z
                                  .string()
                                  .meta({ description: "*Optional*. User's or bot's last name" })
                                  .exactOptional(),
                                supports_inline_queries: z
                                  .stringbool()
                                  .meta({
                                    description:
                                      '*Optional*. True, if the bot supports inline queries. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
                                  })
                                  .exactOptional(),
                                username: z
                                  .string()
                                  .meta({ description: "*Optional*. User's or bot's username" })
                                  .exactOptional(),
                              })
                              .meta({
                                description: 'This object represents a Telegram user or bot.',
                                externalDocs: { url: 'https://core.telegram.org/bots/api/#user' },
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'This object represents one special entity in a text message. For example, hashtags, usernames, URLs, etc.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#messageentity',
                            },
                          }),
                      ),
                    )
                    .meta({
                      description:
                        '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
                    })
                    .exactOptional(),
                  duration: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .meta({ description: '*Optional*. Video duration' })
                    .exactOptional(),
                  height: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .meta({ description: '*Optional*. Video height' })
                    .exactOptional(),
                  media: z
                    .string()
                    .meta({
                      description:
                        'File to send. Pass a file\\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\\_attach\\_name>” to upload a new one using multipart/form-data under <file\\_attach\\_name> name. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
                    }),
                  parse_mode: z
                    .string()
                    .meta({
                      description:
                        '*Optional*. Mode for parsing entities in the video caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                    })
                    .exactOptional(),
                  supports_streaming: z
                    .stringbool()
                    .meta({
                      description:
                        '*Optional*. Pass *True*, if the uploaded video is suitable for streaming',
                    })
                    .exactOptional(),
                  thumb: z
                    .union([InputFileSchema, z.string()])
                    .meta({
                      description:
                        "*Optional*. Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can be only uploaded as a new file, so you can pass “attach://<file\\_attach\\_name>” if the thumbnail was uploaded using multipart/form-data under <file\\_attach\\_name>. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)",
                    })
                    .exactOptional(),
                  type: z.string().meta({ description: 'Type of the result, must be *video*' }),
                  width: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .meta({ description: '*Optional*. Video width' })
                    .exactOptional(),
                })
                .meta({
                  description: 'Represents a video to be sent.',
                  externalDocs: { url: 'https://core.telegram.org/bots/api/#inputmediavideo' },
                }),
            ]),
          ),
        )
        .meta({
          description:
            'A JSON-serialized array describing messages to be sent, must include 2-10 items',
        }),
      reply_to_message_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'If the messages are a reply, ID of the original message' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

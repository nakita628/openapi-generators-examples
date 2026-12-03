import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z.object({ ok: z.boolean().default(true), result: z.boolean().default(true) }),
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
    'json',
    z.object({
      cache_time: z
        .int()
        .default(300)
        .meta({
          description:
            'The maximum amount of time in seconds that the result of the inline query may be cached on the server. Defaults to 300.',
        })
        .exactOptional(),
      inline_query_id: z.string().meta({ description: 'Unique identifier for the answered query' }),
      is_personal: z
        .boolean()
        .meta({
          description:
            'Pass *True*, if results may be cached on the server side only for the user that sent the query. By default, results may be returned to any user who sends the same query',
        })
        .exactOptional(),
      next_offset: z
        .string()
        .meta({
          description:
            "Pass the offset that a client should send in the next query with the same text to receive more results. Pass an empty string if there are no more results or if you don't support pagination. Offset length can't exceed 64 bytes.",
        })
        .exactOptional(),
      results: z
        .array(InlineQueryResultSchema)
        .meta({ description: 'A JSON-serialized array of results for the inline query' }),
      switch_pm_parameter: z
        .string()
        .meta({
          description:
            "[Deep-linking](/bots#deep-linking) parameter for the /start message sent to the bot when user presses the switch button. 1-64 characters, only `A-Z`, `a-z`, `0-9`, `_` and `-` are allowed.  \n\n*Example:* An inline bot that sends YouTube videos can ask the user to connect the bot to their YouTube account to adapt search results accordingly. To do this, it displays a 'Connect your YouTube account' button above the results, or even before showing any. The user presses the button, switches to a private chat with the bot and, in doing so, passes a start parameter that instructs the bot to return an oauth link. Once done, the bot can offer a [*switch\\_inline*](https://core.telegram.org/bots/api/#inlinekeyboardmarkup) button so that the user can easily return to the chat where they wanted to use the bot's inline capabilities.",
        })
        .exactOptional(),
      switch_pm_text: z
        .string()
        .meta({
          description:
            'If passed, clients will display a button with specified text that switches the user to a private chat with the bot and sends the bot a start message with the parameter *switch\\_pm\\_parameter*',
        })
        .exactOptional(),
    }),
  ),
  validator(
    'form',
    z.object({
      cache_time: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(300)
        .meta({
          description:
            'The maximum amount of time in seconds that the result of the inline query may be cached on the server. Defaults to 300.',
        })
        .exactOptional(),
      inline_query_id: z.string().meta({ description: 'Unique identifier for the answered query' }),
      is_personal: z
        .stringbool()
        .meta({
          description:
            'Pass *True*, if results may be cached on the server side only for the user that sent the query. By default, results may be returned to any user who sends the same query',
        })
        .exactOptional(),
      next_offset: z
        .string()
        .meta({
          description:
            "Pass the offset that a client should send in the next query with the same text to receive more results. Pass an empty string if there are no more results or if you don't support pagination. Offset length can't exceed 64 bytes.",
        })
        .exactOptional(),
      results: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .union([
                z
                  .object({
                    audio_file_id: z
                      .string()
                      .meta({ description: 'A valid file identifier for the audio file' }),
                    caption: z
                      .string()
                      .meta({
                        description:
                          '*Optional*. Caption, 0-1024 characters after entities parsing',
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
                                    .meta({
                                      description: 'Unique identifier for this user or bot',
                                    }),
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
                    id: z
                      .string()
                      .meta({ description: 'Unique identifier for this result, 1-64 bytes' }),
                    input_message_content: z
                      .union([
                        z
                          .object({
                            disable_web_page_preview: z
                              .stringbool()
                              .meta({
                                description:
                                  '*Optional*. Disables link previews for links in the sent message',
                              })
                              .exactOptional(),
                            entities: z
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
                                            typeof val === 'string' &&
                                            /^-?(?:0|[1-9]\d*)$/.test(val)
                                              ? Number(val)
                                              : val,
                                          z.number().int(),
                                        )
                                        .meta({
                                          description: 'Length of the entity in UTF-16 code units',
                                        }),
                                      offset: z
                                        .preprocess(
                                          (val) =>
                                            typeof val === 'string' &&
                                            /^-?(?:0|[1-9]\d*)$/.test(val)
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
                                                typeof val === 'string' &&
                                                /^-?(?:0|[1-9]\d*)$/.test(val)
                                                  ? Number(val)
                                                  : val,
                                              z.number().int(),
                                            )
                                            .meta({
                                              description: 'Unique identifier for this user or bot',
                                            }),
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
                                            .meta({
                                              description: "*Optional*. User's or bot's last name",
                                            })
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
                                            .meta({
                                              description: "*Optional*. User's or bot's username",
                                            })
                                            .exactOptional(),
                                        })
                                        .meta({
                                          description:
                                            'This object represents a Telegram user or bot.',
                                          externalDocs: {
                                            url: 'https://core.telegram.org/bots/api/#user',
                                          },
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
                                  '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                              })
                              .exactOptional(),
                            message_text: z
                              .string()
                              .meta({
                                description: 'Text of the message to be sent, 1-4096 characters',
                              }),
                            parse_mode: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                            },
                          }),
                        z
                          .object({
                            heading: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                              })
                              .exactOptional(),
                            horizontal_accuracy: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({
                                description:
                                  '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                              })
                              .exactOptional(),
                            latitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Latitude of the location in degrees' }),
                            live_period: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                              })
                              .exactOptional(),
                            longitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Longitude of the location in degrees' }),
                            proximity_alert_radius: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                            },
                          }),
                        z
                          .object({
                            address: z.string().meta({ description: 'Address of the venue' }),
                            foursquare_id: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Foursquare identifier of the venue, if known',
                              })
                              .exactOptional(),
                            foursquare_type: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                              })
                              .exactOptional(),
                            google_place_id: z
                              .string()
                              .meta({
                                description: '*Optional*. Google Places identifier of the venue',
                              })
                              .exactOptional(),
                            google_place_type: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                              })
                              .exactOptional(),
                            latitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Latitude of the venue in degrees' }),
                            longitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Longitude of the venue in degrees' }),
                            title: z.string().meta({ description: 'Name of the venue' }),
                          })
                          .meta({
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                            },
                          }),
                        InputContactMessageContentSchema,
                      ])
                      .meta({
                        description:
                          'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                        },
                      })
                      .exactOptional(),
                    parse_mode: z
                      .string()
                      .meta({
                        description:
                          '*Optional*. Mode for parsing entities in the audio caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                      })
                      .exactOptional(),
                    reply_markup: z
                      .object({
                        inline_keyboard: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.preprocess(
                                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                z.array(
                                  z
                                    .object({
                                      callback_data: z
                                        .string()
                                        .meta({
                                          description:
                                            '*Optional*. Data to be sent in a [callback query](https://core.telegram.org/bots/api/#callbackquery) to the bot when button is pressed, 1-64 bytes',
                                        })
                                        .exactOptional(),
                                      callback_game: CallbackGameSchema.exactOptional(),
                                      login_url: z
                                        .object({
                                          bot_username: z
                                            .string()
                                            .meta({
                                              description:
                                                "*Optional*. Username of a bot, which will be used for user authorization. See [Setting up a bot](https://core.telegram.org/widgets/login#setting-up-a-bot) for more details. If not specified, the current bot's username will be assumed. The *url*'s domain must be the same as the domain linked with the bot. See [Linking your domain to the bot](https://core.telegram.org/widgets/login#linking-your-domain-to-the-bot) for more details.",
                                            })
                                            .exactOptional(),
                                          forward_text: z
                                            .string()
                                            .meta({
                                              description:
                                                '*Optional*. New text of the button in forwarded messages.',
                                            })
                                            .exactOptional(),
                                          request_write_access: z
                                            .stringbool()
                                            .meta({
                                              description:
                                                '*Optional*. Pass True to request the permission for your bot to send messages to the user.',
                                            })
                                            .exactOptional(),
                                          url: z
                                            .string()
                                            .meta({
                                              description:
                                                'An HTTP URL to be opened with user authorization data added to the query string when the button is pressed. If the user refuses to provide authorization data, the original URL without information about the user will be opened. The data added is the same as described in [Receiving authorization data](https://core.telegram.org/widgets/login#receiving-authorization-data).  \n\n**NOTE:** You **must** always check the hash of the received data to verify the authentication and the integrity of the data as described in [Checking authorization](https://core.telegram.org/widgets/login#checking-authorization).',
                                            }),
                                        })
                                        .meta({
                                          description:
                                            'This object represents a parameter of the inline keyboard button used to automatically authorize a user. Serves as a great replacement for the [Telegram Login Widget](https://core.telegram.org/widgets/login) when the user is coming from Telegram. All the user needs to do is tap/click a button and confirm that they want to log in:\n\nTelegram apps support these buttons as of [version 5.7](https://telegram.org/blog/privacy-discussions-web-bots#meet-seamless-web-bots).\n\nSample bot: [@discussbot](https://t.me/discussbot)',
                                          externalDocs: {
                                            url: 'https://core.telegram.org/bots/api/#loginurl',
                                          },
                                        })
                                        .exactOptional(),
                                      pay: z
                                        .stringbool()
                                        .meta({
                                          description:
                                            '*Optional*. Specify True, to send a [Pay button](https://core.telegram.org/bots/api/#payments).  \n\n**NOTE:** This type of button **must** always be the first button in the first row.',
                                        })
                                        .exactOptional(),
                                      switch_inline_query: z
                                        .string()
                                        .meta({
                                          description:
                                            "*Optional*. If set, pressing the button will prompt the user to select one of their chats, open that chat and insert the bot's username and the specified inline query in the input field. Can be empty, in which case just the bot's username will be inserted.  \n\n**Note:** This offers an easy way for users to start using your bot in [inline mode](/bots/inline) when they are currently in a private chat with it. Especially useful when combined with [*switch\\_pm…*](https://core.telegram.org/bots/api/#answerinlinequery) actions – in this case the user will be automatically returned to the chat they switched from, skipping the chat selection screen.",
                                        })
                                        .exactOptional(),
                                      switch_inline_query_current_chat: z
                                        .string()
                                        .meta({
                                          description:
                                            "*Optional*. If set, pressing the button will insert the bot's username and the specified inline query in the current chat's input field. Can be empty, in which case only the bot's username will be inserted.  \n\nThis offers a quick way for the user to open your bot in inline mode in the same chat – good for selecting something from multiple options.",
                                        })
                                        .exactOptional(),
                                      text: z
                                        .string()
                                        .meta({ description: 'Label text on the button' }),
                                      url: z
                                        .string()
                                        .meta({
                                          description:
                                            '*Optional*. HTTP or tg:// url to be opened when button is pressed',
                                        })
                                        .exactOptional(),
                                    })
                                    .meta({
                                      description:
                                        'This object represents one button of an inline keyboard. You **must** use exactly one of the optional fields.',
                                      externalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#inlinekeyboardbutton',
                                      },
                                    }),
                                ),
                              ),
                            ),
                          )
                          .meta({
                            description:
                              'Array of button rows, each represented by an Array of [InlineKeyboardButton](https://core.telegram.org/bots/api/#inlinekeyboardbutton) objects',
                          }),
                      })
                      .meta({
                        description:
                          'This object represents an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating) that appears right next to the message it belongs to.',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                        },
                      })
                      .exactOptional(),
                    type: z.string().meta({ description: 'Type of the result, must be *audio*' }),
                  })
                  .meta({
                    description:
                      'Represents a link to an MP3 audio file stored on the Telegram servers. By default, this audio file will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the audio.',
                    externalDocs: {
                      url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedaudio',
                    },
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
                                    .meta({
                                      description: 'Unique identifier for this user or bot',
                                    }),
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
                    description: z
                      .string()
                      .meta({ description: '*Optional*. Short description of the result' })
                      .exactOptional(),
                    document_file_id: z
                      .string()
                      .meta({ description: 'A valid file identifier for the file' }),
                    id: z
                      .string()
                      .meta({ description: 'Unique identifier for this result, 1-64 bytes' }),
                    input_message_content: z
                      .union([
                        z
                          .object({
                            disable_web_page_preview: z
                              .stringbool()
                              .meta({
                                description:
                                  '*Optional*. Disables link previews for links in the sent message',
                              })
                              .exactOptional(),
                            entities: z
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
                                            typeof val === 'string' &&
                                            /^-?(?:0|[1-9]\d*)$/.test(val)
                                              ? Number(val)
                                              : val,
                                          z.number().int(),
                                        )
                                        .meta({
                                          description: 'Length of the entity in UTF-16 code units',
                                        }),
                                      offset: z
                                        .preprocess(
                                          (val) =>
                                            typeof val === 'string' &&
                                            /^-?(?:0|[1-9]\d*)$/.test(val)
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
                                                typeof val === 'string' &&
                                                /^-?(?:0|[1-9]\d*)$/.test(val)
                                                  ? Number(val)
                                                  : val,
                                              z.number().int(),
                                            )
                                            .meta({
                                              description: 'Unique identifier for this user or bot',
                                            }),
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
                                            .meta({
                                              description: "*Optional*. User's or bot's last name",
                                            })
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
                                            .meta({
                                              description: "*Optional*. User's or bot's username",
                                            })
                                            .exactOptional(),
                                        })
                                        .meta({
                                          description:
                                            'This object represents a Telegram user or bot.',
                                          externalDocs: {
                                            url: 'https://core.telegram.org/bots/api/#user',
                                          },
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
                                  '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                              })
                              .exactOptional(),
                            message_text: z
                              .string()
                              .meta({
                                description: 'Text of the message to be sent, 1-4096 characters',
                              }),
                            parse_mode: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                            },
                          }),
                        z
                          .object({
                            heading: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                              })
                              .exactOptional(),
                            horizontal_accuracy: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({
                                description:
                                  '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                              })
                              .exactOptional(),
                            latitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Latitude of the location in degrees' }),
                            live_period: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                              })
                              .exactOptional(),
                            longitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Longitude of the location in degrees' }),
                            proximity_alert_radius: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                            },
                          }),
                        z
                          .object({
                            address: z.string().meta({ description: 'Address of the venue' }),
                            foursquare_id: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Foursquare identifier of the venue, if known',
                              })
                              .exactOptional(),
                            foursquare_type: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                              })
                              .exactOptional(),
                            google_place_id: z
                              .string()
                              .meta({
                                description: '*Optional*. Google Places identifier of the venue',
                              })
                              .exactOptional(),
                            google_place_type: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                              })
                              .exactOptional(),
                            latitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Latitude of the venue in degrees' }),
                            longitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Longitude of the venue in degrees' }),
                            title: z.string().meta({ description: 'Name of the venue' }),
                          })
                          .meta({
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                            },
                          }),
                        InputContactMessageContentSchema,
                      ])
                      .meta({
                        description:
                          'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                        },
                      })
                      .exactOptional(),
                    parse_mode: z
                      .string()
                      .meta({
                        description:
                          '*Optional*. Mode for parsing entities in the document caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                      })
                      .exactOptional(),
                    reply_markup: z
                      .object({
                        inline_keyboard: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.preprocess(
                                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                z.array(
                                  z
                                    .object({
                                      callback_data: z
                                        .string()
                                        .meta({
                                          description:
                                            '*Optional*. Data to be sent in a [callback query](https://core.telegram.org/bots/api/#callbackquery) to the bot when button is pressed, 1-64 bytes',
                                        })
                                        .exactOptional(),
                                      callback_game: CallbackGameSchema.exactOptional(),
                                      login_url: z
                                        .object({
                                          bot_username: z
                                            .string()
                                            .meta({
                                              description:
                                                "*Optional*. Username of a bot, which will be used for user authorization. See [Setting up a bot](https://core.telegram.org/widgets/login#setting-up-a-bot) for more details. If not specified, the current bot's username will be assumed. The *url*'s domain must be the same as the domain linked with the bot. See [Linking your domain to the bot](https://core.telegram.org/widgets/login#linking-your-domain-to-the-bot) for more details.",
                                            })
                                            .exactOptional(),
                                          forward_text: z
                                            .string()
                                            .meta({
                                              description:
                                                '*Optional*. New text of the button in forwarded messages.',
                                            })
                                            .exactOptional(),
                                          request_write_access: z
                                            .stringbool()
                                            .meta({
                                              description:
                                                '*Optional*. Pass True to request the permission for your bot to send messages to the user.',
                                            })
                                            .exactOptional(),
                                          url: z
                                            .string()
                                            .meta({
                                              description:
                                                'An HTTP URL to be opened with user authorization data added to the query string when the button is pressed. If the user refuses to provide authorization data, the original URL without information about the user will be opened. The data added is the same as described in [Receiving authorization data](https://core.telegram.org/widgets/login#receiving-authorization-data).  \n\n**NOTE:** You **must** always check the hash of the received data to verify the authentication and the integrity of the data as described in [Checking authorization](https://core.telegram.org/widgets/login#checking-authorization).',
                                            }),
                                        })
                                        .meta({
                                          description:
                                            'This object represents a parameter of the inline keyboard button used to automatically authorize a user. Serves as a great replacement for the [Telegram Login Widget](https://core.telegram.org/widgets/login) when the user is coming from Telegram. All the user needs to do is tap/click a button and confirm that they want to log in:\n\nTelegram apps support these buttons as of [version 5.7](https://telegram.org/blog/privacy-discussions-web-bots#meet-seamless-web-bots).\n\nSample bot: [@discussbot](https://t.me/discussbot)',
                                          externalDocs: {
                                            url: 'https://core.telegram.org/bots/api/#loginurl',
                                          },
                                        })
                                        .exactOptional(),
                                      pay: z
                                        .stringbool()
                                        .meta({
                                          description:
                                            '*Optional*. Specify True, to send a [Pay button](https://core.telegram.org/bots/api/#payments).  \n\n**NOTE:** This type of button **must** always be the first button in the first row.',
                                        })
                                        .exactOptional(),
                                      switch_inline_query: z
                                        .string()
                                        .meta({
                                          description:
                                            "*Optional*. If set, pressing the button will prompt the user to select one of their chats, open that chat and insert the bot's username and the specified inline query in the input field. Can be empty, in which case just the bot's username will be inserted.  \n\n**Note:** This offers an easy way for users to start using your bot in [inline mode](/bots/inline) when they are currently in a private chat with it. Especially useful when combined with [*switch\\_pm…*](https://core.telegram.org/bots/api/#answerinlinequery) actions – in this case the user will be automatically returned to the chat they switched from, skipping the chat selection screen.",
                                        })
                                        .exactOptional(),
                                      switch_inline_query_current_chat: z
                                        .string()
                                        .meta({
                                          description:
                                            "*Optional*. If set, pressing the button will insert the bot's username and the specified inline query in the current chat's input field. Can be empty, in which case only the bot's username will be inserted.  \n\nThis offers a quick way for the user to open your bot in inline mode in the same chat – good for selecting something from multiple options.",
                                        })
                                        .exactOptional(),
                                      text: z
                                        .string()
                                        .meta({ description: 'Label text on the button' }),
                                      url: z
                                        .string()
                                        .meta({
                                          description:
                                            '*Optional*. HTTP or tg:// url to be opened when button is pressed',
                                        })
                                        .exactOptional(),
                                    })
                                    .meta({
                                      description:
                                        'This object represents one button of an inline keyboard. You **must** use exactly one of the optional fields.',
                                      externalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#inlinekeyboardbutton',
                                      },
                                    }),
                                ),
                              ),
                            ),
                          )
                          .meta({
                            description:
                              'Array of button rows, each represented by an Array of [InlineKeyboardButton](https://core.telegram.org/bots/api/#inlinekeyboardbutton) objects',
                          }),
                      })
                      .meta({
                        description:
                          'This object represents an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating) that appears right next to the message it belongs to.',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                        },
                      })
                      .exactOptional(),
                    title: z.string().meta({ description: 'Title for the result' }),
                    type: z
                      .string()
                      .meta({ description: 'Type of the result, must be *document*' }),
                  })
                  .meta({
                    description:
                      'Represents a link to a file stored on the Telegram servers. By default, this file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the file.',
                    externalDocs: {
                      url: 'https://core.telegram.org/bots/api/#inlinequeryresultcacheddocument',
                    },
                  }),
                z
                  .object({
                    caption: z
                      .string()
                      .meta({
                        description:
                          '*Optional*. Caption of the GIF file to be sent, 0-1024 characters after entities parsing',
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
                                    .meta({
                                      description: 'Unique identifier for this user or bot',
                                    }),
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
                    gif_file_id: z
                      .string()
                      .meta({ description: 'A valid file identifier for the GIF file' }),
                    id: z
                      .string()
                      .meta({ description: 'Unique identifier for this result, 1-64 bytes' }),
                    input_message_content: z
                      .union([
                        z
                          .object({
                            disable_web_page_preview: z
                              .stringbool()
                              .meta({
                                description:
                                  '*Optional*. Disables link previews for links in the sent message',
                              })
                              .exactOptional(),
                            entities: z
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
                                            typeof val === 'string' &&
                                            /^-?(?:0|[1-9]\d*)$/.test(val)
                                              ? Number(val)
                                              : val,
                                          z.number().int(),
                                        )
                                        .meta({
                                          description: 'Length of the entity in UTF-16 code units',
                                        }),
                                      offset: z
                                        .preprocess(
                                          (val) =>
                                            typeof val === 'string' &&
                                            /^-?(?:0|[1-9]\d*)$/.test(val)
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
                                                typeof val === 'string' &&
                                                /^-?(?:0|[1-9]\d*)$/.test(val)
                                                  ? Number(val)
                                                  : val,
                                              z.number().int(),
                                            )
                                            .meta({
                                              description: 'Unique identifier for this user or bot',
                                            }),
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
                                            .meta({
                                              description: "*Optional*. User's or bot's last name",
                                            })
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
                                            .meta({
                                              description: "*Optional*. User's or bot's username",
                                            })
                                            .exactOptional(),
                                        })
                                        .meta({
                                          description:
                                            'This object represents a Telegram user or bot.',
                                          externalDocs: {
                                            url: 'https://core.telegram.org/bots/api/#user',
                                          },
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
                                  '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                              })
                              .exactOptional(),
                            message_text: z
                              .string()
                              .meta({
                                description: 'Text of the message to be sent, 1-4096 characters',
                              }),
                            parse_mode: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                            },
                          }),
                        z
                          .object({
                            heading: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                              })
                              .exactOptional(),
                            horizontal_accuracy: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({
                                description:
                                  '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                              })
                              .exactOptional(),
                            latitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Latitude of the location in degrees' }),
                            live_period: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                              })
                              .exactOptional(),
                            longitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Longitude of the location in degrees' }),
                            proximity_alert_radius: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                            },
                          }),
                        z
                          .object({
                            address: z.string().meta({ description: 'Address of the venue' }),
                            foursquare_id: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Foursquare identifier of the venue, if known',
                              })
                              .exactOptional(),
                            foursquare_type: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                              })
                              .exactOptional(),
                            google_place_id: z
                              .string()
                              .meta({
                                description: '*Optional*. Google Places identifier of the venue',
                              })
                              .exactOptional(),
                            google_place_type: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                              })
                              .exactOptional(),
                            latitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Latitude of the venue in degrees' }),
                            longitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Longitude of the venue in degrees' }),
                            title: z.string().meta({ description: 'Name of the venue' }),
                          })
                          .meta({
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                            },
                          }),
                        InputContactMessageContentSchema,
                      ])
                      .meta({
                        description:
                          'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                        },
                      })
                      .exactOptional(),
                    parse_mode: z
                      .string()
                      .meta({
                        description:
                          '*Optional*. Mode for parsing entities in the caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                      })
                      .exactOptional(),
                    reply_markup: z
                      .object({
                        inline_keyboard: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.preprocess(
                                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                z.array(
                                  z
                                    .object({
                                      callback_data: z
                                        .string()
                                        .meta({
                                          description:
                                            '*Optional*. Data to be sent in a [callback query](https://core.telegram.org/bots/api/#callbackquery) to the bot when button is pressed, 1-64 bytes',
                                        })
                                        .exactOptional(),
                                      callback_game: CallbackGameSchema.exactOptional(),
                                      login_url: z
                                        .object({
                                          bot_username: z
                                            .string()
                                            .meta({
                                              description:
                                                "*Optional*. Username of a bot, which will be used for user authorization. See [Setting up a bot](https://core.telegram.org/widgets/login#setting-up-a-bot) for more details. If not specified, the current bot's username will be assumed. The *url*'s domain must be the same as the domain linked with the bot. See [Linking your domain to the bot](https://core.telegram.org/widgets/login#linking-your-domain-to-the-bot) for more details.",
                                            })
                                            .exactOptional(),
                                          forward_text: z
                                            .string()
                                            .meta({
                                              description:
                                                '*Optional*. New text of the button in forwarded messages.',
                                            })
                                            .exactOptional(),
                                          request_write_access: z
                                            .stringbool()
                                            .meta({
                                              description:
                                                '*Optional*. Pass True to request the permission for your bot to send messages to the user.',
                                            })
                                            .exactOptional(),
                                          url: z
                                            .string()
                                            .meta({
                                              description:
                                                'An HTTP URL to be opened with user authorization data added to the query string when the button is pressed. If the user refuses to provide authorization data, the original URL without information about the user will be opened. The data added is the same as described in [Receiving authorization data](https://core.telegram.org/widgets/login#receiving-authorization-data).  \n\n**NOTE:** You **must** always check the hash of the received data to verify the authentication and the integrity of the data as described in [Checking authorization](https://core.telegram.org/widgets/login#checking-authorization).',
                                            }),
                                        })
                                        .meta({
                                          description:
                                            'This object represents a parameter of the inline keyboard button used to automatically authorize a user. Serves as a great replacement for the [Telegram Login Widget](https://core.telegram.org/widgets/login) when the user is coming from Telegram. All the user needs to do is tap/click a button and confirm that they want to log in:\n\nTelegram apps support these buttons as of [version 5.7](https://telegram.org/blog/privacy-discussions-web-bots#meet-seamless-web-bots).\n\nSample bot: [@discussbot](https://t.me/discussbot)',
                                          externalDocs: {
                                            url: 'https://core.telegram.org/bots/api/#loginurl',
                                          },
                                        })
                                        .exactOptional(),
                                      pay: z
                                        .stringbool()
                                        .meta({
                                          description:
                                            '*Optional*. Specify True, to send a [Pay button](https://core.telegram.org/bots/api/#payments).  \n\n**NOTE:** This type of button **must** always be the first button in the first row.',
                                        })
                                        .exactOptional(),
                                      switch_inline_query: z
                                        .string()
                                        .meta({
                                          description:
                                            "*Optional*. If set, pressing the button will prompt the user to select one of their chats, open that chat and insert the bot's username and the specified inline query in the input field. Can be empty, in which case just the bot's username will be inserted.  \n\n**Note:** This offers an easy way for users to start using your bot in [inline mode](/bots/inline) when they are currently in a private chat with it. Especially useful when combined with [*switch\\_pm…*](https://core.telegram.org/bots/api/#answerinlinequery) actions – in this case the user will be automatically returned to the chat they switched from, skipping the chat selection screen.",
                                        })
                                        .exactOptional(),
                                      switch_inline_query_current_chat: z
                                        .string()
                                        .meta({
                                          description:
                                            "*Optional*. If set, pressing the button will insert the bot's username and the specified inline query in the current chat's input field. Can be empty, in which case only the bot's username will be inserted.  \n\nThis offers a quick way for the user to open your bot in inline mode in the same chat – good for selecting something from multiple options.",
                                        })
                                        .exactOptional(),
                                      text: z
                                        .string()
                                        .meta({ description: 'Label text on the button' }),
                                      url: z
                                        .string()
                                        .meta({
                                          description:
                                            '*Optional*. HTTP or tg:// url to be opened when button is pressed',
                                        })
                                        .exactOptional(),
                                    })
                                    .meta({
                                      description:
                                        'This object represents one button of an inline keyboard. You **must** use exactly one of the optional fields.',
                                      externalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#inlinekeyboardbutton',
                                      },
                                    }),
                                ),
                              ),
                            ),
                          )
                          .meta({
                            description:
                              'Array of button rows, each represented by an Array of [InlineKeyboardButton](https://core.telegram.org/bots/api/#inlinekeyboardbutton) objects',
                          }),
                      })
                      .meta({
                        description:
                          'This object represents an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating) that appears right next to the message it belongs to.',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                        },
                      })
                      .exactOptional(),
                    title: z
                      .string()
                      .meta({ description: '*Optional*. Title for the result' })
                      .exactOptional(),
                    type: z.string().meta({ description: 'Type of the result, must be *gif*' }),
                  })
                  .meta({
                    description:
                      'Represents a link to an animated GIF file stored on the Telegram servers. By default, this animated GIF file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with specified content instead of the animation.',
                    externalDocs: {
                      url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedgif',
                    },
                  }),
                z
                  .object({
                    caption: z
                      .string()
                      .meta({
                        description:
                          '*Optional*. Caption of the MPEG-4 file to be sent, 0-1024 characters after entities parsing',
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
                                    .meta({
                                      description: 'Unique identifier for this user or bot',
                                    }),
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
                    id: z
                      .string()
                      .meta({ description: 'Unique identifier for this result, 1-64 bytes' }),
                    input_message_content: z
                      .union([
                        z
                          .object({
                            disable_web_page_preview: z
                              .stringbool()
                              .meta({
                                description:
                                  '*Optional*. Disables link previews for links in the sent message',
                              })
                              .exactOptional(),
                            entities: z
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
                                            typeof val === 'string' &&
                                            /^-?(?:0|[1-9]\d*)$/.test(val)
                                              ? Number(val)
                                              : val,
                                          z.number().int(),
                                        )
                                        .meta({
                                          description: 'Length of the entity in UTF-16 code units',
                                        }),
                                      offset: z
                                        .preprocess(
                                          (val) =>
                                            typeof val === 'string' &&
                                            /^-?(?:0|[1-9]\d*)$/.test(val)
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
                                                typeof val === 'string' &&
                                                /^-?(?:0|[1-9]\d*)$/.test(val)
                                                  ? Number(val)
                                                  : val,
                                              z.number().int(),
                                            )
                                            .meta({
                                              description: 'Unique identifier for this user or bot',
                                            }),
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
                                            .meta({
                                              description: "*Optional*. User's or bot's last name",
                                            })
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
                                            .meta({
                                              description: "*Optional*. User's or bot's username",
                                            })
                                            .exactOptional(),
                                        })
                                        .meta({
                                          description:
                                            'This object represents a Telegram user or bot.',
                                          externalDocs: {
                                            url: 'https://core.telegram.org/bots/api/#user',
                                          },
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
                                  '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                              })
                              .exactOptional(),
                            message_text: z
                              .string()
                              .meta({
                                description: 'Text of the message to be sent, 1-4096 characters',
                              }),
                            parse_mode: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                            },
                          }),
                        z
                          .object({
                            heading: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                              })
                              .exactOptional(),
                            horizontal_accuracy: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({
                                description:
                                  '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                              })
                              .exactOptional(),
                            latitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Latitude of the location in degrees' }),
                            live_period: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                              })
                              .exactOptional(),
                            longitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Longitude of the location in degrees' }),
                            proximity_alert_radius: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                            },
                          }),
                        z
                          .object({
                            address: z.string().meta({ description: 'Address of the venue' }),
                            foursquare_id: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Foursquare identifier of the venue, if known',
                              })
                              .exactOptional(),
                            foursquare_type: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                              })
                              .exactOptional(),
                            google_place_id: z
                              .string()
                              .meta({
                                description: '*Optional*. Google Places identifier of the venue',
                              })
                              .exactOptional(),
                            google_place_type: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                              })
                              .exactOptional(),
                            latitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Latitude of the venue in degrees' }),
                            longitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Longitude of the venue in degrees' }),
                            title: z.string().meta({ description: 'Name of the venue' }),
                          })
                          .meta({
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                            },
                          }),
                        InputContactMessageContentSchema,
                      ])
                      .meta({
                        description:
                          'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                        },
                      })
                      .exactOptional(),
                    mpeg4_file_id: z
                      .string()
                      .meta({ description: 'A valid file identifier for the MP4 file' }),
                    parse_mode: z
                      .string()
                      .meta({
                        description:
                          '*Optional*. Mode for parsing entities in the caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                      })
                      .exactOptional(),
                    reply_markup: z
                      .object({
                        inline_keyboard: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.preprocess(
                                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                z.array(
                                  z
                                    .object({
                                      callback_data: z
                                        .string()
                                        .meta({
                                          description:
                                            '*Optional*. Data to be sent in a [callback query](https://core.telegram.org/bots/api/#callbackquery) to the bot when button is pressed, 1-64 bytes',
                                        })
                                        .exactOptional(),
                                      callback_game: CallbackGameSchema.exactOptional(),
                                      login_url: z
                                        .object({
                                          bot_username: z
                                            .string()
                                            .meta({
                                              description:
                                                "*Optional*. Username of a bot, which will be used for user authorization. See [Setting up a bot](https://core.telegram.org/widgets/login#setting-up-a-bot) for more details. If not specified, the current bot's username will be assumed. The *url*'s domain must be the same as the domain linked with the bot. See [Linking your domain to the bot](https://core.telegram.org/widgets/login#linking-your-domain-to-the-bot) for more details.",
                                            })
                                            .exactOptional(),
                                          forward_text: z
                                            .string()
                                            .meta({
                                              description:
                                                '*Optional*. New text of the button in forwarded messages.',
                                            })
                                            .exactOptional(),
                                          request_write_access: z
                                            .stringbool()
                                            .meta({
                                              description:
                                                '*Optional*. Pass True to request the permission for your bot to send messages to the user.',
                                            })
                                            .exactOptional(),
                                          url: z
                                            .string()
                                            .meta({
                                              description:
                                                'An HTTP URL to be opened with user authorization data added to the query string when the button is pressed. If the user refuses to provide authorization data, the original URL without information about the user will be opened. The data added is the same as described in [Receiving authorization data](https://core.telegram.org/widgets/login#receiving-authorization-data).  \n\n**NOTE:** You **must** always check the hash of the received data to verify the authentication and the integrity of the data as described in [Checking authorization](https://core.telegram.org/widgets/login#checking-authorization).',
                                            }),
                                        })
                                        .meta({
                                          description:
                                            'This object represents a parameter of the inline keyboard button used to automatically authorize a user. Serves as a great replacement for the [Telegram Login Widget](https://core.telegram.org/widgets/login) when the user is coming from Telegram. All the user needs to do is tap/click a button and confirm that they want to log in:\n\nTelegram apps support these buttons as of [version 5.7](https://telegram.org/blog/privacy-discussions-web-bots#meet-seamless-web-bots).\n\nSample bot: [@discussbot](https://t.me/discussbot)',
                                          externalDocs: {
                                            url: 'https://core.telegram.org/bots/api/#loginurl',
                                          },
                                        })
                                        .exactOptional(),
                                      pay: z
                                        .stringbool()
                                        .meta({
                                          description:
                                            '*Optional*. Specify True, to send a [Pay button](https://core.telegram.org/bots/api/#payments).  \n\n**NOTE:** This type of button **must** always be the first button in the first row.',
                                        })
                                        .exactOptional(),
                                      switch_inline_query: z
                                        .string()
                                        .meta({
                                          description:
                                            "*Optional*. If set, pressing the button will prompt the user to select one of their chats, open that chat and insert the bot's username and the specified inline query in the input field. Can be empty, in which case just the bot's username will be inserted.  \n\n**Note:** This offers an easy way for users to start using your bot in [inline mode](/bots/inline) when they are currently in a private chat with it. Especially useful when combined with [*switch\\_pm…*](https://core.telegram.org/bots/api/#answerinlinequery) actions – in this case the user will be automatically returned to the chat they switched from, skipping the chat selection screen.",
                                        })
                                        .exactOptional(),
                                      switch_inline_query_current_chat: z
                                        .string()
                                        .meta({
                                          description:
                                            "*Optional*. If set, pressing the button will insert the bot's username and the specified inline query in the current chat's input field. Can be empty, in which case only the bot's username will be inserted.  \n\nThis offers a quick way for the user to open your bot in inline mode in the same chat – good for selecting something from multiple options.",
                                        })
                                        .exactOptional(),
                                      text: z
                                        .string()
                                        .meta({ description: 'Label text on the button' }),
                                      url: z
                                        .string()
                                        .meta({
                                          description:
                                            '*Optional*. HTTP or tg:// url to be opened when button is pressed',
                                        })
                                        .exactOptional(),
                                    })
                                    .meta({
                                      description:
                                        'This object represents one button of an inline keyboard. You **must** use exactly one of the optional fields.',
                                      externalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#inlinekeyboardbutton',
                                      },
                                    }),
                                ),
                              ),
                            ),
                          )
                          .meta({
                            description:
                              'Array of button rows, each represented by an Array of [InlineKeyboardButton](https://core.telegram.org/bots/api/#inlinekeyboardbutton) objects',
                          }),
                      })
                      .meta({
                        description:
                          'This object represents an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating) that appears right next to the message it belongs to.',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                        },
                      })
                      .exactOptional(),
                    title: z
                      .string()
                      .meta({ description: '*Optional*. Title for the result' })
                      .exactOptional(),
                    type: z
                      .string()
                      .meta({ description: 'Type of the result, must be *mpeg4\\_gif*' }),
                  })
                  .meta({
                    description:
                      'Represents a link to a video animation (H.264/MPEG-4 AVC video without sound) stored on the Telegram servers. By default, this animated MPEG-4 file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the animation.',
                    externalDocs: {
                      url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedmpeg4gif',
                    },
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
                                    .meta({
                                      description: 'Unique identifier for this user or bot',
                                    }),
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
                    description: z
                      .string()
                      .meta({ description: '*Optional*. Short description of the result' })
                      .exactOptional(),
                    id: z
                      .string()
                      .meta({ description: 'Unique identifier for this result, 1-64 bytes' }),
                    input_message_content: z
                      .union([
                        z
                          .object({
                            disable_web_page_preview: z
                              .stringbool()
                              .meta({
                                description:
                                  '*Optional*. Disables link previews for links in the sent message',
                              })
                              .exactOptional(),
                            entities: z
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
                                            typeof val === 'string' &&
                                            /^-?(?:0|[1-9]\d*)$/.test(val)
                                              ? Number(val)
                                              : val,
                                          z.number().int(),
                                        )
                                        .meta({
                                          description: 'Length of the entity in UTF-16 code units',
                                        }),
                                      offset: z
                                        .preprocess(
                                          (val) =>
                                            typeof val === 'string' &&
                                            /^-?(?:0|[1-9]\d*)$/.test(val)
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
                                                typeof val === 'string' &&
                                                /^-?(?:0|[1-9]\d*)$/.test(val)
                                                  ? Number(val)
                                                  : val,
                                              z.number().int(),
                                            )
                                            .meta({
                                              description: 'Unique identifier for this user or bot',
                                            }),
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
                                            .meta({
                                              description: "*Optional*. User's or bot's last name",
                                            })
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
                                            .meta({
                                              description: "*Optional*. User's or bot's username",
                                            })
                                            .exactOptional(),
                                        })
                                        .meta({
                                          description:
                                            'This object represents a Telegram user or bot.',
                                          externalDocs: {
                                            url: 'https://core.telegram.org/bots/api/#user',
                                          },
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
                                  '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                              })
                              .exactOptional(),
                            message_text: z
                              .string()
                              .meta({
                                description: 'Text of the message to be sent, 1-4096 characters',
                              }),
                            parse_mode: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                            },
                          }),
                        z
                          .object({
                            heading: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                              })
                              .exactOptional(),
                            horizontal_accuracy: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({
                                description:
                                  '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                              })
                              .exactOptional(),
                            latitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Latitude of the location in degrees' }),
                            live_period: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                              })
                              .exactOptional(),
                            longitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Longitude of the location in degrees' }),
                            proximity_alert_radius: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                            },
                          }),
                        z
                          .object({
                            address: z.string().meta({ description: 'Address of the venue' }),
                            foursquare_id: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Foursquare identifier of the venue, if known',
                              })
                              .exactOptional(),
                            foursquare_type: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                              })
                              .exactOptional(),
                            google_place_id: z
                              .string()
                              .meta({
                                description: '*Optional*. Google Places identifier of the venue',
                              })
                              .exactOptional(),
                            google_place_type: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                              })
                              .exactOptional(),
                            latitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Latitude of the venue in degrees' }),
                            longitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Longitude of the venue in degrees' }),
                            title: z.string().meta({ description: 'Name of the venue' }),
                          })
                          .meta({
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                            },
                          }),
                        InputContactMessageContentSchema,
                      ])
                      .meta({
                        description:
                          'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                        },
                      })
                      .exactOptional(),
                    parse_mode: z
                      .string()
                      .meta({
                        description:
                          '*Optional*. Mode for parsing entities in the photo caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                      })
                      .exactOptional(),
                    photo_file_id: z
                      .string()
                      .meta({ description: 'A valid file identifier of the photo' }),
                    reply_markup: z
                      .object({
                        inline_keyboard: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.preprocess(
                                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                z.array(
                                  z
                                    .object({
                                      callback_data: z
                                        .string()
                                        .meta({
                                          description:
                                            '*Optional*. Data to be sent in a [callback query](https://core.telegram.org/bots/api/#callbackquery) to the bot when button is pressed, 1-64 bytes',
                                        })
                                        .exactOptional(),
                                      callback_game: CallbackGameSchema.exactOptional(),
                                      login_url: z
                                        .object({
                                          bot_username: z
                                            .string()
                                            .meta({
                                              description:
                                                "*Optional*. Username of a bot, which will be used for user authorization. See [Setting up a bot](https://core.telegram.org/widgets/login#setting-up-a-bot) for more details. If not specified, the current bot's username will be assumed. The *url*'s domain must be the same as the domain linked with the bot. See [Linking your domain to the bot](https://core.telegram.org/widgets/login#linking-your-domain-to-the-bot) for more details.",
                                            })
                                            .exactOptional(),
                                          forward_text: z
                                            .string()
                                            .meta({
                                              description:
                                                '*Optional*. New text of the button in forwarded messages.',
                                            })
                                            .exactOptional(),
                                          request_write_access: z
                                            .stringbool()
                                            .meta({
                                              description:
                                                '*Optional*. Pass True to request the permission for your bot to send messages to the user.',
                                            })
                                            .exactOptional(),
                                          url: z
                                            .string()
                                            .meta({
                                              description:
                                                'An HTTP URL to be opened with user authorization data added to the query string when the button is pressed. If the user refuses to provide authorization data, the original URL without information about the user will be opened. The data added is the same as described in [Receiving authorization data](https://core.telegram.org/widgets/login#receiving-authorization-data).  \n\n**NOTE:** You **must** always check the hash of the received data to verify the authentication and the integrity of the data as described in [Checking authorization](https://core.telegram.org/widgets/login#checking-authorization).',
                                            }),
                                        })
                                        .meta({
                                          description:
                                            'This object represents a parameter of the inline keyboard button used to automatically authorize a user. Serves as a great replacement for the [Telegram Login Widget](https://core.telegram.org/widgets/login) when the user is coming from Telegram. All the user needs to do is tap/click a button and confirm that they want to log in:\n\nTelegram apps support these buttons as of [version 5.7](https://telegram.org/blog/privacy-discussions-web-bots#meet-seamless-web-bots).\n\nSample bot: [@discussbot](https://t.me/discussbot)',
                                          externalDocs: {
                                            url: 'https://core.telegram.org/bots/api/#loginurl',
                                          },
                                        })
                                        .exactOptional(),
                                      pay: z
                                        .stringbool()
                                        .meta({
                                          description:
                                            '*Optional*. Specify True, to send a [Pay button](https://core.telegram.org/bots/api/#payments).  \n\n**NOTE:** This type of button **must** always be the first button in the first row.',
                                        })
                                        .exactOptional(),
                                      switch_inline_query: z
                                        .string()
                                        .meta({
                                          description:
                                            "*Optional*. If set, pressing the button will prompt the user to select one of their chats, open that chat and insert the bot's username and the specified inline query in the input field. Can be empty, in which case just the bot's username will be inserted.  \n\n**Note:** This offers an easy way for users to start using your bot in [inline mode](/bots/inline) when they are currently in a private chat with it. Especially useful when combined with [*switch\\_pm…*](https://core.telegram.org/bots/api/#answerinlinequery) actions – in this case the user will be automatically returned to the chat they switched from, skipping the chat selection screen.",
                                        })
                                        .exactOptional(),
                                      switch_inline_query_current_chat: z
                                        .string()
                                        .meta({
                                          description:
                                            "*Optional*. If set, pressing the button will insert the bot's username and the specified inline query in the current chat's input field. Can be empty, in which case only the bot's username will be inserted.  \n\nThis offers a quick way for the user to open your bot in inline mode in the same chat – good for selecting something from multiple options.",
                                        })
                                        .exactOptional(),
                                      text: z
                                        .string()
                                        .meta({ description: 'Label text on the button' }),
                                      url: z
                                        .string()
                                        .meta({
                                          description:
                                            '*Optional*. HTTP or tg:// url to be opened when button is pressed',
                                        })
                                        .exactOptional(),
                                    })
                                    .meta({
                                      description:
                                        'This object represents one button of an inline keyboard. You **must** use exactly one of the optional fields.',
                                      externalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#inlinekeyboardbutton',
                                      },
                                    }),
                                ),
                              ),
                            ),
                          )
                          .meta({
                            description:
                              'Array of button rows, each represented by an Array of [InlineKeyboardButton](https://core.telegram.org/bots/api/#inlinekeyboardbutton) objects',
                          }),
                      })
                      .meta({
                        description:
                          'This object represents an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating) that appears right next to the message it belongs to.',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                        },
                      })
                      .exactOptional(),
                    title: z
                      .string()
                      .meta({ description: '*Optional*. Title for the result' })
                      .exactOptional(),
                    type: z.string().meta({ description: 'Type of the result, must be *photo*' }),
                  })
                  .meta({
                    description:
                      'Represents a link to a photo stored on the Telegram servers. By default, this photo will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the photo.',
                    externalDocs: {
                      url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedphoto',
                    },
                  }),
                z
                  .object({
                    id: z
                      .string()
                      .meta({ description: 'Unique identifier for this result, 1-64 bytes' }),
                    input_message_content: z
                      .union([
                        z
                          .object({
                            disable_web_page_preview: z
                              .stringbool()
                              .meta({
                                description:
                                  '*Optional*. Disables link previews for links in the sent message',
                              })
                              .exactOptional(),
                            entities: z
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
                                            typeof val === 'string' &&
                                            /^-?(?:0|[1-9]\d*)$/.test(val)
                                              ? Number(val)
                                              : val,
                                          z.number().int(),
                                        )
                                        .meta({
                                          description: 'Length of the entity in UTF-16 code units',
                                        }),
                                      offset: z
                                        .preprocess(
                                          (val) =>
                                            typeof val === 'string' &&
                                            /^-?(?:0|[1-9]\d*)$/.test(val)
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
                                                typeof val === 'string' &&
                                                /^-?(?:0|[1-9]\d*)$/.test(val)
                                                  ? Number(val)
                                                  : val,
                                              z.number().int(),
                                            )
                                            .meta({
                                              description: 'Unique identifier for this user or bot',
                                            }),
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
                                            .meta({
                                              description: "*Optional*. User's or bot's last name",
                                            })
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
                                            .meta({
                                              description: "*Optional*. User's or bot's username",
                                            })
                                            .exactOptional(),
                                        })
                                        .meta({
                                          description:
                                            'This object represents a Telegram user or bot.',
                                          externalDocs: {
                                            url: 'https://core.telegram.org/bots/api/#user',
                                          },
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
                                  '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                              })
                              .exactOptional(),
                            message_text: z
                              .string()
                              .meta({
                                description: 'Text of the message to be sent, 1-4096 characters',
                              }),
                            parse_mode: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                            },
                          }),
                        z
                          .object({
                            heading: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                              })
                              .exactOptional(),
                            horizontal_accuracy: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({
                                description:
                                  '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                              })
                              .exactOptional(),
                            latitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Latitude of the location in degrees' }),
                            live_period: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                              })
                              .exactOptional(),
                            longitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Longitude of the location in degrees' }),
                            proximity_alert_radius: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                            },
                          }),
                        z
                          .object({
                            address: z.string().meta({ description: 'Address of the venue' }),
                            foursquare_id: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Foursquare identifier of the venue, if known',
                              })
                              .exactOptional(),
                            foursquare_type: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                              })
                              .exactOptional(),
                            google_place_id: z
                              .string()
                              .meta({
                                description: '*Optional*. Google Places identifier of the venue',
                              })
                              .exactOptional(),
                            google_place_type: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                              })
                              .exactOptional(),
                            latitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Latitude of the venue in degrees' }),
                            longitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Longitude of the venue in degrees' }),
                            title: z.string().meta({ description: 'Name of the venue' }),
                          })
                          .meta({
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                            },
                          }),
                        InputContactMessageContentSchema,
                      ])
                      .meta({
                        description:
                          'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                        },
                      })
                      .exactOptional(),
                    reply_markup: z
                      .object({
                        inline_keyboard: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.preprocess(
                                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                z.array(
                                  z
                                    .object({
                                      callback_data: z
                                        .string()
                                        .meta({
                                          description:
                                            '*Optional*. Data to be sent in a [callback query](https://core.telegram.org/bots/api/#callbackquery) to the bot when button is pressed, 1-64 bytes',
                                        })
                                        .exactOptional(),
                                      callback_game: CallbackGameSchema.exactOptional(),
                                      login_url: z
                                        .object({
                                          bot_username: z
                                            .string()
                                            .meta({
                                              description:
                                                "*Optional*. Username of a bot, which will be used for user authorization. See [Setting up a bot](https://core.telegram.org/widgets/login#setting-up-a-bot) for more details. If not specified, the current bot's username will be assumed. The *url*'s domain must be the same as the domain linked with the bot. See [Linking your domain to the bot](https://core.telegram.org/widgets/login#linking-your-domain-to-the-bot) for more details.",
                                            })
                                            .exactOptional(),
                                          forward_text: z
                                            .string()
                                            .meta({
                                              description:
                                                '*Optional*. New text of the button in forwarded messages.',
                                            })
                                            .exactOptional(),
                                          request_write_access: z
                                            .stringbool()
                                            .meta({
                                              description:
                                                '*Optional*. Pass True to request the permission for your bot to send messages to the user.',
                                            })
                                            .exactOptional(),
                                          url: z
                                            .string()
                                            .meta({
                                              description:
                                                'An HTTP URL to be opened with user authorization data added to the query string when the button is pressed. If the user refuses to provide authorization data, the original URL without information about the user will be opened. The data added is the same as described in [Receiving authorization data](https://core.telegram.org/widgets/login#receiving-authorization-data).  \n\n**NOTE:** You **must** always check the hash of the received data to verify the authentication and the integrity of the data as described in [Checking authorization](https://core.telegram.org/widgets/login#checking-authorization).',
                                            }),
                                        })
                                        .meta({
                                          description:
                                            'This object represents a parameter of the inline keyboard button used to automatically authorize a user. Serves as a great replacement for the [Telegram Login Widget](https://core.telegram.org/widgets/login) when the user is coming from Telegram. All the user needs to do is tap/click a button and confirm that they want to log in:\n\nTelegram apps support these buttons as of [version 5.7](https://telegram.org/blog/privacy-discussions-web-bots#meet-seamless-web-bots).\n\nSample bot: [@discussbot](https://t.me/discussbot)',
                                          externalDocs: {
                                            url: 'https://core.telegram.org/bots/api/#loginurl',
                                          },
                                        })
                                        .exactOptional(),
                                      pay: z
                                        .stringbool()
                                        .meta({
                                          description:
                                            '*Optional*. Specify True, to send a [Pay button](https://core.telegram.org/bots/api/#payments).  \n\n**NOTE:** This type of button **must** always be the first button in the first row.',
                                        })
                                        .exactOptional(),
                                      switch_inline_query: z
                                        .string()
                                        .meta({
                                          description:
                                            "*Optional*. If set, pressing the button will prompt the user to select one of their chats, open that chat and insert the bot's username and the specified inline query in the input field. Can be empty, in which case just the bot's username will be inserted.  \n\n**Note:** This offers an easy way for users to start using your bot in [inline mode](/bots/inline) when they are currently in a private chat with it. Especially useful when combined with [*switch\\_pm…*](https://core.telegram.org/bots/api/#answerinlinequery) actions – in this case the user will be automatically returned to the chat they switched from, skipping the chat selection screen.",
                                        })
                                        .exactOptional(),
                                      switch_inline_query_current_chat: z
                                        .string()
                                        .meta({
                                          description:
                                            "*Optional*. If set, pressing the button will insert the bot's username and the specified inline query in the current chat's input field. Can be empty, in which case only the bot's username will be inserted.  \n\nThis offers a quick way for the user to open your bot in inline mode in the same chat – good for selecting something from multiple options.",
                                        })
                                        .exactOptional(),
                                      text: z
                                        .string()
                                        .meta({ description: 'Label text on the button' }),
                                      url: z
                                        .string()
                                        .meta({
                                          description:
                                            '*Optional*. HTTP or tg:// url to be opened when button is pressed',
                                        })
                                        .exactOptional(),
                                    })
                                    .meta({
                                      description:
                                        'This object represents one button of an inline keyboard. You **must** use exactly one of the optional fields.',
                                      externalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#inlinekeyboardbutton',
                                      },
                                    }),
                                ),
                              ),
                            ),
                          )
                          .meta({
                            description:
                              'Array of button rows, each represented by an Array of [InlineKeyboardButton](https://core.telegram.org/bots/api/#inlinekeyboardbutton) objects',
                          }),
                      })
                      .meta({
                        description:
                          'This object represents an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating) that appears right next to the message it belongs to.',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                        },
                      })
                      .exactOptional(),
                    sticker_file_id: z
                      .string()
                      .meta({ description: 'A valid file identifier of the sticker' }),
                    type: z.string().meta({ description: 'Type of the result, must be *sticker*' }),
                  })
                  .meta({
                    description:
                      'Represents a link to a sticker stored on the Telegram servers. By default, this sticker will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the sticker.',
                    externalDocs: {
                      url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedsticker',
                    },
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
                                    .meta({
                                      description: 'Unique identifier for this user or bot',
                                    }),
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
                    description: z
                      .string()
                      .meta({ description: '*Optional*. Short description of the result' })
                      .exactOptional(),
                    id: z
                      .string()
                      .meta({ description: 'Unique identifier for this result, 1-64 bytes' }),
                    input_message_content: z
                      .union([
                        z
                          .object({
                            disable_web_page_preview: z
                              .stringbool()
                              .meta({
                                description:
                                  '*Optional*. Disables link previews for links in the sent message',
                              })
                              .exactOptional(),
                            entities: z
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
                                            typeof val === 'string' &&
                                            /^-?(?:0|[1-9]\d*)$/.test(val)
                                              ? Number(val)
                                              : val,
                                          z.number().int(),
                                        )
                                        .meta({
                                          description: 'Length of the entity in UTF-16 code units',
                                        }),
                                      offset: z
                                        .preprocess(
                                          (val) =>
                                            typeof val === 'string' &&
                                            /^-?(?:0|[1-9]\d*)$/.test(val)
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
                                                typeof val === 'string' &&
                                                /^-?(?:0|[1-9]\d*)$/.test(val)
                                                  ? Number(val)
                                                  : val,
                                              z.number().int(),
                                            )
                                            .meta({
                                              description: 'Unique identifier for this user or bot',
                                            }),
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
                                            .meta({
                                              description: "*Optional*. User's or bot's last name",
                                            })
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
                                            .meta({
                                              description: "*Optional*. User's or bot's username",
                                            })
                                            .exactOptional(),
                                        })
                                        .meta({
                                          description:
                                            'This object represents a Telegram user or bot.',
                                          externalDocs: {
                                            url: 'https://core.telegram.org/bots/api/#user',
                                          },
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
                                  '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                              })
                              .exactOptional(),
                            message_text: z
                              .string()
                              .meta({
                                description: 'Text of the message to be sent, 1-4096 characters',
                              }),
                            parse_mode: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                            },
                          }),
                        z
                          .object({
                            heading: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                              })
                              .exactOptional(),
                            horizontal_accuracy: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({
                                description:
                                  '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                              })
                              .exactOptional(),
                            latitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Latitude of the location in degrees' }),
                            live_period: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                              })
                              .exactOptional(),
                            longitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Longitude of the location in degrees' }),
                            proximity_alert_radius: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                            },
                          }),
                        z
                          .object({
                            address: z.string().meta({ description: 'Address of the venue' }),
                            foursquare_id: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Foursquare identifier of the venue, if known',
                              })
                              .exactOptional(),
                            foursquare_type: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                              })
                              .exactOptional(),
                            google_place_id: z
                              .string()
                              .meta({
                                description: '*Optional*. Google Places identifier of the venue',
                              })
                              .exactOptional(),
                            google_place_type: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                              })
                              .exactOptional(),
                            latitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Latitude of the venue in degrees' }),
                            longitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Longitude of the venue in degrees' }),
                            title: z.string().meta({ description: 'Name of the venue' }),
                          })
                          .meta({
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                            },
                          }),
                        InputContactMessageContentSchema,
                      ])
                      .meta({
                        description:
                          'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                        },
                      })
                      .exactOptional(),
                    parse_mode: z
                      .string()
                      .meta({
                        description:
                          '*Optional*. Mode for parsing entities in the video caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                      })
                      .exactOptional(),
                    reply_markup: z
                      .object({
                        inline_keyboard: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.preprocess(
                                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                z.array(
                                  z
                                    .object({
                                      callback_data: z
                                        .string()
                                        .meta({
                                          description:
                                            '*Optional*. Data to be sent in a [callback query](https://core.telegram.org/bots/api/#callbackquery) to the bot when button is pressed, 1-64 bytes',
                                        })
                                        .exactOptional(),
                                      callback_game: CallbackGameSchema.exactOptional(),
                                      login_url: z
                                        .object({
                                          bot_username: z
                                            .string()
                                            .meta({
                                              description:
                                                "*Optional*. Username of a bot, which will be used for user authorization. See [Setting up a bot](https://core.telegram.org/widgets/login#setting-up-a-bot) for more details. If not specified, the current bot's username will be assumed. The *url*'s domain must be the same as the domain linked with the bot. See [Linking your domain to the bot](https://core.telegram.org/widgets/login#linking-your-domain-to-the-bot) for more details.",
                                            })
                                            .exactOptional(),
                                          forward_text: z
                                            .string()
                                            .meta({
                                              description:
                                                '*Optional*. New text of the button in forwarded messages.',
                                            })
                                            .exactOptional(),
                                          request_write_access: z
                                            .stringbool()
                                            .meta({
                                              description:
                                                '*Optional*. Pass True to request the permission for your bot to send messages to the user.',
                                            })
                                            .exactOptional(),
                                          url: z
                                            .string()
                                            .meta({
                                              description:
                                                'An HTTP URL to be opened with user authorization data added to the query string when the button is pressed. If the user refuses to provide authorization data, the original URL without information about the user will be opened. The data added is the same as described in [Receiving authorization data](https://core.telegram.org/widgets/login#receiving-authorization-data).  \n\n**NOTE:** You **must** always check the hash of the received data to verify the authentication and the integrity of the data as described in [Checking authorization](https://core.telegram.org/widgets/login#checking-authorization).',
                                            }),
                                        })
                                        .meta({
                                          description:
                                            'This object represents a parameter of the inline keyboard button used to automatically authorize a user. Serves as a great replacement for the [Telegram Login Widget](https://core.telegram.org/widgets/login) when the user is coming from Telegram. All the user needs to do is tap/click a button and confirm that they want to log in:\n\nTelegram apps support these buttons as of [version 5.7](https://telegram.org/blog/privacy-discussions-web-bots#meet-seamless-web-bots).\n\nSample bot: [@discussbot](https://t.me/discussbot)',
                                          externalDocs: {
                                            url: 'https://core.telegram.org/bots/api/#loginurl',
                                          },
                                        })
                                        .exactOptional(),
                                      pay: z
                                        .stringbool()
                                        .meta({
                                          description:
                                            '*Optional*. Specify True, to send a [Pay button](https://core.telegram.org/bots/api/#payments).  \n\n**NOTE:** This type of button **must** always be the first button in the first row.',
                                        })
                                        .exactOptional(),
                                      switch_inline_query: z
                                        .string()
                                        .meta({
                                          description:
                                            "*Optional*. If set, pressing the button will prompt the user to select one of their chats, open that chat and insert the bot's username and the specified inline query in the input field. Can be empty, in which case just the bot's username will be inserted.  \n\n**Note:** This offers an easy way for users to start using your bot in [inline mode](/bots/inline) when they are currently in a private chat with it. Especially useful when combined with [*switch\\_pm…*](https://core.telegram.org/bots/api/#answerinlinequery) actions – in this case the user will be automatically returned to the chat they switched from, skipping the chat selection screen.",
                                        })
                                        .exactOptional(),
                                      switch_inline_query_current_chat: z
                                        .string()
                                        .meta({
                                          description:
                                            "*Optional*. If set, pressing the button will insert the bot's username and the specified inline query in the current chat's input field. Can be empty, in which case only the bot's username will be inserted.  \n\nThis offers a quick way for the user to open your bot in inline mode in the same chat – good for selecting something from multiple options.",
                                        })
                                        .exactOptional(),
                                      text: z
                                        .string()
                                        .meta({ description: 'Label text on the button' }),
                                      url: z
                                        .string()
                                        .meta({
                                          description:
                                            '*Optional*. HTTP or tg:// url to be opened when button is pressed',
                                        })
                                        .exactOptional(),
                                    })
                                    .meta({
                                      description:
                                        'This object represents one button of an inline keyboard. You **must** use exactly one of the optional fields.',
                                      externalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#inlinekeyboardbutton',
                                      },
                                    }),
                                ),
                              ),
                            ),
                          )
                          .meta({
                            description:
                              'Array of button rows, each represented by an Array of [InlineKeyboardButton](https://core.telegram.org/bots/api/#inlinekeyboardbutton) objects',
                          }),
                      })
                      .meta({
                        description:
                          'This object represents an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating) that appears right next to the message it belongs to.',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                        },
                      })
                      .exactOptional(),
                    title: z.string().meta({ description: 'Title for the result' }),
                    type: z.string().meta({ description: 'Type of the result, must be *video*' }),
                    video_file_id: z
                      .string()
                      .meta({ description: 'A valid file identifier for the video file' }),
                  })
                  .meta({
                    description:
                      'Represents a link to a video file stored on the Telegram servers. By default, this video file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the video.',
                    externalDocs: {
                      url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedvideo',
                    },
                  }),
                z
                  .object({
                    caption: z
                      .string()
                      .meta({
                        description:
                          '*Optional*. Caption, 0-1024 characters after entities parsing',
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
                                    .meta({
                                      description: 'Unique identifier for this user or bot',
                                    }),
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
                    id: z
                      .string()
                      .meta({ description: 'Unique identifier for this result, 1-64 bytes' }),
                    input_message_content: z
                      .union([
                        z
                          .object({
                            disable_web_page_preview: z
                              .stringbool()
                              .meta({
                                description:
                                  '*Optional*. Disables link previews for links in the sent message',
                              })
                              .exactOptional(),
                            entities: z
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
                                            typeof val === 'string' &&
                                            /^-?(?:0|[1-9]\d*)$/.test(val)
                                              ? Number(val)
                                              : val,
                                          z.number().int(),
                                        )
                                        .meta({
                                          description: 'Length of the entity in UTF-16 code units',
                                        }),
                                      offset: z
                                        .preprocess(
                                          (val) =>
                                            typeof val === 'string' &&
                                            /^-?(?:0|[1-9]\d*)$/.test(val)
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
                                                typeof val === 'string' &&
                                                /^-?(?:0|[1-9]\d*)$/.test(val)
                                                  ? Number(val)
                                                  : val,
                                              z.number().int(),
                                            )
                                            .meta({
                                              description: 'Unique identifier for this user or bot',
                                            }),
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
                                            .meta({
                                              description: "*Optional*. User's or bot's last name",
                                            })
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
                                            .meta({
                                              description: "*Optional*. User's or bot's username",
                                            })
                                            .exactOptional(),
                                        })
                                        .meta({
                                          description:
                                            'This object represents a Telegram user or bot.',
                                          externalDocs: {
                                            url: 'https://core.telegram.org/bots/api/#user',
                                          },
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
                                  '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                              })
                              .exactOptional(),
                            message_text: z
                              .string()
                              .meta({
                                description: 'Text of the message to be sent, 1-4096 characters',
                              }),
                            parse_mode: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                            },
                          }),
                        z
                          .object({
                            heading: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                              })
                              .exactOptional(),
                            horizontal_accuracy: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({
                                description:
                                  '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                              })
                              .exactOptional(),
                            latitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Latitude of the location in degrees' }),
                            live_period: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                              })
                              .exactOptional(),
                            longitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Longitude of the location in degrees' }),
                            proximity_alert_radius: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                            },
                          }),
                        z
                          .object({
                            address: z.string().meta({ description: 'Address of the venue' }),
                            foursquare_id: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Foursquare identifier of the venue, if known',
                              })
                              .exactOptional(),
                            foursquare_type: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                              })
                              .exactOptional(),
                            google_place_id: z
                              .string()
                              .meta({
                                description: '*Optional*. Google Places identifier of the venue',
                              })
                              .exactOptional(),
                            google_place_type: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                              })
                              .exactOptional(),
                            latitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Latitude of the venue in degrees' }),
                            longitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Longitude of the venue in degrees' }),
                            title: z.string().meta({ description: 'Name of the venue' }),
                          })
                          .meta({
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                            },
                          }),
                        InputContactMessageContentSchema,
                      ])
                      .meta({
                        description:
                          'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                        },
                      })
                      .exactOptional(),
                    parse_mode: z
                      .string()
                      .meta({
                        description:
                          '*Optional*. Mode for parsing entities in the voice message caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                      })
                      .exactOptional(),
                    reply_markup: z
                      .object({
                        inline_keyboard: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.preprocess(
                                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                z.array(
                                  z
                                    .object({
                                      callback_data: z
                                        .string()
                                        .meta({
                                          description:
                                            '*Optional*. Data to be sent in a [callback query](https://core.telegram.org/bots/api/#callbackquery) to the bot when button is pressed, 1-64 bytes',
                                        })
                                        .exactOptional(),
                                      callback_game: CallbackGameSchema.exactOptional(),
                                      login_url: z
                                        .object({
                                          bot_username: z
                                            .string()
                                            .meta({
                                              description:
                                                "*Optional*. Username of a bot, which will be used for user authorization. See [Setting up a bot](https://core.telegram.org/widgets/login#setting-up-a-bot) for more details. If not specified, the current bot's username will be assumed. The *url*'s domain must be the same as the domain linked with the bot. See [Linking your domain to the bot](https://core.telegram.org/widgets/login#linking-your-domain-to-the-bot) for more details.",
                                            })
                                            .exactOptional(),
                                          forward_text: z
                                            .string()
                                            .meta({
                                              description:
                                                '*Optional*. New text of the button in forwarded messages.',
                                            })
                                            .exactOptional(),
                                          request_write_access: z
                                            .stringbool()
                                            .meta({
                                              description:
                                                '*Optional*. Pass True to request the permission for your bot to send messages to the user.',
                                            })
                                            .exactOptional(),
                                          url: z
                                            .string()
                                            .meta({
                                              description:
                                                'An HTTP URL to be opened with user authorization data added to the query string when the button is pressed. If the user refuses to provide authorization data, the original URL without information about the user will be opened. The data added is the same as described in [Receiving authorization data](https://core.telegram.org/widgets/login#receiving-authorization-data).  \n\n**NOTE:** You **must** always check the hash of the received data to verify the authentication and the integrity of the data as described in [Checking authorization](https://core.telegram.org/widgets/login#checking-authorization).',
                                            }),
                                        })
                                        .meta({
                                          description:
                                            'This object represents a parameter of the inline keyboard button used to automatically authorize a user. Serves as a great replacement for the [Telegram Login Widget](https://core.telegram.org/widgets/login) when the user is coming from Telegram. All the user needs to do is tap/click a button and confirm that they want to log in:\n\nTelegram apps support these buttons as of [version 5.7](https://telegram.org/blog/privacy-discussions-web-bots#meet-seamless-web-bots).\n\nSample bot: [@discussbot](https://t.me/discussbot)',
                                          externalDocs: {
                                            url: 'https://core.telegram.org/bots/api/#loginurl',
                                          },
                                        })
                                        .exactOptional(),
                                      pay: z
                                        .stringbool()
                                        .meta({
                                          description:
                                            '*Optional*. Specify True, to send a [Pay button](https://core.telegram.org/bots/api/#payments).  \n\n**NOTE:** This type of button **must** always be the first button in the first row.',
                                        })
                                        .exactOptional(),
                                      switch_inline_query: z
                                        .string()
                                        .meta({
                                          description:
                                            "*Optional*. If set, pressing the button will prompt the user to select one of their chats, open that chat and insert the bot's username and the specified inline query in the input field. Can be empty, in which case just the bot's username will be inserted.  \n\n**Note:** This offers an easy way for users to start using your bot in [inline mode](/bots/inline) when they are currently in a private chat with it. Especially useful when combined with [*switch\\_pm…*](https://core.telegram.org/bots/api/#answerinlinequery) actions – in this case the user will be automatically returned to the chat they switched from, skipping the chat selection screen.",
                                        })
                                        .exactOptional(),
                                      switch_inline_query_current_chat: z
                                        .string()
                                        .meta({
                                          description:
                                            "*Optional*. If set, pressing the button will insert the bot's username and the specified inline query in the current chat's input field. Can be empty, in which case only the bot's username will be inserted.  \n\nThis offers a quick way for the user to open your bot in inline mode in the same chat – good for selecting something from multiple options.",
                                        })
                                        .exactOptional(),
                                      text: z
                                        .string()
                                        .meta({ description: 'Label text on the button' }),
                                      url: z
                                        .string()
                                        .meta({
                                          description:
                                            '*Optional*. HTTP or tg:// url to be opened when button is pressed',
                                        })
                                        .exactOptional(),
                                    })
                                    .meta({
                                      description:
                                        'This object represents one button of an inline keyboard. You **must** use exactly one of the optional fields.',
                                      externalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#inlinekeyboardbutton',
                                      },
                                    }),
                                ),
                              ),
                            ),
                          )
                          .meta({
                            description:
                              'Array of button rows, each represented by an Array of [InlineKeyboardButton](https://core.telegram.org/bots/api/#inlinekeyboardbutton) objects',
                          }),
                      })
                      .meta({
                        description:
                          'This object represents an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating) that appears right next to the message it belongs to.',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                        },
                      })
                      .exactOptional(),
                    title: z.string().meta({ description: 'Voice message title' }),
                    type: z.string().meta({ description: 'Type of the result, must be *voice*' }),
                    voice_file_id: z
                      .string()
                      .meta({ description: 'A valid file identifier for the voice message' }),
                  })
                  .meta({
                    description:
                      'Represents a link to a voice message stored on the Telegram servers. By default, this voice message will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the voice message.',
                    externalDocs: {
                      url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedvoice',
                    },
                  }),
                z
                  .object({
                    description: z
                      .string()
                      .meta({ description: '*Optional*. Short description of the result' })
                      .exactOptional(),
                    hide_url: z
                      .stringbool()
                      .meta({
                        description:
                          "*Optional*. Pass *True*, if you don't want the URL to be shown in the message",
                      })
                      .exactOptional(),
                    id: z
                      .string()
                      .meta({ description: 'Unique identifier for this result, 1-64 Bytes' }),
                    input_message_content: z
                      .union([
                        z
                          .object({
                            disable_web_page_preview: z
                              .stringbool()
                              .meta({
                                description:
                                  '*Optional*. Disables link previews for links in the sent message',
                              })
                              .exactOptional(),
                            entities: z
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
                                            typeof val === 'string' &&
                                            /^-?(?:0|[1-9]\d*)$/.test(val)
                                              ? Number(val)
                                              : val,
                                          z.number().int(),
                                        )
                                        .meta({
                                          description: 'Length of the entity in UTF-16 code units',
                                        }),
                                      offset: z
                                        .preprocess(
                                          (val) =>
                                            typeof val === 'string' &&
                                            /^-?(?:0|[1-9]\d*)$/.test(val)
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
                                                typeof val === 'string' &&
                                                /^-?(?:0|[1-9]\d*)$/.test(val)
                                                  ? Number(val)
                                                  : val,
                                              z.number().int(),
                                            )
                                            .meta({
                                              description: 'Unique identifier for this user or bot',
                                            }),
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
                                            .meta({
                                              description: "*Optional*. User's or bot's last name",
                                            })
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
                                            .meta({
                                              description: "*Optional*. User's or bot's username",
                                            })
                                            .exactOptional(),
                                        })
                                        .meta({
                                          description:
                                            'This object represents a Telegram user or bot.',
                                          externalDocs: {
                                            url: 'https://core.telegram.org/bots/api/#user',
                                          },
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
                                  '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                              })
                              .exactOptional(),
                            message_text: z
                              .string()
                              .meta({
                                description: 'Text of the message to be sent, 1-4096 characters',
                              }),
                            parse_mode: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                            },
                          }),
                        z
                          .object({
                            heading: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                              })
                              .exactOptional(),
                            horizontal_accuracy: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({
                                description:
                                  '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                              })
                              .exactOptional(),
                            latitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Latitude of the location in degrees' }),
                            live_period: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                              })
                              .exactOptional(),
                            longitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Longitude of the location in degrees' }),
                            proximity_alert_radius: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                            },
                          }),
                        z
                          .object({
                            address: z.string().meta({ description: 'Address of the venue' }),
                            foursquare_id: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Foursquare identifier of the venue, if known',
                              })
                              .exactOptional(),
                            foursquare_type: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                              })
                              .exactOptional(),
                            google_place_id: z
                              .string()
                              .meta({
                                description: '*Optional*. Google Places identifier of the venue',
                              })
                              .exactOptional(),
                            google_place_type: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                              })
                              .exactOptional(),
                            latitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Latitude of the venue in degrees' }),
                            longitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Longitude of the venue in degrees' }),
                            title: z.string().meta({ description: 'Name of the venue' }),
                          })
                          .meta({
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                            },
                          }),
                        InputContactMessageContentSchema,
                      ])
                      .meta({
                        description:
                          'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                        },
                      }),
                    reply_markup: z
                      .object({
                        inline_keyboard: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.preprocess(
                                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                z.array(
                                  z
                                    .object({
                                      callback_data: z
                                        .string()
                                        .meta({
                                          description:
                                            '*Optional*. Data to be sent in a [callback query](https://core.telegram.org/bots/api/#callbackquery) to the bot when button is pressed, 1-64 bytes',
                                        })
                                        .exactOptional(),
                                      callback_game: CallbackGameSchema.exactOptional(),
                                      login_url: z
                                        .object({
                                          bot_username: z
                                            .string()
                                            .meta({
                                              description:
                                                "*Optional*. Username of a bot, which will be used for user authorization. See [Setting up a bot](https://core.telegram.org/widgets/login#setting-up-a-bot) for more details. If not specified, the current bot's username will be assumed. The *url*'s domain must be the same as the domain linked with the bot. See [Linking your domain to the bot](https://core.telegram.org/widgets/login#linking-your-domain-to-the-bot) for more details.",
                                            })
                                            .exactOptional(),
                                          forward_text: z
                                            .string()
                                            .meta({
                                              description:
                                                '*Optional*. New text of the button in forwarded messages.',
                                            })
                                            .exactOptional(),
                                          request_write_access: z
                                            .stringbool()
                                            .meta({
                                              description:
                                                '*Optional*. Pass True to request the permission for your bot to send messages to the user.',
                                            })
                                            .exactOptional(),
                                          url: z
                                            .string()
                                            .meta({
                                              description:
                                                'An HTTP URL to be opened with user authorization data added to the query string when the button is pressed. If the user refuses to provide authorization data, the original URL without information about the user will be opened. The data added is the same as described in [Receiving authorization data](https://core.telegram.org/widgets/login#receiving-authorization-data).  \n\n**NOTE:** You **must** always check the hash of the received data to verify the authentication and the integrity of the data as described in [Checking authorization](https://core.telegram.org/widgets/login#checking-authorization).',
                                            }),
                                        })
                                        .meta({
                                          description:
                                            'This object represents a parameter of the inline keyboard button used to automatically authorize a user. Serves as a great replacement for the [Telegram Login Widget](https://core.telegram.org/widgets/login) when the user is coming from Telegram. All the user needs to do is tap/click a button and confirm that they want to log in:\n\nTelegram apps support these buttons as of [version 5.7](https://telegram.org/blog/privacy-discussions-web-bots#meet-seamless-web-bots).\n\nSample bot: [@discussbot](https://t.me/discussbot)',
                                          externalDocs: {
                                            url: 'https://core.telegram.org/bots/api/#loginurl',
                                          },
                                        })
                                        .exactOptional(),
                                      pay: z
                                        .stringbool()
                                        .meta({
                                          description:
                                            '*Optional*. Specify True, to send a [Pay button](https://core.telegram.org/bots/api/#payments).  \n\n**NOTE:** This type of button **must** always be the first button in the first row.',
                                        })
                                        .exactOptional(),
                                      switch_inline_query: z
                                        .string()
                                        .meta({
                                          description:
                                            "*Optional*. If set, pressing the button will prompt the user to select one of their chats, open that chat and insert the bot's username and the specified inline query in the input field. Can be empty, in which case just the bot's username will be inserted.  \n\n**Note:** This offers an easy way for users to start using your bot in [inline mode](/bots/inline) when they are currently in a private chat with it. Especially useful when combined with [*switch\\_pm…*](https://core.telegram.org/bots/api/#answerinlinequery) actions – in this case the user will be automatically returned to the chat they switched from, skipping the chat selection screen.",
                                        })
                                        .exactOptional(),
                                      switch_inline_query_current_chat: z
                                        .string()
                                        .meta({
                                          description:
                                            "*Optional*. If set, pressing the button will insert the bot's username and the specified inline query in the current chat's input field. Can be empty, in which case only the bot's username will be inserted.  \n\nThis offers a quick way for the user to open your bot in inline mode in the same chat – good for selecting something from multiple options.",
                                        })
                                        .exactOptional(),
                                      text: z
                                        .string()
                                        .meta({ description: 'Label text on the button' }),
                                      url: z
                                        .string()
                                        .meta({
                                          description:
                                            '*Optional*. HTTP or tg:// url to be opened when button is pressed',
                                        })
                                        .exactOptional(),
                                    })
                                    .meta({
                                      description:
                                        'This object represents one button of an inline keyboard. You **must** use exactly one of the optional fields.',
                                      externalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#inlinekeyboardbutton',
                                      },
                                    }),
                                ),
                              ),
                            ),
                          )
                          .meta({
                            description:
                              'Array of button rows, each represented by an Array of [InlineKeyboardButton](https://core.telegram.org/bots/api/#inlinekeyboardbutton) objects',
                          }),
                      })
                      .meta({
                        description:
                          'This object represents an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating) that appears right next to the message it belongs to.',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                        },
                      })
                      .exactOptional(),
                    thumb_height: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .meta({ description: '*Optional*. Thumbnail height' })
                      .exactOptional(),
                    thumb_url: z
                      .string()
                      .meta({ description: '*Optional*. Url of the thumbnail for the result' })
                      .exactOptional(),
                    thumb_width: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .meta({ description: '*Optional*. Thumbnail width' })
                      .exactOptional(),
                    title: z.string().meta({ description: 'Title of the result' }),
                    type: z.string().meta({ description: 'Type of the result, must be *article*' }),
                    url: z
                      .string()
                      .meta({ description: '*Optional*. URL of the result' })
                      .exactOptional(),
                  })
                  .meta({
                    description: 'Represents a link to an article or web page.',
                    externalDocs: {
                      url: 'https://core.telegram.org/bots/api/#inlinequeryresultarticle',
                    },
                  }),
                z
                  .object({
                    audio_duration: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .meta({ description: '*Optional*. Audio duration in seconds' })
                      .exactOptional(),
                    audio_url: z.string().meta({ description: 'A valid URL for the audio file' }),
                    caption: z
                      .string()
                      .meta({
                        description:
                          '*Optional*. Caption, 0-1024 characters after entities parsing',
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
                                    .meta({
                                      description: 'Unique identifier for this user or bot',
                                    }),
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
                    id: z
                      .string()
                      .meta({ description: 'Unique identifier for this result, 1-64 bytes' }),
                    input_message_content: z
                      .union([
                        z
                          .object({
                            disable_web_page_preview: z
                              .stringbool()
                              .meta({
                                description:
                                  '*Optional*. Disables link previews for links in the sent message',
                              })
                              .exactOptional(),
                            entities: z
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
                                            typeof val === 'string' &&
                                            /^-?(?:0|[1-9]\d*)$/.test(val)
                                              ? Number(val)
                                              : val,
                                          z.number().int(),
                                        )
                                        .meta({
                                          description: 'Length of the entity in UTF-16 code units',
                                        }),
                                      offset: z
                                        .preprocess(
                                          (val) =>
                                            typeof val === 'string' &&
                                            /^-?(?:0|[1-9]\d*)$/.test(val)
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
                                                typeof val === 'string' &&
                                                /^-?(?:0|[1-9]\d*)$/.test(val)
                                                  ? Number(val)
                                                  : val,
                                              z.number().int(),
                                            )
                                            .meta({
                                              description: 'Unique identifier for this user or bot',
                                            }),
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
                                            .meta({
                                              description: "*Optional*. User's or bot's last name",
                                            })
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
                                            .meta({
                                              description: "*Optional*. User's or bot's username",
                                            })
                                            .exactOptional(),
                                        })
                                        .meta({
                                          description:
                                            'This object represents a Telegram user or bot.',
                                          externalDocs: {
                                            url: 'https://core.telegram.org/bots/api/#user',
                                          },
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
                                  '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                              })
                              .exactOptional(),
                            message_text: z
                              .string()
                              .meta({
                                description: 'Text of the message to be sent, 1-4096 characters',
                              }),
                            parse_mode: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                            },
                          }),
                        z
                          .object({
                            heading: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                              })
                              .exactOptional(),
                            horizontal_accuracy: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({
                                description:
                                  '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                              })
                              .exactOptional(),
                            latitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Latitude of the location in degrees' }),
                            live_period: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                              })
                              .exactOptional(),
                            longitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Longitude of the location in degrees' }),
                            proximity_alert_radius: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                            },
                          }),
                        z
                          .object({
                            address: z.string().meta({ description: 'Address of the venue' }),
                            foursquare_id: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Foursquare identifier of the venue, if known',
                              })
                              .exactOptional(),
                            foursquare_type: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                              })
                              .exactOptional(),
                            google_place_id: z
                              .string()
                              .meta({
                                description: '*Optional*. Google Places identifier of the venue',
                              })
                              .exactOptional(),
                            google_place_type: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                              })
                              .exactOptional(),
                            latitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Latitude of the venue in degrees' }),
                            longitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Longitude of the venue in degrees' }),
                            title: z.string().meta({ description: 'Name of the venue' }),
                          })
                          .meta({
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                            },
                          }),
                        InputContactMessageContentSchema,
                      ])
                      .meta({
                        description:
                          'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                        },
                      })
                      .exactOptional(),
                    parse_mode: z
                      .string()
                      .meta({
                        description:
                          '*Optional*. Mode for parsing entities in the audio caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                      })
                      .exactOptional(),
                    performer: z
                      .string()
                      .meta({ description: '*Optional*. Performer' })
                      .exactOptional(),
                    reply_markup: z
                      .object({
                        inline_keyboard: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.preprocess(
                                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                z.array(
                                  z
                                    .object({
                                      callback_data: z
                                        .string()
                                        .meta({
                                          description:
                                            '*Optional*. Data to be sent in a [callback query](https://core.telegram.org/bots/api/#callbackquery) to the bot when button is pressed, 1-64 bytes',
                                        })
                                        .exactOptional(),
                                      callback_game: CallbackGameSchema.exactOptional(),
                                      login_url: z
                                        .object({
                                          bot_username: z
                                            .string()
                                            .meta({
                                              description:
                                                "*Optional*. Username of a bot, which will be used for user authorization. See [Setting up a bot](https://core.telegram.org/widgets/login#setting-up-a-bot) for more details. If not specified, the current bot's username will be assumed. The *url*'s domain must be the same as the domain linked with the bot. See [Linking your domain to the bot](https://core.telegram.org/widgets/login#linking-your-domain-to-the-bot) for more details.",
                                            })
                                            .exactOptional(),
                                          forward_text: z
                                            .string()
                                            .meta({
                                              description:
                                                '*Optional*. New text of the button in forwarded messages.',
                                            })
                                            .exactOptional(),
                                          request_write_access: z
                                            .stringbool()
                                            .meta({
                                              description:
                                                '*Optional*. Pass True to request the permission for your bot to send messages to the user.',
                                            })
                                            .exactOptional(),
                                          url: z
                                            .string()
                                            .meta({
                                              description:
                                                'An HTTP URL to be opened with user authorization data added to the query string when the button is pressed. If the user refuses to provide authorization data, the original URL without information about the user will be opened. The data added is the same as described in [Receiving authorization data](https://core.telegram.org/widgets/login#receiving-authorization-data).  \n\n**NOTE:** You **must** always check the hash of the received data to verify the authentication and the integrity of the data as described in [Checking authorization](https://core.telegram.org/widgets/login#checking-authorization).',
                                            }),
                                        })
                                        .meta({
                                          description:
                                            'This object represents a parameter of the inline keyboard button used to automatically authorize a user. Serves as a great replacement for the [Telegram Login Widget](https://core.telegram.org/widgets/login) when the user is coming from Telegram. All the user needs to do is tap/click a button and confirm that they want to log in:\n\nTelegram apps support these buttons as of [version 5.7](https://telegram.org/blog/privacy-discussions-web-bots#meet-seamless-web-bots).\n\nSample bot: [@discussbot](https://t.me/discussbot)',
                                          externalDocs: {
                                            url: 'https://core.telegram.org/bots/api/#loginurl',
                                          },
                                        })
                                        .exactOptional(),
                                      pay: z
                                        .stringbool()
                                        .meta({
                                          description:
                                            '*Optional*. Specify True, to send a [Pay button](https://core.telegram.org/bots/api/#payments).  \n\n**NOTE:** This type of button **must** always be the first button in the first row.',
                                        })
                                        .exactOptional(),
                                      switch_inline_query: z
                                        .string()
                                        .meta({
                                          description:
                                            "*Optional*. If set, pressing the button will prompt the user to select one of their chats, open that chat and insert the bot's username and the specified inline query in the input field. Can be empty, in which case just the bot's username will be inserted.  \n\n**Note:** This offers an easy way for users to start using your bot in [inline mode](/bots/inline) when they are currently in a private chat with it. Especially useful when combined with [*switch\\_pm…*](https://core.telegram.org/bots/api/#answerinlinequery) actions – in this case the user will be automatically returned to the chat they switched from, skipping the chat selection screen.",
                                        })
                                        .exactOptional(),
                                      switch_inline_query_current_chat: z
                                        .string()
                                        .meta({
                                          description:
                                            "*Optional*. If set, pressing the button will insert the bot's username and the specified inline query in the current chat's input field. Can be empty, in which case only the bot's username will be inserted.  \n\nThis offers a quick way for the user to open your bot in inline mode in the same chat – good for selecting something from multiple options.",
                                        })
                                        .exactOptional(),
                                      text: z
                                        .string()
                                        .meta({ description: 'Label text on the button' }),
                                      url: z
                                        .string()
                                        .meta({
                                          description:
                                            '*Optional*. HTTP or tg:// url to be opened when button is pressed',
                                        })
                                        .exactOptional(),
                                    })
                                    .meta({
                                      description:
                                        'This object represents one button of an inline keyboard. You **must** use exactly one of the optional fields.',
                                      externalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#inlinekeyboardbutton',
                                      },
                                    }),
                                ),
                              ),
                            ),
                          )
                          .meta({
                            description:
                              'Array of button rows, each represented by an Array of [InlineKeyboardButton](https://core.telegram.org/bots/api/#inlinekeyboardbutton) objects',
                          }),
                      })
                      .meta({
                        description:
                          'This object represents an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating) that appears right next to the message it belongs to.',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                        },
                      })
                      .exactOptional(),
                    title: z.string().meta({ description: 'Title' }),
                    type: z.string().meta({ description: 'Type of the result, must be *audio*' }),
                  })
                  .meta({
                    description:
                      'Represents a link to an MP3 audio file. By default, this audio file will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the audio.',
                    externalDocs: {
                      url: 'https://core.telegram.org/bots/api/#inlinequeryresultaudio',
                    },
                  }),
                z
                  .object({
                    first_name: z.string().meta({ description: "Contact's first name" }),
                    id: z
                      .string()
                      .meta({ description: 'Unique identifier for this result, 1-64 Bytes' }),
                    input_message_content: z
                      .union([
                        z
                          .object({
                            disable_web_page_preview: z
                              .stringbool()
                              .meta({
                                description:
                                  '*Optional*. Disables link previews for links in the sent message',
                              })
                              .exactOptional(),
                            entities: z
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
                                            typeof val === 'string' &&
                                            /^-?(?:0|[1-9]\d*)$/.test(val)
                                              ? Number(val)
                                              : val,
                                          z.number().int(),
                                        )
                                        .meta({
                                          description: 'Length of the entity in UTF-16 code units',
                                        }),
                                      offset: z
                                        .preprocess(
                                          (val) =>
                                            typeof val === 'string' &&
                                            /^-?(?:0|[1-9]\d*)$/.test(val)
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
                                                typeof val === 'string' &&
                                                /^-?(?:0|[1-9]\d*)$/.test(val)
                                                  ? Number(val)
                                                  : val,
                                              z.number().int(),
                                            )
                                            .meta({
                                              description: 'Unique identifier for this user or bot',
                                            }),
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
                                            .meta({
                                              description: "*Optional*. User's or bot's last name",
                                            })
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
                                            .meta({
                                              description: "*Optional*. User's or bot's username",
                                            })
                                            .exactOptional(),
                                        })
                                        .meta({
                                          description:
                                            'This object represents a Telegram user or bot.',
                                          externalDocs: {
                                            url: 'https://core.telegram.org/bots/api/#user',
                                          },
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
                                  '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                              })
                              .exactOptional(),
                            message_text: z
                              .string()
                              .meta({
                                description: 'Text of the message to be sent, 1-4096 characters',
                              }),
                            parse_mode: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                            },
                          }),
                        z
                          .object({
                            heading: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                              })
                              .exactOptional(),
                            horizontal_accuracy: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({
                                description:
                                  '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                              })
                              .exactOptional(),
                            latitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Latitude of the location in degrees' }),
                            live_period: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                              })
                              .exactOptional(),
                            longitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Longitude of the location in degrees' }),
                            proximity_alert_radius: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                            },
                          }),
                        z
                          .object({
                            address: z.string().meta({ description: 'Address of the venue' }),
                            foursquare_id: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Foursquare identifier of the venue, if known',
                              })
                              .exactOptional(),
                            foursquare_type: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                              })
                              .exactOptional(),
                            google_place_id: z
                              .string()
                              .meta({
                                description: '*Optional*. Google Places identifier of the venue',
                              })
                              .exactOptional(),
                            google_place_type: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                              })
                              .exactOptional(),
                            latitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Latitude of the venue in degrees' }),
                            longitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Longitude of the venue in degrees' }),
                            title: z.string().meta({ description: 'Name of the venue' }),
                          })
                          .meta({
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                            },
                          }),
                        InputContactMessageContentSchema,
                      ])
                      .meta({
                        description:
                          'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                        },
                      })
                      .exactOptional(),
                    last_name: z
                      .string()
                      .meta({ description: "*Optional*. Contact's last name" })
                      .exactOptional(),
                    phone_number: z.string().meta({ description: "Contact's phone number" }),
                    reply_markup: z
                      .object({
                        inline_keyboard: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.preprocess(
                                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                z.array(
                                  z
                                    .object({
                                      callback_data: z
                                        .string()
                                        .meta({
                                          description:
                                            '*Optional*. Data to be sent in a [callback query](https://core.telegram.org/bots/api/#callbackquery) to the bot when button is pressed, 1-64 bytes',
                                        })
                                        .exactOptional(),
                                      callback_game: CallbackGameSchema.exactOptional(),
                                      login_url: z
                                        .object({
                                          bot_username: z
                                            .string()
                                            .meta({
                                              description:
                                                "*Optional*. Username of a bot, which will be used for user authorization. See [Setting up a bot](https://core.telegram.org/widgets/login#setting-up-a-bot) for more details. If not specified, the current bot's username will be assumed. The *url*'s domain must be the same as the domain linked with the bot. See [Linking your domain to the bot](https://core.telegram.org/widgets/login#linking-your-domain-to-the-bot) for more details.",
                                            })
                                            .exactOptional(),
                                          forward_text: z
                                            .string()
                                            .meta({
                                              description:
                                                '*Optional*. New text of the button in forwarded messages.',
                                            })
                                            .exactOptional(),
                                          request_write_access: z
                                            .stringbool()
                                            .meta({
                                              description:
                                                '*Optional*. Pass True to request the permission for your bot to send messages to the user.',
                                            })
                                            .exactOptional(),
                                          url: z
                                            .string()
                                            .meta({
                                              description:
                                                'An HTTP URL to be opened with user authorization data added to the query string when the button is pressed. If the user refuses to provide authorization data, the original URL without information about the user will be opened. The data added is the same as described in [Receiving authorization data](https://core.telegram.org/widgets/login#receiving-authorization-data).  \n\n**NOTE:** You **must** always check the hash of the received data to verify the authentication and the integrity of the data as described in [Checking authorization](https://core.telegram.org/widgets/login#checking-authorization).',
                                            }),
                                        })
                                        .meta({
                                          description:
                                            'This object represents a parameter of the inline keyboard button used to automatically authorize a user. Serves as a great replacement for the [Telegram Login Widget](https://core.telegram.org/widgets/login) when the user is coming from Telegram. All the user needs to do is tap/click a button and confirm that they want to log in:\n\nTelegram apps support these buttons as of [version 5.7](https://telegram.org/blog/privacy-discussions-web-bots#meet-seamless-web-bots).\n\nSample bot: [@discussbot](https://t.me/discussbot)',
                                          externalDocs: {
                                            url: 'https://core.telegram.org/bots/api/#loginurl',
                                          },
                                        })
                                        .exactOptional(),
                                      pay: z
                                        .stringbool()
                                        .meta({
                                          description:
                                            '*Optional*. Specify True, to send a [Pay button](https://core.telegram.org/bots/api/#payments).  \n\n**NOTE:** This type of button **must** always be the first button in the first row.',
                                        })
                                        .exactOptional(),
                                      switch_inline_query: z
                                        .string()
                                        .meta({
                                          description:
                                            "*Optional*. If set, pressing the button will prompt the user to select one of their chats, open that chat and insert the bot's username and the specified inline query in the input field. Can be empty, in which case just the bot's username will be inserted.  \n\n**Note:** This offers an easy way for users to start using your bot in [inline mode](/bots/inline) when they are currently in a private chat with it. Especially useful when combined with [*switch\\_pm…*](https://core.telegram.org/bots/api/#answerinlinequery) actions – in this case the user will be automatically returned to the chat they switched from, skipping the chat selection screen.",
                                        })
                                        .exactOptional(),
                                      switch_inline_query_current_chat: z
                                        .string()
                                        .meta({
                                          description:
                                            "*Optional*. If set, pressing the button will insert the bot's username and the specified inline query in the current chat's input field. Can be empty, in which case only the bot's username will be inserted.  \n\nThis offers a quick way for the user to open your bot in inline mode in the same chat – good for selecting something from multiple options.",
                                        })
                                        .exactOptional(),
                                      text: z
                                        .string()
                                        .meta({ description: 'Label text on the button' }),
                                      url: z
                                        .string()
                                        .meta({
                                          description:
                                            '*Optional*. HTTP or tg:// url to be opened when button is pressed',
                                        })
                                        .exactOptional(),
                                    })
                                    .meta({
                                      description:
                                        'This object represents one button of an inline keyboard. You **must** use exactly one of the optional fields.',
                                      externalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#inlinekeyboardbutton',
                                      },
                                    }),
                                ),
                              ),
                            ),
                          )
                          .meta({
                            description:
                              'Array of button rows, each represented by an Array of [InlineKeyboardButton](https://core.telegram.org/bots/api/#inlinekeyboardbutton) objects',
                          }),
                      })
                      .meta({
                        description:
                          'This object represents an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating) that appears right next to the message it belongs to.',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                        },
                      })
                      .exactOptional(),
                    thumb_height: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .meta({ description: '*Optional*. Thumbnail height' })
                      .exactOptional(),
                    thumb_url: z
                      .string()
                      .meta({ description: '*Optional*. Url of the thumbnail for the result' })
                      .exactOptional(),
                    thumb_width: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .meta({ description: '*Optional*. Thumbnail width' })
                      .exactOptional(),
                    type: z.string().meta({ description: 'Type of the result, must be *contact*' }),
                    vcard: z
                      .string()
                      .meta({
                        description:
                          '*Optional*. Additional data about the contact in the form of a [vCard](https://en.wikipedia.org/wiki/VCard), 0-2048 bytes',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'Represents a contact with a phone number. By default, this contact will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the contact.',
                    externalDocs: {
                      url: 'https://core.telegram.org/bots/api/#inlinequeryresultcontact',
                    },
                  }),
                z
                  .object({
                    game_short_name: z.string().meta({ description: 'Short name of the game' }),
                    id: z
                      .string()
                      .meta({ description: 'Unique identifier for this result, 1-64 bytes' }),
                    reply_markup: z
                      .object({
                        inline_keyboard: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.preprocess(
                                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                z.array(
                                  z
                                    .object({
                                      callback_data: z
                                        .string()
                                        .meta({
                                          description:
                                            '*Optional*. Data to be sent in a [callback query](https://core.telegram.org/bots/api/#callbackquery) to the bot when button is pressed, 1-64 bytes',
                                        })
                                        .exactOptional(),
                                      callback_game: CallbackGameSchema.exactOptional(),
                                      login_url: z
                                        .object({
                                          bot_username: z
                                            .string()
                                            .meta({
                                              description:
                                                "*Optional*. Username of a bot, which will be used for user authorization. See [Setting up a bot](https://core.telegram.org/widgets/login#setting-up-a-bot) for more details. If not specified, the current bot's username will be assumed. The *url*'s domain must be the same as the domain linked with the bot. See [Linking your domain to the bot](https://core.telegram.org/widgets/login#linking-your-domain-to-the-bot) for more details.",
                                            })
                                            .exactOptional(),
                                          forward_text: z
                                            .string()
                                            .meta({
                                              description:
                                                '*Optional*. New text of the button in forwarded messages.',
                                            })
                                            .exactOptional(),
                                          request_write_access: z
                                            .stringbool()
                                            .meta({
                                              description:
                                                '*Optional*. Pass True to request the permission for your bot to send messages to the user.',
                                            })
                                            .exactOptional(),
                                          url: z
                                            .string()
                                            .meta({
                                              description:
                                                'An HTTP URL to be opened with user authorization data added to the query string when the button is pressed. If the user refuses to provide authorization data, the original URL without information about the user will be opened. The data added is the same as described in [Receiving authorization data](https://core.telegram.org/widgets/login#receiving-authorization-data).  \n\n**NOTE:** You **must** always check the hash of the received data to verify the authentication and the integrity of the data as described in [Checking authorization](https://core.telegram.org/widgets/login#checking-authorization).',
                                            }),
                                        })
                                        .meta({
                                          description:
                                            'This object represents a parameter of the inline keyboard button used to automatically authorize a user. Serves as a great replacement for the [Telegram Login Widget](https://core.telegram.org/widgets/login) when the user is coming from Telegram. All the user needs to do is tap/click a button and confirm that they want to log in:\n\nTelegram apps support these buttons as of [version 5.7](https://telegram.org/blog/privacy-discussions-web-bots#meet-seamless-web-bots).\n\nSample bot: [@discussbot](https://t.me/discussbot)',
                                          externalDocs: {
                                            url: 'https://core.telegram.org/bots/api/#loginurl',
                                          },
                                        })
                                        .exactOptional(),
                                      pay: z
                                        .stringbool()
                                        .meta({
                                          description:
                                            '*Optional*. Specify True, to send a [Pay button](https://core.telegram.org/bots/api/#payments).  \n\n**NOTE:** This type of button **must** always be the first button in the first row.',
                                        })
                                        .exactOptional(),
                                      switch_inline_query: z
                                        .string()
                                        .meta({
                                          description:
                                            "*Optional*. If set, pressing the button will prompt the user to select one of their chats, open that chat and insert the bot's username and the specified inline query in the input field. Can be empty, in which case just the bot's username will be inserted.  \n\n**Note:** This offers an easy way for users to start using your bot in [inline mode](/bots/inline) when they are currently in a private chat with it. Especially useful when combined with [*switch\\_pm…*](https://core.telegram.org/bots/api/#answerinlinequery) actions – in this case the user will be automatically returned to the chat they switched from, skipping the chat selection screen.",
                                        })
                                        .exactOptional(),
                                      switch_inline_query_current_chat: z
                                        .string()
                                        .meta({
                                          description:
                                            "*Optional*. If set, pressing the button will insert the bot's username and the specified inline query in the current chat's input field. Can be empty, in which case only the bot's username will be inserted.  \n\nThis offers a quick way for the user to open your bot in inline mode in the same chat – good for selecting something from multiple options.",
                                        })
                                        .exactOptional(),
                                      text: z
                                        .string()
                                        .meta({ description: 'Label text on the button' }),
                                      url: z
                                        .string()
                                        .meta({
                                          description:
                                            '*Optional*. HTTP or tg:// url to be opened when button is pressed',
                                        })
                                        .exactOptional(),
                                    })
                                    .meta({
                                      description:
                                        'This object represents one button of an inline keyboard. You **must** use exactly one of the optional fields.',
                                      externalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#inlinekeyboardbutton',
                                      },
                                    }),
                                ),
                              ),
                            ),
                          )
                          .meta({
                            description:
                              'Array of button rows, each represented by an Array of [InlineKeyboardButton](https://core.telegram.org/bots/api/#inlinekeyboardbutton) objects',
                          }),
                      })
                      .meta({
                        description:
                          'This object represents an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating) that appears right next to the message it belongs to.',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                        },
                      })
                      .exactOptional(),
                    type: z.string().meta({ description: 'Type of the result, must be *game*' }),
                  })
                  .meta({
                    description: 'Represents a [Game](https://core.telegram.org/bots/api/#games).',
                    externalDocs: {
                      url: 'https://core.telegram.org/bots/api/#inlinequeryresultgame',
                    },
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
                                    .meta({
                                      description: 'Unique identifier for this user or bot',
                                    }),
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
                    description: z
                      .string()
                      .meta({ description: '*Optional*. Short description of the result' })
                      .exactOptional(),
                    document_url: z.string().meta({ description: 'A valid URL for the file' }),
                    id: z
                      .string()
                      .meta({ description: 'Unique identifier for this result, 1-64 bytes' }),
                    input_message_content: z
                      .union([
                        z
                          .object({
                            disable_web_page_preview: z
                              .stringbool()
                              .meta({
                                description:
                                  '*Optional*. Disables link previews for links in the sent message',
                              })
                              .exactOptional(),
                            entities: z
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
                                            typeof val === 'string' &&
                                            /^-?(?:0|[1-9]\d*)$/.test(val)
                                              ? Number(val)
                                              : val,
                                          z.number().int(),
                                        )
                                        .meta({
                                          description: 'Length of the entity in UTF-16 code units',
                                        }),
                                      offset: z
                                        .preprocess(
                                          (val) =>
                                            typeof val === 'string' &&
                                            /^-?(?:0|[1-9]\d*)$/.test(val)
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
                                                typeof val === 'string' &&
                                                /^-?(?:0|[1-9]\d*)$/.test(val)
                                                  ? Number(val)
                                                  : val,
                                              z.number().int(),
                                            )
                                            .meta({
                                              description: 'Unique identifier for this user or bot',
                                            }),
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
                                            .meta({
                                              description: "*Optional*. User's or bot's last name",
                                            })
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
                                            .meta({
                                              description: "*Optional*. User's or bot's username",
                                            })
                                            .exactOptional(),
                                        })
                                        .meta({
                                          description:
                                            'This object represents a Telegram user or bot.',
                                          externalDocs: {
                                            url: 'https://core.telegram.org/bots/api/#user',
                                          },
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
                                  '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                              })
                              .exactOptional(),
                            message_text: z
                              .string()
                              .meta({
                                description: 'Text of the message to be sent, 1-4096 characters',
                              }),
                            parse_mode: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                            },
                          }),
                        z
                          .object({
                            heading: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                              })
                              .exactOptional(),
                            horizontal_accuracy: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({
                                description:
                                  '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                              })
                              .exactOptional(),
                            latitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Latitude of the location in degrees' }),
                            live_period: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                              })
                              .exactOptional(),
                            longitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Longitude of the location in degrees' }),
                            proximity_alert_radius: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                            },
                          }),
                        z
                          .object({
                            address: z.string().meta({ description: 'Address of the venue' }),
                            foursquare_id: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Foursquare identifier of the venue, if known',
                              })
                              .exactOptional(),
                            foursquare_type: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                              })
                              .exactOptional(),
                            google_place_id: z
                              .string()
                              .meta({
                                description: '*Optional*. Google Places identifier of the venue',
                              })
                              .exactOptional(),
                            google_place_type: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                              })
                              .exactOptional(),
                            latitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Latitude of the venue in degrees' }),
                            longitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Longitude of the venue in degrees' }),
                            title: z.string().meta({ description: 'Name of the venue' }),
                          })
                          .meta({
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                            },
                          }),
                        InputContactMessageContentSchema,
                      ])
                      .meta({
                        description:
                          'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                        },
                      })
                      .exactOptional(),
                    mime_type: z
                      .enum(['application/pdf', 'application/zip'])
                      .meta({
                        description:
                          'Mime type of the content of the file, either “application/pdf” or “application/zip”',
                      }),
                    parse_mode: z
                      .string()
                      .meta({
                        description:
                          '*Optional*. Mode for parsing entities in the document caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                      })
                      .exactOptional(),
                    reply_markup: z
                      .object({
                        inline_keyboard: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.preprocess(
                                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                z.array(
                                  z
                                    .object({
                                      callback_data: z
                                        .string()
                                        .meta({
                                          description:
                                            '*Optional*. Data to be sent in a [callback query](https://core.telegram.org/bots/api/#callbackquery) to the bot when button is pressed, 1-64 bytes',
                                        })
                                        .exactOptional(),
                                      callback_game: CallbackGameSchema.exactOptional(),
                                      login_url: z
                                        .object({
                                          bot_username: z
                                            .string()
                                            .meta({
                                              description:
                                                "*Optional*. Username of a bot, which will be used for user authorization. See [Setting up a bot](https://core.telegram.org/widgets/login#setting-up-a-bot) for more details. If not specified, the current bot's username will be assumed. The *url*'s domain must be the same as the domain linked with the bot. See [Linking your domain to the bot](https://core.telegram.org/widgets/login#linking-your-domain-to-the-bot) for more details.",
                                            })
                                            .exactOptional(),
                                          forward_text: z
                                            .string()
                                            .meta({
                                              description:
                                                '*Optional*. New text of the button in forwarded messages.',
                                            })
                                            .exactOptional(),
                                          request_write_access: z
                                            .stringbool()
                                            .meta({
                                              description:
                                                '*Optional*. Pass True to request the permission for your bot to send messages to the user.',
                                            })
                                            .exactOptional(),
                                          url: z
                                            .string()
                                            .meta({
                                              description:
                                                'An HTTP URL to be opened with user authorization data added to the query string when the button is pressed. If the user refuses to provide authorization data, the original URL without information about the user will be opened. The data added is the same as described in [Receiving authorization data](https://core.telegram.org/widgets/login#receiving-authorization-data).  \n\n**NOTE:** You **must** always check the hash of the received data to verify the authentication and the integrity of the data as described in [Checking authorization](https://core.telegram.org/widgets/login#checking-authorization).',
                                            }),
                                        })
                                        .meta({
                                          description:
                                            'This object represents a parameter of the inline keyboard button used to automatically authorize a user. Serves as a great replacement for the [Telegram Login Widget](https://core.telegram.org/widgets/login) when the user is coming from Telegram. All the user needs to do is tap/click a button and confirm that they want to log in:\n\nTelegram apps support these buttons as of [version 5.7](https://telegram.org/blog/privacy-discussions-web-bots#meet-seamless-web-bots).\n\nSample bot: [@discussbot](https://t.me/discussbot)',
                                          externalDocs: {
                                            url: 'https://core.telegram.org/bots/api/#loginurl',
                                          },
                                        })
                                        .exactOptional(),
                                      pay: z
                                        .stringbool()
                                        .meta({
                                          description:
                                            '*Optional*. Specify True, to send a [Pay button](https://core.telegram.org/bots/api/#payments).  \n\n**NOTE:** This type of button **must** always be the first button in the first row.',
                                        })
                                        .exactOptional(),
                                      switch_inline_query: z
                                        .string()
                                        .meta({
                                          description:
                                            "*Optional*. If set, pressing the button will prompt the user to select one of their chats, open that chat and insert the bot's username and the specified inline query in the input field. Can be empty, in which case just the bot's username will be inserted.  \n\n**Note:** This offers an easy way for users to start using your bot in [inline mode](/bots/inline) when they are currently in a private chat with it. Especially useful when combined with [*switch\\_pm…*](https://core.telegram.org/bots/api/#answerinlinequery) actions – in this case the user will be automatically returned to the chat they switched from, skipping the chat selection screen.",
                                        })
                                        .exactOptional(),
                                      switch_inline_query_current_chat: z
                                        .string()
                                        .meta({
                                          description:
                                            "*Optional*. If set, pressing the button will insert the bot's username and the specified inline query in the current chat's input field. Can be empty, in which case only the bot's username will be inserted.  \n\nThis offers a quick way for the user to open your bot in inline mode in the same chat – good for selecting something from multiple options.",
                                        })
                                        .exactOptional(),
                                      text: z
                                        .string()
                                        .meta({ description: 'Label text on the button' }),
                                      url: z
                                        .string()
                                        .meta({
                                          description:
                                            '*Optional*. HTTP or tg:// url to be opened when button is pressed',
                                        })
                                        .exactOptional(),
                                    })
                                    .meta({
                                      description:
                                        'This object represents one button of an inline keyboard. You **must** use exactly one of the optional fields.',
                                      externalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#inlinekeyboardbutton',
                                      },
                                    }),
                                ),
                              ),
                            ),
                          )
                          .meta({
                            description:
                              'Array of button rows, each represented by an Array of [InlineKeyboardButton](https://core.telegram.org/bots/api/#inlinekeyboardbutton) objects',
                          }),
                      })
                      .meta({
                        description:
                          'This object represents an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating) that appears right next to the message it belongs to.',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                        },
                      })
                      .exactOptional(),
                    thumb_height: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .meta({ description: '*Optional*. Thumbnail height' })
                      .exactOptional(),
                    thumb_url: z
                      .string()
                      .meta({
                        description: '*Optional*. URL of the thumbnail (jpeg only) for the file',
                      })
                      .exactOptional(),
                    thumb_width: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .meta({ description: '*Optional*. Thumbnail width' })
                      .exactOptional(),
                    title: z.string().meta({ description: 'Title for the result' }),
                    type: z
                      .string()
                      .meta({ description: 'Type of the result, must be *document*' }),
                  })
                  .meta({
                    description:
                      'Represents a link to a file. By default, this file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the file. Currently, only **.PDF** and **.ZIP** files can be sent using this method.',
                    externalDocs: {
                      url: 'https://core.telegram.org/bots/api/#inlinequeryresultdocument',
                    },
                  }),
                z
                  .object({
                    caption: z
                      .string()
                      .meta({
                        description:
                          '*Optional*. Caption of the GIF file to be sent, 0-1024 characters after entities parsing',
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
                                    .meta({
                                      description: 'Unique identifier for this user or bot',
                                    }),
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
                    gif_duration: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .meta({ description: '*Optional*. Duration of the GIF' })
                      .exactOptional(),
                    gif_height: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .meta({ description: '*Optional*. Height of the GIF' })
                      .exactOptional(),
                    gif_url: z
                      .string()
                      .meta({
                        description: 'A valid URL for the GIF file. File size must not exceed 1MB',
                      }),
                    gif_width: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .meta({ description: '*Optional*. Width of the GIF' })
                      .exactOptional(),
                    id: z
                      .string()
                      .meta({ description: 'Unique identifier for this result, 1-64 bytes' }),
                    input_message_content: z
                      .union([
                        z
                          .object({
                            disable_web_page_preview: z
                              .stringbool()
                              .meta({
                                description:
                                  '*Optional*. Disables link previews for links in the sent message',
                              })
                              .exactOptional(),
                            entities: z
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
                                            typeof val === 'string' &&
                                            /^-?(?:0|[1-9]\d*)$/.test(val)
                                              ? Number(val)
                                              : val,
                                          z.number().int(),
                                        )
                                        .meta({
                                          description: 'Length of the entity in UTF-16 code units',
                                        }),
                                      offset: z
                                        .preprocess(
                                          (val) =>
                                            typeof val === 'string' &&
                                            /^-?(?:0|[1-9]\d*)$/.test(val)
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
                                                typeof val === 'string' &&
                                                /^-?(?:0|[1-9]\d*)$/.test(val)
                                                  ? Number(val)
                                                  : val,
                                              z.number().int(),
                                            )
                                            .meta({
                                              description: 'Unique identifier for this user or bot',
                                            }),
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
                                            .meta({
                                              description: "*Optional*. User's or bot's last name",
                                            })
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
                                            .meta({
                                              description: "*Optional*. User's or bot's username",
                                            })
                                            .exactOptional(),
                                        })
                                        .meta({
                                          description:
                                            'This object represents a Telegram user or bot.',
                                          externalDocs: {
                                            url: 'https://core.telegram.org/bots/api/#user',
                                          },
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
                                  '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                              })
                              .exactOptional(),
                            message_text: z
                              .string()
                              .meta({
                                description: 'Text of the message to be sent, 1-4096 characters',
                              }),
                            parse_mode: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                            },
                          }),
                        z
                          .object({
                            heading: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                              })
                              .exactOptional(),
                            horizontal_accuracy: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({
                                description:
                                  '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                              })
                              .exactOptional(),
                            latitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Latitude of the location in degrees' }),
                            live_period: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                              })
                              .exactOptional(),
                            longitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Longitude of the location in degrees' }),
                            proximity_alert_radius: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                            },
                          }),
                        z
                          .object({
                            address: z.string().meta({ description: 'Address of the venue' }),
                            foursquare_id: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Foursquare identifier of the venue, if known',
                              })
                              .exactOptional(),
                            foursquare_type: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                              })
                              .exactOptional(),
                            google_place_id: z
                              .string()
                              .meta({
                                description: '*Optional*. Google Places identifier of the venue',
                              })
                              .exactOptional(),
                            google_place_type: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                              })
                              .exactOptional(),
                            latitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Latitude of the venue in degrees' }),
                            longitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Longitude of the venue in degrees' }),
                            title: z.string().meta({ description: 'Name of the venue' }),
                          })
                          .meta({
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                            },
                          }),
                        InputContactMessageContentSchema,
                      ])
                      .meta({
                        description:
                          'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                        },
                      })
                      .exactOptional(),
                    parse_mode: z
                      .string()
                      .meta({
                        description:
                          '*Optional*. Mode for parsing entities in the caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                      })
                      .exactOptional(),
                    reply_markup: z
                      .object({
                        inline_keyboard: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.preprocess(
                                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                z.array(
                                  z
                                    .object({
                                      callback_data: z
                                        .string()
                                        .meta({
                                          description:
                                            '*Optional*. Data to be sent in a [callback query](https://core.telegram.org/bots/api/#callbackquery) to the bot when button is pressed, 1-64 bytes',
                                        })
                                        .exactOptional(),
                                      callback_game: CallbackGameSchema.exactOptional(),
                                      login_url: z
                                        .object({
                                          bot_username: z
                                            .string()
                                            .meta({
                                              description:
                                                "*Optional*. Username of a bot, which will be used for user authorization. See [Setting up a bot](https://core.telegram.org/widgets/login#setting-up-a-bot) for more details. If not specified, the current bot's username will be assumed. The *url*'s domain must be the same as the domain linked with the bot. See [Linking your domain to the bot](https://core.telegram.org/widgets/login#linking-your-domain-to-the-bot) for more details.",
                                            })
                                            .exactOptional(),
                                          forward_text: z
                                            .string()
                                            .meta({
                                              description:
                                                '*Optional*. New text of the button in forwarded messages.',
                                            })
                                            .exactOptional(),
                                          request_write_access: z
                                            .stringbool()
                                            .meta({
                                              description:
                                                '*Optional*. Pass True to request the permission for your bot to send messages to the user.',
                                            })
                                            .exactOptional(),
                                          url: z
                                            .string()
                                            .meta({
                                              description:
                                                'An HTTP URL to be opened with user authorization data added to the query string when the button is pressed. If the user refuses to provide authorization data, the original URL without information about the user will be opened. The data added is the same as described in [Receiving authorization data](https://core.telegram.org/widgets/login#receiving-authorization-data).  \n\n**NOTE:** You **must** always check the hash of the received data to verify the authentication and the integrity of the data as described in [Checking authorization](https://core.telegram.org/widgets/login#checking-authorization).',
                                            }),
                                        })
                                        .meta({
                                          description:
                                            'This object represents a parameter of the inline keyboard button used to automatically authorize a user. Serves as a great replacement for the [Telegram Login Widget](https://core.telegram.org/widgets/login) when the user is coming from Telegram. All the user needs to do is tap/click a button and confirm that they want to log in:\n\nTelegram apps support these buttons as of [version 5.7](https://telegram.org/blog/privacy-discussions-web-bots#meet-seamless-web-bots).\n\nSample bot: [@discussbot](https://t.me/discussbot)',
                                          externalDocs: {
                                            url: 'https://core.telegram.org/bots/api/#loginurl',
                                          },
                                        })
                                        .exactOptional(),
                                      pay: z
                                        .stringbool()
                                        .meta({
                                          description:
                                            '*Optional*. Specify True, to send a [Pay button](https://core.telegram.org/bots/api/#payments).  \n\n**NOTE:** This type of button **must** always be the first button in the first row.',
                                        })
                                        .exactOptional(),
                                      switch_inline_query: z
                                        .string()
                                        .meta({
                                          description:
                                            "*Optional*. If set, pressing the button will prompt the user to select one of their chats, open that chat and insert the bot's username and the specified inline query in the input field. Can be empty, in which case just the bot's username will be inserted.  \n\n**Note:** This offers an easy way for users to start using your bot in [inline mode](/bots/inline) when they are currently in a private chat with it. Especially useful when combined with [*switch\\_pm…*](https://core.telegram.org/bots/api/#answerinlinequery) actions – in this case the user will be automatically returned to the chat they switched from, skipping the chat selection screen.",
                                        })
                                        .exactOptional(),
                                      switch_inline_query_current_chat: z
                                        .string()
                                        .meta({
                                          description:
                                            "*Optional*. If set, pressing the button will insert the bot's username and the specified inline query in the current chat's input field. Can be empty, in which case only the bot's username will be inserted.  \n\nThis offers a quick way for the user to open your bot in inline mode in the same chat – good for selecting something from multiple options.",
                                        })
                                        .exactOptional(),
                                      text: z
                                        .string()
                                        .meta({ description: 'Label text on the button' }),
                                      url: z
                                        .string()
                                        .meta({
                                          description:
                                            '*Optional*. HTTP or tg:// url to be opened when button is pressed',
                                        })
                                        .exactOptional(),
                                    })
                                    .meta({
                                      description:
                                        'This object represents one button of an inline keyboard. You **must** use exactly one of the optional fields.',
                                      externalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#inlinekeyboardbutton',
                                      },
                                    }),
                                ),
                              ),
                            ),
                          )
                          .meta({
                            description:
                              'Array of button rows, each represented by an Array of [InlineKeyboardButton](https://core.telegram.org/bots/api/#inlinekeyboardbutton) objects',
                          }),
                      })
                      .meta({
                        description:
                          'This object represents an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating) that appears right next to the message it belongs to.',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                        },
                      })
                      .exactOptional(),
                    thumb_mime_type: z
                      .enum(['image/jpeg', 'image/gif', 'video/mp4'])
                      .default('image/jpeg')
                      .meta({
                        description:
                          '*Optional*. MIME type of the thumbnail, must be one of “image/jpeg”, “image/gif”, or “video/mp4”. Defaults to “image/jpeg”',
                      })
                      .exactOptional(),
                    thumb_url: z
                      .string()
                      .meta({
                        description:
                          'URL of the static (JPEG or GIF) or animated (MPEG4) thumbnail for the result',
                      }),
                    title: z
                      .string()
                      .meta({ description: '*Optional*. Title for the result' })
                      .exactOptional(),
                    type: z.string().meta({ description: 'Type of the result, must be *gif*' }),
                  })
                  .meta({
                    description:
                      'Represents a link to an animated GIF file. By default, this animated GIF file will be sent by the user with optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the animation.',
                    externalDocs: {
                      url: 'https://core.telegram.org/bots/api/#inlinequeryresultgif',
                    },
                  }),
                z
                  .object({
                    heading: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .meta({
                        description:
                          '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                      })
                      .exactOptional(),
                    horizontal_accuracy: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      )
                      .meta({
                        description:
                          '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                      })
                      .exactOptional(),
                    id: z
                      .string()
                      .meta({ description: 'Unique identifier for this result, 1-64 Bytes' }),
                    input_message_content: z
                      .union([
                        z
                          .object({
                            disable_web_page_preview: z
                              .stringbool()
                              .meta({
                                description:
                                  '*Optional*. Disables link previews for links in the sent message',
                              })
                              .exactOptional(),
                            entities: z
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
                                            typeof val === 'string' &&
                                            /^-?(?:0|[1-9]\d*)$/.test(val)
                                              ? Number(val)
                                              : val,
                                          z.number().int(),
                                        )
                                        .meta({
                                          description: 'Length of the entity in UTF-16 code units',
                                        }),
                                      offset: z
                                        .preprocess(
                                          (val) =>
                                            typeof val === 'string' &&
                                            /^-?(?:0|[1-9]\d*)$/.test(val)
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
                                                typeof val === 'string' &&
                                                /^-?(?:0|[1-9]\d*)$/.test(val)
                                                  ? Number(val)
                                                  : val,
                                              z.number().int(),
                                            )
                                            .meta({
                                              description: 'Unique identifier for this user or bot',
                                            }),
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
                                            .meta({
                                              description: "*Optional*. User's or bot's last name",
                                            })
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
                                            .meta({
                                              description: "*Optional*. User's or bot's username",
                                            })
                                            .exactOptional(),
                                        })
                                        .meta({
                                          description:
                                            'This object represents a Telegram user or bot.',
                                          externalDocs: {
                                            url: 'https://core.telegram.org/bots/api/#user',
                                          },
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
                                  '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                              })
                              .exactOptional(),
                            message_text: z
                              .string()
                              .meta({
                                description: 'Text of the message to be sent, 1-4096 characters',
                              }),
                            parse_mode: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                            },
                          }),
                        z
                          .object({
                            heading: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                              })
                              .exactOptional(),
                            horizontal_accuracy: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({
                                description:
                                  '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                              })
                              .exactOptional(),
                            latitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Latitude of the location in degrees' }),
                            live_period: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                              })
                              .exactOptional(),
                            longitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Longitude of the location in degrees' }),
                            proximity_alert_radius: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                            },
                          }),
                        z
                          .object({
                            address: z.string().meta({ description: 'Address of the venue' }),
                            foursquare_id: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Foursquare identifier of the venue, if known',
                              })
                              .exactOptional(),
                            foursquare_type: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                              })
                              .exactOptional(),
                            google_place_id: z
                              .string()
                              .meta({
                                description: '*Optional*. Google Places identifier of the venue',
                              })
                              .exactOptional(),
                            google_place_type: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                              })
                              .exactOptional(),
                            latitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Latitude of the venue in degrees' }),
                            longitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Longitude of the venue in degrees' }),
                            title: z.string().meta({ description: 'Name of the venue' }),
                          })
                          .meta({
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                            },
                          }),
                        InputContactMessageContentSchema,
                      ])
                      .meta({
                        description:
                          'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                        },
                      })
                      .exactOptional(),
                    latitude: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      )
                      .meta({ description: 'Location latitude in degrees' }),
                    live_period: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .meta({
                        description:
                          '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                      })
                      .exactOptional(),
                    longitude: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      )
                      .meta({ description: 'Location longitude in degrees' }),
                    proximity_alert_radius: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .meta({
                        description:
                          '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                      })
                      .exactOptional(),
                    reply_markup: z
                      .object({
                        inline_keyboard: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.preprocess(
                                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                z.array(
                                  z
                                    .object({
                                      callback_data: z
                                        .string()
                                        .meta({
                                          description:
                                            '*Optional*. Data to be sent in a [callback query](https://core.telegram.org/bots/api/#callbackquery) to the bot when button is pressed, 1-64 bytes',
                                        })
                                        .exactOptional(),
                                      callback_game: CallbackGameSchema.exactOptional(),
                                      login_url: z
                                        .object({
                                          bot_username: z
                                            .string()
                                            .meta({
                                              description:
                                                "*Optional*. Username of a bot, which will be used for user authorization. See [Setting up a bot](https://core.telegram.org/widgets/login#setting-up-a-bot) for more details. If not specified, the current bot's username will be assumed. The *url*'s domain must be the same as the domain linked with the bot. See [Linking your domain to the bot](https://core.telegram.org/widgets/login#linking-your-domain-to-the-bot) for more details.",
                                            })
                                            .exactOptional(),
                                          forward_text: z
                                            .string()
                                            .meta({
                                              description:
                                                '*Optional*. New text of the button in forwarded messages.',
                                            })
                                            .exactOptional(),
                                          request_write_access: z
                                            .stringbool()
                                            .meta({
                                              description:
                                                '*Optional*. Pass True to request the permission for your bot to send messages to the user.',
                                            })
                                            .exactOptional(),
                                          url: z
                                            .string()
                                            .meta({
                                              description:
                                                'An HTTP URL to be opened with user authorization data added to the query string when the button is pressed. If the user refuses to provide authorization data, the original URL without information about the user will be opened. The data added is the same as described in [Receiving authorization data](https://core.telegram.org/widgets/login#receiving-authorization-data).  \n\n**NOTE:** You **must** always check the hash of the received data to verify the authentication and the integrity of the data as described in [Checking authorization](https://core.telegram.org/widgets/login#checking-authorization).',
                                            }),
                                        })
                                        .meta({
                                          description:
                                            'This object represents a parameter of the inline keyboard button used to automatically authorize a user. Serves as a great replacement for the [Telegram Login Widget](https://core.telegram.org/widgets/login) when the user is coming from Telegram. All the user needs to do is tap/click a button and confirm that they want to log in:\n\nTelegram apps support these buttons as of [version 5.7](https://telegram.org/blog/privacy-discussions-web-bots#meet-seamless-web-bots).\n\nSample bot: [@discussbot](https://t.me/discussbot)',
                                          externalDocs: {
                                            url: 'https://core.telegram.org/bots/api/#loginurl',
                                          },
                                        })
                                        .exactOptional(),
                                      pay: z
                                        .stringbool()
                                        .meta({
                                          description:
                                            '*Optional*. Specify True, to send a [Pay button](https://core.telegram.org/bots/api/#payments).  \n\n**NOTE:** This type of button **must** always be the first button in the first row.',
                                        })
                                        .exactOptional(),
                                      switch_inline_query: z
                                        .string()
                                        .meta({
                                          description:
                                            "*Optional*. If set, pressing the button will prompt the user to select one of their chats, open that chat and insert the bot's username and the specified inline query in the input field. Can be empty, in which case just the bot's username will be inserted.  \n\n**Note:** This offers an easy way for users to start using your bot in [inline mode](/bots/inline) when they are currently in a private chat with it. Especially useful when combined with [*switch\\_pm…*](https://core.telegram.org/bots/api/#answerinlinequery) actions – in this case the user will be automatically returned to the chat they switched from, skipping the chat selection screen.",
                                        })
                                        .exactOptional(),
                                      switch_inline_query_current_chat: z
                                        .string()
                                        .meta({
                                          description:
                                            "*Optional*. If set, pressing the button will insert the bot's username and the specified inline query in the current chat's input field. Can be empty, in which case only the bot's username will be inserted.  \n\nThis offers a quick way for the user to open your bot in inline mode in the same chat – good for selecting something from multiple options.",
                                        })
                                        .exactOptional(),
                                      text: z
                                        .string()
                                        .meta({ description: 'Label text on the button' }),
                                      url: z
                                        .string()
                                        .meta({
                                          description:
                                            '*Optional*. HTTP or tg:// url to be opened when button is pressed',
                                        })
                                        .exactOptional(),
                                    })
                                    .meta({
                                      description:
                                        'This object represents one button of an inline keyboard. You **must** use exactly one of the optional fields.',
                                      externalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#inlinekeyboardbutton',
                                      },
                                    }),
                                ),
                              ),
                            ),
                          )
                          .meta({
                            description:
                              'Array of button rows, each represented by an Array of [InlineKeyboardButton](https://core.telegram.org/bots/api/#inlinekeyboardbutton) objects',
                          }),
                      })
                      .meta({
                        description:
                          'This object represents an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating) that appears right next to the message it belongs to.',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                        },
                      })
                      .exactOptional(),
                    thumb_height: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .meta({ description: '*Optional*. Thumbnail height' })
                      .exactOptional(),
                    thumb_url: z
                      .string()
                      .meta({ description: '*Optional*. Url of the thumbnail for the result' })
                      .exactOptional(),
                    thumb_width: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .meta({ description: '*Optional*. Thumbnail width' })
                      .exactOptional(),
                    title: z.string().meta({ description: 'Location title' }),
                    type: z
                      .string()
                      .meta({ description: 'Type of the result, must be *location*' }),
                  })
                  .meta({
                    description:
                      'Represents a location on a map. By default, the location will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the location.',
                    externalDocs: {
                      url: 'https://core.telegram.org/bots/api/#inlinequeryresultlocation',
                    },
                  }),
                z
                  .object({
                    caption: z
                      .string()
                      .meta({
                        description:
                          '*Optional*. Caption of the MPEG-4 file to be sent, 0-1024 characters after entities parsing',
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
                                    .meta({
                                      description: 'Unique identifier for this user or bot',
                                    }),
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
                    id: z
                      .string()
                      .meta({ description: 'Unique identifier for this result, 1-64 bytes' }),
                    input_message_content: z
                      .union([
                        z
                          .object({
                            disable_web_page_preview: z
                              .stringbool()
                              .meta({
                                description:
                                  '*Optional*. Disables link previews for links in the sent message',
                              })
                              .exactOptional(),
                            entities: z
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
                                            typeof val === 'string' &&
                                            /^-?(?:0|[1-9]\d*)$/.test(val)
                                              ? Number(val)
                                              : val,
                                          z.number().int(),
                                        )
                                        .meta({
                                          description: 'Length of the entity in UTF-16 code units',
                                        }),
                                      offset: z
                                        .preprocess(
                                          (val) =>
                                            typeof val === 'string' &&
                                            /^-?(?:0|[1-9]\d*)$/.test(val)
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
                                                typeof val === 'string' &&
                                                /^-?(?:0|[1-9]\d*)$/.test(val)
                                                  ? Number(val)
                                                  : val,
                                              z.number().int(),
                                            )
                                            .meta({
                                              description: 'Unique identifier for this user or bot',
                                            }),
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
                                            .meta({
                                              description: "*Optional*. User's or bot's last name",
                                            })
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
                                            .meta({
                                              description: "*Optional*. User's or bot's username",
                                            })
                                            .exactOptional(),
                                        })
                                        .meta({
                                          description:
                                            'This object represents a Telegram user or bot.',
                                          externalDocs: {
                                            url: 'https://core.telegram.org/bots/api/#user',
                                          },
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
                                  '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                              })
                              .exactOptional(),
                            message_text: z
                              .string()
                              .meta({
                                description: 'Text of the message to be sent, 1-4096 characters',
                              }),
                            parse_mode: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                            },
                          }),
                        z
                          .object({
                            heading: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                              })
                              .exactOptional(),
                            horizontal_accuracy: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({
                                description:
                                  '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                              })
                              .exactOptional(),
                            latitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Latitude of the location in degrees' }),
                            live_period: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                              })
                              .exactOptional(),
                            longitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Longitude of the location in degrees' }),
                            proximity_alert_radius: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                            },
                          }),
                        z
                          .object({
                            address: z.string().meta({ description: 'Address of the venue' }),
                            foursquare_id: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Foursquare identifier of the venue, if known',
                              })
                              .exactOptional(),
                            foursquare_type: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                              })
                              .exactOptional(),
                            google_place_id: z
                              .string()
                              .meta({
                                description: '*Optional*. Google Places identifier of the venue',
                              })
                              .exactOptional(),
                            google_place_type: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                              })
                              .exactOptional(),
                            latitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Latitude of the venue in degrees' }),
                            longitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Longitude of the venue in degrees' }),
                            title: z.string().meta({ description: 'Name of the venue' }),
                          })
                          .meta({
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                            },
                          }),
                        InputContactMessageContentSchema,
                      ])
                      .meta({
                        description:
                          'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                        },
                      })
                      .exactOptional(),
                    mpeg4_duration: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .meta({ description: '*Optional*. Video duration' })
                      .exactOptional(),
                    mpeg4_height: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .meta({ description: '*Optional*. Video height' })
                      .exactOptional(),
                    mpeg4_url: z
                      .string()
                      .meta({
                        description: 'A valid URL for the MP4 file. File size must not exceed 1MB',
                      }),
                    mpeg4_width: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .meta({ description: '*Optional*. Video width' })
                      .exactOptional(),
                    parse_mode: z
                      .string()
                      .meta({
                        description:
                          '*Optional*. Mode for parsing entities in the caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                      })
                      .exactOptional(),
                    reply_markup: z
                      .object({
                        inline_keyboard: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.preprocess(
                                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                z.array(
                                  z
                                    .object({
                                      callback_data: z
                                        .string()
                                        .meta({
                                          description:
                                            '*Optional*. Data to be sent in a [callback query](https://core.telegram.org/bots/api/#callbackquery) to the bot when button is pressed, 1-64 bytes',
                                        })
                                        .exactOptional(),
                                      callback_game: CallbackGameSchema.exactOptional(),
                                      login_url: z
                                        .object({
                                          bot_username: z
                                            .string()
                                            .meta({
                                              description:
                                                "*Optional*. Username of a bot, which will be used for user authorization. See [Setting up a bot](https://core.telegram.org/widgets/login#setting-up-a-bot) for more details. If not specified, the current bot's username will be assumed. The *url*'s domain must be the same as the domain linked with the bot. See [Linking your domain to the bot](https://core.telegram.org/widgets/login#linking-your-domain-to-the-bot) for more details.",
                                            })
                                            .exactOptional(),
                                          forward_text: z
                                            .string()
                                            .meta({
                                              description:
                                                '*Optional*. New text of the button in forwarded messages.',
                                            })
                                            .exactOptional(),
                                          request_write_access: z
                                            .stringbool()
                                            .meta({
                                              description:
                                                '*Optional*. Pass True to request the permission for your bot to send messages to the user.',
                                            })
                                            .exactOptional(),
                                          url: z
                                            .string()
                                            .meta({
                                              description:
                                                'An HTTP URL to be opened with user authorization data added to the query string when the button is pressed. If the user refuses to provide authorization data, the original URL without information about the user will be opened. The data added is the same as described in [Receiving authorization data](https://core.telegram.org/widgets/login#receiving-authorization-data).  \n\n**NOTE:** You **must** always check the hash of the received data to verify the authentication and the integrity of the data as described in [Checking authorization](https://core.telegram.org/widgets/login#checking-authorization).',
                                            }),
                                        })
                                        .meta({
                                          description:
                                            'This object represents a parameter of the inline keyboard button used to automatically authorize a user. Serves as a great replacement for the [Telegram Login Widget](https://core.telegram.org/widgets/login) when the user is coming from Telegram. All the user needs to do is tap/click a button and confirm that they want to log in:\n\nTelegram apps support these buttons as of [version 5.7](https://telegram.org/blog/privacy-discussions-web-bots#meet-seamless-web-bots).\n\nSample bot: [@discussbot](https://t.me/discussbot)',
                                          externalDocs: {
                                            url: 'https://core.telegram.org/bots/api/#loginurl',
                                          },
                                        })
                                        .exactOptional(),
                                      pay: z
                                        .stringbool()
                                        .meta({
                                          description:
                                            '*Optional*. Specify True, to send a [Pay button](https://core.telegram.org/bots/api/#payments).  \n\n**NOTE:** This type of button **must** always be the first button in the first row.',
                                        })
                                        .exactOptional(),
                                      switch_inline_query: z
                                        .string()
                                        .meta({
                                          description:
                                            "*Optional*. If set, pressing the button will prompt the user to select one of their chats, open that chat and insert the bot's username and the specified inline query in the input field. Can be empty, in which case just the bot's username will be inserted.  \n\n**Note:** This offers an easy way for users to start using your bot in [inline mode](/bots/inline) when they are currently in a private chat with it. Especially useful when combined with [*switch\\_pm…*](https://core.telegram.org/bots/api/#answerinlinequery) actions – in this case the user will be automatically returned to the chat they switched from, skipping the chat selection screen.",
                                        })
                                        .exactOptional(),
                                      switch_inline_query_current_chat: z
                                        .string()
                                        .meta({
                                          description:
                                            "*Optional*. If set, pressing the button will insert the bot's username and the specified inline query in the current chat's input field. Can be empty, in which case only the bot's username will be inserted.  \n\nThis offers a quick way for the user to open your bot in inline mode in the same chat – good for selecting something from multiple options.",
                                        })
                                        .exactOptional(),
                                      text: z
                                        .string()
                                        .meta({ description: 'Label text on the button' }),
                                      url: z
                                        .string()
                                        .meta({
                                          description:
                                            '*Optional*. HTTP or tg:// url to be opened when button is pressed',
                                        })
                                        .exactOptional(),
                                    })
                                    .meta({
                                      description:
                                        'This object represents one button of an inline keyboard. You **must** use exactly one of the optional fields.',
                                      externalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#inlinekeyboardbutton',
                                      },
                                    }),
                                ),
                              ),
                            ),
                          )
                          .meta({
                            description:
                              'Array of button rows, each represented by an Array of [InlineKeyboardButton](https://core.telegram.org/bots/api/#inlinekeyboardbutton) objects',
                          }),
                      })
                      .meta({
                        description:
                          'This object represents an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating) that appears right next to the message it belongs to.',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                        },
                      })
                      .exactOptional(),
                    thumb_mime_type: z
                      .enum(['image/jpeg', 'image/gif', 'video/mp4'])
                      .default('image/jpeg')
                      .meta({
                        description:
                          '*Optional*. MIME type of the thumbnail, must be one of “image/jpeg”, “image/gif”, or “video/mp4”. Defaults to “image/jpeg”',
                      })
                      .exactOptional(),
                    thumb_url: z
                      .string()
                      .meta({
                        description:
                          'URL of the static (JPEG or GIF) or animated (MPEG4) thumbnail for the result',
                      }),
                    title: z
                      .string()
                      .meta({ description: '*Optional*. Title for the result' })
                      .exactOptional(),
                    type: z
                      .string()
                      .meta({ description: 'Type of the result, must be *mpeg4\\_gif*' }),
                  })
                  .meta({
                    description:
                      'Represents a link to a video animation (H.264/MPEG-4 AVC video without sound). By default, this animated MPEG-4 file will be sent by the user with optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the animation.',
                    externalDocs: {
                      url: 'https://core.telegram.org/bots/api/#inlinequeryresultmpeg4gif',
                    },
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
                                    .meta({
                                      description: 'Unique identifier for this user or bot',
                                    }),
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
                    description: z
                      .string()
                      .meta({ description: '*Optional*. Short description of the result' })
                      .exactOptional(),
                    id: z
                      .string()
                      .meta({ description: 'Unique identifier for this result, 1-64 bytes' }),
                    input_message_content: z
                      .union([
                        z
                          .object({
                            disable_web_page_preview: z
                              .stringbool()
                              .meta({
                                description:
                                  '*Optional*. Disables link previews for links in the sent message',
                              })
                              .exactOptional(),
                            entities: z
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
                                            typeof val === 'string' &&
                                            /^-?(?:0|[1-9]\d*)$/.test(val)
                                              ? Number(val)
                                              : val,
                                          z.number().int(),
                                        )
                                        .meta({
                                          description: 'Length of the entity in UTF-16 code units',
                                        }),
                                      offset: z
                                        .preprocess(
                                          (val) =>
                                            typeof val === 'string' &&
                                            /^-?(?:0|[1-9]\d*)$/.test(val)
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
                                                typeof val === 'string' &&
                                                /^-?(?:0|[1-9]\d*)$/.test(val)
                                                  ? Number(val)
                                                  : val,
                                              z.number().int(),
                                            )
                                            .meta({
                                              description: 'Unique identifier for this user or bot',
                                            }),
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
                                            .meta({
                                              description: "*Optional*. User's or bot's last name",
                                            })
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
                                            .meta({
                                              description: "*Optional*. User's or bot's username",
                                            })
                                            .exactOptional(),
                                        })
                                        .meta({
                                          description:
                                            'This object represents a Telegram user or bot.',
                                          externalDocs: {
                                            url: 'https://core.telegram.org/bots/api/#user',
                                          },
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
                                  '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                              })
                              .exactOptional(),
                            message_text: z
                              .string()
                              .meta({
                                description: 'Text of the message to be sent, 1-4096 characters',
                              }),
                            parse_mode: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                            },
                          }),
                        z
                          .object({
                            heading: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                              })
                              .exactOptional(),
                            horizontal_accuracy: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({
                                description:
                                  '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                              })
                              .exactOptional(),
                            latitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Latitude of the location in degrees' }),
                            live_period: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                              })
                              .exactOptional(),
                            longitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Longitude of the location in degrees' }),
                            proximity_alert_radius: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                            },
                          }),
                        z
                          .object({
                            address: z.string().meta({ description: 'Address of the venue' }),
                            foursquare_id: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Foursquare identifier of the venue, if known',
                              })
                              .exactOptional(),
                            foursquare_type: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                              })
                              .exactOptional(),
                            google_place_id: z
                              .string()
                              .meta({
                                description: '*Optional*. Google Places identifier of the venue',
                              })
                              .exactOptional(),
                            google_place_type: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                              })
                              .exactOptional(),
                            latitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Latitude of the venue in degrees' }),
                            longitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Longitude of the venue in degrees' }),
                            title: z.string().meta({ description: 'Name of the venue' }),
                          })
                          .meta({
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                            },
                          }),
                        InputContactMessageContentSchema,
                      ])
                      .meta({
                        description:
                          'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                        },
                      })
                      .exactOptional(),
                    parse_mode: z
                      .string()
                      .meta({
                        description:
                          '*Optional*. Mode for parsing entities in the photo caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                      })
                      .exactOptional(),
                    photo_height: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .meta({ description: '*Optional*. Height of the photo' })
                      .exactOptional(),
                    photo_url: z
                      .string()
                      .meta({
                        description:
                          'A valid URL of the photo. Photo must be in **jpeg** format. Photo size must not exceed 5MB',
                      }),
                    photo_width: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .meta({ description: '*Optional*. Width of the photo' })
                      .exactOptional(),
                    reply_markup: z
                      .object({
                        inline_keyboard: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.preprocess(
                                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                z.array(
                                  z
                                    .object({
                                      callback_data: z
                                        .string()
                                        .meta({
                                          description:
                                            '*Optional*. Data to be sent in a [callback query](https://core.telegram.org/bots/api/#callbackquery) to the bot when button is pressed, 1-64 bytes',
                                        })
                                        .exactOptional(),
                                      callback_game: CallbackGameSchema.exactOptional(),
                                      login_url: z
                                        .object({
                                          bot_username: z
                                            .string()
                                            .meta({
                                              description:
                                                "*Optional*. Username of a bot, which will be used for user authorization. See [Setting up a bot](https://core.telegram.org/widgets/login#setting-up-a-bot) for more details. If not specified, the current bot's username will be assumed. The *url*'s domain must be the same as the domain linked with the bot. See [Linking your domain to the bot](https://core.telegram.org/widgets/login#linking-your-domain-to-the-bot) for more details.",
                                            })
                                            .exactOptional(),
                                          forward_text: z
                                            .string()
                                            .meta({
                                              description:
                                                '*Optional*. New text of the button in forwarded messages.',
                                            })
                                            .exactOptional(),
                                          request_write_access: z
                                            .stringbool()
                                            .meta({
                                              description:
                                                '*Optional*. Pass True to request the permission for your bot to send messages to the user.',
                                            })
                                            .exactOptional(),
                                          url: z
                                            .string()
                                            .meta({
                                              description:
                                                'An HTTP URL to be opened with user authorization data added to the query string when the button is pressed. If the user refuses to provide authorization data, the original URL without information about the user will be opened. The data added is the same as described in [Receiving authorization data](https://core.telegram.org/widgets/login#receiving-authorization-data).  \n\n**NOTE:** You **must** always check the hash of the received data to verify the authentication and the integrity of the data as described in [Checking authorization](https://core.telegram.org/widgets/login#checking-authorization).',
                                            }),
                                        })
                                        .meta({
                                          description:
                                            'This object represents a parameter of the inline keyboard button used to automatically authorize a user. Serves as a great replacement for the [Telegram Login Widget](https://core.telegram.org/widgets/login) when the user is coming from Telegram. All the user needs to do is tap/click a button and confirm that they want to log in:\n\nTelegram apps support these buttons as of [version 5.7](https://telegram.org/blog/privacy-discussions-web-bots#meet-seamless-web-bots).\n\nSample bot: [@discussbot](https://t.me/discussbot)',
                                          externalDocs: {
                                            url: 'https://core.telegram.org/bots/api/#loginurl',
                                          },
                                        })
                                        .exactOptional(),
                                      pay: z
                                        .stringbool()
                                        .meta({
                                          description:
                                            '*Optional*. Specify True, to send a [Pay button](https://core.telegram.org/bots/api/#payments).  \n\n**NOTE:** This type of button **must** always be the first button in the first row.',
                                        })
                                        .exactOptional(),
                                      switch_inline_query: z
                                        .string()
                                        .meta({
                                          description:
                                            "*Optional*. If set, pressing the button will prompt the user to select one of their chats, open that chat and insert the bot's username and the specified inline query in the input field. Can be empty, in which case just the bot's username will be inserted.  \n\n**Note:** This offers an easy way for users to start using your bot in [inline mode](/bots/inline) when they are currently in a private chat with it. Especially useful when combined with [*switch\\_pm…*](https://core.telegram.org/bots/api/#answerinlinequery) actions – in this case the user will be automatically returned to the chat they switched from, skipping the chat selection screen.",
                                        })
                                        .exactOptional(),
                                      switch_inline_query_current_chat: z
                                        .string()
                                        .meta({
                                          description:
                                            "*Optional*. If set, pressing the button will insert the bot's username and the specified inline query in the current chat's input field. Can be empty, in which case only the bot's username will be inserted.  \n\nThis offers a quick way for the user to open your bot in inline mode in the same chat – good for selecting something from multiple options.",
                                        })
                                        .exactOptional(),
                                      text: z
                                        .string()
                                        .meta({ description: 'Label text on the button' }),
                                      url: z
                                        .string()
                                        .meta({
                                          description:
                                            '*Optional*. HTTP or tg:// url to be opened when button is pressed',
                                        })
                                        .exactOptional(),
                                    })
                                    .meta({
                                      description:
                                        'This object represents one button of an inline keyboard. You **must** use exactly one of the optional fields.',
                                      externalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#inlinekeyboardbutton',
                                      },
                                    }),
                                ),
                              ),
                            ),
                          )
                          .meta({
                            description:
                              'Array of button rows, each represented by an Array of [InlineKeyboardButton](https://core.telegram.org/bots/api/#inlinekeyboardbutton) objects',
                          }),
                      })
                      .meta({
                        description:
                          'This object represents an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating) that appears right next to the message it belongs to.',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                        },
                      })
                      .exactOptional(),
                    thumb_url: z
                      .string()
                      .meta({ description: 'URL of the thumbnail for the photo' }),
                    title: z
                      .string()
                      .meta({ description: '*Optional*. Title for the result' })
                      .exactOptional(),
                    type: z.string().meta({ description: 'Type of the result, must be *photo*' }),
                  })
                  .meta({
                    description:
                      'Represents a link to a photo. By default, this photo will be sent by the user with optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the photo.',
                    externalDocs: {
                      url: 'https://core.telegram.org/bots/api/#inlinequeryresultphoto',
                    },
                  }),
                z
                  .object({
                    address: z.string().meta({ description: 'Address of the venue' }),
                    foursquare_id: z
                      .string()
                      .meta({
                        description: '*Optional*. Foursquare identifier of the venue if known',
                      })
                      .exactOptional(),
                    foursquare_type: z
                      .string()
                      .meta({
                        description:
                          '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                      })
                      .exactOptional(),
                    google_place_id: z
                      .string()
                      .meta({ description: '*Optional*. Google Places identifier of the venue' })
                      .exactOptional(),
                    google_place_type: z
                      .string()
                      .meta({
                        description:
                          '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                      })
                      .exactOptional(),
                    id: z
                      .string()
                      .meta({ description: 'Unique identifier for this result, 1-64 Bytes' }),
                    input_message_content: z
                      .union([
                        z
                          .object({
                            disable_web_page_preview: z
                              .stringbool()
                              .meta({
                                description:
                                  '*Optional*. Disables link previews for links in the sent message',
                              })
                              .exactOptional(),
                            entities: z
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
                                            typeof val === 'string' &&
                                            /^-?(?:0|[1-9]\d*)$/.test(val)
                                              ? Number(val)
                                              : val,
                                          z.number().int(),
                                        )
                                        .meta({
                                          description: 'Length of the entity in UTF-16 code units',
                                        }),
                                      offset: z
                                        .preprocess(
                                          (val) =>
                                            typeof val === 'string' &&
                                            /^-?(?:0|[1-9]\d*)$/.test(val)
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
                                                typeof val === 'string' &&
                                                /^-?(?:0|[1-9]\d*)$/.test(val)
                                                  ? Number(val)
                                                  : val,
                                              z.number().int(),
                                            )
                                            .meta({
                                              description: 'Unique identifier for this user or bot',
                                            }),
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
                                            .meta({
                                              description: "*Optional*. User's or bot's last name",
                                            })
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
                                            .meta({
                                              description: "*Optional*. User's or bot's username",
                                            })
                                            .exactOptional(),
                                        })
                                        .meta({
                                          description:
                                            'This object represents a Telegram user or bot.',
                                          externalDocs: {
                                            url: 'https://core.telegram.org/bots/api/#user',
                                          },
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
                                  '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                              })
                              .exactOptional(),
                            message_text: z
                              .string()
                              .meta({
                                description: 'Text of the message to be sent, 1-4096 characters',
                              }),
                            parse_mode: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                            },
                          }),
                        z
                          .object({
                            heading: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                              })
                              .exactOptional(),
                            horizontal_accuracy: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({
                                description:
                                  '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                              })
                              .exactOptional(),
                            latitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Latitude of the location in degrees' }),
                            live_period: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                              })
                              .exactOptional(),
                            longitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Longitude of the location in degrees' }),
                            proximity_alert_radius: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                            },
                          }),
                        z
                          .object({
                            address: z.string().meta({ description: 'Address of the venue' }),
                            foursquare_id: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Foursquare identifier of the venue, if known',
                              })
                              .exactOptional(),
                            foursquare_type: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                              })
                              .exactOptional(),
                            google_place_id: z
                              .string()
                              .meta({
                                description: '*Optional*. Google Places identifier of the venue',
                              })
                              .exactOptional(),
                            google_place_type: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                              })
                              .exactOptional(),
                            latitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Latitude of the venue in degrees' }),
                            longitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Longitude of the venue in degrees' }),
                            title: z.string().meta({ description: 'Name of the venue' }),
                          })
                          .meta({
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                            },
                          }),
                        InputContactMessageContentSchema,
                      ])
                      .meta({
                        description:
                          'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                        },
                      })
                      .exactOptional(),
                    latitude: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      )
                      .meta({ description: 'Latitude of the venue location in degrees' }),
                    longitude: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      )
                      .meta({ description: 'Longitude of the venue location in degrees' }),
                    reply_markup: z
                      .object({
                        inline_keyboard: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.preprocess(
                                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                z.array(
                                  z
                                    .object({
                                      callback_data: z
                                        .string()
                                        .meta({
                                          description:
                                            '*Optional*. Data to be sent in a [callback query](https://core.telegram.org/bots/api/#callbackquery) to the bot when button is pressed, 1-64 bytes',
                                        })
                                        .exactOptional(),
                                      callback_game: CallbackGameSchema.exactOptional(),
                                      login_url: z
                                        .object({
                                          bot_username: z
                                            .string()
                                            .meta({
                                              description:
                                                "*Optional*. Username of a bot, which will be used for user authorization. See [Setting up a bot](https://core.telegram.org/widgets/login#setting-up-a-bot) for more details. If not specified, the current bot's username will be assumed. The *url*'s domain must be the same as the domain linked with the bot. See [Linking your domain to the bot](https://core.telegram.org/widgets/login#linking-your-domain-to-the-bot) for more details.",
                                            })
                                            .exactOptional(),
                                          forward_text: z
                                            .string()
                                            .meta({
                                              description:
                                                '*Optional*. New text of the button in forwarded messages.',
                                            })
                                            .exactOptional(),
                                          request_write_access: z
                                            .stringbool()
                                            .meta({
                                              description:
                                                '*Optional*. Pass True to request the permission for your bot to send messages to the user.',
                                            })
                                            .exactOptional(),
                                          url: z
                                            .string()
                                            .meta({
                                              description:
                                                'An HTTP URL to be opened with user authorization data added to the query string when the button is pressed. If the user refuses to provide authorization data, the original URL without information about the user will be opened. The data added is the same as described in [Receiving authorization data](https://core.telegram.org/widgets/login#receiving-authorization-data).  \n\n**NOTE:** You **must** always check the hash of the received data to verify the authentication and the integrity of the data as described in [Checking authorization](https://core.telegram.org/widgets/login#checking-authorization).',
                                            }),
                                        })
                                        .meta({
                                          description:
                                            'This object represents a parameter of the inline keyboard button used to automatically authorize a user. Serves as a great replacement for the [Telegram Login Widget](https://core.telegram.org/widgets/login) when the user is coming from Telegram. All the user needs to do is tap/click a button and confirm that they want to log in:\n\nTelegram apps support these buttons as of [version 5.7](https://telegram.org/blog/privacy-discussions-web-bots#meet-seamless-web-bots).\n\nSample bot: [@discussbot](https://t.me/discussbot)',
                                          externalDocs: {
                                            url: 'https://core.telegram.org/bots/api/#loginurl',
                                          },
                                        })
                                        .exactOptional(),
                                      pay: z
                                        .stringbool()
                                        .meta({
                                          description:
                                            '*Optional*. Specify True, to send a [Pay button](https://core.telegram.org/bots/api/#payments).  \n\n**NOTE:** This type of button **must** always be the first button in the first row.',
                                        })
                                        .exactOptional(),
                                      switch_inline_query: z
                                        .string()
                                        .meta({
                                          description:
                                            "*Optional*. If set, pressing the button will prompt the user to select one of their chats, open that chat and insert the bot's username and the specified inline query in the input field. Can be empty, in which case just the bot's username will be inserted.  \n\n**Note:** This offers an easy way for users to start using your bot in [inline mode](/bots/inline) when they are currently in a private chat with it. Especially useful when combined with [*switch\\_pm…*](https://core.telegram.org/bots/api/#answerinlinequery) actions – in this case the user will be automatically returned to the chat they switched from, skipping the chat selection screen.",
                                        })
                                        .exactOptional(),
                                      switch_inline_query_current_chat: z
                                        .string()
                                        .meta({
                                          description:
                                            "*Optional*. If set, pressing the button will insert the bot's username and the specified inline query in the current chat's input field. Can be empty, in which case only the bot's username will be inserted.  \n\nThis offers a quick way for the user to open your bot in inline mode in the same chat – good for selecting something from multiple options.",
                                        })
                                        .exactOptional(),
                                      text: z
                                        .string()
                                        .meta({ description: 'Label text on the button' }),
                                      url: z
                                        .string()
                                        .meta({
                                          description:
                                            '*Optional*. HTTP or tg:// url to be opened when button is pressed',
                                        })
                                        .exactOptional(),
                                    })
                                    .meta({
                                      description:
                                        'This object represents one button of an inline keyboard. You **must** use exactly one of the optional fields.',
                                      externalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#inlinekeyboardbutton',
                                      },
                                    }),
                                ),
                              ),
                            ),
                          )
                          .meta({
                            description:
                              'Array of button rows, each represented by an Array of [InlineKeyboardButton](https://core.telegram.org/bots/api/#inlinekeyboardbutton) objects',
                          }),
                      })
                      .meta({
                        description:
                          'This object represents an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating) that appears right next to the message it belongs to.',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                        },
                      })
                      .exactOptional(),
                    thumb_height: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .meta({ description: '*Optional*. Thumbnail height' })
                      .exactOptional(),
                    thumb_url: z
                      .string()
                      .meta({ description: '*Optional*. Url of the thumbnail for the result' })
                      .exactOptional(),
                    thumb_width: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .meta({ description: '*Optional*. Thumbnail width' })
                      .exactOptional(),
                    title: z.string().meta({ description: 'Title of the venue' }),
                    type: z.string().meta({ description: 'Type of the result, must be *venue*' }),
                  })
                  .meta({
                    description:
                      'Represents a venue. By default, the venue will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the venue.',
                    externalDocs: {
                      url: 'https://core.telegram.org/bots/api/#inlinequeryresultvenue',
                    },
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
                                    .meta({
                                      description: 'Unique identifier for this user or bot',
                                    }),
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
                    description: z
                      .string()
                      .meta({ description: '*Optional*. Short description of the result' })
                      .exactOptional(),
                    id: z
                      .string()
                      .meta({ description: 'Unique identifier for this result, 1-64 bytes' }),
                    input_message_content: z
                      .union([
                        z
                          .object({
                            disable_web_page_preview: z
                              .stringbool()
                              .meta({
                                description:
                                  '*Optional*. Disables link previews for links in the sent message',
                              })
                              .exactOptional(),
                            entities: z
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
                                            typeof val === 'string' &&
                                            /^-?(?:0|[1-9]\d*)$/.test(val)
                                              ? Number(val)
                                              : val,
                                          z.number().int(),
                                        )
                                        .meta({
                                          description: 'Length of the entity in UTF-16 code units',
                                        }),
                                      offset: z
                                        .preprocess(
                                          (val) =>
                                            typeof val === 'string' &&
                                            /^-?(?:0|[1-9]\d*)$/.test(val)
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
                                                typeof val === 'string' &&
                                                /^-?(?:0|[1-9]\d*)$/.test(val)
                                                  ? Number(val)
                                                  : val,
                                              z.number().int(),
                                            )
                                            .meta({
                                              description: 'Unique identifier for this user or bot',
                                            }),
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
                                            .meta({
                                              description: "*Optional*. User's or bot's last name",
                                            })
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
                                            .meta({
                                              description: "*Optional*. User's or bot's username",
                                            })
                                            .exactOptional(),
                                        })
                                        .meta({
                                          description:
                                            'This object represents a Telegram user or bot.',
                                          externalDocs: {
                                            url: 'https://core.telegram.org/bots/api/#user',
                                          },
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
                                  '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                              })
                              .exactOptional(),
                            message_text: z
                              .string()
                              .meta({
                                description: 'Text of the message to be sent, 1-4096 characters',
                              }),
                            parse_mode: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                            },
                          }),
                        z
                          .object({
                            heading: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                              })
                              .exactOptional(),
                            horizontal_accuracy: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({
                                description:
                                  '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                              })
                              .exactOptional(),
                            latitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Latitude of the location in degrees' }),
                            live_period: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                              })
                              .exactOptional(),
                            longitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Longitude of the location in degrees' }),
                            proximity_alert_radius: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                            },
                          }),
                        z
                          .object({
                            address: z.string().meta({ description: 'Address of the venue' }),
                            foursquare_id: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Foursquare identifier of the venue, if known',
                              })
                              .exactOptional(),
                            foursquare_type: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                              })
                              .exactOptional(),
                            google_place_id: z
                              .string()
                              .meta({
                                description: '*Optional*. Google Places identifier of the venue',
                              })
                              .exactOptional(),
                            google_place_type: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                              })
                              .exactOptional(),
                            latitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Latitude of the venue in degrees' }),
                            longitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Longitude of the venue in degrees' }),
                            title: z.string().meta({ description: 'Name of the venue' }),
                          })
                          .meta({
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                            },
                          }),
                        InputContactMessageContentSchema,
                      ])
                      .meta({
                        description:
                          'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                        },
                      })
                      .exactOptional(),
                    mime_type: z
                      .string()
                      .meta({
                        description:
                          'Mime type of the content of video url, “text/html” or “video/mp4”',
                      }),
                    parse_mode: z
                      .string()
                      .meta({
                        description:
                          '*Optional*. Mode for parsing entities in the video caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                      })
                      .exactOptional(),
                    reply_markup: z
                      .object({
                        inline_keyboard: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.preprocess(
                                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                z.array(
                                  z
                                    .object({
                                      callback_data: z
                                        .string()
                                        .meta({
                                          description:
                                            '*Optional*. Data to be sent in a [callback query](https://core.telegram.org/bots/api/#callbackquery) to the bot when button is pressed, 1-64 bytes',
                                        })
                                        .exactOptional(),
                                      callback_game: CallbackGameSchema.exactOptional(),
                                      login_url: z
                                        .object({
                                          bot_username: z
                                            .string()
                                            .meta({
                                              description:
                                                "*Optional*. Username of a bot, which will be used for user authorization. See [Setting up a bot](https://core.telegram.org/widgets/login#setting-up-a-bot) for more details. If not specified, the current bot's username will be assumed. The *url*'s domain must be the same as the domain linked with the bot. See [Linking your domain to the bot](https://core.telegram.org/widgets/login#linking-your-domain-to-the-bot) for more details.",
                                            })
                                            .exactOptional(),
                                          forward_text: z
                                            .string()
                                            .meta({
                                              description:
                                                '*Optional*. New text of the button in forwarded messages.',
                                            })
                                            .exactOptional(),
                                          request_write_access: z
                                            .stringbool()
                                            .meta({
                                              description:
                                                '*Optional*. Pass True to request the permission for your bot to send messages to the user.',
                                            })
                                            .exactOptional(),
                                          url: z
                                            .string()
                                            .meta({
                                              description:
                                                'An HTTP URL to be opened with user authorization data added to the query string when the button is pressed. If the user refuses to provide authorization data, the original URL without information about the user will be opened. The data added is the same as described in [Receiving authorization data](https://core.telegram.org/widgets/login#receiving-authorization-data).  \n\n**NOTE:** You **must** always check the hash of the received data to verify the authentication and the integrity of the data as described in [Checking authorization](https://core.telegram.org/widgets/login#checking-authorization).',
                                            }),
                                        })
                                        .meta({
                                          description:
                                            'This object represents a parameter of the inline keyboard button used to automatically authorize a user. Serves as a great replacement for the [Telegram Login Widget](https://core.telegram.org/widgets/login) when the user is coming from Telegram. All the user needs to do is tap/click a button and confirm that they want to log in:\n\nTelegram apps support these buttons as of [version 5.7](https://telegram.org/blog/privacy-discussions-web-bots#meet-seamless-web-bots).\n\nSample bot: [@discussbot](https://t.me/discussbot)',
                                          externalDocs: {
                                            url: 'https://core.telegram.org/bots/api/#loginurl',
                                          },
                                        })
                                        .exactOptional(),
                                      pay: z
                                        .stringbool()
                                        .meta({
                                          description:
                                            '*Optional*. Specify True, to send a [Pay button](https://core.telegram.org/bots/api/#payments).  \n\n**NOTE:** This type of button **must** always be the first button in the first row.',
                                        })
                                        .exactOptional(),
                                      switch_inline_query: z
                                        .string()
                                        .meta({
                                          description:
                                            "*Optional*. If set, pressing the button will prompt the user to select one of their chats, open that chat and insert the bot's username and the specified inline query in the input field. Can be empty, in which case just the bot's username will be inserted.  \n\n**Note:** This offers an easy way for users to start using your bot in [inline mode](/bots/inline) when they are currently in a private chat with it. Especially useful when combined with [*switch\\_pm…*](https://core.telegram.org/bots/api/#answerinlinequery) actions – in this case the user will be automatically returned to the chat they switched from, skipping the chat selection screen.",
                                        })
                                        .exactOptional(),
                                      switch_inline_query_current_chat: z
                                        .string()
                                        .meta({
                                          description:
                                            "*Optional*. If set, pressing the button will insert the bot's username and the specified inline query in the current chat's input field. Can be empty, in which case only the bot's username will be inserted.  \n\nThis offers a quick way for the user to open your bot in inline mode in the same chat – good for selecting something from multiple options.",
                                        })
                                        .exactOptional(),
                                      text: z
                                        .string()
                                        .meta({ description: 'Label text on the button' }),
                                      url: z
                                        .string()
                                        .meta({
                                          description:
                                            '*Optional*. HTTP or tg:// url to be opened when button is pressed',
                                        })
                                        .exactOptional(),
                                    })
                                    .meta({
                                      description:
                                        'This object represents one button of an inline keyboard. You **must** use exactly one of the optional fields.',
                                      externalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#inlinekeyboardbutton',
                                      },
                                    }),
                                ),
                              ),
                            ),
                          )
                          .meta({
                            description:
                              'Array of button rows, each represented by an Array of [InlineKeyboardButton](https://core.telegram.org/bots/api/#inlinekeyboardbutton) objects',
                          }),
                      })
                      .meta({
                        description:
                          'This object represents an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating) that appears right next to the message it belongs to.',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                        },
                      })
                      .exactOptional(),
                    thumb_url: z
                      .string()
                      .meta({ description: 'URL of the thumbnail (jpeg only) for the video' }),
                    title: z.string().meta({ description: 'Title for the result' }),
                    type: z.string().meta({ description: 'Type of the result, must be *video*' }),
                    video_duration: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .meta({ description: '*Optional*. Video duration in seconds' })
                      .exactOptional(),
                    video_height: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .meta({ description: '*Optional*. Video height' })
                      .exactOptional(),
                    video_url: z
                      .string()
                      .meta({
                        description: 'A valid URL for the embedded video player or video file',
                      }),
                    video_width: z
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
                    description:
                      'Represents a link to a page containing an embedded video player or a video file. By default, this video file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the video.\n\nIf an InlineQueryResultVideo message contains an embedded video (e.g., YouTube), you **must** replace its content using *input\\_message\\_content*.',
                    externalDocs: {
                      url: 'https://core.telegram.org/bots/api/#inlinequeryresultvideo',
                    },
                  }),
                z
                  .object({
                    caption: z
                      .string()
                      .meta({
                        description:
                          '*Optional*. Caption, 0-1024 characters after entities parsing',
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
                                    .meta({
                                      description: 'Unique identifier for this user or bot',
                                    }),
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
                    id: z
                      .string()
                      .meta({ description: 'Unique identifier for this result, 1-64 bytes' }),
                    input_message_content: z
                      .union([
                        z
                          .object({
                            disable_web_page_preview: z
                              .stringbool()
                              .meta({
                                description:
                                  '*Optional*. Disables link previews for links in the sent message',
                              })
                              .exactOptional(),
                            entities: z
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
                                            typeof val === 'string' &&
                                            /^-?(?:0|[1-9]\d*)$/.test(val)
                                              ? Number(val)
                                              : val,
                                          z.number().int(),
                                        )
                                        .meta({
                                          description: 'Length of the entity in UTF-16 code units',
                                        }),
                                      offset: z
                                        .preprocess(
                                          (val) =>
                                            typeof val === 'string' &&
                                            /^-?(?:0|[1-9]\d*)$/.test(val)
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
                                                typeof val === 'string' &&
                                                /^-?(?:0|[1-9]\d*)$/.test(val)
                                                  ? Number(val)
                                                  : val,
                                              z.number().int(),
                                            )
                                            .meta({
                                              description: 'Unique identifier for this user or bot',
                                            }),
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
                                            .meta({
                                              description: "*Optional*. User's or bot's last name",
                                            })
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
                                            .meta({
                                              description: "*Optional*. User's or bot's username",
                                            })
                                            .exactOptional(),
                                        })
                                        .meta({
                                          description:
                                            'This object represents a Telegram user or bot.',
                                          externalDocs: {
                                            url: 'https://core.telegram.org/bots/api/#user',
                                          },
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
                                  '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                              })
                              .exactOptional(),
                            message_text: z
                              .string()
                              .meta({
                                description: 'Text of the message to be sent, 1-4096 characters',
                              }),
                            parse_mode: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                            },
                          }),
                        z
                          .object({
                            heading: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                              })
                              .exactOptional(),
                            horizontal_accuracy: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({
                                description:
                                  '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                              })
                              .exactOptional(),
                            latitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Latitude of the location in degrees' }),
                            live_period: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                              })
                              .exactOptional(),
                            longitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Longitude of the location in degrees' }),
                            proximity_alert_radius: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .meta({
                                description:
                                  '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                            },
                          }),
                        z
                          .object({
                            address: z.string().meta({ description: 'Address of the venue' }),
                            foursquare_id: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Foursquare identifier of the venue, if known',
                              })
                              .exactOptional(),
                            foursquare_type: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                              })
                              .exactOptional(),
                            google_place_id: z
                              .string()
                              .meta({
                                description: '*Optional*. Google Places identifier of the venue',
                              })
                              .exactOptional(),
                            google_place_type: z
                              .string()
                              .meta({
                                description:
                                  '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                              })
                              .exactOptional(),
                            latitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Latitude of the venue in degrees' }),
                            longitude: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              )
                              .meta({ description: 'Longitude of the venue in degrees' }),
                            title: z.string().meta({ description: 'Name of the venue' }),
                          })
                          .meta({
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                            },
                          }),
                        InputContactMessageContentSchema,
                      ])
                      .meta({
                        description:
                          'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                        },
                      })
                      .exactOptional(),
                    parse_mode: z
                      .string()
                      .meta({
                        description:
                          '*Optional*. Mode for parsing entities in the voice message caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                      })
                      .exactOptional(),
                    reply_markup: z
                      .object({
                        inline_keyboard: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.preprocess(
                                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                z.array(
                                  z
                                    .object({
                                      callback_data: z
                                        .string()
                                        .meta({
                                          description:
                                            '*Optional*. Data to be sent in a [callback query](https://core.telegram.org/bots/api/#callbackquery) to the bot when button is pressed, 1-64 bytes',
                                        })
                                        .exactOptional(),
                                      callback_game: CallbackGameSchema.exactOptional(),
                                      login_url: z
                                        .object({
                                          bot_username: z
                                            .string()
                                            .meta({
                                              description:
                                                "*Optional*. Username of a bot, which will be used for user authorization. See [Setting up a bot](https://core.telegram.org/widgets/login#setting-up-a-bot) for more details. If not specified, the current bot's username will be assumed. The *url*'s domain must be the same as the domain linked with the bot. See [Linking your domain to the bot](https://core.telegram.org/widgets/login#linking-your-domain-to-the-bot) for more details.",
                                            })
                                            .exactOptional(),
                                          forward_text: z
                                            .string()
                                            .meta({
                                              description:
                                                '*Optional*. New text of the button in forwarded messages.',
                                            })
                                            .exactOptional(),
                                          request_write_access: z
                                            .stringbool()
                                            .meta({
                                              description:
                                                '*Optional*. Pass True to request the permission for your bot to send messages to the user.',
                                            })
                                            .exactOptional(),
                                          url: z
                                            .string()
                                            .meta({
                                              description:
                                                'An HTTP URL to be opened with user authorization data added to the query string when the button is pressed. If the user refuses to provide authorization data, the original URL without information about the user will be opened. The data added is the same as described in [Receiving authorization data](https://core.telegram.org/widgets/login#receiving-authorization-data).  \n\n**NOTE:** You **must** always check the hash of the received data to verify the authentication and the integrity of the data as described in [Checking authorization](https://core.telegram.org/widgets/login#checking-authorization).',
                                            }),
                                        })
                                        .meta({
                                          description:
                                            'This object represents a parameter of the inline keyboard button used to automatically authorize a user. Serves as a great replacement for the [Telegram Login Widget](https://core.telegram.org/widgets/login) when the user is coming from Telegram. All the user needs to do is tap/click a button and confirm that they want to log in:\n\nTelegram apps support these buttons as of [version 5.7](https://telegram.org/blog/privacy-discussions-web-bots#meet-seamless-web-bots).\n\nSample bot: [@discussbot](https://t.me/discussbot)',
                                          externalDocs: {
                                            url: 'https://core.telegram.org/bots/api/#loginurl',
                                          },
                                        })
                                        .exactOptional(),
                                      pay: z
                                        .stringbool()
                                        .meta({
                                          description:
                                            '*Optional*. Specify True, to send a [Pay button](https://core.telegram.org/bots/api/#payments).  \n\n**NOTE:** This type of button **must** always be the first button in the first row.',
                                        })
                                        .exactOptional(),
                                      switch_inline_query: z
                                        .string()
                                        .meta({
                                          description:
                                            "*Optional*. If set, pressing the button will prompt the user to select one of their chats, open that chat and insert the bot's username and the specified inline query in the input field. Can be empty, in which case just the bot's username will be inserted.  \n\n**Note:** This offers an easy way for users to start using your bot in [inline mode](/bots/inline) when they are currently in a private chat with it. Especially useful when combined with [*switch\\_pm…*](https://core.telegram.org/bots/api/#answerinlinequery) actions – in this case the user will be automatically returned to the chat they switched from, skipping the chat selection screen.",
                                        })
                                        .exactOptional(),
                                      switch_inline_query_current_chat: z
                                        .string()
                                        .meta({
                                          description:
                                            "*Optional*. If set, pressing the button will insert the bot's username and the specified inline query in the current chat's input field. Can be empty, in which case only the bot's username will be inserted.  \n\nThis offers a quick way for the user to open your bot in inline mode in the same chat – good for selecting something from multiple options.",
                                        })
                                        .exactOptional(),
                                      text: z
                                        .string()
                                        .meta({ description: 'Label text on the button' }),
                                      url: z
                                        .string()
                                        .meta({
                                          description:
                                            '*Optional*. HTTP or tg:// url to be opened when button is pressed',
                                        })
                                        .exactOptional(),
                                    })
                                    .meta({
                                      description:
                                        'This object represents one button of an inline keyboard. You **must** use exactly one of the optional fields.',
                                      externalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#inlinekeyboardbutton',
                                      },
                                    }),
                                ),
                              ),
                            ),
                          )
                          .meta({
                            description:
                              'Array of button rows, each represented by an Array of [InlineKeyboardButton](https://core.telegram.org/bots/api/#inlinekeyboardbutton) objects',
                          }),
                      })
                      .meta({
                        description:
                          'This object represents an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating) that appears right next to the message it belongs to.',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                        },
                      })
                      .exactOptional(),
                    title: z.string().meta({ description: 'Recording title' }),
                    type: z.string().meta({ description: 'Type of the result, must be *voice*' }),
                    voice_duration: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .meta({ description: '*Optional*. Recording duration in seconds' })
                      .exactOptional(),
                    voice_url: z
                      .string()
                      .meta({ description: 'A valid URL for the voice recording' }),
                  })
                  .meta({
                    description:
                      'Represents a link to a voice recording in an .OGG container encoded with OPUS. By default, this voice recording will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the the voice message.',
                    externalDocs: {
                      url: 'https://core.telegram.org/bots/api/#inlinequeryresultvoice',
                    },
                  }),
              ])
              .meta({
                description:
                  'This object represents one result of an inline query. Telegram clients currently support results of the following 20 types:',
                externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresult' },
              }),
          ),
        )
        .meta({ description: 'A JSON-serialized array of results for the inline query' }),
      switch_pm_parameter: z
        .string()
        .meta({
          description:
            "[Deep-linking](/bots#deep-linking) parameter for the /start message sent to the bot when user presses the switch button. 1-64 characters, only `A-Z`, `a-z`, `0-9`, `_` and `-` are allowed.  \n\n*Example:* An inline bot that sends YouTube videos can ask the user to connect the bot to their YouTube account to adapt search results accordingly. To do this, it displays a 'Connect your YouTube account' button above the results, or even before showing any. The user presses the button, switches to a private chat with the bot and, in doing so, passes a start parameter that instructs the bot to return an oauth link. Once done, the bot can offer a [*switch\\_inline*](https://core.telegram.org/bots/api/#inlinekeyboardmarkup) button so that the user can easily return to the chat where they wanted to use the bot's inline capabilities.",
        })
        .exactOptional(),
      switch_pm_text: z
        .string()
        .meta({
          description:
            'If passed, clients will display a button with specified text that switches the user to a private chat with the bot and sends the bot a start message with the parameter *switch\\_pm\\_parameter*',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

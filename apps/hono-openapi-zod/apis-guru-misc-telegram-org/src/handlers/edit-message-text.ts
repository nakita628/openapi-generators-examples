import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CallbackGameSchema,
  ErrorSchema,
  InlineKeyboardMarkupSchema,
  MessageSchema,
  MessageEntitySchema,
} from '../components'

export const editMessageTextHandler = new Hono().post(
  '/editMessageText',
  describeRoute({
    description:
      'Use this method to edit text and [game](https://core.telegram.org/bots/api/#games) messages. On success, if the edited message is not an inline message, the edited [Message](https://core.telegram.org/bots/api/#message) is returned, otherwise *True* is returned.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#editmessagetext' },
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                ok: z.boolean().default(true),
                result: z.union([MessageSchema, z.boolean().default(true)]),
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
    'json',
    z.object({
      chat_id: z
        .union([z.int(), z.string()])
        .meta({
          description:
            'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        })
        .exactOptional(),
      disable_web_page_preview: z
        .boolean()
        .meta({ description: 'Disables link previews for links in this message' })
        .exactOptional(),
      entities: z
        .array(MessageEntitySchema)
        .meta({
          description:
            'List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
        })
        .exactOptional(),
      inline_message_id: z
        .string()
        .meta({
          description:
            'Required if *chat\\_id* and *message\\_id* are not specified. Identifier of the inline message',
        })
        .exactOptional(),
      message_id: z
        .int()
        .meta({
          description:
            'Required if *inline\\_message\\_id* is not specified. Identifier of the message to edit',
        })
        .exactOptional(),
      parse_mode: z
        .string()
        .meta({
          description:
            'Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
        })
        .exactOptional(),
      reply_markup: InlineKeyboardMarkupSchema.exactOptional(),
      text: z
        .string()
        .meta({ description: 'New text of the message, 1-4096 characters after entities parsing' }),
    }),
  ),
  validator(
    'form',
    z.object({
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
            'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        })
        .exactOptional(),
      disable_web_page_preview: z
        .stringbool()
        .meta({ description: 'Disables link previews for links in this message' })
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
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({ description: 'Length of the entity in UTF-16 code units' }),
                offset: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({ description: 'Offset in UTF-16 code units to the start of the entity' }),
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
                    first_name: z.string().meta({ description: "User's or bot's first name" }),
                    id: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .meta({ description: 'Unique identifier for this user or bot' }),
                    is_bot: z.stringbool().meta({ description: 'True, if this user is a bot' }),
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
                externalDocs: { url: 'https://core.telegram.org/bots/api/#messageentity' },
              }),
          ),
        )
        .meta({
          description:
            'List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
        })
        .exactOptional(),
      inline_message_id: z
        .string()
        .meta({
          description:
            'Required if *chat\\_id* and *message\\_id* are not specified. Identifier of the inline message',
        })
        .exactOptional(),
      message_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({
          description:
            'Required if *inline\\_message\\_id* is not specified. Identifier of the message to edit',
        })
        .exactOptional(),
      parse_mode: z
        .string()
        .meta({
          description:
            'Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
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
                            externalDocs: { url: 'https://core.telegram.org/bots/api/#loginurl' },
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
                        text: z.string().meta({ description: 'Label text on the button' }),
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
          externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup' },
        })
        .exactOptional(),
      text: z
        .string()
        .meta({ description: 'New text of the message, 1-4096 characters after entities parsing' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

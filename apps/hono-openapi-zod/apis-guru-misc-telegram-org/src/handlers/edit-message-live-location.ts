import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CallbackGameSchema,
  ErrorSchema,
  InlineKeyboardMarkupSchema,
  MessageSchema,
} from '../components'

export const editMessageLiveLocationHandler = new Hono().post(
  '/editMessageLiveLocation',
  describeRoute({
    description:
      'Use this method to edit live location messages. A location can be edited until its *live\\_period* expires or editing is explicitly disabled by a call to [stopMessageLiveLocation](https://core.telegram.org/bots/api/#stopmessagelivelocation). On success, if the edited message is not an inline message, the edited [Message](https://core.telegram.org/bots/api/#message) is returned, otherwise *True* is returned.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#editmessagelivelocation' },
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
      heading: z
        .int()
        .meta({
          description:
            'Direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
        })
        .exactOptional(),
      horizontal_accuracy: z
        .number()
        .meta({
          description: 'The radius of uncertainty for the location, measured in meters; 0-1500',
        })
        .exactOptional(),
      inline_message_id: z
        .string()
        .meta({
          description:
            'Required if *chat\\_id* and *message\\_id* are not specified. Identifier of the inline message',
        })
        .exactOptional(),
      latitude: z.number().meta({ description: 'Latitude of new location' }),
      longitude: z.number().meta({ description: 'Longitude of new location' }),
      message_id: z
        .int()
        .meta({
          description:
            'Required if *inline\\_message\\_id* is not specified. Identifier of the message to edit',
        })
        .exactOptional(),
      proximity_alert_radius: z
        .int()
        .meta({
          description:
            'Maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
        })
        .exactOptional(),
      reply_markup: InlineKeyboardMarkupSchema.exactOptional(),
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
      heading: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({
          description:
            'Direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
        })
        .exactOptional(),
      horizontal_accuracy: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({
          description: 'The radius of uncertainty for the location, measured in meters; 0-1500',
        })
        .exactOptional(),
      inline_message_id: z
        .string()
        .meta({
          description:
            'Required if *chat\\_id* and *message\\_id* are not specified. Identifier of the inline message',
        })
        .exactOptional(),
      latitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ description: 'Latitude of new location' }),
      longitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ description: 'Longitude of new location' }),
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
      proximity_alert_radius: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({
          description:
            'Maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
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
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

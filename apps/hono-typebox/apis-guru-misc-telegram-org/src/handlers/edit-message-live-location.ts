import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { CallbackGameSchema, InlineKeyboardMarkupSchema } from '../components'

export const editMessageLiveLocationHandler = new Hono().post(
  '/editMessageLiveLocation',
  tbValidator(
    'json',
    Type.Object({
      chat_id: Type.Optional(
        Type.Union([Type.Integer(), Type.String()], {
          description:
            'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        }),
      ),
      heading: Type.Optional(
        Type.Integer({
          description:
            'Direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
        }),
      ),
      horizontal_accuracy: Type.Optional(
        Type.Number({
          description: 'The radius of uncertainty for the location, measured in meters; 0-1500',
        }),
      ),
      inline_message_id: Type.Optional(
        Type.String({
          description:
            'Required if *chat\\_id* and *message\\_id* are not specified. Identifier of the inline message',
        }),
      ),
      latitude: Type.Number({ description: 'Latitude of new location' }),
      longitude: Type.Number({ description: 'Longitude of new location' }),
      message_id: Type.Optional(
        Type.Integer({
          description:
            'Required if *inline\\_message\\_id* is not specified. Identifier of the message to edit',
        }),
      ),
      proximity_alert_radius: Type.Optional(
        Type.Integer({
          description:
            'Maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
        }),
      ),
      reply_markup: Type.Optional(InlineKeyboardMarkupSchema),
    }),
  ),
  tbValidator(
    'form',
    Type.Object({
      chat_id: Type.Optional(
        Type.Union(
          [
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.String(),
          ],
          {
            description:
              'Required if *inline\\_message\\_id* is not specified. Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
          },
        ),
      ),
      heading: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      horizontal_accuracy: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      inline_message_id: Type.Optional(
        Type.String({
          description:
            'Required if *chat\\_id* and *message\\_id* are not specified. Identifier of the inline message',
        }),
      ),
      latitude: Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
          (value) => Number.isFinite(Number(value)),
          () => 'must be a finite number',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
      longitude: Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
          (value) => Number.isFinite(Number(value)),
          () => 'must be a finite number',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
      message_id: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      proximity_alert_radius: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      reply_markup: Type.Optional(
        Type.Object(
          {
            inline_keyboard: Type.Array(
              Type.Array(
                Type.Object(
                  {
                    callback_data: Type.Optional(
                      Type.String({
                        description:
                          '*Optional*. Data to be sent in a [callback query](https://core.telegram.org/bots/api/#callbackquery) to the bot when button is pressed, 1-64 bytes',
                      }),
                    ),
                    callback_game: Type.Optional(CallbackGameSchema),
                    login_url: Type.Optional(
                      Type.Object(
                        {
                          bot_username: Type.Optional(
                            Type.String({
                              description:
                                "*Optional*. Username of a bot, which will be used for user authorization. See [Setting up a bot](https://core.telegram.org/widgets/login#setting-up-a-bot) for more details. If not specified, the current bot's username will be assumed. The *url*'s domain must be the same as the domain linked with the bot. See [Linking your domain to the bot](https://core.telegram.org/widgets/login#linking-your-domain-to-the-bot) for more details.",
                            }),
                          ),
                          forward_text: Type.Optional(
                            Type.String({
                              description:
                                '*Optional*. New text of the button in forwarded messages.',
                            }),
                          ),
                          request_write_access: Type.Optional(
                            Codec(
                              Type.String({
                                pattern:
                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                              }),
                            )
                              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                              .Encode((value) => (value ? 'true' : 'false')),
                          ),
                          url: Type.String({
                            description:
                              'An HTTP URL to be opened with user authorization data added to the query string when the button is pressed. If the user refuses to provide authorization data, the original URL without information about the user will be opened. The data added is the same as described in [Receiving authorization data](https://core.telegram.org/widgets/login#receiving-authorization-data).  \n\n**NOTE:** You **must** always check the hash of the received data to verify the authentication and the integrity of the data as described in [Checking authorization](https://core.telegram.org/widgets/login#checking-authorization).',
                          }),
                        },
                        {
                          description:
                            'This object represents a parameter of the inline keyboard button used to automatically authorize a user. Serves as a great replacement for the [Telegram Login Widget](https://core.telegram.org/widgets/login) when the user is coming from Telegram. All the user needs to do is tap/click a button and confirm that they want to log in:\n\nTelegram apps support these buttons as of [version 5.7](https://telegram.org/blog/privacy-discussions-web-bots#meet-seamless-web-bots).\n\nSample bot: [@discussbot](https://t.me/discussbot)',
                          externalDocs: { url: 'https://core.telegram.org/bots/api/#loginurl' },
                        },
                      ),
                    ),
                    pay: Type.Optional(
                      Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                    ),
                    switch_inline_query: Type.Optional(
                      Type.String({
                        description:
                          "*Optional*. If set, pressing the button will prompt the user to select one of their chats, open that chat and insert the bot's username and the specified inline query in the input field. Can be empty, in which case just the bot's username will be inserted.  \n\n**Note:** This offers an easy way for users to start using your bot in [inline mode](/bots/inline) when they are currently in a private chat with it. Especially useful when combined with [*switch\\_pm…*](https://core.telegram.org/bots/api/#answerinlinequery) actions – in this case the user will be automatically returned to the chat they switched from, skipping the chat selection screen.",
                      }),
                    ),
                    switch_inline_query_current_chat: Type.Optional(
                      Type.String({
                        description:
                          "*Optional*. If set, pressing the button will insert the bot's username and the specified inline query in the current chat's input field. Can be empty, in which case only the bot's username will be inserted.  \n\nThis offers a quick way for the user to open your bot in inline mode in the same chat – good for selecting something from multiple options.",
                      }),
                    ),
                    text: Type.String({ description: 'Label text on the button' }),
                    url: Type.Optional(
                      Type.String({
                        description:
                          '*Optional*. HTTP or tg:// url to be opened when button is pressed',
                      }),
                    ),
                  },
                  {
                    description:
                      'This object represents one button of an inline keyboard. You **must** use exactly one of the optional fields.',
                    externalDocs: {
                      url: 'https://core.telegram.org/bots/api/#inlinekeyboardbutton',
                    },
                  },
                ),
              ),
              {
                description:
                  'Array of button rows, each represented by an Array of [InlineKeyboardButton](https://core.telegram.org/bots/api/#inlinekeyboardbutton) objects',
              },
            ),
          },
          {
            description:
              'This object represents an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating) that appears right next to the message it belongs to.',
            externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup' },
          },
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

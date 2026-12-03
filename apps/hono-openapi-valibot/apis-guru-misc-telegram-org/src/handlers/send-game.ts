import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CallbackGameSchema,
  ErrorSchema,
  InlineKeyboardMarkupSchema,
  MessageSchema,
} from '../components'

export const sendGameHandler = new Hono().post(
  '/sendGame',
  describeRoute({
    description:
      'Use this method to send a game. On success, the sent [Message](https://core.telegram.org/bots/api/#message) is returned.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#sendgame' },
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.object({ ok: v.optional(v.boolean(), true), result: MessageSchema }),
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
    v.object({
      allow_sending_without_reply: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Pass *True*, if the message should be sent even if the specified replied-to message is not found',
          ),
        ),
      ),
      chat_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Unique identifier for the target chat'),
      ),
      disable_notification: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
          ),
        ),
      ),
      game_short_name: v.pipe(
        v.string(),
        v.description(
          'Short name of the game, serves as the unique identifier for the game. Set up your games via [Botfather](https://t.me/botfather).',
        ),
      ),
      reply_markup: v.optional(InlineKeyboardMarkupSchema),
      reply_to_message_id: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('If the message is a reply, ID of the original message'),
        ),
      ),
    }),
  ),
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
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Unique identifier for the target chat'),
      ),
      disable_notification: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description(
            'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
          ),
        ),
      ),
      game_short_name: v.pipe(
        v.string(),
        v.description(
          'Short name of the game, serves as the unique identifier for the game. Set up your games via [Botfather](https://t.me/botfather).',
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
          v.description('If the message is a reply, ID of the original message'),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

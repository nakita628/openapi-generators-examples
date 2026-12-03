import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CallbackGameSchema,
  ErrorSchema,
  ForceReplySchema,
  InlineKeyboardMarkupSchema,
  KeyboardButtonPollTypeSchema,
  MessageSchema,
  MessageEntitySchema,
  ReplyKeyboardMarkupSchema,
  ReplyKeyboardRemoveSchema,
} from '../components'

export const sendPollHandler = new Hono().post(
  '/sendPoll',
  describeRoute({
    description:
      'Use this method to send a native poll. On success, the sent [Message](https://core.telegram.org/bots/api/#message) is returned.',
    externalDocs: { url: 'https://core.telegram.org/bots/api/#sendpoll' },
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
      allows_multiple_answers: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'True, if the poll allows multiple answers, ignored for polls in quiz mode, defaults to *False*',
          ),
        ),
      ),
      chat_id: v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.string()]),
        v.description(
          'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        ),
      ),
      close_date: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "Point in time (Unix timestamp) when the poll will be automatically closed. Must be at least 5 and no more than 600 seconds in the future. Can't be used together with *open\\_period*.",
          ),
        ),
      ),
      correct_option_id: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            '0-based identifier of the correct answer option, required for polls in quiz mode',
          ),
        ),
      ),
      disable_notification: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
          ),
        ),
      ),
      explanation: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Text that is shown when a user chooses an incorrect answer or taps on the lamp icon in a quiz-style poll, 0-200 characters with at most 2 line feeds after entities parsing',
          ),
        ),
      ),
      explanation_entities: v.optional(
        v.pipe(
          v.array(MessageEntitySchema),
          v.description(
            'List of special entities that appear in the poll explanation, which can be specified instead of *parse\\_mode*',
          ),
        ),
      ),
      explanation_parse_mode: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Mode for parsing entities in the explanation. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
          ),
        ),
      ),
      is_anonymous: v.optional(
        v.pipe(
          v.boolean(),
          v.description('True, if the poll needs to be anonymous, defaults to *True*'),
        ),
      ),
      is_closed: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Pass *True*, if the poll needs to be immediately closed. This can be useful for poll preview.',
          ),
        ),
      ),
      open_period: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "Amount of time in seconds the poll will be active after creation, 5-600. Can't be used together with *close\\_date*.",
          ),
        ),
      ),
      options: v.pipe(
        v.array(v.string()),
        v.description(
          'A JSON-serialized list of answer options, 2-10 strings 1-100 characters each',
        ),
      ),
      question: v.pipe(v.string(), v.description('Poll question, 1-300 characters')),
      reply_markup: v.optional(
        v.pipe(
          v.union([
            InlineKeyboardMarkupSchema,
            ReplyKeyboardMarkupSchema,
            ReplyKeyboardRemoveSchema,
            ForceReplySchema,
          ]),
          v.description(
            'Additional interface options. A JSON-serialized object for an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating), [custom reply keyboard](https://core.telegram.org/bots#keyboards), instructions to remove reply keyboard or to force a reply from the user.',
          ),
        ),
      ),
      reply_to_message_id: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('If the message is a reply, ID of the original message'),
        ),
      ),
      type: v.optional(
        v.pipe(v.string(), v.description('Poll type, “quiz” or “regular”, defaults to “regular”')),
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
      allows_multiple_answers: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description(
            'True, if the poll allows multiple answers, ignored for polls in quiz mode, defaults to *False*',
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
      close_date: v.optional(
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
            "Point in time (Unix timestamp) when the poll will be automatically closed. Must be at least 5 and no more than 600 seconds in the future. Can't be used together with *open\\_period*.",
          ),
        ),
      ),
      correct_option_id: v.optional(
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
            '0-based identifier of the correct answer option, required for polls in quiz mode',
          ),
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
            'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
          ),
        ),
      ),
      explanation: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Text that is shown when a user chooses an incorrect answer or taps on the lamp icon in a quiz-style poll, 0-200 characters with at most 2 line feeds after entities parsing',
          ),
        ),
      ),
      explanation_entities: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
                              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
                              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                            ),
                            v.description(
                              '*Optional*. True, if [privacy mode](https://core.telegram.org/bots#privacy-mode) is disabled for the bot. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
                            ),
                          ),
                        ),
                        first_name: v.pipe(v.string(), v.description("User's or bot's first name")),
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
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
                              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                            ),
                            v.description(
                              '*Optional*. True, if the bot supports inline queries. Returned only in [getMe](https://core.telegram.org/bots/api/#getme).',
                            ),
                          ),
                        ),
                        username: v.optional(
                          v.pipe(v.string(), v.description("*Optional*. User's or bot's username")),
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
                  externalDocs: { url: 'https://core.telegram.org/bots/api/#messageentity' },
                }),
              ),
            ),
          ),
          v.description(
            'List of special entities that appear in the poll explanation, which can be specified instead of *parse\\_mode*',
          ),
        ),
      ),
      explanation_parse_mode: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Mode for parsing entities in the explanation. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
          ),
        ),
      ),
      is_anonymous: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('True, if the poll needs to be anonymous, defaults to *True*'),
        ),
      ),
      is_closed: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description(
            'Pass *True*, if the poll needs to be immediately closed. This can be useful for poll preview.',
          ),
        ),
      ),
      open_period: v.optional(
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
            "Amount of time in seconds the poll will be active after creation, 5-600. Can't be used together with *close\\_date*.",
          ),
        ),
      ),
      options: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.description(
          'A JSON-serialized list of answer options, 2-10 strings 1-100 characters each',
        ),
      ),
      question: v.pipe(v.string(), v.description('Poll question, 1-300 characters')),
      reply_markup: v.optional(
        v.pipe(
          v.union([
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
                                    v.regex(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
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
            v.pipe(
              v.object({
                keyboard: v.pipe(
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
                              request_contact: v.optional(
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
                                    "*Optional*. If *True*, the user's phone number will be sent as a contact when the button is pressed. Available in private chats only",
                                  ),
                                ),
                              ),
                              request_location: v.optional(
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
                                    "*Optional*. If *True*, the user's current location will be sent when the button is pressed. Available in private chats only",
                                  ),
                                ),
                              ),
                              request_poll: v.optional(KeyboardButtonPollTypeSchema),
                              text: v.pipe(
                                v.string(),
                                v.description(
                                  'Text of the button. If none of the optional fields are used, it will be sent as a message when the button is pressed',
                                ),
                              ),
                            }),
                            v.description(
                              'This object represents one button of the reply keyboard. For simple text buttons *String* can be used instead of this object to specify text of the button. Optional fields *request\\_contact*, *request\\_location*, and *request\\_poll* are mutually exclusive.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#keyboardbutton',
                              },
                            }),
                          ),
                        ),
                      ),
                    ),
                  ),
                  v.description(
                    'Array of button rows, each represented by an Array of [KeyboardButton](https://core.telegram.org/bots/api/#keyboardbutton) objects',
                  ),
                ),
                one_time_keyboard: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  v.description(
                    "*Optional*. Requests clients to hide the keyboard as soon as it's been used. The keyboard will still be available, but clients will automatically display the usual letter-keyboard in the chat – the user can press a special button in the input field to see the custom keyboard again. Defaults to *false*.",
                  ),
                ),
                resize_keyboard: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    'false',
                  ),
                  v.description(
                    "*Optional*. Requests clients to resize the keyboard vertically for optimal fit (e.g., make the keyboard smaller if there are just two rows of buttons). Defaults to *false*, in which case the custom keyboard is always of the same height as the app's standard keyboard.",
                  ),
                ),
                selective: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      "*Optional*. Use this parameter if you want to show the keyboard to specific users only. Targets: 1) users that are @mentioned in the *text* of the [Message](https://core.telegram.org/bots/api/#message) object; 2) if the bot's message is a reply (has *reply\\_to\\_message\\_id*), sender of the original message.  \n\n*Example:* A user requests to change the bot's language, bot replies to the request with a keyboard to select the new language. Other users in the group don't see the keyboard.",
                    ),
                  ),
                ),
              }),
              v.description(
                'This object represents a [custom keyboard](https://core.telegram.org/bots#keyboards) with reply options (see [Introduction to bots](https://core.telegram.org/bots#keyboards) for details and examples).',
              ),
              v.metadata({
                externalDocs: { url: 'https://core.telegram.org/bots/api/#replykeyboardmarkup' },
              }),
            ),
            v.pipe(
              v.object({
                remove_keyboard: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Requests clients to remove the custom keyboard (user will not be able to summon this keyboard; if you want to hide the keyboard from sight but keep it accessible, use *one\\_time\\_keyboard* in [ReplyKeyboardMarkup](https://core.telegram.org/bots/api/#replykeyboardmarkup))',
                  ),
                ),
                selective: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      "*Optional*. Use this parameter if you want to remove the keyboard for specific users only. Targets: 1) users that are @mentioned in the *text* of the [Message](https://core.telegram.org/bots/api/#message) object; 2) if the bot's message is a reply (has *reply\\_to\\_message\\_id*), sender of the original message.  \n\n*Example:* A user votes in a poll, bot returns confirmation message in reply to the vote and removes the keyboard for that user, while still showing the keyboard with poll options to users who haven't voted yet.",
                    ),
                  ),
                ),
              }),
              v.description(
                'Upon receiving a message with this object, Telegram clients will remove the current custom keyboard and display the default letter-keyboard. By default, custom keyboards are displayed until a new keyboard is sent by a bot. An exception is made for one-time keyboards that are hidden immediately after the user presses a button (see [ReplyKeyboardMarkup](https://core.telegram.org/bots/api/#replykeyboardmarkup)).',
              ),
              v.metadata({
                externalDocs: { url: 'https://core.telegram.org/bots/api/#replykeyboardremove' },
              }),
            ),
            v.pipe(
              v.object({
                force_reply: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    "Shows reply interface to the user, as if they manually selected the bot's message and tapped 'Reply'",
                  ),
                ),
                selective: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      "*Optional*. Use this parameter if you want to force reply from specific users only. Targets: 1) users that are @mentioned in the *text* of the [Message](https://core.telegram.org/bots/api/#message) object; 2) if the bot's message is a reply (has *reply\\_to\\_message\\_id*), sender of the original message.",
                    ),
                  ),
                ),
              }),
              v.description(
                "Upon receiving a message with this object, Telegram clients will display a reply interface to the user (act as if the user has selected the bot's message and tapped 'Reply'). This can be extremely useful if you want to create user-friendly step-by-step interfaces without having to sacrifice [privacy mode](/bots#privacy-mode).",
              ),
              v.metadata({
                externalDocs: { url: 'https://core.telegram.org/bots/api/#forcereply' },
              }),
            ),
          ]),
          v.description(
            'Additional interface options. A JSON-serialized object for an [inline keyboard](https://core.telegram.org/bots#inline-keyboards-and-on-the-fly-updating), [custom reply keyboard](https://core.telegram.org/bots#keyboards), instructions to remove reply keyboard or to force a reply from the user.',
          ),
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
      type: v.optional(
        v.pipe(v.string(), v.description('Poll type, “quiz” or “regular”, defaults to “regular”')),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

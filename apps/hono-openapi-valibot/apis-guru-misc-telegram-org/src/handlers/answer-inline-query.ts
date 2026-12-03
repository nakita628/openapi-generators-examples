import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.object({
                ok: v.optional(v.boolean(), true),
                result: v.optional(v.boolean(), true),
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
    v.object({
      cache_time: v.pipe(
        v.optional(v.pipe(v.number(), v.integer()), 300),
        v.description(
          'The maximum amount of time in seconds that the result of the inline query may be cached on the server. Defaults to 300.',
        ),
      ),
      inline_query_id: v.pipe(
        v.string(),
        v.description('Unique identifier for the answered query'),
      ),
      is_personal: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Pass *True*, if results may be cached on the server side only for the user that sent the query. By default, results may be returned to any user who sends the same query',
          ),
        ),
      ),
      next_offset: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Pass the offset that a client should send in the next query with the same text to receive more results. Pass an empty string if there are no more results or if you don't support pagination. Offset length can't exceed 64 bytes.",
          ),
        ),
      ),
      results: v.pipe(
        v.array(InlineQueryResultSchema),
        v.description('A JSON-serialized array of results for the inline query'),
      ),
      switch_pm_parameter: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "[Deep-linking](/bots#deep-linking) parameter for the /start message sent to the bot when user presses the switch button. 1-64 characters, only `A-Z`, `a-z`, `0-9`, `_` and `-` are allowed.  \n\n*Example:* An inline bot that sends YouTube videos can ask the user to connect the bot to their YouTube account to adapt search results accordingly. To do this, it displays a 'Connect your YouTube account' button above the results, or even before showing any. The user presses the button, switches to a private chat with the bot and, in doing so, passes a start parameter that instructs the bot to return an oauth link. Once done, the bot can offer a [*switch\\_inline*](https://core.telegram.org/bots/api/#inlinekeyboardmarkup) button so that the user can easily return to the chat where they wanted to use the bot's inline capabilities.",
          ),
        ),
      ),
      switch_pm_text: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'If passed, clients will display a button with specified text that switches the user to a private chat with the bot and sends the bot a start message with the parameter *switch\\_pm\\_parameter*',
          ),
        ),
      ),
    }),
  ),
  validator(
    'form',
    v.object({
      cache_time: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '300',
        ),
        v.description(
          'The maximum amount of time in seconds that the result of the inline query may be cached on the server. Defaults to 300.',
        ),
        v.metadata({ default: 300 }),
      ),
      inline_query_id: v.pipe(
        v.string(),
        v.description('Unique identifier for the answered query'),
      ),
      is_personal: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description(
            'Pass *True*, if results may be cached on the server side only for the user that sent the query. By default, results may be returned to any user who sends the same query',
          ),
        ),
      ),
      next_offset: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Pass the offset that a client should send in the next query with the same text to receive more results. Pass an empty string if there are no more results or if you don't support pagination. Offset length can't exceed 64 bytes.",
          ),
        ),
      ),
      results: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.union([
                v.pipe(
                  v.object({
                    audio_file_id: v.pipe(
                      v.string(),
                      v.description('A valid file identifier for the audio file'),
                    ),
                    caption: v.optional(
                      v.pipe(
                        v.string(),
                        v.description(
                          '*Optional*. Caption, 0-1024 characters after entities parsing',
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
                    id: v.pipe(
                      v.string(),
                      v.description('Unique identifier for this result, 1-64 bytes'),
                    ),
                    input_message_content: v.optional(
                      v.pipe(
                        v.union([
                          v.pipe(
                            v.object({
                              disable_web_page_preview: v.optional(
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
                                    '*Optional*. Disables link previews for links in the sent message',
                                  ),
                                ),
                              ),
                              entities: v.optional(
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
                                            v.description(
                                              'Length of the entity in UTF-16 code units',
                                            ),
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
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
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
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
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
                                                  v.description(
                                                    'Unique identifier for this user or bot',
                                                  ),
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
                                                    v.description(
                                                      "*Optional*. User's or bot's last name",
                                                    ),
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
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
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
                                                    v.description(
                                                      "*Optional*. User's or bot's username",
                                                    ),
                                                  ),
                                                ),
                                              }),
                                              v.description(
                                                'This object represents a Telegram user or bot.',
                                              ),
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
                                    '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                                  ),
                                ),
                              ),
                              message_text: v.pipe(
                                v.string(),
                                v.description('Text of the message to be sent, 1-4096 characters'),
                              ),
                              parse_mode: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                                  ),
                                ),
                              ),
                            }),
                            v.description(
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                              },
                            }),
                          ),
                          v.pipe(
                            v.object({
                              heading: v.optional(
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
                                    '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                                  ),
                                ),
                              ),
                              horizontal_accuracy: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                    v.metadata({ type: 'number' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.finite(),
                                  ),
                                  v.description(
                                    '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                                  ),
                                ),
                              ),
                              latitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Latitude of the location in degrees'),
                              ),
                              live_period: v.optional(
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
                                    '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                                  ),
                                ),
                              ),
                              longitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Longitude of the location in degrees'),
                              ),
                              proximity_alert_radius: v.optional(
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
                                    '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                                  ),
                                ),
                              ),
                            }),
                            v.description(
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                              },
                            }),
                          ),
                          v.pipe(
                            v.object({
                              address: v.pipe(v.string(), v.description('Address of the venue')),
                              foursquare_id: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Foursquare identifier of the venue, if known',
                                  ),
                                ),
                              ),
                              foursquare_type: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                                  ),
                                ),
                              ),
                              google_place_id: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Google Places identifier of the venue',
                                  ),
                                ),
                              ),
                              google_place_type: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                                  ),
                                ),
                              ),
                              latitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Latitude of the venue in degrees'),
                              ),
                              longitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Longitude of the venue in degrees'),
                              ),
                              title: v.pipe(v.string(), v.description('Name of the venue')),
                            }),
                            v.description(
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                              },
                            }),
                          ),
                          InputContactMessageContentSchema,
                        ]),
                        v.description(
                          'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                        ),
                        v.metadata({
                          externalDocs: {
                            url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                          },
                        }),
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
                                        text: v.pipe(
                                          v.string(),
                                          v.description('Label text on the button'),
                                        ),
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
                          externalDocs: {
                            url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                          },
                        }),
                      ),
                    ),
                    type: v.pipe(v.string(), v.description('Type of the result, must be *audio*')),
                  }),
                  v.description(
                    'Represents a link to an MP3 audio file stored on the Telegram servers. By default, this audio file will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the audio.',
                  ),
                  v.metadata({
                    externalDocs: {
                      url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedaudio',
                    },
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
                    description: v.optional(
                      v.pipe(
                        v.string(),
                        v.description('*Optional*. Short description of the result'),
                      ),
                    ),
                    document_file_id: v.pipe(
                      v.string(),
                      v.description('A valid file identifier for the file'),
                    ),
                    id: v.pipe(
                      v.string(),
                      v.description('Unique identifier for this result, 1-64 bytes'),
                    ),
                    input_message_content: v.optional(
                      v.pipe(
                        v.union([
                          v.pipe(
                            v.object({
                              disable_web_page_preview: v.optional(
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
                                    '*Optional*. Disables link previews for links in the sent message',
                                  ),
                                ),
                              ),
                              entities: v.optional(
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
                                            v.description(
                                              'Length of the entity in UTF-16 code units',
                                            ),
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
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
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
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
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
                                                  v.description(
                                                    'Unique identifier for this user or bot',
                                                  ),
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
                                                    v.description(
                                                      "*Optional*. User's or bot's last name",
                                                    ),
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
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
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
                                                    v.description(
                                                      "*Optional*. User's or bot's username",
                                                    ),
                                                  ),
                                                ),
                                              }),
                                              v.description(
                                                'This object represents a Telegram user or bot.',
                                              ),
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
                                    '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                                  ),
                                ),
                              ),
                              message_text: v.pipe(
                                v.string(),
                                v.description('Text of the message to be sent, 1-4096 characters'),
                              ),
                              parse_mode: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                                  ),
                                ),
                              ),
                            }),
                            v.description(
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                              },
                            }),
                          ),
                          v.pipe(
                            v.object({
                              heading: v.optional(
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
                                    '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                                  ),
                                ),
                              ),
                              horizontal_accuracy: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                    v.metadata({ type: 'number' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.finite(),
                                  ),
                                  v.description(
                                    '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                                  ),
                                ),
                              ),
                              latitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Latitude of the location in degrees'),
                              ),
                              live_period: v.optional(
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
                                    '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                                  ),
                                ),
                              ),
                              longitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Longitude of the location in degrees'),
                              ),
                              proximity_alert_radius: v.optional(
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
                                    '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                                  ),
                                ),
                              ),
                            }),
                            v.description(
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                              },
                            }),
                          ),
                          v.pipe(
                            v.object({
                              address: v.pipe(v.string(), v.description('Address of the venue')),
                              foursquare_id: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Foursquare identifier of the venue, if known',
                                  ),
                                ),
                              ),
                              foursquare_type: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                                  ),
                                ),
                              ),
                              google_place_id: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Google Places identifier of the venue',
                                  ),
                                ),
                              ),
                              google_place_type: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                                  ),
                                ),
                              ),
                              latitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Latitude of the venue in degrees'),
                              ),
                              longitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Longitude of the venue in degrees'),
                              ),
                              title: v.pipe(v.string(), v.description('Name of the venue')),
                            }),
                            v.description(
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                              },
                            }),
                          ),
                          InputContactMessageContentSchema,
                        ]),
                        v.description(
                          'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                        ),
                        v.metadata({
                          externalDocs: {
                            url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                          },
                        }),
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
                                        text: v.pipe(
                                          v.string(),
                                          v.description('Label text on the button'),
                                        ),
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
                          externalDocs: {
                            url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                          },
                        }),
                      ),
                    ),
                    title: v.pipe(v.string(), v.description('Title for the result')),
                    type: v.pipe(
                      v.string(),
                      v.description('Type of the result, must be *document*'),
                    ),
                  }),
                  v.description(
                    'Represents a link to a file stored on the Telegram servers. By default, this file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the file.',
                  ),
                  v.metadata({
                    externalDocs: {
                      url: 'https://core.telegram.org/bots/api/#inlinequeryresultcacheddocument',
                    },
                  }),
                ),
                v.pipe(
                  v.object({
                    caption: v.optional(
                      v.pipe(
                        v.string(),
                        v.description(
                          '*Optional*. Caption of the GIF file to be sent, 0-1024 characters after entities parsing',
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
                    gif_file_id: v.pipe(
                      v.string(),
                      v.description('A valid file identifier for the GIF file'),
                    ),
                    id: v.pipe(
                      v.string(),
                      v.description('Unique identifier for this result, 1-64 bytes'),
                    ),
                    input_message_content: v.optional(
                      v.pipe(
                        v.union([
                          v.pipe(
                            v.object({
                              disable_web_page_preview: v.optional(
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
                                    '*Optional*. Disables link previews for links in the sent message',
                                  ),
                                ),
                              ),
                              entities: v.optional(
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
                                            v.description(
                                              'Length of the entity in UTF-16 code units',
                                            ),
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
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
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
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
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
                                                  v.description(
                                                    'Unique identifier for this user or bot',
                                                  ),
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
                                                    v.description(
                                                      "*Optional*. User's or bot's last name",
                                                    ),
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
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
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
                                                    v.description(
                                                      "*Optional*. User's or bot's username",
                                                    ),
                                                  ),
                                                ),
                                              }),
                                              v.description(
                                                'This object represents a Telegram user or bot.',
                                              ),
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
                                    '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                                  ),
                                ),
                              ),
                              message_text: v.pipe(
                                v.string(),
                                v.description('Text of the message to be sent, 1-4096 characters'),
                              ),
                              parse_mode: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                                  ),
                                ),
                              ),
                            }),
                            v.description(
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                              },
                            }),
                          ),
                          v.pipe(
                            v.object({
                              heading: v.optional(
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
                                    '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                                  ),
                                ),
                              ),
                              horizontal_accuracy: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                    v.metadata({ type: 'number' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.finite(),
                                  ),
                                  v.description(
                                    '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                                  ),
                                ),
                              ),
                              latitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Latitude of the location in degrees'),
                              ),
                              live_period: v.optional(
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
                                    '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                                  ),
                                ),
                              ),
                              longitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Longitude of the location in degrees'),
                              ),
                              proximity_alert_radius: v.optional(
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
                                    '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                                  ),
                                ),
                              ),
                            }),
                            v.description(
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                              },
                            }),
                          ),
                          v.pipe(
                            v.object({
                              address: v.pipe(v.string(), v.description('Address of the venue')),
                              foursquare_id: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Foursquare identifier of the venue, if known',
                                  ),
                                ),
                              ),
                              foursquare_type: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                                  ),
                                ),
                              ),
                              google_place_id: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Google Places identifier of the venue',
                                  ),
                                ),
                              ),
                              google_place_type: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                                  ),
                                ),
                              ),
                              latitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Latitude of the venue in degrees'),
                              ),
                              longitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Longitude of the venue in degrees'),
                              ),
                              title: v.pipe(v.string(), v.description('Name of the venue')),
                            }),
                            v.description(
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                              },
                            }),
                          ),
                          InputContactMessageContentSchema,
                        ]),
                        v.description(
                          'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                        ),
                        v.metadata({
                          externalDocs: {
                            url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                          },
                        }),
                      ),
                    ),
                    parse_mode: v.optional(
                      v.pipe(
                        v.string(),
                        v.description(
                          '*Optional*. Mode for parsing entities in the caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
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
                                        text: v.pipe(
                                          v.string(),
                                          v.description('Label text on the button'),
                                        ),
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
                          externalDocs: {
                            url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                          },
                        }),
                      ),
                    ),
                    title: v.optional(
                      v.pipe(v.string(), v.description('*Optional*. Title for the result')),
                    ),
                    type: v.pipe(v.string(), v.description('Type of the result, must be *gif*')),
                  }),
                  v.description(
                    'Represents a link to an animated GIF file stored on the Telegram servers. By default, this animated GIF file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with specified content instead of the animation.',
                  ),
                  v.metadata({
                    externalDocs: {
                      url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedgif',
                    },
                  }),
                ),
                v.pipe(
                  v.object({
                    caption: v.optional(
                      v.pipe(
                        v.string(),
                        v.description(
                          '*Optional*. Caption of the MPEG-4 file to be sent, 0-1024 characters after entities parsing',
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
                    id: v.pipe(
                      v.string(),
                      v.description('Unique identifier for this result, 1-64 bytes'),
                    ),
                    input_message_content: v.optional(
                      v.pipe(
                        v.union([
                          v.pipe(
                            v.object({
                              disable_web_page_preview: v.optional(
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
                                    '*Optional*. Disables link previews for links in the sent message',
                                  ),
                                ),
                              ),
                              entities: v.optional(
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
                                            v.description(
                                              'Length of the entity in UTF-16 code units',
                                            ),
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
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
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
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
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
                                                  v.description(
                                                    'Unique identifier for this user or bot',
                                                  ),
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
                                                    v.description(
                                                      "*Optional*. User's or bot's last name",
                                                    ),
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
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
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
                                                    v.description(
                                                      "*Optional*. User's or bot's username",
                                                    ),
                                                  ),
                                                ),
                                              }),
                                              v.description(
                                                'This object represents a Telegram user or bot.',
                                              ),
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
                                    '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                                  ),
                                ),
                              ),
                              message_text: v.pipe(
                                v.string(),
                                v.description('Text of the message to be sent, 1-4096 characters'),
                              ),
                              parse_mode: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                                  ),
                                ),
                              ),
                            }),
                            v.description(
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                              },
                            }),
                          ),
                          v.pipe(
                            v.object({
                              heading: v.optional(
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
                                    '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                                  ),
                                ),
                              ),
                              horizontal_accuracy: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                    v.metadata({ type: 'number' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.finite(),
                                  ),
                                  v.description(
                                    '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                                  ),
                                ),
                              ),
                              latitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Latitude of the location in degrees'),
                              ),
                              live_period: v.optional(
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
                                    '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                                  ),
                                ),
                              ),
                              longitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Longitude of the location in degrees'),
                              ),
                              proximity_alert_radius: v.optional(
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
                                    '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                                  ),
                                ),
                              ),
                            }),
                            v.description(
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                              },
                            }),
                          ),
                          v.pipe(
                            v.object({
                              address: v.pipe(v.string(), v.description('Address of the venue')),
                              foursquare_id: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Foursquare identifier of the venue, if known',
                                  ),
                                ),
                              ),
                              foursquare_type: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                                  ),
                                ),
                              ),
                              google_place_id: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Google Places identifier of the venue',
                                  ),
                                ),
                              ),
                              google_place_type: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                                  ),
                                ),
                              ),
                              latitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Latitude of the venue in degrees'),
                              ),
                              longitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Longitude of the venue in degrees'),
                              ),
                              title: v.pipe(v.string(), v.description('Name of the venue')),
                            }),
                            v.description(
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                              },
                            }),
                          ),
                          InputContactMessageContentSchema,
                        ]),
                        v.description(
                          'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                        ),
                        v.metadata({
                          externalDocs: {
                            url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                          },
                        }),
                      ),
                    ),
                    mpeg4_file_id: v.pipe(
                      v.string(),
                      v.description('A valid file identifier for the MP4 file'),
                    ),
                    parse_mode: v.optional(
                      v.pipe(
                        v.string(),
                        v.description(
                          '*Optional*. Mode for parsing entities in the caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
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
                                        text: v.pipe(
                                          v.string(),
                                          v.description('Label text on the button'),
                                        ),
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
                          externalDocs: {
                            url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                          },
                        }),
                      ),
                    ),
                    title: v.optional(
                      v.pipe(v.string(), v.description('*Optional*. Title for the result')),
                    ),
                    type: v.pipe(
                      v.string(),
                      v.description('Type of the result, must be *mpeg4\\_gif*'),
                    ),
                  }),
                  v.description(
                    'Represents a link to a video animation (H.264/MPEG-4 AVC video without sound) stored on the Telegram servers. By default, this animated MPEG-4 file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the animation.',
                  ),
                  v.metadata({
                    externalDocs: {
                      url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedmpeg4gif',
                    },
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
                    description: v.optional(
                      v.pipe(
                        v.string(),
                        v.description('*Optional*. Short description of the result'),
                      ),
                    ),
                    id: v.pipe(
                      v.string(),
                      v.description('Unique identifier for this result, 1-64 bytes'),
                    ),
                    input_message_content: v.optional(
                      v.pipe(
                        v.union([
                          v.pipe(
                            v.object({
                              disable_web_page_preview: v.optional(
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
                                    '*Optional*. Disables link previews for links in the sent message',
                                  ),
                                ),
                              ),
                              entities: v.optional(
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
                                            v.description(
                                              'Length of the entity in UTF-16 code units',
                                            ),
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
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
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
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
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
                                                  v.description(
                                                    'Unique identifier for this user or bot',
                                                  ),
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
                                                    v.description(
                                                      "*Optional*. User's or bot's last name",
                                                    ),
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
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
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
                                                    v.description(
                                                      "*Optional*. User's or bot's username",
                                                    ),
                                                  ),
                                                ),
                                              }),
                                              v.description(
                                                'This object represents a Telegram user or bot.',
                                              ),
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
                                    '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                                  ),
                                ),
                              ),
                              message_text: v.pipe(
                                v.string(),
                                v.description('Text of the message to be sent, 1-4096 characters'),
                              ),
                              parse_mode: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                                  ),
                                ),
                              ),
                            }),
                            v.description(
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                              },
                            }),
                          ),
                          v.pipe(
                            v.object({
                              heading: v.optional(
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
                                    '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                                  ),
                                ),
                              ),
                              horizontal_accuracy: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                    v.metadata({ type: 'number' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.finite(),
                                  ),
                                  v.description(
                                    '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                                  ),
                                ),
                              ),
                              latitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Latitude of the location in degrees'),
                              ),
                              live_period: v.optional(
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
                                    '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                                  ),
                                ),
                              ),
                              longitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Longitude of the location in degrees'),
                              ),
                              proximity_alert_radius: v.optional(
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
                                    '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                                  ),
                                ),
                              ),
                            }),
                            v.description(
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                              },
                            }),
                          ),
                          v.pipe(
                            v.object({
                              address: v.pipe(v.string(), v.description('Address of the venue')),
                              foursquare_id: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Foursquare identifier of the venue, if known',
                                  ),
                                ),
                              ),
                              foursquare_type: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                                  ),
                                ),
                              ),
                              google_place_id: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Google Places identifier of the venue',
                                  ),
                                ),
                              ),
                              google_place_type: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                                  ),
                                ),
                              ),
                              latitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Latitude of the venue in degrees'),
                              ),
                              longitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Longitude of the venue in degrees'),
                              ),
                              title: v.pipe(v.string(), v.description('Name of the venue')),
                            }),
                            v.description(
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                              },
                            }),
                          ),
                          InputContactMessageContentSchema,
                        ]),
                        v.description(
                          'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                        ),
                        v.metadata({
                          externalDocs: {
                            url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                          },
                        }),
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
                    photo_file_id: v.pipe(
                      v.string(),
                      v.description('A valid file identifier of the photo'),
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
                                        text: v.pipe(
                                          v.string(),
                                          v.description('Label text on the button'),
                                        ),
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
                          externalDocs: {
                            url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                          },
                        }),
                      ),
                    ),
                    title: v.optional(
                      v.pipe(v.string(), v.description('*Optional*. Title for the result')),
                    ),
                    type: v.pipe(v.string(), v.description('Type of the result, must be *photo*')),
                  }),
                  v.description(
                    'Represents a link to a photo stored on the Telegram servers. By default, this photo will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the photo.',
                  ),
                  v.metadata({
                    externalDocs: {
                      url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedphoto',
                    },
                  }),
                ),
                v.pipe(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description('Unique identifier for this result, 1-64 bytes'),
                    ),
                    input_message_content: v.optional(
                      v.pipe(
                        v.union([
                          v.pipe(
                            v.object({
                              disable_web_page_preview: v.optional(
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
                                    '*Optional*. Disables link previews for links in the sent message',
                                  ),
                                ),
                              ),
                              entities: v.optional(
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
                                            v.description(
                                              'Length of the entity in UTF-16 code units',
                                            ),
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
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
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
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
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
                                                  v.description(
                                                    'Unique identifier for this user or bot',
                                                  ),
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
                                                    v.description(
                                                      "*Optional*. User's or bot's last name",
                                                    ),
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
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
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
                                                    v.description(
                                                      "*Optional*. User's or bot's username",
                                                    ),
                                                  ),
                                                ),
                                              }),
                                              v.description(
                                                'This object represents a Telegram user or bot.',
                                              ),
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
                                    '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                                  ),
                                ),
                              ),
                              message_text: v.pipe(
                                v.string(),
                                v.description('Text of the message to be sent, 1-4096 characters'),
                              ),
                              parse_mode: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                                  ),
                                ),
                              ),
                            }),
                            v.description(
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                              },
                            }),
                          ),
                          v.pipe(
                            v.object({
                              heading: v.optional(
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
                                    '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                                  ),
                                ),
                              ),
                              horizontal_accuracy: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                    v.metadata({ type: 'number' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.finite(),
                                  ),
                                  v.description(
                                    '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                                  ),
                                ),
                              ),
                              latitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Latitude of the location in degrees'),
                              ),
                              live_period: v.optional(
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
                                    '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                                  ),
                                ),
                              ),
                              longitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Longitude of the location in degrees'),
                              ),
                              proximity_alert_radius: v.optional(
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
                                    '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                                  ),
                                ),
                              ),
                            }),
                            v.description(
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                              },
                            }),
                          ),
                          v.pipe(
                            v.object({
                              address: v.pipe(v.string(), v.description('Address of the venue')),
                              foursquare_id: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Foursquare identifier of the venue, if known',
                                  ),
                                ),
                              ),
                              foursquare_type: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                                  ),
                                ),
                              ),
                              google_place_id: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Google Places identifier of the venue',
                                  ),
                                ),
                              ),
                              google_place_type: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                                  ),
                                ),
                              ),
                              latitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Latitude of the venue in degrees'),
                              ),
                              longitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Longitude of the venue in degrees'),
                              ),
                              title: v.pipe(v.string(), v.description('Name of the venue')),
                            }),
                            v.description(
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                              },
                            }),
                          ),
                          InputContactMessageContentSchema,
                        ]),
                        v.description(
                          'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                        ),
                        v.metadata({
                          externalDocs: {
                            url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                          },
                        }),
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
                                        text: v.pipe(
                                          v.string(),
                                          v.description('Label text on the button'),
                                        ),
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
                          externalDocs: {
                            url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                          },
                        }),
                      ),
                    ),
                    sticker_file_id: v.pipe(
                      v.string(),
                      v.description('A valid file identifier of the sticker'),
                    ),
                    type: v.pipe(
                      v.string(),
                      v.description('Type of the result, must be *sticker*'),
                    ),
                  }),
                  v.description(
                    'Represents a link to a sticker stored on the Telegram servers. By default, this sticker will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the sticker.',
                  ),
                  v.metadata({
                    externalDocs: {
                      url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedsticker',
                    },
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
                    description: v.optional(
                      v.pipe(
                        v.string(),
                        v.description('*Optional*. Short description of the result'),
                      ),
                    ),
                    id: v.pipe(
                      v.string(),
                      v.description('Unique identifier for this result, 1-64 bytes'),
                    ),
                    input_message_content: v.optional(
                      v.pipe(
                        v.union([
                          v.pipe(
                            v.object({
                              disable_web_page_preview: v.optional(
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
                                    '*Optional*. Disables link previews for links in the sent message',
                                  ),
                                ),
                              ),
                              entities: v.optional(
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
                                            v.description(
                                              'Length of the entity in UTF-16 code units',
                                            ),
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
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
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
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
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
                                                  v.description(
                                                    'Unique identifier for this user or bot',
                                                  ),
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
                                                    v.description(
                                                      "*Optional*. User's or bot's last name",
                                                    ),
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
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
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
                                                    v.description(
                                                      "*Optional*. User's or bot's username",
                                                    ),
                                                  ),
                                                ),
                                              }),
                                              v.description(
                                                'This object represents a Telegram user or bot.',
                                              ),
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
                                    '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                                  ),
                                ),
                              ),
                              message_text: v.pipe(
                                v.string(),
                                v.description('Text of the message to be sent, 1-4096 characters'),
                              ),
                              parse_mode: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                                  ),
                                ),
                              ),
                            }),
                            v.description(
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                              },
                            }),
                          ),
                          v.pipe(
                            v.object({
                              heading: v.optional(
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
                                    '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                                  ),
                                ),
                              ),
                              horizontal_accuracy: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                    v.metadata({ type: 'number' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.finite(),
                                  ),
                                  v.description(
                                    '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                                  ),
                                ),
                              ),
                              latitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Latitude of the location in degrees'),
                              ),
                              live_period: v.optional(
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
                                    '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                                  ),
                                ),
                              ),
                              longitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Longitude of the location in degrees'),
                              ),
                              proximity_alert_radius: v.optional(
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
                                    '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                                  ),
                                ),
                              ),
                            }),
                            v.description(
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                              },
                            }),
                          ),
                          v.pipe(
                            v.object({
                              address: v.pipe(v.string(), v.description('Address of the venue')),
                              foursquare_id: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Foursquare identifier of the venue, if known',
                                  ),
                                ),
                              ),
                              foursquare_type: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                                  ),
                                ),
                              ),
                              google_place_id: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Google Places identifier of the venue',
                                  ),
                                ),
                              ),
                              google_place_type: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                                  ),
                                ),
                              ),
                              latitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Latitude of the venue in degrees'),
                              ),
                              longitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Longitude of the venue in degrees'),
                              ),
                              title: v.pipe(v.string(), v.description('Name of the venue')),
                            }),
                            v.description(
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                              },
                            }),
                          ),
                          InputContactMessageContentSchema,
                        ]),
                        v.description(
                          'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                        ),
                        v.metadata({
                          externalDocs: {
                            url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                          },
                        }),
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
                                        text: v.pipe(
                                          v.string(),
                                          v.description('Label text on the button'),
                                        ),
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
                          externalDocs: {
                            url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                          },
                        }),
                      ),
                    ),
                    title: v.pipe(v.string(), v.description('Title for the result')),
                    type: v.pipe(v.string(), v.description('Type of the result, must be *video*')),
                    video_file_id: v.pipe(
                      v.string(),
                      v.description('A valid file identifier for the video file'),
                    ),
                  }),
                  v.description(
                    'Represents a link to a video file stored on the Telegram servers. By default, this video file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the video.',
                  ),
                  v.metadata({
                    externalDocs: {
                      url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedvideo',
                    },
                  }),
                ),
                v.pipe(
                  v.object({
                    caption: v.optional(
                      v.pipe(
                        v.string(),
                        v.description(
                          '*Optional*. Caption, 0-1024 characters after entities parsing',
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
                    id: v.pipe(
                      v.string(),
                      v.description('Unique identifier for this result, 1-64 bytes'),
                    ),
                    input_message_content: v.optional(
                      v.pipe(
                        v.union([
                          v.pipe(
                            v.object({
                              disable_web_page_preview: v.optional(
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
                                    '*Optional*. Disables link previews for links in the sent message',
                                  ),
                                ),
                              ),
                              entities: v.optional(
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
                                            v.description(
                                              'Length of the entity in UTF-16 code units',
                                            ),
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
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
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
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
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
                                                  v.description(
                                                    'Unique identifier for this user or bot',
                                                  ),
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
                                                    v.description(
                                                      "*Optional*. User's or bot's last name",
                                                    ),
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
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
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
                                                    v.description(
                                                      "*Optional*. User's or bot's username",
                                                    ),
                                                  ),
                                                ),
                                              }),
                                              v.description(
                                                'This object represents a Telegram user or bot.',
                                              ),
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
                                    '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                                  ),
                                ),
                              ),
                              message_text: v.pipe(
                                v.string(),
                                v.description('Text of the message to be sent, 1-4096 characters'),
                              ),
                              parse_mode: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                                  ),
                                ),
                              ),
                            }),
                            v.description(
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                              },
                            }),
                          ),
                          v.pipe(
                            v.object({
                              heading: v.optional(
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
                                    '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                                  ),
                                ),
                              ),
                              horizontal_accuracy: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                    v.metadata({ type: 'number' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.finite(),
                                  ),
                                  v.description(
                                    '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                                  ),
                                ),
                              ),
                              latitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Latitude of the location in degrees'),
                              ),
                              live_period: v.optional(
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
                                    '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                                  ),
                                ),
                              ),
                              longitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Longitude of the location in degrees'),
                              ),
                              proximity_alert_radius: v.optional(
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
                                    '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                                  ),
                                ),
                              ),
                            }),
                            v.description(
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                              },
                            }),
                          ),
                          v.pipe(
                            v.object({
                              address: v.pipe(v.string(), v.description('Address of the venue')),
                              foursquare_id: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Foursquare identifier of the venue, if known',
                                  ),
                                ),
                              ),
                              foursquare_type: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                                  ),
                                ),
                              ),
                              google_place_id: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Google Places identifier of the venue',
                                  ),
                                ),
                              ),
                              google_place_type: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                                  ),
                                ),
                              ),
                              latitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Latitude of the venue in degrees'),
                              ),
                              longitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Longitude of the venue in degrees'),
                              ),
                              title: v.pipe(v.string(), v.description('Name of the venue')),
                            }),
                            v.description(
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                              },
                            }),
                          ),
                          InputContactMessageContentSchema,
                        ]),
                        v.description(
                          'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                        ),
                        v.metadata({
                          externalDocs: {
                            url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                          },
                        }),
                      ),
                    ),
                    parse_mode: v.optional(
                      v.pipe(
                        v.string(),
                        v.description(
                          '*Optional*. Mode for parsing entities in the voice message caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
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
                                        text: v.pipe(
                                          v.string(),
                                          v.description('Label text on the button'),
                                        ),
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
                          externalDocs: {
                            url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                          },
                        }),
                      ),
                    ),
                    title: v.pipe(v.string(), v.description('Voice message title')),
                    type: v.pipe(v.string(), v.description('Type of the result, must be *voice*')),
                    voice_file_id: v.pipe(
                      v.string(),
                      v.description('A valid file identifier for the voice message'),
                    ),
                  }),
                  v.description(
                    'Represents a link to a voice message stored on the Telegram servers. By default, this voice message will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the voice message.',
                  ),
                  v.metadata({
                    externalDocs: {
                      url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedvoice',
                    },
                  }),
                ),
                v.pipe(
                  v.object({
                    description: v.optional(
                      v.pipe(
                        v.string(),
                        v.description('*Optional*. Short description of the result'),
                      ),
                    ),
                    hide_url: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        v.description(
                          "*Optional*. Pass *True*, if you don't want the URL to be shown in the message",
                        ),
                      ),
                    ),
                    id: v.pipe(
                      v.string(),
                      v.description('Unique identifier for this result, 1-64 Bytes'),
                    ),
                    input_message_content: v.pipe(
                      v.union([
                        v.pipe(
                          v.object({
                            disable_web_page_preview: v.optional(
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
                                  '*Optional*. Disables link previews for links in the sent message',
                                ),
                              ),
                            ),
                            entities: v.optional(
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
                                          v.description(
                                            'Length of the entity in UTF-16 code units',
                                          ),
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
                                                v.description(
                                                  'Unique identifier for this user or bot',
                                                ),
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
                                                  v.description(
                                                    "*Optional*. User's or bot's last name",
                                                  ),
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
                                                  v.description(
                                                    "*Optional*. User's or bot's username",
                                                  ),
                                                ),
                                              ),
                                            }),
                                            v.description(
                                              'This object represents a Telegram user or bot.',
                                            ),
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
                                  '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                                ),
                              ),
                            ),
                            message_text: v.pipe(
                              v.string(),
                              v.description('Text of the message to be sent, 1-4096 characters'),
                            ),
                            parse_mode: v.optional(
                              v.pipe(
                                v.string(),
                                v.description(
                                  '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                                ),
                              ),
                            ),
                          }),
                          v.description(
                            'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                          ),
                          v.metadata({
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                            },
                          }),
                        ),
                        v.pipe(
                          v.object({
                            heading: v.optional(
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
                                  '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                                ),
                              ),
                            ),
                            horizontal_accuracy: v.optional(
                              v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description(
                                  '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                                ),
                              ),
                            ),
                            latitude: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({ type: 'number' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                              ),
                              v.description('Latitude of the location in degrees'),
                            ),
                            live_period: v.optional(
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
                                  '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                                ),
                              ),
                            ),
                            longitude: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({ type: 'number' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                              ),
                              v.description('Longitude of the location in degrees'),
                            ),
                            proximity_alert_radius: v.optional(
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
                                  '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                                ),
                              ),
                            ),
                          }),
                          v.description(
                            'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                          ),
                          v.metadata({
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                            },
                          }),
                        ),
                        v.pipe(
                          v.object({
                            address: v.pipe(v.string(), v.description('Address of the venue')),
                            foursquare_id: v.optional(
                              v.pipe(
                                v.string(),
                                v.description(
                                  '*Optional*. Foursquare identifier of the venue, if known',
                                ),
                              ),
                            ),
                            foursquare_type: v.optional(
                              v.pipe(
                                v.string(),
                                v.description(
                                  '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                                ),
                              ),
                            ),
                            google_place_id: v.optional(
                              v.pipe(
                                v.string(),
                                v.description('*Optional*. Google Places identifier of the venue'),
                              ),
                            ),
                            google_place_type: v.optional(
                              v.pipe(
                                v.string(),
                                v.description(
                                  '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                                ),
                              ),
                            ),
                            latitude: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({ type: 'number' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                              ),
                              v.description('Latitude of the venue in degrees'),
                            ),
                            longitude: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({ type: 'number' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                              ),
                              v.description('Longitude of the venue in degrees'),
                            ),
                            title: v.pipe(v.string(), v.description('Name of the venue')),
                          }),
                          v.description(
                            'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                          ),
                          v.metadata({
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                            },
                          }),
                        ),
                        InputContactMessageContentSchema,
                      ]),
                      v.description(
                        'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                      ),
                      v.metadata({
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                        },
                      }),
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
                                        text: v.pipe(
                                          v.string(),
                                          v.description('Label text on the button'),
                                        ),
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
                          externalDocs: {
                            url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                          },
                        }),
                      ),
                    ),
                    thumb_height: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        v.description('*Optional*. Thumbnail height'),
                      ),
                    ),
                    thumb_url: v.optional(
                      v.pipe(
                        v.string(),
                        v.description('*Optional*. Url of the thumbnail for the result'),
                      ),
                    ),
                    thumb_width: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        v.description('*Optional*. Thumbnail width'),
                      ),
                    ),
                    title: v.pipe(v.string(), v.description('Title of the result')),
                    type: v.pipe(
                      v.string(),
                      v.description('Type of the result, must be *article*'),
                    ),
                    url: v.optional(
                      v.pipe(v.string(), v.description('*Optional*. URL of the result')),
                    ),
                  }),
                  v.description('Represents a link to an article or web page.'),
                  v.metadata({
                    externalDocs: {
                      url: 'https://core.telegram.org/bots/api/#inlinequeryresultarticle',
                    },
                  }),
                ),
                v.pipe(
                  v.object({
                    audio_duration: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        v.description('*Optional*. Audio duration in seconds'),
                      ),
                    ),
                    audio_url: v.pipe(v.string(), v.description('A valid URL for the audio file')),
                    caption: v.optional(
                      v.pipe(
                        v.string(),
                        v.description(
                          '*Optional*. Caption, 0-1024 characters after entities parsing',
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
                    id: v.pipe(
                      v.string(),
                      v.description('Unique identifier for this result, 1-64 bytes'),
                    ),
                    input_message_content: v.optional(
                      v.pipe(
                        v.union([
                          v.pipe(
                            v.object({
                              disable_web_page_preview: v.optional(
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
                                    '*Optional*. Disables link previews for links in the sent message',
                                  ),
                                ),
                              ),
                              entities: v.optional(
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
                                            v.description(
                                              'Length of the entity in UTF-16 code units',
                                            ),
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
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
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
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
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
                                                  v.description(
                                                    'Unique identifier for this user or bot',
                                                  ),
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
                                                    v.description(
                                                      "*Optional*. User's or bot's last name",
                                                    ),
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
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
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
                                                    v.description(
                                                      "*Optional*. User's or bot's username",
                                                    ),
                                                  ),
                                                ),
                                              }),
                                              v.description(
                                                'This object represents a Telegram user or bot.',
                                              ),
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
                                    '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                                  ),
                                ),
                              ),
                              message_text: v.pipe(
                                v.string(),
                                v.description('Text of the message to be sent, 1-4096 characters'),
                              ),
                              parse_mode: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                                  ),
                                ),
                              ),
                            }),
                            v.description(
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                              },
                            }),
                          ),
                          v.pipe(
                            v.object({
                              heading: v.optional(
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
                                    '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                                  ),
                                ),
                              ),
                              horizontal_accuracy: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                    v.metadata({ type: 'number' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.finite(),
                                  ),
                                  v.description(
                                    '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                                  ),
                                ),
                              ),
                              latitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Latitude of the location in degrees'),
                              ),
                              live_period: v.optional(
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
                                    '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                                  ),
                                ),
                              ),
                              longitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Longitude of the location in degrees'),
                              ),
                              proximity_alert_radius: v.optional(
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
                                    '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                                  ),
                                ),
                              ),
                            }),
                            v.description(
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                              },
                            }),
                          ),
                          v.pipe(
                            v.object({
                              address: v.pipe(v.string(), v.description('Address of the venue')),
                              foursquare_id: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Foursquare identifier of the venue, if known',
                                  ),
                                ),
                              ),
                              foursquare_type: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                                  ),
                                ),
                              ),
                              google_place_id: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Google Places identifier of the venue',
                                  ),
                                ),
                              ),
                              google_place_type: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                                  ),
                                ),
                              ),
                              latitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Latitude of the venue in degrees'),
                              ),
                              longitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Longitude of the venue in degrees'),
                              ),
                              title: v.pipe(v.string(), v.description('Name of the venue')),
                            }),
                            v.description(
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                              },
                            }),
                          ),
                          InputContactMessageContentSchema,
                        ]),
                        v.description(
                          'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                        ),
                        v.metadata({
                          externalDocs: {
                            url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                          },
                        }),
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
                      v.pipe(v.string(), v.description('*Optional*. Performer')),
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
                                        text: v.pipe(
                                          v.string(),
                                          v.description('Label text on the button'),
                                        ),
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
                          externalDocs: {
                            url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                          },
                        }),
                      ),
                    ),
                    title: v.pipe(v.string(), v.description('Title')),
                    type: v.pipe(v.string(), v.description('Type of the result, must be *audio*')),
                  }),
                  v.description(
                    'Represents a link to an MP3 audio file. By default, this audio file will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the audio.',
                  ),
                  v.metadata({
                    externalDocs: {
                      url: 'https://core.telegram.org/bots/api/#inlinequeryresultaudio',
                    },
                  }),
                ),
                v.pipe(
                  v.object({
                    first_name: v.pipe(v.string(), v.description("Contact's first name")),
                    id: v.pipe(
                      v.string(),
                      v.description('Unique identifier for this result, 1-64 Bytes'),
                    ),
                    input_message_content: v.optional(
                      v.pipe(
                        v.union([
                          v.pipe(
                            v.object({
                              disable_web_page_preview: v.optional(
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
                                    '*Optional*. Disables link previews for links in the sent message',
                                  ),
                                ),
                              ),
                              entities: v.optional(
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
                                            v.description(
                                              'Length of the entity in UTF-16 code units',
                                            ),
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
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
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
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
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
                                                  v.description(
                                                    'Unique identifier for this user or bot',
                                                  ),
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
                                                    v.description(
                                                      "*Optional*. User's or bot's last name",
                                                    ),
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
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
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
                                                    v.description(
                                                      "*Optional*. User's or bot's username",
                                                    ),
                                                  ),
                                                ),
                                              }),
                                              v.description(
                                                'This object represents a Telegram user or bot.',
                                              ),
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
                                    '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                                  ),
                                ),
                              ),
                              message_text: v.pipe(
                                v.string(),
                                v.description('Text of the message to be sent, 1-4096 characters'),
                              ),
                              parse_mode: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                                  ),
                                ),
                              ),
                            }),
                            v.description(
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                              },
                            }),
                          ),
                          v.pipe(
                            v.object({
                              heading: v.optional(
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
                                    '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                                  ),
                                ),
                              ),
                              horizontal_accuracy: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                    v.metadata({ type: 'number' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.finite(),
                                  ),
                                  v.description(
                                    '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                                  ),
                                ),
                              ),
                              latitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Latitude of the location in degrees'),
                              ),
                              live_period: v.optional(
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
                                    '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                                  ),
                                ),
                              ),
                              longitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Longitude of the location in degrees'),
                              ),
                              proximity_alert_radius: v.optional(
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
                                    '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                                  ),
                                ),
                              ),
                            }),
                            v.description(
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                              },
                            }),
                          ),
                          v.pipe(
                            v.object({
                              address: v.pipe(v.string(), v.description('Address of the venue')),
                              foursquare_id: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Foursquare identifier of the venue, if known',
                                  ),
                                ),
                              ),
                              foursquare_type: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                                  ),
                                ),
                              ),
                              google_place_id: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Google Places identifier of the venue',
                                  ),
                                ),
                              ),
                              google_place_type: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                                  ),
                                ),
                              ),
                              latitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Latitude of the venue in degrees'),
                              ),
                              longitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Longitude of the venue in degrees'),
                              ),
                              title: v.pipe(v.string(), v.description('Name of the venue')),
                            }),
                            v.description(
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                              },
                            }),
                          ),
                          InputContactMessageContentSchema,
                        ]),
                        v.description(
                          'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                        ),
                        v.metadata({
                          externalDocs: {
                            url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                          },
                        }),
                      ),
                    ),
                    last_name: v.optional(
                      v.pipe(v.string(), v.description("*Optional*. Contact's last name")),
                    ),
                    phone_number: v.pipe(v.string(), v.description("Contact's phone number")),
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
                                        text: v.pipe(
                                          v.string(),
                                          v.description('Label text on the button'),
                                        ),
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
                          externalDocs: {
                            url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                          },
                        }),
                      ),
                    ),
                    thumb_height: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        v.description('*Optional*. Thumbnail height'),
                      ),
                    ),
                    thumb_url: v.optional(
                      v.pipe(
                        v.string(),
                        v.description('*Optional*. Url of the thumbnail for the result'),
                      ),
                    ),
                    thumb_width: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        v.description('*Optional*. Thumbnail width'),
                      ),
                    ),
                    type: v.pipe(
                      v.string(),
                      v.description('Type of the result, must be *contact*'),
                    ),
                    vcard: v.optional(
                      v.pipe(
                        v.string(),
                        v.description(
                          '*Optional*. Additional data about the contact in the form of a [vCard](https://en.wikipedia.org/wiki/VCard), 0-2048 bytes',
                        ),
                      ),
                    ),
                  }),
                  v.description(
                    'Represents a contact with a phone number. By default, this contact will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the contact.',
                  ),
                  v.metadata({
                    externalDocs: {
                      url: 'https://core.telegram.org/bots/api/#inlinequeryresultcontact',
                    },
                  }),
                ),
                v.pipe(
                  v.object({
                    game_short_name: v.pipe(v.string(), v.description('Short name of the game')),
                    id: v.pipe(
                      v.string(),
                      v.description('Unique identifier for this result, 1-64 bytes'),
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
                                        text: v.pipe(
                                          v.string(),
                                          v.description('Label text on the button'),
                                        ),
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
                          externalDocs: {
                            url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                          },
                        }),
                      ),
                    ),
                    type: v.pipe(v.string(), v.description('Type of the result, must be *game*')),
                  }),
                  v.description('Represents a [Game](https://core.telegram.org/bots/api/#games).'),
                  v.metadata({
                    externalDocs: {
                      url: 'https://core.telegram.org/bots/api/#inlinequeryresultgame',
                    },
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
                    description: v.optional(
                      v.pipe(
                        v.string(),
                        v.description('*Optional*. Short description of the result'),
                      ),
                    ),
                    document_url: v.pipe(v.string(), v.description('A valid URL for the file')),
                    id: v.pipe(
                      v.string(),
                      v.description('Unique identifier for this result, 1-64 bytes'),
                    ),
                    input_message_content: v.optional(
                      v.pipe(
                        v.union([
                          v.pipe(
                            v.object({
                              disable_web_page_preview: v.optional(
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
                                    '*Optional*. Disables link previews for links in the sent message',
                                  ),
                                ),
                              ),
                              entities: v.optional(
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
                                            v.description(
                                              'Length of the entity in UTF-16 code units',
                                            ),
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
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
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
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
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
                                                  v.description(
                                                    'Unique identifier for this user or bot',
                                                  ),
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
                                                    v.description(
                                                      "*Optional*. User's or bot's last name",
                                                    ),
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
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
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
                                                    v.description(
                                                      "*Optional*. User's or bot's username",
                                                    ),
                                                  ),
                                                ),
                                              }),
                                              v.description(
                                                'This object represents a Telegram user or bot.',
                                              ),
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
                                    '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                                  ),
                                ),
                              ),
                              message_text: v.pipe(
                                v.string(),
                                v.description('Text of the message to be sent, 1-4096 characters'),
                              ),
                              parse_mode: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                                  ),
                                ),
                              ),
                            }),
                            v.description(
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                              },
                            }),
                          ),
                          v.pipe(
                            v.object({
                              heading: v.optional(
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
                                    '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                                  ),
                                ),
                              ),
                              horizontal_accuracy: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                    v.metadata({ type: 'number' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.finite(),
                                  ),
                                  v.description(
                                    '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                                  ),
                                ),
                              ),
                              latitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Latitude of the location in degrees'),
                              ),
                              live_period: v.optional(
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
                                    '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                                  ),
                                ),
                              ),
                              longitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Longitude of the location in degrees'),
                              ),
                              proximity_alert_radius: v.optional(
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
                                    '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                                  ),
                                ),
                              ),
                            }),
                            v.description(
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                              },
                            }),
                          ),
                          v.pipe(
                            v.object({
                              address: v.pipe(v.string(), v.description('Address of the venue')),
                              foursquare_id: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Foursquare identifier of the venue, if known',
                                  ),
                                ),
                              ),
                              foursquare_type: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                                  ),
                                ),
                              ),
                              google_place_id: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Google Places identifier of the venue',
                                  ),
                                ),
                              ),
                              google_place_type: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                                  ),
                                ),
                              ),
                              latitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Latitude of the venue in degrees'),
                              ),
                              longitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Longitude of the venue in degrees'),
                              ),
                              title: v.pipe(v.string(), v.description('Name of the venue')),
                            }),
                            v.description(
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                              },
                            }),
                          ),
                          InputContactMessageContentSchema,
                        ]),
                        v.description(
                          'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                        ),
                        v.metadata({
                          externalDocs: {
                            url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                          },
                        }),
                      ),
                    ),
                    mime_type: v.pipe(
                      v.picklist(['application/pdf', 'application/zip']),
                      v.description(
                        'Mime type of the content of the file, either “application/pdf” or “application/zip”',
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
                                        text: v.pipe(
                                          v.string(),
                                          v.description('Label text on the button'),
                                        ),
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
                          externalDocs: {
                            url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                          },
                        }),
                      ),
                    ),
                    thumb_height: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        v.description('*Optional*. Thumbnail height'),
                      ),
                    ),
                    thumb_url: v.optional(
                      v.pipe(
                        v.string(),
                        v.description('*Optional*. URL of the thumbnail (jpeg only) for the file'),
                      ),
                    ),
                    thumb_width: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        v.description('*Optional*. Thumbnail width'),
                      ),
                    ),
                    title: v.pipe(v.string(), v.description('Title for the result')),
                    type: v.pipe(
                      v.string(),
                      v.description('Type of the result, must be *document*'),
                    ),
                  }),
                  v.description(
                    'Represents a link to a file. By default, this file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the file. Currently, only **.PDF** and **.ZIP** files can be sent using this method.',
                  ),
                  v.metadata({
                    externalDocs: {
                      url: 'https://core.telegram.org/bots/api/#inlinequeryresultdocument',
                    },
                  }),
                ),
                v.pipe(
                  v.object({
                    caption: v.optional(
                      v.pipe(
                        v.string(),
                        v.description(
                          '*Optional*. Caption of the GIF file to be sent, 0-1024 characters after entities parsing',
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
                    gif_duration: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        v.description('*Optional*. Duration of the GIF'),
                      ),
                    ),
                    gif_height: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        v.description('*Optional*. Height of the GIF'),
                      ),
                    ),
                    gif_url: v.pipe(
                      v.string(),
                      v.description('A valid URL for the GIF file. File size must not exceed 1MB'),
                    ),
                    gif_width: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        v.description('*Optional*. Width of the GIF'),
                      ),
                    ),
                    id: v.pipe(
                      v.string(),
                      v.description('Unique identifier for this result, 1-64 bytes'),
                    ),
                    input_message_content: v.optional(
                      v.pipe(
                        v.union([
                          v.pipe(
                            v.object({
                              disable_web_page_preview: v.optional(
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
                                    '*Optional*. Disables link previews for links in the sent message',
                                  ),
                                ),
                              ),
                              entities: v.optional(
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
                                            v.description(
                                              'Length of the entity in UTF-16 code units',
                                            ),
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
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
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
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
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
                                                  v.description(
                                                    'Unique identifier for this user or bot',
                                                  ),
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
                                                    v.description(
                                                      "*Optional*. User's or bot's last name",
                                                    ),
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
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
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
                                                    v.description(
                                                      "*Optional*. User's or bot's username",
                                                    ),
                                                  ),
                                                ),
                                              }),
                                              v.description(
                                                'This object represents a Telegram user or bot.',
                                              ),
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
                                    '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                                  ),
                                ),
                              ),
                              message_text: v.pipe(
                                v.string(),
                                v.description('Text of the message to be sent, 1-4096 characters'),
                              ),
                              parse_mode: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                                  ),
                                ),
                              ),
                            }),
                            v.description(
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                              },
                            }),
                          ),
                          v.pipe(
                            v.object({
                              heading: v.optional(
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
                                    '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                                  ),
                                ),
                              ),
                              horizontal_accuracy: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                    v.metadata({ type: 'number' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.finite(),
                                  ),
                                  v.description(
                                    '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                                  ),
                                ),
                              ),
                              latitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Latitude of the location in degrees'),
                              ),
                              live_period: v.optional(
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
                                    '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                                  ),
                                ),
                              ),
                              longitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Longitude of the location in degrees'),
                              ),
                              proximity_alert_radius: v.optional(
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
                                    '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                                  ),
                                ),
                              ),
                            }),
                            v.description(
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                              },
                            }),
                          ),
                          v.pipe(
                            v.object({
                              address: v.pipe(v.string(), v.description('Address of the venue')),
                              foursquare_id: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Foursquare identifier of the venue, if known',
                                  ),
                                ),
                              ),
                              foursquare_type: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                                  ),
                                ),
                              ),
                              google_place_id: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Google Places identifier of the venue',
                                  ),
                                ),
                              ),
                              google_place_type: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                                  ),
                                ),
                              ),
                              latitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Latitude of the venue in degrees'),
                              ),
                              longitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Longitude of the venue in degrees'),
                              ),
                              title: v.pipe(v.string(), v.description('Name of the venue')),
                            }),
                            v.description(
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                              },
                            }),
                          ),
                          InputContactMessageContentSchema,
                        ]),
                        v.description(
                          'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                        ),
                        v.metadata({
                          externalDocs: {
                            url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                          },
                        }),
                      ),
                    ),
                    parse_mode: v.optional(
                      v.pipe(
                        v.string(),
                        v.description(
                          '*Optional*. Mode for parsing entities in the caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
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
                                        text: v.pipe(
                                          v.string(),
                                          v.description('Label text on the button'),
                                        ),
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
                          externalDocs: {
                            url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                          },
                        }),
                      ),
                    ),
                    thumb_mime_type: v.pipe(
                      v.optional(
                        v.picklist(['image/jpeg', 'image/gif', 'video/mp4']),
                        'image/jpeg',
                      ),
                      v.description(
                        '*Optional*. MIME type of the thumbnail, must be one of “image/jpeg”, “image/gif”, or “video/mp4”. Defaults to “image/jpeg”',
                      ),
                    ),
                    thumb_url: v.pipe(
                      v.string(),
                      v.description(
                        'URL of the static (JPEG or GIF) or animated (MPEG4) thumbnail for the result',
                      ),
                    ),
                    title: v.optional(
                      v.pipe(v.string(), v.description('*Optional*. Title for the result')),
                    ),
                    type: v.pipe(v.string(), v.description('Type of the result, must be *gif*')),
                  }),
                  v.description(
                    'Represents a link to an animated GIF file. By default, this animated GIF file will be sent by the user with optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the animation.',
                  ),
                  v.metadata({
                    externalDocs: {
                      url: 'https://core.telegram.org/bots/api/#inlinequeryresultgif',
                    },
                  }),
                ),
                v.pipe(
                  v.object({
                    heading: v.optional(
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
                          '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                        ),
                      ),
                    ),
                    horizontal_accuracy: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({ type: 'number' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                        ),
                        v.description(
                          '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                        ),
                      ),
                    ),
                    id: v.pipe(
                      v.string(),
                      v.description('Unique identifier for this result, 1-64 Bytes'),
                    ),
                    input_message_content: v.optional(
                      v.pipe(
                        v.union([
                          v.pipe(
                            v.object({
                              disable_web_page_preview: v.optional(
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
                                    '*Optional*. Disables link previews for links in the sent message',
                                  ),
                                ),
                              ),
                              entities: v.optional(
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
                                            v.description(
                                              'Length of the entity in UTF-16 code units',
                                            ),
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
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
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
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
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
                                                  v.description(
                                                    'Unique identifier for this user or bot',
                                                  ),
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
                                                    v.description(
                                                      "*Optional*. User's or bot's last name",
                                                    ),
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
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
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
                                                    v.description(
                                                      "*Optional*. User's or bot's username",
                                                    ),
                                                  ),
                                                ),
                                              }),
                                              v.description(
                                                'This object represents a Telegram user or bot.',
                                              ),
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
                                    '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                                  ),
                                ),
                              ),
                              message_text: v.pipe(
                                v.string(),
                                v.description('Text of the message to be sent, 1-4096 characters'),
                              ),
                              parse_mode: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                                  ),
                                ),
                              ),
                            }),
                            v.description(
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                              },
                            }),
                          ),
                          v.pipe(
                            v.object({
                              heading: v.optional(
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
                                    '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                                  ),
                                ),
                              ),
                              horizontal_accuracy: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                    v.metadata({ type: 'number' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.finite(),
                                  ),
                                  v.description(
                                    '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                                  ),
                                ),
                              ),
                              latitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Latitude of the location in degrees'),
                              ),
                              live_period: v.optional(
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
                                    '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                                  ),
                                ),
                              ),
                              longitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Longitude of the location in degrees'),
                              ),
                              proximity_alert_radius: v.optional(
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
                                    '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                                  ),
                                ),
                              ),
                            }),
                            v.description(
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                              },
                            }),
                          ),
                          v.pipe(
                            v.object({
                              address: v.pipe(v.string(), v.description('Address of the venue')),
                              foursquare_id: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Foursquare identifier of the venue, if known',
                                  ),
                                ),
                              ),
                              foursquare_type: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                                  ),
                                ),
                              ),
                              google_place_id: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Google Places identifier of the venue',
                                  ),
                                ),
                              ),
                              google_place_type: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                                  ),
                                ),
                              ),
                              latitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Latitude of the venue in degrees'),
                              ),
                              longitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Longitude of the venue in degrees'),
                              ),
                              title: v.pipe(v.string(), v.description('Name of the venue')),
                            }),
                            v.description(
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                              },
                            }),
                          ),
                          InputContactMessageContentSchema,
                        ]),
                        v.description(
                          'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                        ),
                        v.metadata({
                          externalDocs: {
                            url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                          },
                        }),
                      ),
                    ),
                    latitude: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      v.description('Location latitude in degrees'),
                    ),
                    live_period: v.optional(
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
                          '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                        ),
                      ),
                    ),
                    longitude: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      v.description('Location longitude in degrees'),
                    ),
                    proximity_alert_radius: v.optional(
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
                          '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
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
                                        text: v.pipe(
                                          v.string(),
                                          v.description('Label text on the button'),
                                        ),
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
                          externalDocs: {
                            url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                          },
                        }),
                      ),
                    ),
                    thumb_height: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        v.description('*Optional*. Thumbnail height'),
                      ),
                    ),
                    thumb_url: v.optional(
                      v.pipe(
                        v.string(),
                        v.description('*Optional*. Url of the thumbnail for the result'),
                      ),
                    ),
                    thumb_width: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        v.description('*Optional*. Thumbnail width'),
                      ),
                    ),
                    title: v.pipe(v.string(), v.description('Location title')),
                    type: v.pipe(
                      v.string(),
                      v.description('Type of the result, must be *location*'),
                    ),
                  }),
                  v.description(
                    'Represents a location on a map. By default, the location will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the location.',
                  ),
                  v.metadata({
                    externalDocs: {
                      url: 'https://core.telegram.org/bots/api/#inlinequeryresultlocation',
                    },
                  }),
                ),
                v.pipe(
                  v.object({
                    caption: v.optional(
                      v.pipe(
                        v.string(),
                        v.description(
                          '*Optional*. Caption of the MPEG-4 file to be sent, 0-1024 characters after entities parsing',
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
                    id: v.pipe(
                      v.string(),
                      v.description('Unique identifier for this result, 1-64 bytes'),
                    ),
                    input_message_content: v.optional(
                      v.pipe(
                        v.union([
                          v.pipe(
                            v.object({
                              disable_web_page_preview: v.optional(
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
                                    '*Optional*. Disables link previews for links in the sent message',
                                  ),
                                ),
                              ),
                              entities: v.optional(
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
                                            v.description(
                                              'Length of the entity in UTF-16 code units',
                                            ),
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
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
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
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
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
                                                  v.description(
                                                    'Unique identifier for this user or bot',
                                                  ),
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
                                                    v.description(
                                                      "*Optional*. User's or bot's last name",
                                                    ),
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
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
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
                                                    v.description(
                                                      "*Optional*. User's or bot's username",
                                                    ),
                                                  ),
                                                ),
                                              }),
                                              v.description(
                                                'This object represents a Telegram user or bot.',
                                              ),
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
                                    '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                                  ),
                                ),
                              ),
                              message_text: v.pipe(
                                v.string(),
                                v.description('Text of the message to be sent, 1-4096 characters'),
                              ),
                              parse_mode: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                                  ),
                                ),
                              ),
                            }),
                            v.description(
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                              },
                            }),
                          ),
                          v.pipe(
                            v.object({
                              heading: v.optional(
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
                                    '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                                  ),
                                ),
                              ),
                              horizontal_accuracy: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                    v.metadata({ type: 'number' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.finite(),
                                  ),
                                  v.description(
                                    '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                                  ),
                                ),
                              ),
                              latitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Latitude of the location in degrees'),
                              ),
                              live_period: v.optional(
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
                                    '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                                  ),
                                ),
                              ),
                              longitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Longitude of the location in degrees'),
                              ),
                              proximity_alert_radius: v.optional(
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
                                    '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                                  ),
                                ),
                              ),
                            }),
                            v.description(
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                              },
                            }),
                          ),
                          v.pipe(
                            v.object({
                              address: v.pipe(v.string(), v.description('Address of the venue')),
                              foursquare_id: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Foursquare identifier of the venue, if known',
                                  ),
                                ),
                              ),
                              foursquare_type: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                                  ),
                                ),
                              ),
                              google_place_id: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Google Places identifier of the venue',
                                  ),
                                ),
                              ),
                              google_place_type: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                                  ),
                                ),
                              ),
                              latitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Latitude of the venue in degrees'),
                              ),
                              longitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Longitude of the venue in degrees'),
                              ),
                              title: v.pipe(v.string(), v.description('Name of the venue')),
                            }),
                            v.description(
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                              },
                            }),
                          ),
                          InputContactMessageContentSchema,
                        ]),
                        v.description(
                          'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                        ),
                        v.metadata({
                          externalDocs: {
                            url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                          },
                        }),
                      ),
                    ),
                    mpeg4_duration: v.optional(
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
                    mpeg4_height: v.optional(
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
                    mpeg4_url: v.pipe(
                      v.string(),
                      v.description('A valid URL for the MP4 file. File size must not exceed 1MB'),
                    ),
                    mpeg4_width: v.optional(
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
                    parse_mode: v.optional(
                      v.pipe(
                        v.string(),
                        v.description(
                          '*Optional*. Mode for parsing entities in the caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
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
                                        text: v.pipe(
                                          v.string(),
                                          v.description('Label text on the button'),
                                        ),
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
                          externalDocs: {
                            url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                          },
                        }),
                      ),
                    ),
                    thumb_mime_type: v.pipe(
                      v.optional(
                        v.picklist(['image/jpeg', 'image/gif', 'video/mp4']),
                        'image/jpeg',
                      ),
                      v.description(
                        '*Optional*. MIME type of the thumbnail, must be one of “image/jpeg”, “image/gif”, or “video/mp4”. Defaults to “image/jpeg”',
                      ),
                    ),
                    thumb_url: v.pipe(
                      v.string(),
                      v.description(
                        'URL of the static (JPEG or GIF) or animated (MPEG4) thumbnail for the result',
                      ),
                    ),
                    title: v.optional(
                      v.pipe(v.string(), v.description('*Optional*. Title for the result')),
                    ),
                    type: v.pipe(
                      v.string(),
                      v.description('Type of the result, must be *mpeg4\\_gif*'),
                    ),
                  }),
                  v.description(
                    'Represents a link to a video animation (H.264/MPEG-4 AVC video without sound). By default, this animated MPEG-4 file will be sent by the user with optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the animation.',
                  ),
                  v.metadata({
                    externalDocs: {
                      url: 'https://core.telegram.org/bots/api/#inlinequeryresultmpeg4gif',
                    },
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
                    description: v.optional(
                      v.pipe(
                        v.string(),
                        v.description('*Optional*. Short description of the result'),
                      ),
                    ),
                    id: v.pipe(
                      v.string(),
                      v.description('Unique identifier for this result, 1-64 bytes'),
                    ),
                    input_message_content: v.optional(
                      v.pipe(
                        v.union([
                          v.pipe(
                            v.object({
                              disable_web_page_preview: v.optional(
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
                                    '*Optional*. Disables link previews for links in the sent message',
                                  ),
                                ),
                              ),
                              entities: v.optional(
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
                                            v.description(
                                              'Length of the entity in UTF-16 code units',
                                            ),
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
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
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
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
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
                                                  v.description(
                                                    'Unique identifier for this user or bot',
                                                  ),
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
                                                    v.description(
                                                      "*Optional*. User's or bot's last name",
                                                    ),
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
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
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
                                                    v.description(
                                                      "*Optional*. User's or bot's username",
                                                    ),
                                                  ),
                                                ),
                                              }),
                                              v.description(
                                                'This object represents a Telegram user or bot.',
                                              ),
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
                                    '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                                  ),
                                ),
                              ),
                              message_text: v.pipe(
                                v.string(),
                                v.description('Text of the message to be sent, 1-4096 characters'),
                              ),
                              parse_mode: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                                  ),
                                ),
                              ),
                            }),
                            v.description(
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                              },
                            }),
                          ),
                          v.pipe(
                            v.object({
                              heading: v.optional(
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
                                    '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                                  ),
                                ),
                              ),
                              horizontal_accuracy: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                    v.metadata({ type: 'number' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.finite(),
                                  ),
                                  v.description(
                                    '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                                  ),
                                ),
                              ),
                              latitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Latitude of the location in degrees'),
                              ),
                              live_period: v.optional(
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
                                    '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                                  ),
                                ),
                              ),
                              longitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Longitude of the location in degrees'),
                              ),
                              proximity_alert_radius: v.optional(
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
                                    '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                                  ),
                                ),
                              ),
                            }),
                            v.description(
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                              },
                            }),
                          ),
                          v.pipe(
                            v.object({
                              address: v.pipe(v.string(), v.description('Address of the venue')),
                              foursquare_id: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Foursquare identifier of the venue, if known',
                                  ),
                                ),
                              ),
                              foursquare_type: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                                  ),
                                ),
                              ),
                              google_place_id: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Google Places identifier of the venue',
                                  ),
                                ),
                              ),
                              google_place_type: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                                  ),
                                ),
                              ),
                              latitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Latitude of the venue in degrees'),
                              ),
                              longitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Longitude of the venue in degrees'),
                              ),
                              title: v.pipe(v.string(), v.description('Name of the venue')),
                            }),
                            v.description(
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                              },
                            }),
                          ),
                          InputContactMessageContentSchema,
                        ]),
                        v.description(
                          'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                        ),
                        v.metadata({
                          externalDocs: {
                            url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                          },
                        }),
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
                    photo_height: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        v.description('*Optional*. Height of the photo'),
                      ),
                    ),
                    photo_url: v.pipe(
                      v.string(),
                      v.description(
                        'A valid URL of the photo. Photo must be in **jpeg** format. Photo size must not exceed 5MB',
                      ),
                    ),
                    photo_width: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        v.description('*Optional*. Width of the photo'),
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
                                        text: v.pipe(
                                          v.string(),
                                          v.description('Label text on the button'),
                                        ),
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
                          externalDocs: {
                            url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                          },
                        }),
                      ),
                    ),
                    thumb_url: v.pipe(
                      v.string(),
                      v.description('URL of the thumbnail for the photo'),
                    ),
                    title: v.optional(
                      v.pipe(v.string(), v.description('*Optional*. Title for the result')),
                    ),
                    type: v.pipe(v.string(), v.description('Type of the result, must be *photo*')),
                  }),
                  v.description(
                    'Represents a link to a photo. By default, this photo will be sent by the user with optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the photo.',
                  ),
                  v.metadata({
                    externalDocs: {
                      url: 'https://core.telegram.org/bots/api/#inlinequeryresultphoto',
                    },
                  }),
                ),
                v.pipe(
                  v.object({
                    address: v.pipe(v.string(), v.description('Address of the venue')),
                    foursquare_id: v.optional(
                      v.pipe(
                        v.string(),
                        v.description('*Optional*. Foursquare identifier of the venue if known'),
                      ),
                    ),
                    foursquare_type: v.optional(
                      v.pipe(
                        v.string(),
                        v.description(
                          '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                        ),
                      ),
                    ),
                    google_place_id: v.optional(
                      v.pipe(
                        v.string(),
                        v.description('*Optional*. Google Places identifier of the venue'),
                      ),
                    ),
                    google_place_type: v.optional(
                      v.pipe(
                        v.string(),
                        v.description(
                          '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                        ),
                      ),
                    ),
                    id: v.pipe(
                      v.string(),
                      v.description('Unique identifier for this result, 1-64 Bytes'),
                    ),
                    input_message_content: v.optional(
                      v.pipe(
                        v.union([
                          v.pipe(
                            v.object({
                              disable_web_page_preview: v.optional(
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
                                    '*Optional*. Disables link previews for links in the sent message',
                                  ),
                                ),
                              ),
                              entities: v.optional(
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
                                            v.description(
                                              'Length of the entity in UTF-16 code units',
                                            ),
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
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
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
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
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
                                                  v.description(
                                                    'Unique identifier for this user or bot',
                                                  ),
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
                                                    v.description(
                                                      "*Optional*. User's or bot's last name",
                                                    ),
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
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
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
                                                    v.description(
                                                      "*Optional*. User's or bot's username",
                                                    ),
                                                  ),
                                                ),
                                              }),
                                              v.description(
                                                'This object represents a Telegram user or bot.',
                                              ),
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
                                    '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                                  ),
                                ),
                              ),
                              message_text: v.pipe(
                                v.string(),
                                v.description('Text of the message to be sent, 1-4096 characters'),
                              ),
                              parse_mode: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                                  ),
                                ),
                              ),
                            }),
                            v.description(
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                              },
                            }),
                          ),
                          v.pipe(
                            v.object({
                              heading: v.optional(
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
                                    '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                                  ),
                                ),
                              ),
                              horizontal_accuracy: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                    v.metadata({ type: 'number' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.finite(),
                                  ),
                                  v.description(
                                    '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                                  ),
                                ),
                              ),
                              latitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Latitude of the location in degrees'),
                              ),
                              live_period: v.optional(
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
                                    '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                                  ),
                                ),
                              ),
                              longitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Longitude of the location in degrees'),
                              ),
                              proximity_alert_radius: v.optional(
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
                                    '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                                  ),
                                ),
                              ),
                            }),
                            v.description(
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                              },
                            }),
                          ),
                          v.pipe(
                            v.object({
                              address: v.pipe(v.string(), v.description('Address of the venue')),
                              foursquare_id: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Foursquare identifier of the venue, if known',
                                  ),
                                ),
                              ),
                              foursquare_type: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                                  ),
                                ),
                              ),
                              google_place_id: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Google Places identifier of the venue',
                                  ),
                                ),
                              ),
                              google_place_type: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                                  ),
                                ),
                              ),
                              latitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Latitude of the venue in degrees'),
                              ),
                              longitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Longitude of the venue in degrees'),
                              ),
                              title: v.pipe(v.string(), v.description('Name of the venue')),
                            }),
                            v.description(
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                              },
                            }),
                          ),
                          InputContactMessageContentSchema,
                        ]),
                        v.description(
                          'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                        ),
                        v.metadata({
                          externalDocs: {
                            url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                          },
                        }),
                      ),
                    ),
                    latitude: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      v.description('Latitude of the venue location in degrees'),
                    ),
                    longitude: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      v.description('Longitude of the venue location in degrees'),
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
                                        text: v.pipe(
                                          v.string(),
                                          v.description('Label text on the button'),
                                        ),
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
                          externalDocs: {
                            url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                          },
                        }),
                      ),
                    ),
                    thumb_height: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        v.description('*Optional*. Thumbnail height'),
                      ),
                    ),
                    thumb_url: v.optional(
                      v.pipe(
                        v.string(),
                        v.description('*Optional*. Url of the thumbnail for the result'),
                      ),
                    ),
                    thumb_width: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        v.description('*Optional*. Thumbnail width'),
                      ),
                    ),
                    title: v.pipe(v.string(), v.description('Title of the venue')),
                    type: v.pipe(v.string(), v.description('Type of the result, must be *venue*')),
                  }),
                  v.description(
                    'Represents a venue. By default, the venue will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the venue.',
                  ),
                  v.metadata({
                    externalDocs: {
                      url: 'https://core.telegram.org/bots/api/#inlinequeryresultvenue',
                    },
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
                    description: v.optional(
                      v.pipe(
                        v.string(),
                        v.description('*Optional*. Short description of the result'),
                      ),
                    ),
                    id: v.pipe(
                      v.string(),
                      v.description('Unique identifier for this result, 1-64 bytes'),
                    ),
                    input_message_content: v.optional(
                      v.pipe(
                        v.union([
                          v.pipe(
                            v.object({
                              disable_web_page_preview: v.optional(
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
                                    '*Optional*. Disables link previews for links in the sent message',
                                  ),
                                ),
                              ),
                              entities: v.optional(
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
                                            v.description(
                                              'Length of the entity in UTF-16 code units',
                                            ),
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
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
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
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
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
                                                  v.description(
                                                    'Unique identifier for this user or bot',
                                                  ),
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
                                                    v.description(
                                                      "*Optional*. User's or bot's last name",
                                                    ),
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
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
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
                                                    v.description(
                                                      "*Optional*. User's or bot's username",
                                                    ),
                                                  ),
                                                ),
                                              }),
                                              v.description(
                                                'This object represents a Telegram user or bot.',
                                              ),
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
                                    '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                                  ),
                                ),
                              ),
                              message_text: v.pipe(
                                v.string(),
                                v.description('Text of the message to be sent, 1-4096 characters'),
                              ),
                              parse_mode: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                                  ),
                                ),
                              ),
                            }),
                            v.description(
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                              },
                            }),
                          ),
                          v.pipe(
                            v.object({
                              heading: v.optional(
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
                                    '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                                  ),
                                ),
                              ),
                              horizontal_accuracy: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                    v.metadata({ type: 'number' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.finite(),
                                  ),
                                  v.description(
                                    '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                                  ),
                                ),
                              ),
                              latitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Latitude of the location in degrees'),
                              ),
                              live_period: v.optional(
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
                                    '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                                  ),
                                ),
                              ),
                              longitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Longitude of the location in degrees'),
                              ),
                              proximity_alert_radius: v.optional(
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
                                    '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                                  ),
                                ),
                              ),
                            }),
                            v.description(
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                              },
                            }),
                          ),
                          v.pipe(
                            v.object({
                              address: v.pipe(v.string(), v.description('Address of the venue')),
                              foursquare_id: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Foursquare identifier of the venue, if known',
                                  ),
                                ),
                              ),
                              foursquare_type: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                                  ),
                                ),
                              ),
                              google_place_id: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Google Places identifier of the venue',
                                  ),
                                ),
                              ),
                              google_place_type: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                                  ),
                                ),
                              ),
                              latitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Latitude of the venue in degrees'),
                              ),
                              longitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Longitude of the venue in degrees'),
                              ),
                              title: v.pipe(v.string(), v.description('Name of the venue')),
                            }),
                            v.description(
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                              },
                            }),
                          ),
                          InputContactMessageContentSchema,
                        ]),
                        v.description(
                          'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                        ),
                        v.metadata({
                          externalDocs: {
                            url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                          },
                        }),
                      ),
                    ),
                    mime_type: v.pipe(
                      v.string(),
                      v.description(
                        'Mime type of the content of video url, “text/html” or “video/mp4”',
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
                                        text: v.pipe(
                                          v.string(),
                                          v.description('Label text on the button'),
                                        ),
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
                          externalDocs: {
                            url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                          },
                        }),
                      ),
                    ),
                    thumb_url: v.pipe(
                      v.string(),
                      v.description('URL of the thumbnail (jpeg only) for the video'),
                    ),
                    title: v.pipe(v.string(), v.description('Title for the result')),
                    type: v.pipe(v.string(), v.description('Type of the result, must be *video*')),
                    video_duration: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        v.description('*Optional*. Video duration in seconds'),
                      ),
                    ),
                    video_height: v.optional(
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
                    video_url: v.pipe(
                      v.string(),
                      v.description('A valid URL for the embedded video player or video file'),
                    ),
                    video_width: v.optional(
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
                  v.description(
                    'Represents a link to a page containing an embedded video player or a video file. By default, this video file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the video.\n\nIf an InlineQueryResultVideo message contains an embedded video (e.g., YouTube), you **must** replace its content using *input\\_message\\_content*.',
                  ),
                  v.metadata({
                    externalDocs: {
                      url: 'https://core.telegram.org/bots/api/#inlinequeryresultvideo',
                    },
                  }),
                ),
                v.pipe(
                  v.object({
                    caption: v.optional(
                      v.pipe(
                        v.string(),
                        v.description(
                          '*Optional*. Caption, 0-1024 characters after entities parsing',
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
                    id: v.pipe(
                      v.string(),
                      v.description('Unique identifier for this result, 1-64 bytes'),
                    ),
                    input_message_content: v.optional(
                      v.pipe(
                        v.union([
                          v.pipe(
                            v.object({
                              disable_web_page_preview: v.optional(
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
                                    '*Optional*. Disables link previews for links in the sent message',
                                  ),
                                ),
                              ),
                              entities: v.optional(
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
                                            v.description(
                                              'Length of the entity in UTF-16 code units',
                                            ),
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
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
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
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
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
                                                  v.description(
                                                    'Unique identifier for this user or bot',
                                                  ),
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
                                                    v.description(
                                                      "*Optional*. User's or bot's last name",
                                                    ),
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
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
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
                                                    v.description(
                                                      "*Optional*. User's or bot's username",
                                                    ),
                                                  ),
                                                ),
                                              }),
                                              v.description(
                                                'This object represents a Telegram user or bot.',
                                              ),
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
                                    '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                                  ),
                                ),
                              ),
                              message_text: v.pipe(
                                v.string(),
                                v.description('Text of the message to be sent, 1-4096 characters'),
                              ),
                              parse_mode: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                                  ),
                                ),
                              ),
                            }),
                            v.description(
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                              },
                            }),
                          ),
                          v.pipe(
                            v.object({
                              heading: v.optional(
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
                                    '*Optional*. For live locations, a direction in which the user is moving, in degrees. Must be between 1 and 360 if specified.',
                                  ),
                                ),
                              ),
                              horizontal_accuracy: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                    v.metadata({ type: 'number' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.finite(),
                                  ),
                                  v.description(
                                    '*Optional*. The radius of uncertainty for the location, measured in meters; 0-1500',
                                  ),
                                ),
                              ),
                              latitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Latitude of the location in degrees'),
                              ),
                              live_period: v.optional(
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
                                    '*Optional*. Period in seconds for which the location can be updated, should be between 60 and 86400.',
                                  ),
                                ),
                              ),
                              longitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Longitude of the location in degrees'),
                              ),
                              proximity_alert_radius: v.optional(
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
                                    '*Optional*. For live locations, a maximum distance for proximity alerts about approaching another chat member, in meters. Must be between 1 and 100000 if specified.',
                                  ),
                                ),
                              ),
                            }),
                            v.description(
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                              },
                            }),
                          ),
                          v.pipe(
                            v.object({
                              address: v.pipe(v.string(), v.description('Address of the venue')),
                              foursquare_id: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Foursquare identifier of the venue, if known',
                                  ),
                                ),
                              ),
                              foursquare_type: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                                  ),
                                ),
                              ),
                              google_place_id: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Google Places identifier of the venue',
                                  ),
                                ),
                              ),
                              google_place_type: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                                  ),
                                ),
                              ),
                              latitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Latitude of the venue in degrees'),
                              ),
                              longitude: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                  v.metadata({ type: 'number' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.finite(),
                                ),
                                v.description('Longitude of the venue in degrees'),
                              ),
                              title: v.pipe(v.string(), v.description('Name of the venue')),
                            }),
                            v.description(
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                            ),
                            v.metadata({
                              externalDocs: {
                                url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                              },
                            }),
                          ),
                          InputContactMessageContentSchema,
                        ]),
                        v.description(
                          'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                        ),
                        v.metadata({
                          externalDocs: {
                            url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                          },
                        }),
                      ),
                    ),
                    parse_mode: v.optional(
                      v.pipe(
                        v.string(),
                        v.description(
                          '*Optional*. Mode for parsing entities in the voice message caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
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
                                        text: v.pipe(
                                          v.string(),
                                          v.description('Label text on the button'),
                                        ),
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
                          externalDocs: {
                            url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                          },
                        }),
                      ),
                    ),
                    title: v.pipe(v.string(), v.description('Recording title')),
                    type: v.pipe(v.string(), v.description('Type of the result, must be *voice*')),
                    voice_duration: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        v.description('*Optional*. Recording duration in seconds'),
                      ),
                    ),
                    voice_url: v.pipe(
                      v.string(),
                      v.description('A valid URL for the voice recording'),
                    ),
                  }),
                  v.description(
                    'Represents a link to a voice recording in an .OGG container encoded with OPUS. By default, this voice recording will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the the voice message.',
                  ),
                  v.metadata({
                    externalDocs: {
                      url: 'https://core.telegram.org/bots/api/#inlinequeryresultvoice',
                    },
                  }),
                ),
              ]),
              v.description(
                'This object represents one result of an inline query. Telegram clients currently support results of the following 20 types:',
              ),
              v.metadata({
                externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresult' },
              }),
            ),
          ),
        ),
        v.description('A JSON-serialized array of results for the inline query'),
      ),
      switch_pm_parameter: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "[Deep-linking](/bots#deep-linking) parameter for the /start message sent to the bot when user presses the switch button. 1-64 characters, only `A-Z`, `a-z`, `0-9`, `_` and `-` are allowed.  \n\n*Example:* An inline bot that sends YouTube videos can ask the user to connect the bot to their YouTube account to adapt search results accordingly. To do this, it displays a 'Connect your YouTube account' button above the results, or even before showing any. The user presses the button, switches to a private chat with the bot and, in doing so, passes a start parameter that instructs the bot to return an oauth link. Once done, the bot can offer a [*switch\\_inline*](https://core.telegram.org/bots/api/#inlinekeyboardmarkup) button so that the user can easily return to the chat where they wanted to use the bot's inline capabilities.",
          ),
        ),
      ),
      switch_pm_text: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'If passed, clients will display a button with specified text that switches the user to a private chat with the bot and sends the bot a start message with the parameter *switch\\_pm\\_parameter*',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CallbackGameSchema,
  ErrorSchema,
  InlineQueryResultSchema,
  InputContactMessageContentSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              toStandardSchemaV1(
                Type.Object({
                  ok: Type.Optional(Type.Boolean({ default: true })),
                  result: Type.Optional(Type.Boolean({ default: true })),
                }),
              ),
            ),
          },
        },
        description: '',
      },
      default: {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        description: '',
      },
    },
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        cache_time: Type.Optional(
          Type.Integer({
            description:
              'The maximum amount of time in seconds that the result of the inline query may be cached on the server. Defaults to 300.',
            default: 300,
          }),
        ),
        inline_query_id: Type.String({ description: 'Unique identifier for the answered query' }),
        is_personal: Type.Optional(
          Type.Boolean({
            description:
              'Pass *True*, if results may be cached on the server side only for the user that sent the query. By default, results may be returned to any user who sends the same query',
          }),
        ),
        next_offset: Type.Optional(
          Type.String({
            description:
              "Pass the offset that a client should send in the next query with the same text to receive more results. Pass an empty string if there are no more results or if you don't support pagination. Offset length can't exceed 64 bytes.",
          }),
        ),
        results: Type.Array(InlineQueryResultSchema, {
          description: 'A JSON-serialized array of results for the inline query',
        }),
        switch_pm_parameter: Type.Optional(
          Type.String({
            description:
              "[Deep-linking](/bots#deep-linking) parameter for the /start message sent to the bot when user presses the switch button. 1-64 characters, only `A-Z`, `a-z`, `0-9`, `_` and `-` are allowed.  \n\n*Example:* An inline bot that sends YouTube videos can ask the user to connect the bot to their YouTube account to adapt search results accordingly. To do this, it displays a 'Connect your YouTube account' button above the results, or even before showing any. The user presses the button, switches to a private chat with the bot and, in doing so, passes a start parameter that instructs the bot to return an oauth link. Once done, the bot can offer a [*switch\\_inline*](https://core.telegram.org/bots/api/#inlinekeyboardmarkup) button so that the user can easily return to the chat where they wanted to use the bot's inline capabilities.",
          }),
        ),
        switch_pm_text: Type.Optional(
          Type.String({
            description:
              'If passed, clients will display a button with specified text that switches the user to a private chat with the bot and sends the bot a start message with the parameter *switch\\_pm\\_parameter*',
          }),
        ),
      }),
    ),
  ),
  validator(
    'form',
    toStandardSchemaV1(
      Type.Object({
        cache_time: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '300' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        inline_query_id: Type.String({ description: 'Unique identifier for the answered query' }),
        is_personal: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        next_offset: Type.Optional(
          Type.String({
            description:
              "Pass the offset that a client should send in the next query with the same text to receive more results. Pass an empty string if there are no more results or if you don't support pagination. Offset length can't exceed 64 bytes.",
          }),
        ),
        results: Type.Array(
          Type.Union(
            [
              Type.Object(
                {
                  audio_file_id: Type.String({
                    description: 'A valid file identifier for the audio file',
                  }),
                  caption: Type.Optional(
                    Type.String({
                      description: '*Optional*. Caption, 0-1024 characters after entities parsing',
                    }),
                  ),
                  caption_entities: Type.Optional(
                    Type.Array(
                      Type.Object(
                        {
                          language: Type.Optional(
                            Type.String({
                              description:
                                '*Optional*. For “pre” only, the programming language of the entity text',
                            }),
                          ),
                          length: Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          offset: Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          type: Type.Union(
                            [
                              Type.Literal('mention'),
                              Type.Literal('hashtag'),
                              Type.Literal('cashtag'),
                              Type.Literal('bot_command'),
                              Type.Literal('url'),
                              Type.Literal('email'),
                              Type.Literal('phone_number'),
                              Type.Literal('bold'),
                              Type.Literal('italic'),
                              Type.Literal('underline'),
                              Type.Literal('strikethrough'),
                              Type.Literal('code'),
                              Type.Literal('pre'),
                              Type.Literal('text_link'),
                              Type.Literal('text_mention'),
                            ],
                            {
                              description:
                                'Type of the entity. Can be “mention” (`@username`), “hashtag” (`#hashtag`), “cashtag” (`$USD`), “bot\\_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone\\_number” (`+1-212-555-0123`), “bold” (**bold text**), “italic” (*italic text*), “underline” (underlined text), “strikethrough” (strikethrough text), “code” (monowidth string), “pre” (monowidth block), “text\\_link” (for clickable text URLs), “text\\_mention” (for users [without usernames](https://telegram.org/blog/edit#new-mentions))',
                            },
                          ),
                          url: Type.Optional(
                            Type.String({
                              description:
                                '*Optional*. For “text\\_link” only, url that will be opened after user taps on the text',
                            }),
                          ),
                          user: Type.Optional(
                            Type.Object(
                              {
                                can_join_groups: Type.Optional(
                                  Codec(
                                    Type.String({
                                      pattern:
                                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                    }),
                                  )
                                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                    .Encode((value) => (value ? 'true' : 'false')),
                                ),
                                can_read_all_group_messages: Type.Optional(
                                  Codec(
                                    Type.String({
                                      pattern:
                                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                    }),
                                  )
                                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                    .Encode((value) => (value ? 'true' : 'false')),
                                ),
                                first_name: Type.String({
                                  description: "User's or bot's first name",
                                }),
                                id: Codec(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                is_bot: Codec(
                                  Type.String({
                                    pattern:
                                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                  }),
                                )
                                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                  .Encode((value) => (value ? 'true' : 'false')),
                                language_code: Type.Optional(
                                  Type.String({
                                    description:
                                      "*Optional*. [IETF language tag](https://en.wikipedia.org/wiki/IETF_language_tag) of the user's language",
                                  }),
                                ),
                                last_name: Type.Optional(
                                  Type.String({
                                    description: "*Optional*. User's or bot's last name",
                                  }),
                                ),
                                supports_inline_queries: Type.Optional(
                                  Codec(
                                    Type.String({
                                      pattern:
                                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                    }),
                                  )
                                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                    .Encode((value) => (value ? 'true' : 'false')),
                                ),
                                username: Type.Optional(
                                  Type.String({
                                    description: "*Optional*. User's or bot's username",
                                  }),
                                ),
                              },
                              {
                                description: 'This object represents a Telegram user or bot.',
                                externalDocs: { url: 'https://core.telegram.org/bots/api/#user' },
                              },
                            ),
                          ),
                        },
                        {
                          description:
                            'This object represents one special entity in a text message. For example, hashtags, usernames, URLs, etc.',
                          externalDocs: {
                            url: 'https://core.telegram.org/bots/api/#messageentity',
                          },
                        },
                      ),
                      {
                        description:
                          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
                      },
                    ),
                  ),
                  id: Type.String({ description: 'Unique identifier for this result, 1-64 bytes' }),
                  input_message_content: Type.Optional(
                    Type.Union(
                      [
                        Type.Object(
                          {
                            disable_web_page_preview: Type.Optional(
                              Codec(
                                Type.String({
                                  pattern:
                                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                }),
                              )
                                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                .Encode((value) => (value ? 'true' : 'false')),
                            ),
                            entities: Type.Optional(
                              Type.Array(
                                Type.Object(
                                  {
                                    language: Type.Optional(
                                      Type.String({
                                        description:
                                          '*Optional*. For “pre” only, the programming language of the entity text',
                                      }),
                                    ),
                                    length: Codec(
                                      Type.Refine(
                                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                        (value) => Number.isSafeInteger(Number(value)),
                                        () => 'must be a safe integer',
                                      ),
                                    )
                                      .Decode((value) => Number(value))
                                      .Encode((value) => String(value)),
                                    offset: Codec(
                                      Type.Refine(
                                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                        (value) => Number.isSafeInteger(Number(value)),
                                        () => 'must be a safe integer',
                                      ),
                                    )
                                      .Decode((value) => Number(value))
                                      .Encode((value) => String(value)),
                                    type: Type.Union(
                                      [
                                        Type.Literal('mention'),
                                        Type.Literal('hashtag'),
                                        Type.Literal('cashtag'),
                                        Type.Literal('bot_command'),
                                        Type.Literal('url'),
                                        Type.Literal('email'),
                                        Type.Literal('phone_number'),
                                        Type.Literal('bold'),
                                        Type.Literal('italic'),
                                        Type.Literal('underline'),
                                        Type.Literal('strikethrough'),
                                        Type.Literal('code'),
                                        Type.Literal('pre'),
                                        Type.Literal('text_link'),
                                        Type.Literal('text_mention'),
                                      ],
                                      {
                                        description:
                                          'Type of the entity. Can be “mention” (`@username`), “hashtag” (`#hashtag`), “cashtag” (`$USD`), “bot\\_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone\\_number” (`+1-212-555-0123`), “bold” (**bold text**), “italic” (*italic text*), “underline” (underlined text), “strikethrough” (strikethrough text), “code” (monowidth string), “pre” (monowidth block), “text\\_link” (for clickable text URLs), “text\\_mention” (for users [without usernames](https://telegram.org/blog/edit#new-mentions))',
                                      },
                                    ),
                                    url: Type.Optional(
                                      Type.String({
                                        description:
                                          '*Optional*. For “text\\_link” only, url that will be opened after user taps on the text',
                                      }),
                                    ),
                                    user: Type.Optional(
                                      Type.Object(
                                        {
                                          can_join_groups: Type.Optional(
                                            Codec(
                                              Type.String({
                                                pattern:
                                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                              }),
                                            )
                                              .Decode((value) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                              )
                                              .Encode((value) => (value ? 'true' : 'false')),
                                          ),
                                          can_read_all_group_messages: Type.Optional(
                                            Codec(
                                              Type.String({
                                                pattern:
                                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                              }),
                                            )
                                              .Decode((value) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                              )
                                              .Encode((value) => (value ? 'true' : 'false')),
                                          ),
                                          first_name: Type.String({
                                            description: "User's or bot's first name",
                                          }),
                                          id: Codec(
                                            Type.Refine(
                                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                              (value) => Number.isSafeInteger(Number(value)),
                                              () => 'must be a safe integer',
                                            ),
                                          )
                                            .Decode((value) => Number(value))
                                            .Encode((value) => String(value)),
                                          is_bot: Codec(
                                            Type.String({
                                              pattern:
                                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                            }),
                                          )
                                            .Decode((value) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                            )
                                            .Encode((value) => (value ? 'true' : 'false')),
                                          language_code: Type.Optional(
                                            Type.String({
                                              description:
                                                "*Optional*. [IETF language tag](https://en.wikipedia.org/wiki/IETF_language_tag) of the user's language",
                                            }),
                                          ),
                                          last_name: Type.Optional(
                                            Type.String({
                                              description: "*Optional*. User's or bot's last name",
                                            }),
                                          ),
                                          supports_inline_queries: Type.Optional(
                                            Codec(
                                              Type.String({
                                                pattern:
                                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                              }),
                                            )
                                              .Decode((value) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                              )
                                              .Encode((value) => (value ? 'true' : 'false')),
                                          ),
                                          username: Type.Optional(
                                            Type.String({
                                              description: "*Optional*. User's or bot's username",
                                            }),
                                          ),
                                        },
                                        {
                                          description:
                                            'This object represents a Telegram user or bot.',
                                          externalDocs: {
                                            url: 'https://core.telegram.org/bots/api/#user',
                                          },
                                        },
                                      ),
                                    ),
                                  },
                                  {
                                    description:
                                      'This object represents one special entity in a text message. For example, hashtags, usernames, URLs, etc.',
                                    externalDocs: {
                                      url: 'https://core.telegram.org/bots/api/#messageentity',
                                    },
                                  },
                                ),
                                {
                                  description:
                                    '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                                },
                              ),
                            ),
                            message_text: Type.String({
                              description: 'Text of the message to be sent, 1-4096 characters',
                            }),
                            parse_mode: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                              }),
                            ),
                          },
                          {
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                            },
                          },
                        ),
                        Type.Object(
                          {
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
                                  Type.String({
                                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                  }),
                                  (value) => Number.isFinite(Number(value)),
                                  () => 'must be a finite number',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                            ),
                            latitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            live_period: Type.Optional(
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
                            longitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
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
                          },
                          {
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                            },
                          },
                        ),
                        Type.Object(
                          {
                            address: Type.String({ description: 'Address of the venue' }),
                            foursquare_id: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Foursquare identifier of the venue, if known',
                              }),
                            ),
                            foursquare_type: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                              }),
                            ),
                            google_place_id: Type.Optional(
                              Type.String({
                                description: '*Optional*. Google Places identifier of the venue',
                              }),
                            ),
                            google_place_type: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                              }),
                            ),
                            latitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            longitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            title: Type.String({ description: 'Name of the venue' }),
                          },
                          {
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                            },
                          },
                        ),
                        InputContactMessageContentSchema,
                      ],
                      {
                        description:
                          'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                        },
                      },
                    ),
                  ),
                  parse_mode: Type.Optional(
                    Type.String({
                      description:
                        '*Optional*. Mode for parsing entities in the audio caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                    }),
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
                                          .Decode((value) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                          )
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
                                      externalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#loginurl',
                                      },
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
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                        },
                      },
                    ),
                  ),
                  type: Type.String({ description: 'Type of the result, must be *audio*' }),
                },
                {
                  description:
                    'Represents a link to an MP3 audio file stored on the Telegram servers. By default, this audio file will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the audio.',
                  externalDocs: {
                    url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedaudio',
                  },
                },
              ),
              Type.Object(
                {
                  caption: Type.Optional(
                    Type.String({
                      description:
                        '*Optional*. Caption of the document to be sent, 0-1024 characters after entities parsing',
                    }),
                  ),
                  caption_entities: Type.Optional(
                    Type.Array(
                      Type.Object(
                        {
                          language: Type.Optional(
                            Type.String({
                              description:
                                '*Optional*. For “pre” only, the programming language of the entity text',
                            }),
                          ),
                          length: Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          offset: Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          type: Type.Union(
                            [
                              Type.Literal('mention'),
                              Type.Literal('hashtag'),
                              Type.Literal('cashtag'),
                              Type.Literal('bot_command'),
                              Type.Literal('url'),
                              Type.Literal('email'),
                              Type.Literal('phone_number'),
                              Type.Literal('bold'),
                              Type.Literal('italic'),
                              Type.Literal('underline'),
                              Type.Literal('strikethrough'),
                              Type.Literal('code'),
                              Type.Literal('pre'),
                              Type.Literal('text_link'),
                              Type.Literal('text_mention'),
                            ],
                            {
                              description:
                                'Type of the entity. Can be “mention” (`@username`), “hashtag” (`#hashtag`), “cashtag” (`$USD`), “bot\\_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone\\_number” (`+1-212-555-0123`), “bold” (**bold text**), “italic” (*italic text*), “underline” (underlined text), “strikethrough” (strikethrough text), “code” (monowidth string), “pre” (monowidth block), “text\\_link” (for clickable text URLs), “text\\_mention” (for users [without usernames](https://telegram.org/blog/edit#new-mentions))',
                            },
                          ),
                          url: Type.Optional(
                            Type.String({
                              description:
                                '*Optional*. For “text\\_link” only, url that will be opened after user taps on the text',
                            }),
                          ),
                          user: Type.Optional(
                            Type.Object(
                              {
                                can_join_groups: Type.Optional(
                                  Codec(
                                    Type.String({
                                      pattern:
                                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                    }),
                                  )
                                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                    .Encode((value) => (value ? 'true' : 'false')),
                                ),
                                can_read_all_group_messages: Type.Optional(
                                  Codec(
                                    Type.String({
                                      pattern:
                                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                    }),
                                  )
                                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                    .Encode((value) => (value ? 'true' : 'false')),
                                ),
                                first_name: Type.String({
                                  description: "User's or bot's first name",
                                }),
                                id: Codec(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                is_bot: Codec(
                                  Type.String({
                                    pattern:
                                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                  }),
                                )
                                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                  .Encode((value) => (value ? 'true' : 'false')),
                                language_code: Type.Optional(
                                  Type.String({
                                    description:
                                      "*Optional*. [IETF language tag](https://en.wikipedia.org/wiki/IETF_language_tag) of the user's language",
                                  }),
                                ),
                                last_name: Type.Optional(
                                  Type.String({
                                    description: "*Optional*. User's or bot's last name",
                                  }),
                                ),
                                supports_inline_queries: Type.Optional(
                                  Codec(
                                    Type.String({
                                      pattern:
                                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                    }),
                                  )
                                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                    .Encode((value) => (value ? 'true' : 'false')),
                                ),
                                username: Type.Optional(
                                  Type.String({
                                    description: "*Optional*. User's or bot's username",
                                  }),
                                ),
                              },
                              {
                                description: 'This object represents a Telegram user or bot.',
                                externalDocs: { url: 'https://core.telegram.org/bots/api/#user' },
                              },
                            ),
                          ),
                        },
                        {
                          description:
                            'This object represents one special entity in a text message. For example, hashtags, usernames, URLs, etc.',
                          externalDocs: {
                            url: 'https://core.telegram.org/bots/api/#messageentity',
                          },
                        },
                      ),
                      {
                        description:
                          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
                      },
                    ),
                  ),
                  description: Type.Optional(
                    Type.String({ description: '*Optional*. Short description of the result' }),
                  ),
                  document_file_id: Type.String({
                    description: 'A valid file identifier for the file',
                  }),
                  id: Type.String({ description: 'Unique identifier for this result, 1-64 bytes' }),
                  input_message_content: Type.Optional(
                    Type.Union(
                      [
                        Type.Object(
                          {
                            disable_web_page_preview: Type.Optional(
                              Codec(
                                Type.String({
                                  pattern:
                                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                }),
                              )
                                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                .Encode((value) => (value ? 'true' : 'false')),
                            ),
                            entities: Type.Optional(
                              Type.Array(
                                Type.Object(
                                  {
                                    language: Type.Optional(
                                      Type.String({
                                        description:
                                          '*Optional*. For “pre” only, the programming language of the entity text',
                                      }),
                                    ),
                                    length: Codec(
                                      Type.Refine(
                                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                        (value) => Number.isSafeInteger(Number(value)),
                                        () => 'must be a safe integer',
                                      ),
                                    )
                                      .Decode((value) => Number(value))
                                      .Encode((value) => String(value)),
                                    offset: Codec(
                                      Type.Refine(
                                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                        (value) => Number.isSafeInteger(Number(value)),
                                        () => 'must be a safe integer',
                                      ),
                                    )
                                      .Decode((value) => Number(value))
                                      .Encode((value) => String(value)),
                                    type: Type.Union(
                                      [
                                        Type.Literal('mention'),
                                        Type.Literal('hashtag'),
                                        Type.Literal('cashtag'),
                                        Type.Literal('bot_command'),
                                        Type.Literal('url'),
                                        Type.Literal('email'),
                                        Type.Literal('phone_number'),
                                        Type.Literal('bold'),
                                        Type.Literal('italic'),
                                        Type.Literal('underline'),
                                        Type.Literal('strikethrough'),
                                        Type.Literal('code'),
                                        Type.Literal('pre'),
                                        Type.Literal('text_link'),
                                        Type.Literal('text_mention'),
                                      ],
                                      {
                                        description:
                                          'Type of the entity. Can be “mention” (`@username`), “hashtag” (`#hashtag`), “cashtag” (`$USD`), “bot\\_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone\\_number” (`+1-212-555-0123`), “bold” (**bold text**), “italic” (*italic text*), “underline” (underlined text), “strikethrough” (strikethrough text), “code” (monowidth string), “pre” (monowidth block), “text\\_link” (for clickable text URLs), “text\\_mention” (for users [without usernames](https://telegram.org/blog/edit#new-mentions))',
                                      },
                                    ),
                                    url: Type.Optional(
                                      Type.String({
                                        description:
                                          '*Optional*. For “text\\_link” only, url that will be opened after user taps on the text',
                                      }),
                                    ),
                                    user: Type.Optional(
                                      Type.Object(
                                        {
                                          can_join_groups: Type.Optional(
                                            Codec(
                                              Type.String({
                                                pattern:
                                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                              }),
                                            )
                                              .Decode((value) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                              )
                                              .Encode((value) => (value ? 'true' : 'false')),
                                          ),
                                          can_read_all_group_messages: Type.Optional(
                                            Codec(
                                              Type.String({
                                                pattern:
                                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                              }),
                                            )
                                              .Decode((value) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                              )
                                              .Encode((value) => (value ? 'true' : 'false')),
                                          ),
                                          first_name: Type.String({
                                            description: "User's or bot's first name",
                                          }),
                                          id: Codec(
                                            Type.Refine(
                                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                              (value) => Number.isSafeInteger(Number(value)),
                                              () => 'must be a safe integer',
                                            ),
                                          )
                                            .Decode((value) => Number(value))
                                            .Encode((value) => String(value)),
                                          is_bot: Codec(
                                            Type.String({
                                              pattern:
                                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                            }),
                                          )
                                            .Decode((value) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                            )
                                            .Encode((value) => (value ? 'true' : 'false')),
                                          language_code: Type.Optional(
                                            Type.String({
                                              description:
                                                "*Optional*. [IETF language tag](https://en.wikipedia.org/wiki/IETF_language_tag) of the user's language",
                                            }),
                                          ),
                                          last_name: Type.Optional(
                                            Type.String({
                                              description: "*Optional*. User's or bot's last name",
                                            }),
                                          ),
                                          supports_inline_queries: Type.Optional(
                                            Codec(
                                              Type.String({
                                                pattern:
                                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                              }),
                                            )
                                              .Decode((value) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                              )
                                              .Encode((value) => (value ? 'true' : 'false')),
                                          ),
                                          username: Type.Optional(
                                            Type.String({
                                              description: "*Optional*. User's or bot's username",
                                            }),
                                          ),
                                        },
                                        {
                                          description:
                                            'This object represents a Telegram user or bot.',
                                          externalDocs: {
                                            url: 'https://core.telegram.org/bots/api/#user',
                                          },
                                        },
                                      ),
                                    ),
                                  },
                                  {
                                    description:
                                      'This object represents one special entity in a text message. For example, hashtags, usernames, URLs, etc.',
                                    externalDocs: {
                                      url: 'https://core.telegram.org/bots/api/#messageentity',
                                    },
                                  },
                                ),
                                {
                                  description:
                                    '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                                },
                              ),
                            ),
                            message_text: Type.String({
                              description: 'Text of the message to be sent, 1-4096 characters',
                            }),
                            parse_mode: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                              }),
                            ),
                          },
                          {
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                            },
                          },
                        ),
                        Type.Object(
                          {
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
                                  Type.String({
                                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                  }),
                                  (value) => Number.isFinite(Number(value)),
                                  () => 'must be a finite number',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                            ),
                            latitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            live_period: Type.Optional(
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
                            longitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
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
                          },
                          {
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                            },
                          },
                        ),
                        Type.Object(
                          {
                            address: Type.String({ description: 'Address of the venue' }),
                            foursquare_id: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Foursquare identifier of the venue, if known',
                              }),
                            ),
                            foursquare_type: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                              }),
                            ),
                            google_place_id: Type.Optional(
                              Type.String({
                                description: '*Optional*. Google Places identifier of the venue',
                              }),
                            ),
                            google_place_type: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                              }),
                            ),
                            latitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            longitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            title: Type.String({ description: 'Name of the venue' }),
                          },
                          {
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                            },
                          },
                        ),
                        InputContactMessageContentSchema,
                      ],
                      {
                        description:
                          'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                        },
                      },
                    ),
                  ),
                  parse_mode: Type.Optional(
                    Type.String({
                      description:
                        '*Optional*. Mode for parsing entities in the document caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                    }),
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
                                          .Decode((value) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                          )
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
                                      externalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#loginurl',
                                      },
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
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                        },
                      },
                    ),
                  ),
                  title: Type.String({ description: 'Title for the result' }),
                  type: Type.String({ description: 'Type of the result, must be *document*' }),
                },
                {
                  description:
                    'Represents a link to a file stored on the Telegram servers. By default, this file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the file.',
                  externalDocs: {
                    url: 'https://core.telegram.org/bots/api/#inlinequeryresultcacheddocument',
                  },
                },
              ),
              Type.Object(
                {
                  caption: Type.Optional(
                    Type.String({
                      description:
                        '*Optional*. Caption of the GIF file to be sent, 0-1024 characters after entities parsing',
                    }),
                  ),
                  caption_entities: Type.Optional(
                    Type.Array(
                      Type.Object(
                        {
                          language: Type.Optional(
                            Type.String({
                              description:
                                '*Optional*. For “pre” only, the programming language of the entity text',
                            }),
                          ),
                          length: Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          offset: Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          type: Type.Union(
                            [
                              Type.Literal('mention'),
                              Type.Literal('hashtag'),
                              Type.Literal('cashtag'),
                              Type.Literal('bot_command'),
                              Type.Literal('url'),
                              Type.Literal('email'),
                              Type.Literal('phone_number'),
                              Type.Literal('bold'),
                              Type.Literal('italic'),
                              Type.Literal('underline'),
                              Type.Literal('strikethrough'),
                              Type.Literal('code'),
                              Type.Literal('pre'),
                              Type.Literal('text_link'),
                              Type.Literal('text_mention'),
                            ],
                            {
                              description:
                                'Type of the entity. Can be “mention” (`@username`), “hashtag” (`#hashtag`), “cashtag” (`$USD`), “bot\\_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone\\_number” (`+1-212-555-0123`), “bold” (**bold text**), “italic” (*italic text*), “underline” (underlined text), “strikethrough” (strikethrough text), “code” (monowidth string), “pre” (monowidth block), “text\\_link” (for clickable text URLs), “text\\_mention” (for users [without usernames](https://telegram.org/blog/edit#new-mentions))',
                            },
                          ),
                          url: Type.Optional(
                            Type.String({
                              description:
                                '*Optional*. For “text\\_link” only, url that will be opened after user taps on the text',
                            }),
                          ),
                          user: Type.Optional(
                            Type.Object(
                              {
                                can_join_groups: Type.Optional(
                                  Codec(
                                    Type.String({
                                      pattern:
                                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                    }),
                                  )
                                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                    .Encode((value) => (value ? 'true' : 'false')),
                                ),
                                can_read_all_group_messages: Type.Optional(
                                  Codec(
                                    Type.String({
                                      pattern:
                                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                    }),
                                  )
                                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                    .Encode((value) => (value ? 'true' : 'false')),
                                ),
                                first_name: Type.String({
                                  description: "User's or bot's first name",
                                }),
                                id: Codec(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                is_bot: Codec(
                                  Type.String({
                                    pattern:
                                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                  }),
                                )
                                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                  .Encode((value) => (value ? 'true' : 'false')),
                                language_code: Type.Optional(
                                  Type.String({
                                    description:
                                      "*Optional*. [IETF language tag](https://en.wikipedia.org/wiki/IETF_language_tag) of the user's language",
                                  }),
                                ),
                                last_name: Type.Optional(
                                  Type.String({
                                    description: "*Optional*. User's or bot's last name",
                                  }),
                                ),
                                supports_inline_queries: Type.Optional(
                                  Codec(
                                    Type.String({
                                      pattern:
                                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                    }),
                                  )
                                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                    .Encode((value) => (value ? 'true' : 'false')),
                                ),
                                username: Type.Optional(
                                  Type.String({
                                    description: "*Optional*. User's or bot's username",
                                  }),
                                ),
                              },
                              {
                                description: 'This object represents a Telegram user or bot.',
                                externalDocs: { url: 'https://core.telegram.org/bots/api/#user' },
                              },
                            ),
                          ),
                        },
                        {
                          description:
                            'This object represents one special entity in a text message. For example, hashtags, usernames, URLs, etc.',
                          externalDocs: {
                            url: 'https://core.telegram.org/bots/api/#messageentity',
                          },
                        },
                      ),
                      {
                        description:
                          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
                      },
                    ),
                  ),
                  gif_file_id: Type.String({
                    description: 'A valid file identifier for the GIF file',
                  }),
                  id: Type.String({ description: 'Unique identifier for this result, 1-64 bytes' }),
                  input_message_content: Type.Optional(
                    Type.Union(
                      [
                        Type.Object(
                          {
                            disable_web_page_preview: Type.Optional(
                              Codec(
                                Type.String({
                                  pattern:
                                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                }),
                              )
                                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                .Encode((value) => (value ? 'true' : 'false')),
                            ),
                            entities: Type.Optional(
                              Type.Array(
                                Type.Object(
                                  {
                                    language: Type.Optional(
                                      Type.String({
                                        description:
                                          '*Optional*. For “pre” only, the programming language of the entity text',
                                      }),
                                    ),
                                    length: Codec(
                                      Type.Refine(
                                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                        (value) => Number.isSafeInteger(Number(value)),
                                        () => 'must be a safe integer',
                                      ),
                                    )
                                      .Decode((value) => Number(value))
                                      .Encode((value) => String(value)),
                                    offset: Codec(
                                      Type.Refine(
                                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                        (value) => Number.isSafeInteger(Number(value)),
                                        () => 'must be a safe integer',
                                      ),
                                    )
                                      .Decode((value) => Number(value))
                                      .Encode((value) => String(value)),
                                    type: Type.Union(
                                      [
                                        Type.Literal('mention'),
                                        Type.Literal('hashtag'),
                                        Type.Literal('cashtag'),
                                        Type.Literal('bot_command'),
                                        Type.Literal('url'),
                                        Type.Literal('email'),
                                        Type.Literal('phone_number'),
                                        Type.Literal('bold'),
                                        Type.Literal('italic'),
                                        Type.Literal('underline'),
                                        Type.Literal('strikethrough'),
                                        Type.Literal('code'),
                                        Type.Literal('pre'),
                                        Type.Literal('text_link'),
                                        Type.Literal('text_mention'),
                                      ],
                                      {
                                        description:
                                          'Type of the entity. Can be “mention” (`@username`), “hashtag” (`#hashtag`), “cashtag” (`$USD`), “bot\\_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone\\_number” (`+1-212-555-0123`), “bold” (**bold text**), “italic” (*italic text*), “underline” (underlined text), “strikethrough” (strikethrough text), “code” (monowidth string), “pre” (monowidth block), “text\\_link” (for clickable text URLs), “text\\_mention” (for users [without usernames](https://telegram.org/blog/edit#new-mentions))',
                                      },
                                    ),
                                    url: Type.Optional(
                                      Type.String({
                                        description:
                                          '*Optional*. For “text\\_link” only, url that will be opened after user taps on the text',
                                      }),
                                    ),
                                    user: Type.Optional(
                                      Type.Object(
                                        {
                                          can_join_groups: Type.Optional(
                                            Codec(
                                              Type.String({
                                                pattern:
                                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                              }),
                                            )
                                              .Decode((value) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                              )
                                              .Encode((value) => (value ? 'true' : 'false')),
                                          ),
                                          can_read_all_group_messages: Type.Optional(
                                            Codec(
                                              Type.String({
                                                pattern:
                                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                              }),
                                            )
                                              .Decode((value) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                              )
                                              .Encode((value) => (value ? 'true' : 'false')),
                                          ),
                                          first_name: Type.String({
                                            description: "User's or bot's first name",
                                          }),
                                          id: Codec(
                                            Type.Refine(
                                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                              (value) => Number.isSafeInteger(Number(value)),
                                              () => 'must be a safe integer',
                                            ),
                                          )
                                            .Decode((value) => Number(value))
                                            .Encode((value) => String(value)),
                                          is_bot: Codec(
                                            Type.String({
                                              pattern:
                                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                            }),
                                          )
                                            .Decode((value) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                            )
                                            .Encode((value) => (value ? 'true' : 'false')),
                                          language_code: Type.Optional(
                                            Type.String({
                                              description:
                                                "*Optional*. [IETF language tag](https://en.wikipedia.org/wiki/IETF_language_tag) of the user's language",
                                            }),
                                          ),
                                          last_name: Type.Optional(
                                            Type.String({
                                              description: "*Optional*. User's or bot's last name",
                                            }),
                                          ),
                                          supports_inline_queries: Type.Optional(
                                            Codec(
                                              Type.String({
                                                pattern:
                                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                              }),
                                            )
                                              .Decode((value) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                              )
                                              .Encode((value) => (value ? 'true' : 'false')),
                                          ),
                                          username: Type.Optional(
                                            Type.String({
                                              description: "*Optional*. User's or bot's username",
                                            }),
                                          ),
                                        },
                                        {
                                          description:
                                            'This object represents a Telegram user or bot.',
                                          externalDocs: {
                                            url: 'https://core.telegram.org/bots/api/#user',
                                          },
                                        },
                                      ),
                                    ),
                                  },
                                  {
                                    description:
                                      'This object represents one special entity in a text message. For example, hashtags, usernames, URLs, etc.',
                                    externalDocs: {
                                      url: 'https://core.telegram.org/bots/api/#messageentity',
                                    },
                                  },
                                ),
                                {
                                  description:
                                    '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                                },
                              ),
                            ),
                            message_text: Type.String({
                              description: 'Text of the message to be sent, 1-4096 characters',
                            }),
                            parse_mode: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                              }),
                            ),
                          },
                          {
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                            },
                          },
                        ),
                        Type.Object(
                          {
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
                                  Type.String({
                                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                  }),
                                  (value) => Number.isFinite(Number(value)),
                                  () => 'must be a finite number',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                            ),
                            latitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            live_period: Type.Optional(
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
                            longitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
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
                          },
                          {
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                            },
                          },
                        ),
                        Type.Object(
                          {
                            address: Type.String({ description: 'Address of the venue' }),
                            foursquare_id: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Foursquare identifier of the venue, if known',
                              }),
                            ),
                            foursquare_type: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                              }),
                            ),
                            google_place_id: Type.Optional(
                              Type.String({
                                description: '*Optional*. Google Places identifier of the venue',
                              }),
                            ),
                            google_place_type: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                              }),
                            ),
                            latitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            longitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            title: Type.String({ description: 'Name of the venue' }),
                          },
                          {
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                            },
                          },
                        ),
                        InputContactMessageContentSchema,
                      ],
                      {
                        description:
                          'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                        },
                      },
                    ),
                  ),
                  parse_mode: Type.Optional(
                    Type.String({
                      description:
                        '*Optional*. Mode for parsing entities in the caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                    }),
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
                                          .Decode((value) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                          )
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
                                      externalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#loginurl',
                                      },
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
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                        },
                      },
                    ),
                  ),
                  title: Type.Optional(
                    Type.String({ description: '*Optional*. Title for the result' }),
                  ),
                  type: Type.String({ description: 'Type of the result, must be *gif*' }),
                },
                {
                  description:
                    'Represents a link to an animated GIF file stored on the Telegram servers. By default, this animated GIF file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with specified content instead of the animation.',
                  externalDocs: {
                    url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedgif',
                  },
                },
              ),
              Type.Object(
                {
                  caption: Type.Optional(
                    Type.String({
                      description:
                        '*Optional*. Caption of the MPEG-4 file to be sent, 0-1024 characters after entities parsing',
                    }),
                  ),
                  caption_entities: Type.Optional(
                    Type.Array(
                      Type.Object(
                        {
                          language: Type.Optional(
                            Type.String({
                              description:
                                '*Optional*. For “pre” only, the programming language of the entity text',
                            }),
                          ),
                          length: Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          offset: Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          type: Type.Union(
                            [
                              Type.Literal('mention'),
                              Type.Literal('hashtag'),
                              Type.Literal('cashtag'),
                              Type.Literal('bot_command'),
                              Type.Literal('url'),
                              Type.Literal('email'),
                              Type.Literal('phone_number'),
                              Type.Literal('bold'),
                              Type.Literal('italic'),
                              Type.Literal('underline'),
                              Type.Literal('strikethrough'),
                              Type.Literal('code'),
                              Type.Literal('pre'),
                              Type.Literal('text_link'),
                              Type.Literal('text_mention'),
                            ],
                            {
                              description:
                                'Type of the entity. Can be “mention” (`@username`), “hashtag” (`#hashtag`), “cashtag” (`$USD`), “bot\\_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone\\_number” (`+1-212-555-0123`), “bold” (**bold text**), “italic” (*italic text*), “underline” (underlined text), “strikethrough” (strikethrough text), “code” (monowidth string), “pre” (monowidth block), “text\\_link” (for clickable text URLs), “text\\_mention” (for users [without usernames](https://telegram.org/blog/edit#new-mentions))',
                            },
                          ),
                          url: Type.Optional(
                            Type.String({
                              description:
                                '*Optional*. For “text\\_link” only, url that will be opened after user taps on the text',
                            }),
                          ),
                          user: Type.Optional(
                            Type.Object(
                              {
                                can_join_groups: Type.Optional(
                                  Codec(
                                    Type.String({
                                      pattern:
                                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                    }),
                                  )
                                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                    .Encode((value) => (value ? 'true' : 'false')),
                                ),
                                can_read_all_group_messages: Type.Optional(
                                  Codec(
                                    Type.String({
                                      pattern:
                                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                    }),
                                  )
                                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                    .Encode((value) => (value ? 'true' : 'false')),
                                ),
                                first_name: Type.String({
                                  description: "User's or bot's first name",
                                }),
                                id: Codec(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                is_bot: Codec(
                                  Type.String({
                                    pattern:
                                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                  }),
                                )
                                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                  .Encode((value) => (value ? 'true' : 'false')),
                                language_code: Type.Optional(
                                  Type.String({
                                    description:
                                      "*Optional*. [IETF language tag](https://en.wikipedia.org/wiki/IETF_language_tag) of the user's language",
                                  }),
                                ),
                                last_name: Type.Optional(
                                  Type.String({
                                    description: "*Optional*. User's or bot's last name",
                                  }),
                                ),
                                supports_inline_queries: Type.Optional(
                                  Codec(
                                    Type.String({
                                      pattern:
                                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                    }),
                                  )
                                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                    .Encode((value) => (value ? 'true' : 'false')),
                                ),
                                username: Type.Optional(
                                  Type.String({
                                    description: "*Optional*. User's or bot's username",
                                  }),
                                ),
                              },
                              {
                                description: 'This object represents a Telegram user or bot.',
                                externalDocs: { url: 'https://core.telegram.org/bots/api/#user' },
                              },
                            ),
                          ),
                        },
                        {
                          description:
                            'This object represents one special entity in a text message. For example, hashtags, usernames, URLs, etc.',
                          externalDocs: {
                            url: 'https://core.telegram.org/bots/api/#messageentity',
                          },
                        },
                      ),
                      {
                        description:
                          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
                      },
                    ),
                  ),
                  id: Type.String({ description: 'Unique identifier for this result, 1-64 bytes' }),
                  input_message_content: Type.Optional(
                    Type.Union(
                      [
                        Type.Object(
                          {
                            disable_web_page_preview: Type.Optional(
                              Codec(
                                Type.String({
                                  pattern:
                                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                }),
                              )
                                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                .Encode((value) => (value ? 'true' : 'false')),
                            ),
                            entities: Type.Optional(
                              Type.Array(
                                Type.Object(
                                  {
                                    language: Type.Optional(
                                      Type.String({
                                        description:
                                          '*Optional*. For “pre” only, the programming language of the entity text',
                                      }),
                                    ),
                                    length: Codec(
                                      Type.Refine(
                                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                        (value) => Number.isSafeInteger(Number(value)),
                                        () => 'must be a safe integer',
                                      ),
                                    )
                                      .Decode((value) => Number(value))
                                      .Encode((value) => String(value)),
                                    offset: Codec(
                                      Type.Refine(
                                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                        (value) => Number.isSafeInteger(Number(value)),
                                        () => 'must be a safe integer',
                                      ),
                                    )
                                      .Decode((value) => Number(value))
                                      .Encode((value) => String(value)),
                                    type: Type.Union(
                                      [
                                        Type.Literal('mention'),
                                        Type.Literal('hashtag'),
                                        Type.Literal('cashtag'),
                                        Type.Literal('bot_command'),
                                        Type.Literal('url'),
                                        Type.Literal('email'),
                                        Type.Literal('phone_number'),
                                        Type.Literal('bold'),
                                        Type.Literal('italic'),
                                        Type.Literal('underline'),
                                        Type.Literal('strikethrough'),
                                        Type.Literal('code'),
                                        Type.Literal('pre'),
                                        Type.Literal('text_link'),
                                        Type.Literal('text_mention'),
                                      ],
                                      {
                                        description:
                                          'Type of the entity. Can be “mention” (`@username`), “hashtag” (`#hashtag`), “cashtag” (`$USD`), “bot\\_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone\\_number” (`+1-212-555-0123`), “bold” (**bold text**), “italic” (*italic text*), “underline” (underlined text), “strikethrough” (strikethrough text), “code” (monowidth string), “pre” (monowidth block), “text\\_link” (for clickable text URLs), “text\\_mention” (for users [without usernames](https://telegram.org/blog/edit#new-mentions))',
                                      },
                                    ),
                                    url: Type.Optional(
                                      Type.String({
                                        description:
                                          '*Optional*. For “text\\_link” only, url that will be opened after user taps on the text',
                                      }),
                                    ),
                                    user: Type.Optional(
                                      Type.Object(
                                        {
                                          can_join_groups: Type.Optional(
                                            Codec(
                                              Type.String({
                                                pattern:
                                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                              }),
                                            )
                                              .Decode((value) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                              )
                                              .Encode((value) => (value ? 'true' : 'false')),
                                          ),
                                          can_read_all_group_messages: Type.Optional(
                                            Codec(
                                              Type.String({
                                                pattern:
                                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                              }),
                                            )
                                              .Decode((value) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                              )
                                              .Encode((value) => (value ? 'true' : 'false')),
                                          ),
                                          first_name: Type.String({
                                            description: "User's or bot's first name",
                                          }),
                                          id: Codec(
                                            Type.Refine(
                                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                              (value) => Number.isSafeInteger(Number(value)),
                                              () => 'must be a safe integer',
                                            ),
                                          )
                                            .Decode((value) => Number(value))
                                            .Encode((value) => String(value)),
                                          is_bot: Codec(
                                            Type.String({
                                              pattern:
                                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                            }),
                                          )
                                            .Decode((value) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                            )
                                            .Encode((value) => (value ? 'true' : 'false')),
                                          language_code: Type.Optional(
                                            Type.String({
                                              description:
                                                "*Optional*. [IETF language tag](https://en.wikipedia.org/wiki/IETF_language_tag) of the user's language",
                                            }),
                                          ),
                                          last_name: Type.Optional(
                                            Type.String({
                                              description: "*Optional*. User's or bot's last name",
                                            }),
                                          ),
                                          supports_inline_queries: Type.Optional(
                                            Codec(
                                              Type.String({
                                                pattern:
                                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                              }),
                                            )
                                              .Decode((value) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                              )
                                              .Encode((value) => (value ? 'true' : 'false')),
                                          ),
                                          username: Type.Optional(
                                            Type.String({
                                              description: "*Optional*. User's or bot's username",
                                            }),
                                          ),
                                        },
                                        {
                                          description:
                                            'This object represents a Telegram user or bot.',
                                          externalDocs: {
                                            url: 'https://core.telegram.org/bots/api/#user',
                                          },
                                        },
                                      ),
                                    ),
                                  },
                                  {
                                    description:
                                      'This object represents one special entity in a text message. For example, hashtags, usernames, URLs, etc.',
                                    externalDocs: {
                                      url: 'https://core.telegram.org/bots/api/#messageentity',
                                    },
                                  },
                                ),
                                {
                                  description:
                                    '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                                },
                              ),
                            ),
                            message_text: Type.String({
                              description: 'Text of the message to be sent, 1-4096 characters',
                            }),
                            parse_mode: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                              }),
                            ),
                          },
                          {
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                            },
                          },
                        ),
                        Type.Object(
                          {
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
                                  Type.String({
                                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                  }),
                                  (value) => Number.isFinite(Number(value)),
                                  () => 'must be a finite number',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                            ),
                            latitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            live_period: Type.Optional(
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
                            longitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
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
                          },
                          {
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                            },
                          },
                        ),
                        Type.Object(
                          {
                            address: Type.String({ description: 'Address of the venue' }),
                            foursquare_id: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Foursquare identifier of the venue, if known',
                              }),
                            ),
                            foursquare_type: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                              }),
                            ),
                            google_place_id: Type.Optional(
                              Type.String({
                                description: '*Optional*. Google Places identifier of the venue',
                              }),
                            ),
                            google_place_type: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                              }),
                            ),
                            latitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            longitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            title: Type.String({ description: 'Name of the venue' }),
                          },
                          {
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                            },
                          },
                        ),
                        InputContactMessageContentSchema,
                      ],
                      {
                        description:
                          'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                        },
                      },
                    ),
                  ),
                  mpeg4_file_id: Type.String({
                    description: 'A valid file identifier for the MP4 file',
                  }),
                  parse_mode: Type.Optional(
                    Type.String({
                      description:
                        '*Optional*. Mode for parsing entities in the caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                    }),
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
                                          .Decode((value) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                          )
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
                                      externalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#loginurl',
                                      },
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
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                        },
                      },
                    ),
                  ),
                  title: Type.Optional(
                    Type.String({ description: '*Optional*. Title for the result' }),
                  ),
                  type: Type.String({ description: 'Type of the result, must be *mpeg4\\_gif*' }),
                },
                {
                  description:
                    'Represents a link to a video animation (H.264/MPEG-4 AVC video without sound) stored on the Telegram servers. By default, this animated MPEG-4 file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the animation.',
                  externalDocs: {
                    url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedmpeg4gif',
                  },
                },
              ),
              Type.Object(
                {
                  caption: Type.Optional(
                    Type.String({
                      description:
                        '*Optional*. Caption of the photo to be sent, 0-1024 characters after entities parsing',
                    }),
                  ),
                  caption_entities: Type.Optional(
                    Type.Array(
                      Type.Object(
                        {
                          language: Type.Optional(
                            Type.String({
                              description:
                                '*Optional*. For “pre” only, the programming language of the entity text',
                            }),
                          ),
                          length: Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          offset: Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          type: Type.Union(
                            [
                              Type.Literal('mention'),
                              Type.Literal('hashtag'),
                              Type.Literal('cashtag'),
                              Type.Literal('bot_command'),
                              Type.Literal('url'),
                              Type.Literal('email'),
                              Type.Literal('phone_number'),
                              Type.Literal('bold'),
                              Type.Literal('italic'),
                              Type.Literal('underline'),
                              Type.Literal('strikethrough'),
                              Type.Literal('code'),
                              Type.Literal('pre'),
                              Type.Literal('text_link'),
                              Type.Literal('text_mention'),
                            ],
                            {
                              description:
                                'Type of the entity. Can be “mention” (`@username`), “hashtag” (`#hashtag`), “cashtag” (`$USD`), “bot\\_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone\\_number” (`+1-212-555-0123`), “bold” (**bold text**), “italic” (*italic text*), “underline” (underlined text), “strikethrough” (strikethrough text), “code” (monowidth string), “pre” (monowidth block), “text\\_link” (for clickable text URLs), “text\\_mention” (for users [without usernames](https://telegram.org/blog/edit#new-mentions))',
                            },
                          ),
                          url: Type.Optional(
                            Type.String({
                              description:
                                '*Optional*. For “text\\_link” only, url that will be opened after user taps on the text',
                            }),
                          ),
                          user: Type.Optional(
                            Type.Object(
                              {
                                can_join_groups: Type.Optional(
                                  Codec(
                                    Type.String({
                                      pattern:
                                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                    }),
                                  )
                                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                    .Encode((value) => (value ? 'true' : 'false')),
                                ),
                                can_read_all_group_messages: Type.Optional(
                                  Codec(
                                    Type.String({
                                      pattern:
                                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                    }),
                                  )
                                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                    .Encode((value) => (value ? 'true' : 'false')),
                                ),
                                first_name: Type.String({
                                  description: "User's or bot's first name",
                                }),
                                id: Codec(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                is_bot: Codec(
                                  Type.String({
                                    pattern:
                                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                  }),
                                )
                                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                  .Encode((value) => (value ? 'true' : 'false')),
                                language_code: Type.Optional(
                                  Type.String({
                                    description:
                                      "*Optional*. [IETF language tag](https://en.wikipedia.org/wiki/IETF_language_tag) of the user's language",
                                  }),
                                ),
                                last_name: Type.Optional(
                                  Type.String({
                                    description: "*Optional*. User's or bot's last name",
                                  }),
                                ),
                                supports_inline_queries: Type.Optional(
                                  Codec(
                                    Type.String({
                                      pattern:
                                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                    }),
                                  )
                                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                    .Encode((value) => (value ? 'true' : 'false')),
                                ),
                                username: Type.Optional(
                                  Type.String({
                                    description: "*Optional*. User's or bot's username",
                                  }),
                                ),
                              },
                              {
                                description: 'This object represents a Telegram user or bot.',
                                externalDocs: { url: 'https://core.telegram.org/bots/api/#user' },
                              },
                            ),
                          ),
                        },
                        {
                          description:
                            'This object represents one special entity in a text message. For example, hashtags, usernames, URLs, etc.',
                          externalDocs: {
                            url: 'https://core.telegram.org/bots/api/#messageentity',
                          },
                        },
                      ),
                      {
                        description:
                          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
                      },
                    ),
                  ),
                  description: Type.Optional(
                    Type.String({ description: '*Optional*. Short description of the result' }),
                  ),
                  id: Type.String({ description: 'Unique identifier for this result, 1-64 bytes' }),
                  input_message_content: Type.Optional(
                    Type.Union(
                      [
                        Type.Object(
                          {
                            disable_web_page_preview: Type.Optional(
                              Codec(
                                Type.String({
                                  pattern:
                                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                }),
                              )
                                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                .Encode((value) => (value ? 'true' : 'false')),
                            ),
                            entities: Type.Optional(
                              Type.Array(
                                Type.Object(
                                  {
                                    language: Type.Optional(
                                      Type.String({
                                        description:
                                          '*Optional*. For “pre” only, the programming language of the entity text',
                                      }),
                                    ),
                                    length: Codec(
                                      Type.Refine(
                                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                        (value) => Number.isSafeInteger(Number(value)),
                                        () => 'must be a safe integer',
                                      ),
                                    )
                                      .Decode((value) => Number(value))
                                      .Encode((value) => String(value)),
                                    offset: Codec(
                                      Type.Refine(
                                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                        (value) => Number.isSafeInteger(Number(value)),
                                        () => 'must be a safe integer',
                                      ),
                                    )
                                      .Decode((value) => Number(value))
                                      .Encode((value) => String(value)),
                                    type: Type.Union(
                                      [
                                        Type.Literal('mention'),
                                        Type.Literal('hashtag'),
                                        Type.Literal('cashtag'),
                                        Type.Literal('bot_command'),
                                        Type.Literal('url'),
                                        Type.Literal('email'),
                                        Type.Literal('phone_number'),
                                        Type.Literal('bold'),
                                        Type.Literal('italic'),
                                        Type.Literal('underline'),
                                        Type.Literal('strikethrough'),
                                        Type.Literal('code'),
                                        Type.Literal('pre'),
                                        Type.Literal('text_link'),
                                        Type.Literal('text_mention'),
                                      ],
                                      {
                                        description:
                                          'Type of the entity. Can be “mention” (`@username`), “hashtag” (`#hashtag`), “cashtag” (`$USD`), “bot\\_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone\\_number” (`+1-212-555-0123`), “bold” (**bold text**), “italic” (*italic text*), “underline” (underlined text), “strikethrough” (strikethrough text), “code” (monowidth string), “pre” (monowidth block), “text\\_link” (for clickable text URLs), “text\\_mention” (for users [without usernames](https://telegram.org/blog/edit#new-mentions))',
                                      },
                                    ),
                                    url: Type.Optional(
                                      Type.String({
                                        description:
                                          '*Optional*. For “text\\_link” only, url that will be opened after user taps on the text',
                                      }),
                                    ),
                                    user: Type.Optional(
                                      Type.Object(
                                        {
                                          can_join_groups: Type.Optional(
                                            Codec(
                                              Type.String({
                                                pattern:
                                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                              }),
                                            )
                                              .Decode((value) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                              )
                                              .Encode((value) => (value ? 'true' : 'false')),
                                          ),
                                          can_read_all_group_messages: Type.Optional(
                                            Codec(
                                              Type.String({
                                                pattern:
                                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                              }),
                                            )
                                              .Decode((value) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                              )
                                              .Encode((value) => (value ? 'true' : 'false')),
                                          ),
                                          first_name: Type.String({
                                            description: "User's or bot's first name",
                                          }),
                                          id: Codec(
                                            Type.Refine(
                                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                              (value) => Number.isSafeInteger(Number(value)),
                                              () => 'must be a safe integer',
                                            ),
                                          )
                                            .Decode((value) => Number(value))
                                            .Encode((value) => String(value)),
                                          is_bot: Codec(
                                            Type.String({
                                              pattern:
                                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                            }),
                                          )
                                            .Decode((value) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                            )
                                            .Encode((value) => (value ? 'true' : 'false')),
                                          language_code: Type.Optional(
                                            Type.String({
                                              description:
                                                "*Optional*. [IETF language tag](https://en.wikipedia.org/wiki/IETF_language_tag) of the user's language",
                                            }),
                                          ),
                                          last_name: Type.Optional(
                                            Type.String({
                                              description: "*Optional*. User's or bot's last name",
                                            }),
                                          ),
                                          supports_inline_queries: Type.Optional(
                                            Codec(
                                              Type.String({
                                                pattern:
                                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                              }),
                                            )
                                              .Decode((value) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                              )
                                              .Encode((value) => (value ? 'true' : 'false')),
                                          ),
                                          username: Type.Optional(
                                            Type.String({
                                              description: "*Optional*. User's or bot's username",
                                            }),
                                          ),
                                        },
                                        {
                                          description:
                                            'This object represents a Telegram user or bot.',
                                          externalDocs: {
                                            url: 'https://core.telegram.org/bots/api/#user',
                                          },
                                        },
                                      ),
                                    ),
                                  },
                                  {
                                    description:
                                      'This object represents one special entity in a text message. For example, hashtags, usernames, URLs, etc.',
                                    externalDocs: {
                                      url: 'https://core.telegram.org/bots/api/#messageentity',
                                    },
                                  },
                                ),
                                {
                                  description:
                                    '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                                },
                              ),
                            ),
                            message_text: Type.String({
                              description: 'Text of the message to be sent, 1-4096 characters',
                            }),
                            parse_mode: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                              }),
                            ),
                          },
                          {
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                            },
                          },
                        ),
                        Type.Object(
                          {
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
                                  Type.String({
                                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                  }),
                                  (value) => Number.isFinite(Number(value)),
                                  () => 'must be a finite number',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                            ),
                            latitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            live_period: Type.Optional(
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
                            longitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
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
                          },
                          {
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                            },
                          },
                        ),
                        Type.Object(
                          {
                            address: Type.String({ description: 'Address of the venue' }),
                            foursquare_id: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Foursquare identifier of the venue, if known',
                              }),
                            ),
                            foursquare_type: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                              }),
                            ),
                            google_place_id: Type.Optional(
                              Type.String({
                                description: '*Optional*. Google Places identifier of the venue',
                              }),
                            ),
                            google_place_type: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                              }),
                            ),
                            latitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            longitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            title: Type.String({ description: 'Name of the venue' }),
                          },
                          {
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                            },
                          },
                        ),
                        InputContactMessageContentSchema,
                      ],
                      {
                        description:
                          'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                        },
                      },
                    ),
                  ),
                  parse_mode: Type.Optional(
                    Type.String({
                      description:
                        '*Optional*. Mode for parsing entities in the photo caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                    }),
                  ),
                  photo_file_id: Type.String({
                    description: 'A valid file identifier of the photo',
                  }),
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
                                          .Decode((value) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                          )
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
                                      externalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#loginurl',
                                      },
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
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                        },
                      },
                    ),
                  ),
                  title: Type.Optional(
                    Type.String({ description: '*Optional*. Title for the result' }),
                  ),
                  type: Type.String({ description: 'Type of the result, must be *photo*' }),
                },
                {
                  description:
                    'Represents a link to a photo stored on the Telegram servers. By default, this photo will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the photo.',
                  externalDocs: {
                    url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedphoto',
                  },
                },
              ),
              Type.Object(
                {
                  id: Type.String({ description: 'Unique identifier for this result, 1-64 bytes' }),
                  input_message_content: Type.Optional(
                    Type.Union(
                      [
                        Type.Object(
                          {
                            disable_web_page_preview: Type.Optional(
                              Codec(
                                Type.String({
                                  pattern:
                                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                }),
                              )
                                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                .Encode((value) => (value ? 'true' : 'false')),
                            ),
                            entities: Type.Optional(
                              Type.Array(
                                Type.Object(
                                  {
                                    language: Type.Optional(
                                      Type.String({
                                        description:
                                          '*Optional*. For “pre” only, the programming language of the entity text',
                                      }),
                                    ),
                                    length: Codec(
                                      Type.Refine(
                                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                        (value) => Number.isSafeInteger(Number(value)),
                                        () => 'must be a safe integer',
                                      ),
                                    )
                                      .Decode((value) => Number(value))
                                      .Encode((value) => String(value)),
                                    offset: Codec(
                                      Type.Refine(
                                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                        (value) => Number.isSafeInteger(Number(value)),
                                        () => 'must be a safe integer',
                                      ),
                                    )
                                      .Decode((value) => Number(value))
                                      .Encode((value) => String(value)),
                                    type: Type.Union(
                                      [
                                        Type.Literal('mention'),
                                        Type.Literal('hashtag'),
                                        Type.Literal('cashtag'),
                                        Type.Literal('bot_command'),
                                        Type.Literal('url'),
                                        Type.Literal('email'),
                                        Type.Literal('phone_number'),
                                        Type.Literal('bold'),
                                        Type.Literal('italic'),
                                        Type.Literal('underline'),
                                        Type.Literal('strikethrough'),
                                        Type.Literal('code'),
                                        Type.Literal('pre'),
                                        Type.Literal('text_link'),
                                        Type.Literal('text_mention'),
                                      ],
                                      {
                                        description:
                                          'Type of the entity. Can be “mention” (`@username`), “hashtag” (`#hashtag`), “cashtag” (`$USD`), “bot\\_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone\\_number” (`+1-212-555-0123`), “bold” (**bold text**), “italic” (*italic text*), “underline” (underlined text), “strikethrough” (strikethrough text), “code” (monowidth string), “pre” (monowidth block), “text\\_link” (for clickable text URLs), “text\\_mention” (for users [without usernames](https://telegram.org/blog/edit#new-mentions))',
                                      },
                                    ),
                                    url: Type.Optional(
                                      Type.String({
                                        description:
                                          '*Optional*. For “text\\_link” only, url that will be opened after user taps on the text',
                                      }),
                                    ),
                                    user: Type.Optional(
                                      Type.Object(
                                        {
                                          can_join_groups: Type.Optional(
                                            Codec(
                                              Type.String({
                                                pattern:
                                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                              }),
                                            )
                                              .Decode((value) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                              )
                                              .Encode((value) => (value ? 'true' : 'false')),
                                          ),
                                          can_read_all_group_messages: Type.Optional(
                                            Codec(
                                              Type.String({
                                                pattern:
                                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                              }),
                                            )
                                              .Decode((value) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                              )
                                              .Encode((value) => (value ? 'true' : 'false')),
                                          ),
                                          first_name: Type.String({
                                            description: "User's or bot's first name",
                                          }),
                                          id: Codec(
                                            Type.Refine(
                                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                              (value) => Number.isSafeInteger(Number(value)),
                                              () => 'must be a safe integer',
                                            ),
                                          )
                                            .Decode((value) => Number(value))
                                            .Encode((value) => String(value)),
                                          is_bot: Codec(
                                            Type.String({
                                              pattern:
                                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                            }),
                                          )
                                            .Decode((value) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                            )
                                            .Encode((value) => (value ? 'true' : 'false')),
                                          language_code: Type.Optional(
                                            Type.String({
                                              description:
                                                "*Optional*. [IETF language tag](https://en.wikipedia.org/wiki/IETF_language_tag) of the user's language",
                                            }),
                                          ),
                                          last_name: Type.Optional(
                                            Type.String({
                                              description: "*Optional*. User's or bot's last name",
                                            }),
                                          ),
                                          supports_inline_queries: Type.Optional(
                                            Codec(
                                              Type.String({
                                                pattern:
                                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                              }),
                                            )
                                              .Decode((value) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                              )
                                              .Encode((value) => (value ? 'true' : 'false')),
                                          ),
                                          username: Type.Optional(
                                            Type.String({
                                              description: "*Optional*. User's or bot's username",
                                            }),
                                          ),
                                        },
                                        {
                                          description:
                                            'This object represents a Telegram user or bot.',
                                          externalDocs: {
                                            url: 'https://core.telegram.org/bots/api/#user',
                                          },
                                        },
                                      ),
                                    ),
                                  },
                                  {
                                    description:
                                      'This object represents one special entity in a text message. For example, hashtags, usernames, URLs, etc.',
                                    externalDocs: {
                                      url: 'https://core.telegram.org/bots/api/#messageentity',
                                    },
                                  },
                                ),
                                {
                                  description:
                                    '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                                },
                              ),
                            ),
                            message_text: Type.String({
                              description: 'Text of the message to be sent, 1-4096 characters',
                            }),
                            parse_mode: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                              }),
                            ),
                          },
                          {
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                            },
                          },
                        ),
                        Type.Object(
                          {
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
                                  Type.String({
                                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                  }),
                                  (value) => Number.isFinite(Number(value)),
                                  () => 'must be a finite number',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                            ),
                            latitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            live_period: Type.Optional(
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
                            longitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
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
                          },
                          {
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                            },
                          },
                        ),
                        Type.Object(
                          {
                            address: Type.String({ description: 'Address of the venue' }),
                            foursquare_id: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Foursquare identifier of the venue, if known',
                              }),
                            ),
                            foursquare_type: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                              }),
                            ),
                            google_place_id: Type.Optional(
                              Type.String({
                                description: '*Optional*. Google Places identifier of the venue',
                              }),
                            ),
                            google_place_type: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                              }),
                            ),
                            latitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            longitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            title: Type.String({ description: 'Name of the venue' }),
                          },
                          {
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                            },
                          },
                        ),
                        InputContactMessageContentSchema,
                      ],
                      {
                        description:
                          'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                        },
                      },
                    ),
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
                                          .Decode((value) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                          )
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
                                      externalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#loginurl',
                                      },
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
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                        },
                      },
                    ),
                  ),
                  sticker_file_id: Type.String({
                    description: 'A valid file identifier of the sticker',
                  }),
                  type: Type.String({ description: 'Type of the result, must be *sticker*' }),
                },
                {
                  description:
                    'Represents a link to a sticker stored on the Telegram servers. By default, this sticker will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the sticker.',
                  externalDocs: {
                    url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedsticker',
                  },
                },
              ),
              Type.Object(
                {
                  caption: Type.Optional(
                    Type.String({
                      description:
                        '*Optional*. Caption of the video to be sent, 0-1024 characters after entities parsing',
                    }),
                  ),
                  caption_entities: Type.Optional(
                    Type.Array(
                      Type.Object(
                        {
                          language: Type.Optional(
                            Type.String({
                              description:
                                '*Optional*. For “pre” only, the programming language of the entity text',
                            }),
                          ),
                          length: Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          offset: Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          type: Type.Union(
                            [
                              Type.Literal('mention'),
                              Type.Literal('hashtag'),
                              Type.Literal('cashtag'),
                              Type.Literal('bot_command'),
                              Type.Literal('url'),
                              Type.Literal('email'),
                              Type.Literal('phone_number'),
                              Type.Literal('bold'),
                              Type.Literal('italic'),
                              Type.Literal('underline'),
                              Type.Literal('strikethrough'),
                              Type.Literal('code'),
                              Type.Literal('pre'),
                              Type.Literal('text_link'),
                              Type.Literal('text_mention'),
                            ],
                            {
                              description:
                                'Type of the entity. Can be “mention” (`@username`), “hashtag” (`#hashtag`), “cashtag” (`$USD`), “bot\\_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone\\_number” (`+1-212-555-0123`), “bold” (**bold text**), “italic” (*italic text*), “underline” (underlined text), “strikethrough” (strikethrough text), “code” (monowidth string), “pre” (monowidth block), “text\\_link” (for clickable text URLs), “text\\_mention” (for users [without usernames](https://telegram.org/blog/edit#new-mentions))',
                            },
                          ),
                          url: Type.Optional(
                            Type.String({
                              description:
                                '*Optional*. For “text\\_link” only, url that will be opened after user taps on the text',
                            }),
                          ),
                          user: Type.Optional(
                            Type.Object(
                              {
                                can_join_groups: Type.Optional(
                                  Codec(
                                    Type.String({
                                      pattern:
                                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                    }),
                                  )
                                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                    .Encode((value) => (value ? 'true' : 'false')),
                                ),
                                can_read_all_group_messages: Type.Optional(
                                  Codec(
                                    Type.String({
                                      pattern:
                                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                    }),
                                  )
                                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                    .Encode((value) => (value ? 'true' : 'false')),
                                ),
                                first_name: Type.String({
                                  description: "User's or bot's first name",
                                }),
                                id: Codec(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                is_bot: Codec(
                                  Type.String({
                                    pattern:
                                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                  }),
                                )
                                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                  .Encode((value) => (value ? 'true' : 'false')),
                                language_code: Type.Optional(
                                  Type.String({
                                    description:
                                      "*Optional*. [IETF language tag](https://en.wikipedia.org/wiki/IETF_language_tag) of the user's language",
                                  }),
                                ),
                                last_name: Type.Optional(
                                  Type.String({
                                    description: "*Optional*. User's or bot's last name",
                                  }),
                                ),
                                supports_inline_queries: Type.Optional(
                                  Codec(
                                    Type.String({
                                      pattern:
                                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                    }),
                                  )
                                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                    .Encode((value) => (value ? 'true' : 'false')),
                                ),
                                username: Type.Optional(
                                  Type.String({
                                    description: "*Optional*. User's or bot's username",
                                  }),
                                ),
                              },
                              {
                                description: 'This object represents a Telegram user or bot.',
                                externalDocs: { url: 'https://core.telegram.org/bots/api/#user' },
                              },
                            ),
                          ),
                        },
                        {
                          description:
                            'This object represents one special entity in a text message. For example, hashtags, usernames, URLs, etc.',
                          externalDocs: {
                            url: 'https://core.telegram.org/bots/api/#messageentity',
                          },
                        },
                      ),
                      {
                        description:
                          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
                      },
                    ),
                  ),
                  description: Type.Optional(
                    Type.String({ description: '*Optional*. Short description of the result' }),
                  ),
                  id: Type.String({ description: 'Unique identifier for this result, 1-64 bytes' }),
                  input_message_content: Type.Optional(
                    Type.Union(
                      [
                        Type.Object(
                          {
                            disable_web_page_preview: Type.Optional(
                              Codec(
                                Type.String({
                                  pattern:
                                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                }),
                              )
                                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                .Encode((value) => (value ? 'true' : 'false')),
                            ),
                            entities: Type.Optional(
                              Type.Array(
                                Type.Object(
                                  {
                                    language: Type.Optional(
                                      Type.String({
                                        description:
                                          '*Optional*. For “pre” only, the programming language of the entity text',
                                      }),
                                    ),
                                    length: Codec(
                                      Type.Refine(
                                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                        (value) => Number.isSafeInteger(Number(value)),
                                        () => 'must be a safe integer',
                                      ),
                                    )
                                      .Decode((value) => Number(value))
                                      .Encode((value) => String(value)),
                                    offset: Codec(
                                      Type.Refine(
                                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                        (value) => Number.isSafeInteger(Number(value)),
                                        () => 'must be a safe integer',
                                      ),
                                    )
                                      .Decode((value) => Number(value))
                                      .Encode((value) => String(value)),
                                    type: Type.Union(
                                      [
                                        Type.Literal('mention'),
                                        Type.Literal('hashtag'),
                                        Type.Literal('cashtag'),
                                        Type.Literal('bot_command'),
                                        Type.Literal('url'),
                                        Type.Literal('email'),
                                        Type.Literal('phone_number'),
                                        Type.Literal('bold'),
                                        Type.Literal('italic'),
                                        Type.Literal('underline'),
                                        Type.Literal('strikethrough'),
                                        Type.Literal('code'),
                                        Type.Literal('pre'),
                                        Type.Literal('text_link'),
                                        Type.Literal('text_mention'),
                                      ],
                                      {
                                        description:
                                          'Type of the entity. Can be “mention” (`@username`), “hashtag” (`#hashtag`), “cashtag” (`$USD`), “bot\\_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone\\_number” (`+1-212-555-0123`), “bold” (**bold text**), “italic” (*italic text*), “underline” (underlined text), “strikethrough” (strikethrough text), “code” (monowidth string), “pre” (monowidth block), “text\\_link” (for clickable text URLs), “text\\_mention” (for users [without usernames](https://telegram.org/blog/edit#new-mentions))',
                                      },
                                    ),
                                    url: Type.Optional(
                                      Type.String({
                                        description:
                                          '*Optional*. For “text\\_link” only, url that will be opened after user taps on the text',
                                      }),
                                    ),
                                    user: Type.Optional(
                                      Type.Object(
                                        {
                                          can_join_groups: Type.Optional(
                                            Codec(
                                              Type.String({
                                                pattern:
                                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                              }),
                                            )
                                              .Decode((value) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                              )
                                              .Encode((value) => (value ? 'true' : 'false')),
                                          ),
                                          can_read_all_group_messages: Type.Optional(
                                            Codec(
                                              Type.String({
                                                pattern:
                                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                              }),
                                            )
                                              .Decode((value) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                              )
                                              .Encode((value) => (value ? 'true' : 'false')),
                                          ),
                                          first_name: Type.String({
                                            description: "User's or bot's first name",
                                          }),
                                          id: Codec(
                                            Type.Refine(
                                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                              (value) => Number.isSafeInteger(Number(value)),
                                              () => 'must be a safe integer',
                                            ),
                                          )
                                            .Decode((value) => Number(value))
                                            .Encode((value) => String(value)),
                                          is_bot: Codec(
                                            Type.String({
                                              pattern:
                                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                            }),
                                          )
                                            .Decode((value) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                            )
                                            .Encode((value) => (value ? 'true' : 'false')),
                                          language_code: Type.Optional(
                                            Type.String({
                                              description:
                                                "*Optional*. [IETF language tag](https://en.wikipedia.org/wiki/IETF_language_tag) of the user's language",
                                            }),
                                          ),
                                          last_name: Type.Optional(
                                            Type.String({
                                              description: "*Optional*. User's or bot's last name",
                                            }),
                                          ),
                                          supports_inline_queries: Type.Optional(
                                            Codec(
                                              Type.String({
                                                pattern:
                                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                              }),
                                            )
                                              .Decode((value) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                              )
                                              .Encode((value) => (value ? 'true' : 'false')),
                                          ),
                                          username: Type.Optional(
                                            Type.String({
                                              description: "*Optional*. User's or bot's username",
                                            }),
                                          ),
                                        },
                                        {
                                          description:
                                            'This object represents a Telegram user or bot.',
                                          externalDocs: {
                                            url: 'https://core.telegram.org/bots/api/#user',
                                          },
                                        },
                                      ),
                                    ),
                                  },
                                  {
                                    description:
                                      'This object represents one special entity in a text message. For example, hashtags, usernames, URLs, etc.',
                                    externalDocs: {
                                      url: 'https://core.telegram.org/bots/api/#messageentity',
                                    },
                                  },
                                ),
                                {
                                  description:
                                    '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                                },
                              ),
                            ),
                            message_text: Type.String({
                              description: 'Text of the message to be sent, 1-4096 characters',
                            }),
                            parse_mode: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                              }),
                            ),
                          },
                          {
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                            },
                          },
                        ),
                        Type.Object(
                          {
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
                                  Type.String({
                                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                  }),
                                  (value) => Number.isFinite(Number(value)),
                                  () => 'must be a finite number',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                            ),
                            latitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            live_period: Type.Optional(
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
                            longitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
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
                          },
                          {
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                            },
                          },
                        ),
                        Type.Object(
                          {
                            address: Type.String({ description: 'Address of the venue' }),
                            foursquare_id: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Foursquare identifier of the venue, if known',
                              }),
                            ),
                            foursquare_type: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                              }),
                            ),
                            google_place_id: Type.Optional(
                              Type.String({
                                description: '*Optional*. Google Places identifier of the venue',
                              }),
                            ),
                            google_place_type: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                              }),
                            ),
                            latitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            longitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            title: Type.String({ description: 'Name of the venue' }),
                          },
                          {
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                            },
                          },
                        ),
                        InputContactMessageContentSchema,
                      ],
                      {
                        description:
                          'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                        },
                      },
                    ),
                  ),
                  parse_mode: Type.Optional(
                    Type.String({
                      description:
                        '*Optional*. Mode for parsing entities in the video caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                    }),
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
                                          .Decode((value) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                          )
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
                                      externalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#loginurl',
                                      },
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
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                        },
                      },
                    ),
                  ),
                  title: Type.String({ description: 'Title for the result' }),
                  type: Type.String({ description: 'Type of the result, must be *video*' }),
                  video_file_id: Type.String({
                    description: 'A valid file identifier for the video file',
                  }),
                },
                {
                  description:
                    'Represents a link to a video file stored on the Telegram servers. By default, this video file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the video.',
                  externalDocs: {
                    url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedvideo',
                  },
                },
              ),
              Type.Object(
                {
                  caption: Type.Optional(
                    Type.String({
                      description: '*Optional*. Caption, 0-1024 characters after entities parsing',
                    }),
                  ),
                  caption_entities: Type.Optional(
                    Type.Array(
                      Type.Object(
                        {
                          language: Type.Optional(
                            Type.String({
                              description:
                                '*Optional*. For “pre” only, the programming language of the entity text',
                            }),
                          ),
                          length: Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          offset: Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          type: Type.Union(
                            [
                              Type.Literal('mention'),
                              Type.Literal('hashtag'),
                              Type.Literal('cashtag'),
                              Type.Literal('bot_command'),
                              Type.Literal('url'),
                              Type.Literal('email'),
                              Type.Literal('phone_number'),
                              Type.Literal('bold'),
                              Type.Literal('italic'),
                              Type.Literal('underline'),
                              Type.Literal('strikethrough'),
                              Type.Literal('code'),
                              Type.Literal('pre'),
                              Type.Literal('text_link'),
                              Type.Literal('text_mention'),
                            ],
                            {
                              description:
                                'Type of the entity. Can be “mention” (`@username`), “hashtag” (`#hashtag`), “cashtag” (`$USD`), “bot\\_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone\\_number” (`+1-212-555-0123`), “bold” (**bold text**), “italic” (*italic text*), “underline” (underlined text), “strikethrough” (strikethrough text), “code” (monowidth string), “pre” (monowidth block), “text\\_link” (for clickable text URLs), “text\\_mention” (for users [without usernames](https://telegram.org/blog/edit#new-mentions))',
                            },
                          ),
                          url: Type.Optional(
                            Type.String({
                              description:
                                '*Optional*. For “text\\_link” only, url that will be opened after user taps on the text',
                            }),
                          ),
                          user: Type.Optional(
                            Type.Object(
                              {
                                can_join_groups: Type.Optional(
                                  Codec(
                                    Type.String({
                                      pattern:
                                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                    }),
                                  )
                                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                    .Encode((value) => (value ? 'true' : 'false')),
                                ),
                                can_read_all_group_messages: Type.Optional(
                                  Codec(
                                    Type.String({
                                      pattern:
                                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                    }),
                                  )
                                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                    .Encode((value) => (value ? 'true' : 'false')),
                                ),
                                first_name: Type.String({
                                  description: "User's or bot's first name",
                                }),
                                id: Codec(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                is_bot: Codec(
                                  Type.String({
                                    pattern:
                                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                  }),
                                )
                                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                  .Encode((value) => (value ? 'true' : 'false')),
                                language_code: Type.Optional(
                                  Type.String({
                                    description:
                                      "*Optional*. [IETF language tag](https://en.wikipedia.org/wiki/IETF_language_tag) of the user's language",
                                  }),
                                ),
                                last_name: Type.Optional(
                                  Type.String({
                                    description: "*Optional*. User's or bot's last name",
                                  }),
                                ),
                                supports_inline_queries: Type.Optional(
                                  Codec(
                                    Type.String({
                                      pattern:
                                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                    }),
                                  )
                                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                    .Encode((value) => (value ? 'true' : 'false')),
                                ),
                                username: Type.Optional(
                                  Type.String({
                                    description: "*Optional*. User's or bot's username",
                                  }),
                                ),
                              },
                              {
                                description: 'This object represents a Telegram user or bot.',
                                externalDocs: { url: 'https://core.telegram.org/bots/api/#user' },
                              },
                            ),
                          ),
                        },
                        {
                          description:
                            'This object represents one special entity in a text message. For example, hashtags, usernames, URLs, etc.',
                          externalDocs: {
                            url: 'https://core.telegram.org/bots/api/#messageentity',
                          },
                        },
                      ),
                      {
                        description:
                          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
                      },
                    ),
                  ),
                  id: Type.String({ description: 'Unique identifier for this result, 1-64 bytes' }),
                  input_message_content: Type.Optional(
                    Type.Union(
                      [
                        Type.Object(
                          {
                            disable_web_page_preview: Type.Optional(
                              Codec(
                                Type.String({
                                  pattern:
                                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                }),
                              )
                                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                .Encode((value) => (value ? 'true' : 'false')),
                            ),
                            entities: Type.Optional(
                              Type.Array(
                                Type.Object(
                                  {
                                    language: Type.Optional(
                                      Type.String({
                                        description:
                                          '*Optional*. For “pre” only, the programming language of the entity text',
                                      }),
                                    ),
                                    length: Codec(
                                      Type.Refine(
                                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                        (value) => Number.isSafeInteger(Number(value)),
                                        () => 'must be a safe integer',
                                      ),
                                    )
                                      .Decode((value) => Number(value))
                                      .Encode((value) => String(value)),
                                    offset: Codec(
                                      Type.Refine(
                                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                        (value) => Number.isSafeInteger(Number(value)),
                                        () => 'must be a safe integer',
                                      ),
                                    )
                                      .Decode((value) => Number(value))
                                      .Encode((value) => String(value)),
                                    type: Type.Union(
                                      [
                                        Type.Literal('mention'),
                                        Type.Literal('hashtag'),
                                        Type.Literal('cashtag'),
                                        Type.Literal('bot_command'),
                                        Type.Literal('url'),
                                        Type.Literal('email'),
                                        Type.Literal('phone_number'),
                                        Type.Literal('bold'),
                                        Type.Literal('italic'),
                                        Type.Literal('underline'),
                                        Type.Literal('strikethrough'),
                                        Type.Literal('code'),
                                        Type.Literal('pre'),
                                        Type.Literal('text_link'),
                                        Type.Literal('text_mention'),
                                      ],
                                      {
                                        description:
                                          'Type of the entity. Can be “mention” (`@username`), “hashtag” (`#hashtag`), “cashtag” (`$USD`), “bot\\_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone\\_number” (`+1-212-555-0123`), “bold” (**bold text**), “italic” (*italic text*), “underline” (underlined text), “strikethrough” (strikethrough text), “code” (monowidth string), “pre” (monowidth block), “text\\_link” (for clickable text URLs), “text\\_mention” (for users [without usernames](https://telegram.org/blog/edit#new-mentions))',
                                      },
                                    ),
                                    url: Type.Optional(
                                      Type.String({
                                        description:
                                          '*Optional*. For “text\\_link” only, url that will be opened after user taps on the text',
                                      }),
                                    ),
                                    user: Type.Optional(
                                      Type.Object(
                                        {
                                          can_join_groups: Type.Optional(
                                            Codec(
                                              Type.String({
                                                pattern:
                                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                              }),
                                            )
                                              .Decode((value) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                              )
                                              .Encode((value) => (value ? 'true' : 'false')),
                                          ),
                                          can_read_all_group_messages: Type.Optional(
                                            Codec(
                                              Type.String({
                                                pattern:
                                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                              }),
                                            )
                                              .Decode((value) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                              )
                                              .Encode((value) => (value ? 'true' : 'false')),
                                          ),
                                          first_name: Type.String({
                                            description: "User's or bot's first name",
                                          }),
                                          id: Codec(
                                            Type.Refine(
                                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                              (value) => Number.isSafeInteger(Number(value)),
                                              () => 'must be a safe integer',
                                            ),
                                          )
                                            .Decode((value) => Number(value))
                                            .Encode((value) => String(value)),
                                          is_bot: Codec(
                                            Type.String({
                                              pattern:
                                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                            }),
                                          )
                                            .Decode((value) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                            )
                                            .Encode((value) => (value ? 'true' : 'false')),
                                          language_code: Type.Optional(
                                            Type.String({
                                              description:
                                                "*Optional*. [IETF language tag](https://en.wikipedia.org/wiki/IETF_language_tag) of the user's language",
                                            }),
                                          ),
                                          last_name: Type.Optional(
                                            Type.String({
                                              description: "*Optional*. User's or bot's last name",
                                            }),
                                          ),
                                          supports_inline_queries: Type.Optional(
                                            Codec(
                                              Type.String({
                                                pattern:
                                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                              }),
                                            )
                                              .Decode((value) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                              )
                                              .Encode((value) => (value ? 'true' : 'false')),
                                          ),
                                          username: Type.Optional(
                                            Type.String({
                                              description: "*Optional*. User's or bot's username",
                                            }),
                                          ),
                                        },
                                        {
                                          description:
                                            'This object represents a Telegram user or bot.',
                                          externalDocs: {
                                            url: 'https://core.telegram.org/bots/api/#user',
                                          },
                                        },
                                      ),
                                    ),
                                  },
                                  {
                                    description:
                                      'This object represents one special entity in a text message. For example, hashtags, usernames, URLs, etc.',
                                    externalDocs: {
                                      url: 'https://core.telegram.org/bots/api/#messageentity',
                                    },
                                  },
                                ),
                                {
                                  description:
                                    '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                                },
                              ),
                            ),
                            message_text: Type.String({
                              description: 'Text of the message to be sent, 1-4096 characters',
                            }),
                            parse_mode: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                              }),
                            ),
                          },
                          {
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                            },
                          },
                        ),
                        Type.Object(
                          {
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
                                  Type.String({
                                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                  }),
                                  (value) => Number.isFinite(Number(value)),
                                  () => 'must be a finite number',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                            ),
                            latitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            live_period: Type.Optional(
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
                            longitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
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
                          },
                          {
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                            },
                          },
                        ),
                        Type.Object(
                          {
                            address: Type.String({ description: 'Address of the venue' }),
                            foursquare_id: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Foursquare identifier of the venue, if known',
                              }),
                            ),
                            foursquare_type: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                              }),
                            ),
                            google_place_id: Type.Optional(
                              Type.String({
                                description: '*Optional*. Google Places identifier of the venue',
                              }),
                            ),
                            google_place_type: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                              }),
                            ),
                            latitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            longitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            title: Type.String({ description: 'Name of the venue' }),
                          },
                          {
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                            },
                          },
                        ),
                        InputContactMessageContentSchema,
                      ],
                      {
                        description:
                          'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                        },
                      },
                    ),
                  ),
                  parse_mode: Type.Optional(
                    Type.String({
                      description:
                        '*Optional*. Mode for parsing entities in the voice message caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                    }),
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
                                          .Decode((value) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                          )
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
                                      externalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#loginurl',
                                      },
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
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                        },
                      },
                    ),
                  ),
                  title: Type.String({ description: 'Voice message title' }),
                  type: Type.String({ description: 'Type of the result, must be *voice*' }),
                  voice_file_id: Type.String({
                    description: 'A valid file identifier for the voice message',
                  }),
                },
                {
                  description:
                    'Represents a link to a voice message stored on the Telegram servers. By default, this voice message will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the voice message.',
                  externalDocs: {
                    url: 'https://core.telegram.org/bots/api/#inlinequeryresultcachedvoice',
                  },
                },
              ),
              Type.Object(
                {
                  description: Type.Optional(
                    Type.String({ description: '*Optional*. Short description of the result' }),
                  ),
                  hide_url: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  id: Type.String({ description: 'Unique identifier for this result, 1-64 Bytes' }),
                  input_message_content: Type.Union(
                    [
                      Type.Object(
                        {
                          disable_web_page_preview: Type.Optional(
                            Codec(
                              Type.String({
                                pattern:
                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                              }),
                            )
                              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                              .Encode((value) => (value ? 'true' : 'false')),
                          ),
                          entities: Type.Optional(
                            Type.Array(
                              Type.Object(
                                {
                                  language: Type.Optional(
                                    Type.String({
                                      description:
                                        '*Optional*. For “pre” only, the programming language of the entity text',
                                    }),
                                  ),
                                  length: Codec(
                                    Type.Refine(
                                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                      (value) => Number.isSafeInteger(Number(value)),
                                      () => 'must be a safe integer',
                                    ),
                                  )
                                    .Decode((value) => Number(value))
                                    .Encode((value) => String(value)),
                                  offset: Codec(
                                    Type.Refine(
                                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                      (value) => Number.isSafeInteger(Number(value)),
                                      () => 'must be a safe integer',
                                    ),
                                  )
                                    .Decode((value) => Number(value))
                                    .Encode((value) => String(value)),
                                  type: Type.Union(
                                    [
                                      Type.Literal('mention'),
                                      Type.Literal('hashtag'),
                                      Type.Literal('cashtag'),
                                      Type.Literal('bot_command'),
                                      Type.Literal('url'),
                                      Type.Literal('email'),
                                      Type.Literal('phone_number'),
                                      Type.Literal('bold'),
                                      Type.Literal('italic'),
                                      Type.Literal('underline'),
                                      Type.Literal('strikethrough'),
                                      Type.Literal('code'),
                                      Type.Literal('pre'),
                                      Type.Literal('text_link'),
                                      Type.Literal('text_mention'),
                                    ],
                                    {
                                      description:
                                        'Type of the entity. Can be “mention” (`@username`), “hashtag” (`#hashtag`), “cashtag” (`$USD`), “bot\\_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone\\_number” (`+1-212-555-0123`), “bold” (**bold text**), “italic” (*italic text*), “underline” (underlined text), “strikethrough” (strikethrough text), “code” (monowidth string), “pre” (monowidth block), “text\\_link” (for clickable text URLs), “text\\_mention” (for users [without usernames](https://telegram.org/blog/edit#new-mentions))',
                                    },
                                  ),
                                  url: Type.Optional(
                                    Type.String({
                                      description:
                                        '*Optional*. For “text\\_link” only, url that will be opened after user taps on the text',
                                    }),
                                  ),
                                  user: Type.Optional(
                                    Type.Object(
                                      {
                                        can_join_groups: Type.Optional(
                                          Codec(
                                            Type.String({
                                              pattern:
                                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                            }),
                                          )
                                            .Decode((value) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                            )
                                            .Encode((value) => (value ? 'true' : 'false')),
                                        ),
                                        can_read_all_group_messages: Type.Optional(
                                          Codec(
                                            Type.String({
                                              pattern:
                                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                            }),
                                          )
                                            .Decode((value) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                            )
                                            .Encode((value) => (value ? 'true' : 'false')),
                                        ),
                                        first_name: Type.String({
                                          description: "User's or bot's first name",
                                        }),
                                        id: Codec(
                                          Type.Refine(
                                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                            (value) => Number.isSafeInteger(Number(value)),
                                            () => 'must be a safe integer',
                                          ),
                                        )
                                          .Decode((value) => Number(value))
                                          .Encode((value) => String(value)),
                                        is_bot: Codec(
                                          Type.String({
                                            pattern:
                                              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                          }),
                                        )
                                          .Decode((value) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                          )
                                          .Encode((value) => (value ? 'true' : 'false')),
                                        language_code: Type.Optional(
                                          Type.String({
                                            description:
                                              "*Optional*. [IETF language tag](https://en.wikipedia.org/wiki/IETF_language_tag) of the user's language",
                                          }),
                                        ),
                                        last_name: Type.Optional(
                                          Type.String({
                                            description: "*Optional*. User's or bot's last name",
                                          }),
                                        ),
                                        supports_inline_queries: Type.Optional(
                                          Codec(
                                            Type.String({
                                              pattern:
                                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                            }),
                                          )
                                            .Decode((value) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                            )
                                            .Encode((value) => (value ? 'true' : 'false')),
                                        ),
                                        username: Type.Optional(
                                          Type.String({
                                            description: "*Optional*. User's or bot's username",
                                          }),
                                        ),
                                      },
                                      {
                                        description:
                                          'This object represents a Telegram user or bot.',
                                        externalDocs: {
                                          url: 'https://core.telegram.org/bots/api/#user',
                                        },
                                      },
                                    ),
                                  ),
                                },
                                {
                                  description:
                                    'This object represents one special entity in a text message. For example, hashtags, usernames, URLs, etc.',
                                  externalDocs: {
                                    url: 'https://core.telegram.org/bots/api/#messageentity',
                                  },
                                },
                              ),
                              {
                                description:
                                  '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                              },
                            ),
                          ),
                          message_text: Type.String({
                            description: 'Text of the message to be sent, 1-4096 characters',
                          }),
                          parse_mode: Type.Optional(
                            Type.String({
                              description:
                                '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                            }),
                          ),
                        },
                        {
                          description:
                            'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                          externalDocs: {
                            url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                          },
                        },
                      ),
                      Type.Object(
                        {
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
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                          ),
                          latitude: Codec(
                            Type.Refine(
                              Type.String({
                                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                              }),
                              (value) => Number.isFinite(Number(value)),
                              () => 'must be a finite number',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          live_period: Type.Optional(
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
                          longitude: Codec(
                            Type.Refine(
                              Type.String({
                                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                              }),
                              (value) => Number.isFinite(Number(value)),
                              () => 'must be a finite number',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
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
                        },
                        {
                          description:
                            'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                          externalDocs: {
                            url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                          },
                        },
                      ),
                      Type.Object(
                        {
                          address: Type.String({ description: 'Address of the venue' }),
                          foursquare_id: Type.Optional(
                            Type.String({
                              description:
                                '*Optional*. Foursquare identifier of the venue, if known',
                            }),
                          ),
                          foursquare_type: Type.Optional(
                            Type.String({
                              description:
                                '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                            }),
                          ),
                          google_place_id: Type.Optional(
                            Type.String({
                              description: '*Optional*. Google Places identifier of the venue',
                            }),
                          ),
                          google_place_type: Type.Optional(
                            Type.String({
                              description:
                                '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                            }),
                          ),
                          latitude: Codec(
                            Type.Refine(
                              Type.String({
                                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                              }),
                              (value) => Number.isFinite(Number(value)),
                              () => 'must be a finite number',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          longitude: Codec(
                            Type.Refine(
                              Type.String({
                                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                              }),
                              (value) => Number.isFinite(Number(value)),
                              () => 'must be a finite number',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          title: Type.String({ description: 'Name of the venue' }),
                        },
                        {
                          description:
                            'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                          externalDocs: {
                            url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                          },
                        },
                      ),
                      InputContactMessageContentSchema,
                    ],
                    {
                      description:
                        'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                      externalDocs: {
                        url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                      },
                    },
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
                                          .Decode((value) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                          )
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
                                      externalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#loginurl',
                                      },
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
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                        },
                      },
                    ),
                  ),
                  thumb_height: Type.Optional(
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
                  thumb_url: Type.Optional(
                    Type.String({ description: '*Optional*. Url of the thumbnail for the result' }),
                  ),
                  thumb_width: Type.Optional(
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
                  title: Type.String({ description: 'Title of the result' }),
                  type: Type.String({ description: 'Type of the result, must be *article*' }),
                  url: Type.Optional(Type.String({ description: '*Optional*. URL of the result' })),
                },
                {
                  description: 'Represents a link to an article or web page.',
                  externalDocs: {
                    url: 'https://core.telegram.org/bots/api/#inlinequeryresultarticle',
                  },
                },
              ),
              Type.Object(
                {
                  audio_duration: Type.Optional(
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
                  audio_url: Type.String({ description: 'A valid URL for the audio file' }),
                  caption: Type.Optional(
                    Type.String({
                      description: '*Optional*. Caption, 0-1024 characters after entities parsing',
                    }),
                  ),
                  caption_entities: Type.Optional(
                    Type.Array(
                      Type.Object(
                        {
                          language: Type.Optional(
                            Type.String({
                              description:
                                '*Optional*. For “pre” only, the programming language of the entity text',
                            }),
                          ),
                          length: Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          offset: Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          type: Type.Union(
                            [
                              Type.Literal('mention'),
                              Type.Literal('hashtag'),
                              Type.Literal('cashtag'),
                              Type.Literal('bot_command'),
                              Type.Literal('url'),
                              Type.Literal('email'),
                              Type.Literal('phone_number'),
                              Type.Literal('bold'),
                              Type.Literal('italic'),
                              Type.Literal('underline'),
                              Type.Literal('strikethrough'),
                              Type.Literal('code'),
                              Type.Literal('pre'),
                              Type.Literal('text_link'),
                              Type.Literal('text_mention'),
                            ],
                            {
                              description:
                                'Type of the entity. Can be “mention” (`@username`), “hashtag” (`#hashtag`), “cashtag” (`$USD`), “bot\\_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone\\_number” (`+1-212-555-0123`), “bold” (**bold text**), “italic” (*italic text*), “underline” (underlined text), “strikethrough” (strikethrough text), “code” (monowidth string), “pre” (monowidth block), “text\\_link” (for clickable text URLs), “text\\_mention” (for users [without usernames](https://telegram.org/blog/edit#new-mentions))',
                            },
                          ),
                          url: Type.Optional(
                            Type.String({
                              description:
                                '*Optional*. For “text\\_link” only, url that will be opened after user taps on the text',
                            }),
                          ),
                          user: Type.Optional(
                            Type.Object(
                              {
                                can_join_groups: Type.Optional(
                                  Codec(
                                    Type.String({
                                      pattern:
                                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                    }),
                                  )
                                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                    .Encode((value) => (value ? 'true' : 'false')),
                                ),
                                can_read_all_group_messages: Type.Optional(
                                  Codec(
                                    Type.String({
                                      pattern:
                                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                    }),
                                  )
                                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                    .Encode((value) => (value ? 'true' : 'false')),
                                ),
                                first_name: Type.String({
                                  description: "User's or bot's first name",
                                }),
                                id: Codec(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                is_bot: Codec(
                                  Type.String({
                                    pattern:
                                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                  }),
                                )
                                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                  .Encode((value) => (value ? 'true' : 'false')),
                                language_code: Type.Optional(
                                  Type.String({
                                    description:
                                      "*Optional*. [IETF language tag](https://en.wikipedia.org/wiki/IETF_language_tag) of the user's language",
                                  }),
                                ),
                                last_name: Type.Optional(
                                  Type.String({
                                    description: "*Optional*. User's or bot's last name",
                                  }),
                                ),
                                supports_inline_queries: Type.Optional(
                                  Codec(
                                    Type.String({
                                      pattern:
                                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                    }),
                                  )
                                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                    .Encode((value) => (value ? 'true' : 'false')),
                                ),
                                username: Type.Optional(
                                  Type.String({
                                    description: "*Optional*. User's or bot's username",
                                  }),
                                ),
                              },
                              {
                                description: 'This object represents a Telegram user or bot.',
                                externalDocs: { url: 'https://core.telegram.org/bots/api/#user' },
                              },
                            ),
                          ),
                        },
                        {
                          description:
                            'This object represents one special entity in a text message. For example, hashtags, usernames, URLs, etc.',
                          externalDocs: {
                            url: 'https://core.telegram.org/bots/api/#messageentity',
                          },
                        },
                      ),
                      {
                        description:
                          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
                      },
                    ),
                  ),
                  id: Type.String({ description: 'Unique identifier for this result, 1-64 bytes' }),
                  input_message_content: Type.Optional(
                    Type.Union(
                      [
                        Type.Object(
                          {
                            disable_web_page_preview: Type.Optional(
                              Codec(
                                Type.String({
                                  pattern:
                                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                }),
                              )
                                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                .Encode((value) => (value ? 'true' : 'false')),
                            ),
                            entities: Type.Optional(
                              Type.Array(
                                Type.Object(
                                  {
                                    language: Type.Optional(
                                      Type.String({
                                        description:
                                          '*Optional*. For “pre” only, the programming language of the entity text',
                                      }),
                                    ),
                                    length: Codec(
                                      Type.Refine(
                                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                        (value) => Number.isSafeInteger(Number(value)),
                                        () => 'must be a safe integer',
                                      ),
                                    )
                                      .Decode((value) => Number(value))
                                      .Encode((value) => String(value)),
                                    offset: Codec(
                                      Type.Refine(
                                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                        (value) => Number.isSafeInteger(Number(value)),
                                        () => 'must be a safe integer',
                                      ),
                                    )
                                      .Decode((value) => Number(value))
                                      .Encode((value) => String(value)),
                                    type: Type.Union(
                                      [
                                        Type.Literal('mention'),
                                        Type.Literal('hashtag'),
                                        Type.Literal('cashtag'),
                                        Type.Literal('bot_command'),
                                        Type.Literal('url'),
                                        Type.Literal('email'),
                                        Type.Literal('phone_number'),
                                        Type.Literal('bold'),
                                        Type.Literal('italic'),
                                        Type.Literal('underline'),
                                        Type.Literal('strikethrough'),
                                        Type.Literal('code'),
                                        Type.Literal('pre'),
                                        Type.Literal('text_link'),
                                        Type.Literal('text_mention'),
                                      ],
                                      {
                                        description:
                                          'Type of the entity. Can be “mention” (`@username`), “hashtag” (`#hashtag`), “cashtag” (`$USD`), “bot\\_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone\\_number” (`+1-212-555-0123`), “bold” (**bold text**), “italic” (*italic text*), “underline” (underlined text), “strikethrough” (strikethrough text), “code” (monowidth string), “pre” (monowidth block), “text\\_link” (for clickable text URLs), “text\\_mention” (for users [without usernames](https://telegram.org/blog/edit#new-mentions))',
                                      },
                                    ),
                                    url: Type.Optional(
                                      Type.String({
                                        description:
                                          '*Optional*. For “text\\_link” only, url that will be opened after user taps on the text',
                                      }),
                                    ),
                                    user: Type.Optional(
                                      Type.Object(
                                        {
                                          can_join_groups: Type.Optional(
                                            Codec(
                                              Type.String({
                                                pattern:
                                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                              }),
                                            )
                                              .Decode((value) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                              )
                                              .Encode((value) => (value ? 'true' : 'false')),
                                          ),
                                          can_read_all_group_messages: Type.Optional(
                                            Codec(
                                              Type.String({
                                                pattern:
                                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                              }),
                                            )
                                              .Decode((value) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                              )
                                              .Encode((value) => (value ? 'true' : 'false')),
                                          ),
                                          first_name: Type.String({
                                            description: "User's or bot's first name",
                                          }),
                                          id: Codec(
                                            Type.Refine(
                                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                              (value) => Number.isSafeInteger(Number(value)),
                                              () => 'must be a safe integer',
                                            ),
                                          )
                                            .Decode((value) => Number(value))
                                            .Encode((value) => String(value)),
                                          is_bot: Codec(
                                            Type.String({
                                              pattern:
                                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                            }),
                                          )
                                            .Decode((value) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                            )
                                            .Encode((value) => (value ? 'true' : 'false')),
                                          language_code: Type.Optional(
                                            Type.String({
                                              description:
                                                "*Optional*. [IETF language tag](https://en.wikipedia.org/wiki/IETF_language_tag) of the user's language",
                                            }),
                                          ),
                                          last_name: Type.Optional(
                                            Type.String({
                                              description: "*Optional*. User's or bot's last name",
                                            }),
                                          ),
                                          supports_inline_queries: Type.Optional(
                                            Codec(
                                              Type.String({
                                                pattern:
                                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                              }),
                                            )
                                              .Decode((value) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                              )
                                              .Encode((value) => (value ? 'true' : 'false')),
                                          ),
                                          username: Type.Optional(
                                            Type.String({
                                              description: "*Optional*. User's or bot's username",
                                            }),
                                          ),
                                        },
                                        {
                                          description:
                                            'This object represents a Telegram user or bot.',
                                          externalDocs: {
                                            url: 'https://core.telegram.org/bots/api/#user',
                                          },
                                        },
                                      ),
                                    ),
                                  },
                                  {
                                    description:
                                      'This object represents one special entity in a text message. For example, hashtags, usernames, URLs, etc.',
                                    externalDocs: {
                                      url: 'https://core.telegram.org/bots/api/#messageentity',
                                    },
                                  },
                                ),
                                {
                                  description:
                                    '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                                },
                              ),
                            ),
                            message_text: Type.String({
                              description: 'Text of the message to be sent, 1-4096 characters',
                            }),
                            parse_mode: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                              }),
                            ),
                          },
                          {
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                            },
                          },
                        ),
                        Type.Object(
                          {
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
                                  Type.String({
                                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                  }),
                                  (value) => Number.isFinite(Number(value)),
                                  () => 'must be a finite number',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                            ),
                            latitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            live_period: Type.Optional(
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
                            longitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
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
                          },
                          {
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                            },
                          },
                        ),
                        Type.Object(
                          {
                            address: Type.String({ description: 'Address of the venue' }),
                            foursquare_id: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Foursquare identifier of the venue, if known',
                              }),
                            ),
                            foursquare_type: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                              }),
                            ),
                            google_place_id: Type.Optional(
                              Type.String({
                                description: '*Optional*. Google Places identifier of the venue',
                              }),
                            ),
                            google_place_type: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                              }),
                            ),
                            latitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            longitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            title: Type.String({ description: 'Name of the venue' }),
                          },
                          {
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                            },
                          },
                        ),
                        InputContactMessageContentSchema,
                      ],
                      {
                        description:
                          'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                        },
                      },
                    ),
                  ),
                  parse_mode: Type.Optional(
                    Type.String({
                      description:
                        '*Optional*. Mode for parsing entities in the audio caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                    }),
                  ),
                  performer: Type.Optional(Type.String({ description: '*Optional*. Performer' })),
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
                                          .Decode((value) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                          )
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
                                      externalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#loginurl',
                                      },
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
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                        },
                      },
                    ),
                  ),
                  title: Type.String({ description: 'Title' }),
                  type: Type.String({ description: 'Type of the result, must be *audio*' }),
                },
                {
                  description:
                    'Represents a link to an MP3 audio file. By default, this audio file will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the audio.',
                  externalDocs: {
                    url: 'https://core.telegram.org/bots/api/#inlinequeryresultaudio',
                  },
                },
              ),
              Type.Object(
                {
                  first_name: Type.String({ description: "Contact's first name" }),
                  id: Type.String({ description: 'Unique identifier for this result, 1-64 Bytes' }),
                  input_message_content: Type.Optional(
                    Type.Union(
                      [
                        Type.Object(
                          {
                            disable_web_page_preview: Type.Optional(
                              Codec(
                                Type.String({
                                  pattern:
                                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                }),
                              )
                                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                .Encode((value) => (value ? 'true' : 'false')),
                            ),
                            entities: Type.Optional(
                              Type.Array(
                                Type.Object(
                                  {
                                    language: Type.Optional(
                                      Type.String({
                                        description:
                                          '*Optional*. For “pre” only, the programming language of the entity text',
                                      }),
                                    ),
                                    length: Codec(
                                      Type.Refine(
                                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                        (value) => Number.isSafeInteger(Number(value)),
                                        () => 'must be a safe integer',
                                      ),
                                    )
                                      .Decode((value) => Number(value))
                                      .Encode((value) => String(value)),
                                    offset: Codec(
                                      Type.Refine(
                                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                        (value) => Number.isSafeInteger(Number(value)),
                                        () => 'must be a safe integer',
                                      ),
                                    )
                                      .Decode((value) => Number(value))
                                      .Encode((value) => String(value)),
                                    type: Type.Union(
                                      [
                                        Type.Literal('mention'),
                                        Type.Literal('hashtag'),
                                        Type.Literal('cashtag'),
                                        Type.Literal('bot_command'),
                                        Type.Literal('url'),
                                        Type.Literal('email'),
                                        Type.Literal('phone_number'),
                                        Type.Literal('bold'),
                                        Type.Literal('italic'),
                                        Type.Literal('underline'),
                                        Type.Literal('strikethrough'),
                                        Type.Literal('code'),
                                        Type.Literal('pre'),
                                        Type.Literal('text_link'),
                                        Type.Literal('text_mention'),
                                      ],
                                      {
                                        description:
                                          'Type of the entity. Can be “mention” (`@username`), “hashtag” (`#hashtag`), “cashtag” (`$USD`), “bot\\_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone\\_number” (`+1-212-555-0123`), “bold” (**bold text**), “italic” (*italic text*), “underline” (underlined text), “strikethrough” (strikethrough text), “code” (monowidth string), “pre” (monowidth block), “text\\_link” (for clickable text URLs), “text\\_mention” (for users [without usernames](https://telegram.org/blog/edit#new-mentions))',
                                      },
                                    ),
                                    url: Type.Optional(
                                      Type.String({
                                        description:
                                          '*Optional*. For “text\\_link” only, url that will be opened after user taps on the text',
                                      }),
                                    ),
                                    user: Type.Optional(
                                      Type.Object(
                                        {
                                          can_join_groups: Type.Optional(
                                            Codec(
                                              Type.String({
                                                pattern:
                                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                              }),
                                            )
                                              .Decode((value) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                              )
                                              .Encode((value) => (value ? 'true' : 'false')),
                                          ),
                                          can_read_all_group_messages: Type.Optional(
                                            Codec(
                                              Type.String({
                                                pattern:
                                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                              }),
                                            )
                                              .Decode((value) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                              )
                                              .Encode((value) => (value ? 'true' : 'false')),
                                          ),
                                          first_name: Type.String({
                                            description: "User's or bot's first name",
                                          }),
                                          id: Codec(
                                            Type.Refine(
                                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                              (value) => Number.isSafeInteger(Number(value)),
                                              () => 'must be a safe integer',
                                            ),
                                          )
                                            .Decode((value) => Number(value))
                                            .Encode((value) => String(value)),
                                          is_bot: Codec(
                                            Type.String({
                                              pattern:
                                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                            }),
                                          )
                                            .Decode((value) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                            )
                                            .Encode((value) => (value ? 'true' : 'false')),
                                          language_code: Type.Optional(
                                            Type.String({
                                              description:
                                                "*Optional*. [IETF language tag](https://en.wikipedia.org/wiki/IETF_language_tag) of the user's language",
                                            }),
                                          ),
                                          last_name: Type.Optional(
                                            Type.String({
                                              description: "*Optional*. User's or bot's last name",
                                            }),
                                          ),
                                          supports_inline_queries: Type.Optional(
                                            Codec(
                                              Type.String({
                                                pattern:
                                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                              }),
                                            )
                                              .Decode((value) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                              )
                                              .Encode((value) => (value ? 'true' : 'false')),
                                          ),
                                          username: Type.Optional(
                                            Type.String({
                                              description: "*Optional*. User's or bot's username",
                                            }),
                                          ),
                                        },
                                        {
                                          description:
                                            'This object represents a Telegram user or bot.',
                                          externalDocs: {
                                            url: 'https://core.telegram.org/bots/api/#user',
                                          },
                                        },
                                      ),
                                    ),
                                  },
                                  {
                                    description:
                                      'This object represents one special entity in a text message. For example, hashtags, usernames, URLs, etc.',
                                    externalDocs: {
                                      url: 'https://core.telegram.org/bots/api/#messageentity',
                                    },
                                  },
                                ),
                                {
                                  description:
                                    '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                                },
                              ),
                            ),
                            message_text: Type.String({
                              description: 'Text of the message to be sent, 1-4096 characters',
                            }),
                            parse_mode: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                              }),
                            ),
                          },
                          {
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                            },
                          },
                        ),
                        Type.Object(
                          {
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
                                  Type.String({
                                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                  }),
                                  (value) => Number.isFinite(Number(value)),
                                  () => 'must be a finite number',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                            ),
                            latitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            live_period: Type.Optional(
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
                            longitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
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
                          },
                          {
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                            },
                          },
                        ),
                        Type.Object(
                          {
                            address: Type.String({ description: 'Address of the venue' }),
                            foursquare_id: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Foursquare identifier of the venue, if known',
                              }),
                            ),
                            foursquare_type: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                              }),
                            ),
                            google_place_id: Type.Optional(
                              Type.String({
                                description: '*Optional*. Google Places identifier of the venue',
                              }),
                            ),
                            google_place_type: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                              }),
                            ),
                            latitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            longitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            title: Type.String({ description: 'Name of the venue' }),
                          },
                          {
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                            },
                          },
                        ),
                        InputContactMessageContentSchema,
                      ],
                      {
                        description:
                          'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                        },
                      },
                    ),
                  ),
                  last_name: Type.Optional(
                    Type.String({ description: "*Optional*. Contact's last name" }),
                  ),
                  phone_number: Type.String({ description: "Contact's phone number" }),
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
                                          .Decode((value) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                          )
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
                                      externalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#loginurl',
                                      },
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
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                        },
                      },
                    ),
                  ),
                  thumb_height: Type.Optional(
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
                  thumb_url: Type.Optional(
                    Type.String({ description: '*Optional*. Url of the thumbnail for the result' }),
                  ),
                  thumb_width: Type.Optional(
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
                  type: Type.String({ description: 'Type of the result, must be *contact*' }),
                  vcard: Type.Optional(
                    Type.String({
                      description:
                        '*Optional*. Additional data about the contact in the form of a [vCard](https://en.wikipedia.org/wiki/VCard), 0-2048 bytes',
                    }),
                  ),
                },
                {
                  description:
                    'Represents a contact with a phone number. By default, this contact will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the contact.',
                  externalDocs: {
                    url: 'https://core.telegram.org/bots/api/#inlinequeryresultcontact',
                  },
                },
              ),
              Type.Object(
                {
                  game_short_name: Type.String({ description: 'Short name of the game' }),
                  id: Type.String({ description: 'Unique identifier for this result, 1-64 bytes' }),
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
                                          .Decode((value) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                          )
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
                                      externalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#loginurl',
                                      },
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
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                        },
                      },
                    ),
                  ),
                  type: Type.String({ description: 'Type of the result, must be *game*' }),
                },
                {
                  description: 'Represents a [Game](https://core.telegram.org/bots/api/#games).',
                  externalDocs: {
                    url: 'https://core.telegram.org/bots/api/#inlinequeryresultgame',
                  },
                },
              ),
              Type.Object(
                {
                  caption: Type.Optional(
                    Type.String({
                      description:
                        '*Optional*. Caption of the document to be sent, 0-1024 characters after entities parsing',
                    }),
                  ),
                  caption_entities: Type.Optional(
                    Type.Array(
                      Type.Object(
                        {
                          language: Type.Optional(
                            Type.String({
                              description:
                                '*Optional*. For “pre” only, the programming language of the entity text',
                            }),
                          ),
                          length: Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          offset: Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          type: Type.Union(
                            [
                              Type.Literal('mention'),
                              Type.Literal('hashtag'),
                              Type.Literal('cashtag'),
                              Type.Literal('bot_command'),
                              Type.Literal('url'),
                              Type.Literal('email'),
                              Type.Literal('phone_number'),
                              Type.Literal('bold'),
                              Type.Literal('italic'),
                              Type.Literal('underline'),
                              Type.Literal('strikethrough'),
                              Type.Literal('code'),
                              Type.Literal('pre'),
                              Type.Literal('text_link'),
                              Type.Literal('text_mention'),
                            ],
                            {
                              description:
                                'Type of the entity. Can be “mention” (`@username`), “hashtag” (`#hashtag`), “cashtag” (`$USD`), “bot\\_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone\\_number” (`+1-212-555-0123`), “bold” (**bold text**), “italic” (*italic text*), “underline” (underlined text), “strikethrough” (strikethrough text), “code” (monowidth string), “pre” (monowidth block), “text\\_link” (for clickable text URLs), “text\\_mention” (for users [without usernames](https://telegram.org/blog/edit#new-mentions))',
                            },
                          ),
                          url: Type.Optional(
                            Type.String({
                              description:
                                '*Optional*. For “text\\_link” only, url that will be opened after user taps on the text',
                            }),
                          ),
                          user: Type.Optional(
                            Type.Object(
                              {
                                can_join_groups: Type.Optional(
                                  Codec(
                                    Type.String({
                                      pattern:
                                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                    }),
                                  )
                                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                    .Encode((value) => (value ? 'true' : 'false')),
                                ),
                                can_read_all_group_messages: Type.Optional(
                                  Codec(
                                    Type.String({
                                      pattern:
                                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                    }),
                                  )
                                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                    .Encode((value) => (value ? 'true' : 'false')),
                                ),
                                first_name: Type.String({
                                  description: "User's or bot's first name",
                                }),
                                id: Codec(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                is_bot: Codec(
                                  Type.String({
                                    pattern:
                                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                  }),
                                )
                                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                  .Encode((value) => (value ? 'true' : 'false')),
                                language_code: Type.Optional(
                                  Type.String({
                                    description:
                                      "*Optional*. [IETF language tag](https://en.wikipedia.org/wiki/IETF_language_tag) of the user's language",
                                  }),
                                ),
                                last_name: Type.Optional(
                                  Type.String({
                                    description: "*Optional*. User's or bot's last name",
                                  }),
                                ),
                                supports_inline_queries: Type.Optional(
                                  Codec(
                                    Type.String({
                                      pattern:
                                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                    }),
                                  )
                                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                    .Encode((value) => (value ? 'true' : 'false')),
                                ),
                                username: Type.Optional(
                                  Type.String({
                                    description: "*Optional*. User's or bot's username",
                                  }),
                                ),
                              },
                              {
                                description: 'This object represents a Telegram user or bot.',
                                externalDocs: { url: 'https://core.telegram.org/bots/api/#user' },
                              },
                            ),
                          ),
                        },
                        {
                          description:
                            'This object represents one special entity in a text message. For example, hashtags, usernames, URLs, etc.',
                          externalDocs: {
                            url: 'https://core.telegram.org/bots/api/#messageentity',
                          },
                        },
                      ),
                      {
                        description:
                          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
                      },
                    ),
                  ),
                  description: Type.Optional(
                    Type.String({ description: '*Optional*. Short description of the result' }),
                  ),
                  document_url: Type.String({ description: 'A valid URL for the file' }),
                  id: Type.String({ description: 'Unique identifier for this result, 1-64 bytes' }),
                  input_message_content: Type.Optional(
                    Type.Union(
                      [
                        Type.Object(
                          {
                            disable_web_page_preview: Type.Optional(
                              Codec(
                                Type.String({
                                  pattern:
                                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                }),
                              )
                                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                .Encode((value) => (value ? 'true' : 'false')),
                            ),
                            entities: Type.Optional(
                              Type.Array(
                                Type.Object(
                                  {
                                    language: Type.Optional(
                                      Type.String({
                                        description:
                                          '*Optional*. For “pre” only, the programming language of the entity text',
                                      }),
                                    ),
                                    length: Codec(
                                      Type.Refine(
                                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                        (value) => Number.isSafeInteger(Number(value)),
                                        () => 'must be a safe integer',
                                      ),
                                    )
                                      .Decode((value) => Number(value))
                                      .Encode((value) => String(value)),
                                    offset: Codec(
                                      Type.Refine(
                                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                        (value) => Number.isSafeInteger(Number(value)),
                                        () => 'must be a safe integer',
                                      ),
                                    )
                                      .Decode((value) => Number(value))
                                      .Encode((value) => String(value)),
                                    type: Type.Union(
                                      [
                                        Type.Literal('mention'),
                                        Type.Literal('hashtag'),
                                        Type.Literal('cashtag'),
                                        Type.Literal('bot_command'),
                                        Type.Literal('url'),
                                        Type.Literal('email'),
                                        Type.Literal('phone_number'),
                                        Type.Literal('bold'),
                                        Type.Literal('italic'),
                                        Type.Literal('underline'),
                                        Type.Literal('strikethrough'),
                                        Type.Literal('code'),
                                        Type.Literal('pre'),
                                        Type.Literal('text_link'),
                                        Type.Literal('text_mention'),
                                      ],
                                      {
                                        description:
                                          'Type of the entity. Can be “mention” (`@username`), “hashtag” (`#hashtag`), “cashtag” (`$USD`), “bot\\_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone\\_number” (`+1-212-555-0123`), “bold” (**bold text**), “italic” (*italic text*), “underline” (underlined text), “strikethrough” (strikethrough text), “code” (monowidth string), “pre” (monowidth block), “text\\_link” (for clickable text URLs), “text\\_mention” (for users [without usernames](https://telegram.org/blog/edit#new-mentions))',
                                      },
                                    ),
                                    url: Type.Optional(
                                      Type.String({
                                        description:
                                          '*Optional*. For “text\\_link” only, url that will be opened after user taps on the text',
                                      }),
                                    ),
                                    user: Type.Optional(
                                      Type.Object(
                                        {
                                          can_join_groups: Type.Optional(
                                            Codec(
                                              Type.String({
                                                pattern:
                                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                              }),
                                            )
                                              .Decode((value) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                              )
                                              .Encode((value) => (value ? 'true' : 'false')),
                                          ),
                                          can_read_all_group_messages: Type.Optional(
                                            Codec(
                                              Type.String({
                                                pattern:
                                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                              }),
                                            )
                                              .Decode((value) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                              )
                                              .Encode((value) => (value ? 'true' : 'false')),
                                          ),
                                          first_name: Type.String({
                                            description: "User's or bot's first name",
                                          }),
                                          id: Codec(
                                            Type.Refine(
                                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                              (value) => Number.isSafeInteger(Number(value)),
                                              () => 'must be a safe integer',
                                            ),
                                          )
                                            .Decode((value) => Number(value))
                                            .Encode((value) => String(value)),
                                          is_bot: Codec(
                                            Type.String({
                                              pattern:
                                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                            }),
                                          )
                                            .Decode((value) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                            )
                                            .Encode((value) => (value ? 'true' : 'false')),
                                          language_code: Type.Optional(
                                            Type.String({
                                              description:
                                                "*Optional*. [IETF language tag](https://en.wikipedia.org/wiki/IETF_language_tag) of the user's language",
                                            }),
                                          ),
                                          last_name: Type.Optional(
                                            Type.String({
                                              description: "*Optional*. User's or bot's last name",
                                            }),
                                          ),
                                          supports_inline_queries: Type.Optional(
                                            Codec(
                                              Type.String({
                                                pattern:
                                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                              }),
                                            )
                                              .Decode((value) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                              )
                                              .Encode((value) => (value ? 'true' : 'false')),
                                          ),
                                          username: Type.Optional(
                                            Type.String({
                                              description: "*Optional*. User's or bot's username",
                                            }),
                                          ),
                                        },
                                        {
                                          description:
                                            'This object represents a Telegram user or bot.',
                                          externalDocs: {
                                            url: 'https://core.telegram.org/bots/api/#user',
                                          },
                                        },
                                      ),
                                    ),
                                  },
                                  {
                                    description:
                                      'This object represents one special entity in a text message. For example, hashtags, usernames, URLs, etc.',
                                    externalDocs: {
                                      url: 'https://core.telegram.org/bots/api/#messageentity',
                                    },
                                  },
                                ),
                                {
                                  description:
                                    '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                                },
                              ),
                            ),
                            message_text: Type.String({
                              description: 'Text of the message to be sent, 1-4096 characters',
                            }),
                            parse_mode: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                              }),
                            ),
                          },
                          {
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                            },
                          },
                        ),
                        Type.Object(
                          {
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
                                  Type.String({
                                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                  }),
                                  (value) => Number.isFinite(Number(value)),
                                  () => 'must be a finite number',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                            ),
                            latitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            live_period: Type.Optional(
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
                            longitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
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
                          },
                          {
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                            },
                          },
                        ),
                        Type.Object(
                          {
                            address: Type.String({ description: 'Address of the venue' }),
                            foursquare_id: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Foursquare identifier of the venue, if known',
                              }),
                            ),
                            foursquare_type: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                              }),
                            ),
                            google_place_id: Type.Optional(
                              Type.String({
                                description: '*Optional*. Google Places identifier of the venue',
                              }),
                            ),
                            google_place_type: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                              }),
                            ),
                            latitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            longitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            title: Type.String({ description: 'Name of the venue' }),
                          },
                          {
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                            },
                          },
                        ),
                        InputContactMessageContentSchema,
                      ],
                      {
                        description:
                          'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                        },
                      },
                    ),
                  ),
                  mime_type: Type.Union(
                    [Type.Literal('application/pdf'), Type.Literal('application/zip')],
                    {
                      description:
                        'Mime type of the content of the file, either “application/pdf” or “application/zip”',
                    },
                  ),
                  parse_mode: Type.Optional(
                    Type.String({
                      description:
                        '*Optional*. Mode for parsing entities in the document caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                    }),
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
                                          .Decode((value) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                          )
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
                                      externalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#loginurl',
                                      },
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
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                        },
                      },
                    ),
                  ),
                  thumb_height: Type.Optional(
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
                  thumb_url: Type.Optional(
                    Type.String({
                      description: '*Optional*. URL of the thumbnail (jpeg only) for the file',
                    }),
                  ),
                  thumb_width: Type.Optional(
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
                  title: Type.String({ description: 'Title for the result' }),
                  type: Type.String({ description: 'Type of the result, must be *document*' }),
                },
                {
                  description:
                    'Represents a link to a file. By default, this file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the file. Currently, only **.PDF** and **.ZIP** files can be sent using this method.',
                  externalDocs: {
                    url: 'https://core.telegram.org/bots/api/#inlinequeryresultdocument',
                  },
                },
              ),
              Type.Object(
                {
                  caption: Type.Optional(
                    Type.String({
                      description:
                        '*Optional*. Caption of the GIF file to be sent, 0-1024 characters after entities parsing',
                    }),
                  ),
                  caption_entities: Type.Optional(
                    Type.Array(
                      Type.Object(
                        {
                          language: Type.Optional(
                            Type.String({
                              description:
                                '*Optional*. For “pre” only, the programming language of the entity text',
                            }),
                          ),
                          length: Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          offset: Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          type: Type.Union(
                            [
                              Type.Literal('mention'),
                              Type.Literal('hashtag'),
                              Type.Literal('cashtag'),
                              Type.Literal('bot_command'),
                              Type.Literal('url'),
                              Type.Literal('email'),
                              Type.Literal('phone_number'),
                              Type.Literal('bold'),
                              Type.Literal('italic'),
                              Type.Literal('underline'),
                              Type.Literal('strikethrough'),
                              Type.Literal('code'),
                              Type.Literal('pre'),
                              Type.Literal('text_link'),
                              Type.Literal('text_mention'),
                            ],
                            {
                              description:
                                'Type of the entity. Can be “mention” (`@username`), “hashtag” (`#hashtag`), “cashtag” (`$USD`), “bot\\_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone\\_number” (`+1-212-555-0123`), “bold” (**bold text**), “italic” (*italic text*), “underline” (underlined text), “strikethrough” (strikethrough text), “code” (monowidth string), “pre” (monowidth block), “text\\_link” (for clickable text URLs), “text\\_mention” (for users [without usernames](https://telegram.org/blog/edit#new-mentions))',
                            },
                          ),
                          url: Type.Optional(
                            Type.String({
                              description:
                                '*Optional*. For “text\\_link” only, url that will be opened after user taps on the text',
                            }),
                          ),
                          user: Type.Optional(
                            Type.Object(
                              {
                                can_join_groups: Type.Optional(
                                  Codec(
                                    Type.String({
                                      pattern:
                                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                    }),
                                  )
                                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                    .Encode((value) => (value ? 'true' : 'false')),
                                ),
                                can_read_all_group_messages: Type.Optional(
                                  Codec(
                                    Type.String({
                                      pattern:
                                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                    }),
                                  )
                                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                    .Encode((value) => (value ? 'true' : 'false')),
                                ),
                                first_name: Type.String({
                                  description: "User's or bot's first name",
                                }),
                                id: Codec(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                is_bot: Codec(
                                  Type.String({
                                    pattern:
                                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                  }),
                                )
                                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                  .Encode((value) => (value ? 'true' : 'false')),
                                language_code: Type.Optional(
                                  Type.String({
                                    description:
                                      "*Optional*. [IETF language tag](https://en.wikipedia.org/wiki/IETF_language_tag) of the user's language",
                                  }),
                                ),
                                last_name: Type.Optional(
                                  Type.String({
                                    description: "*Optional*. User's or bot's last name",
                                  }),
                                ),
                                supports_inline_queries: Type.Optional(
                                  Codec(
                                    Type.String({
                                      pattern:
                                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                    }),
                                  )
                                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                    .Encode((value) => (value ? 'true' : 'false')),
                                ),
                                username: Type.Optional(
                                  Type.String({
                                    description: "*Optional*. User's or bot's username",
                                  }),
                                ),
                              },
                              {
                                description: 'This object represents a Telegram user or bot.',
                                externalDocs: { url: 'https://core.telegram.org/bots/api/#user' },
                              },
                            ),
                          ),
                        },
                        {
                          description:
                            'This object represents one special entity in a text message. For example, hashtags, usernames, URLs, etc.',
                          externalDocs: {
                            url: 'https://core.telegram.org/bots/api/#messageentity',
                          },
                        },
                      ),
                      {
                        description:
                          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
                      },
                    ),
                  ),
                  gif_duration: Type.Optional(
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
                  gif_height: Type.Optional(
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
                  gif_url: Type.String({
                    description: 'A valid URL for the GIF file. File size must not exceed 1MB',
                  }),
                  gif_width: Type.Optional(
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
                  id: Type.String({ description: 'Unique identifier for this result, 1-64 bytes' }),
                  input_message_content: Type.Optional(
                    Type.Union(
                      [
                        Type.Object(
                          {
                            disable_web_page_preview: Type.Optional(
                              Codec(
                                Type.String({
                                  pattern:
                                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                }),
                              )
                                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                .Encode((value) => (value ? 'true' : 'false')),
                            ),
                            entities: Type.Optional(
                              Type.Array(
                                Type.Object(
                                  {
                                    language: Type.Optional(
                                      Type.String({
                                        description:
                                          '*Optional*. For “pre” only, the programming language of the entity text',
                                      }),
                                    ),
                                    length: Codec(
                                      Type.Refine(
                                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                        (value) => Number.isSafeInteger(Number(value)),
                                        () => 'must be a safe integer',
                                      ),
                                    )
                                      .Decode((value) => Number(value))
                                      .Encode((value) => String(value)),
                                    offset: Codec(
                                      Type.Refine(
                                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                        (value) => Number.isSafeInteger(Number(value)),
                                        () => 'must be a safe integer',
                                      ),
                                    )
                                      .Decode((value) => Number(value))
                                      .Encode((value) => String(value)),
                                    type: Type.Union(
                                      [
                                        Type.Literal('mention'),
                                        Type.Literal('hashtag'),
                                        Type.Literal('cashtag'),
                                        Type.Literal('bot_command'),
                                        Type.Literal('url'),
                                        Type.Literal('email'),
                                        Type.Literal('phone_number'),
                                        Type.Literal('bold'),
                                        Type.Literal('italic'),
                                        Type.Literal('underline'),
                                        Type.Literal('strikethrough'),
                                        Type.Literal('code'),
                                        Type.Literal('pre'),
                                        Type.Literal('text_link'),
                                        Type.Literal('text_mention'),
                                      ],
                                      {
                                        description:
                                          'Type of the entity. Can be “mention” (`@username`), “hashtag” (`#hashtag`), “cashtag” (`$USD`), “bot\\_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone\\_number” (`+1-212-555-0123`), “bold” (**bold text**), “italic” (*italic text*), “underline” (underlined text), “strikethrough” (strikethrough text), “code” (monowidth string), “pre” (monowidth block), “text\\_link” (for clickable text URLs), “text\\_mention” (for users [without usernames](https://telegram.org/blog/edit#new-mentions))',
                                      },
                                    ),
                                    url: Type.Optional(
                                      Type.String({
                                        description:
                                          '*Optional*. For “text\\_link” only, url that will be opened after user taps on the text',
                                      }),
                                    ),
                                    user: Type.Optional(
                                      Type.Object(
                                        {
                                          can_join_groups: Type.Optional(
                                            Codec(
                                              Type.String({
                                                pattern:
                                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                              }),
                                            )
                                              .Decode((value) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                              )
                                              .Encode((value) => (value ? 'true' : 'false')),
                                          ),
                                          can_read_all_group_messages: Type.Optional(
                                            Codec(
                                              Type.String({
                                                pattern:
                                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                              }),
                                            )
                                              .Decode((value) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                              )
                                              .Encode((value) => (value ? 'true' : 'false')),
                                          ),
                                          first_name: Type.String({
                                            description: "User's or bot's first name",
                                          }),
                                          id: Codec(
                                            Type.Refine(
                                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                              (value) => Number.isSafeInteger(Number(value)),
                                              () => 'must be a safe integer',
                                            ),
                                          )
                                            .Decode((value) => Number(value))
                                            .Encode((value) => String(value)),
                                          is_bot: Codec(
                                            Type.String({
                                              pattern:
                                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                            }),
                                          )
                                            .Decode((value) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                            )
                                            .Encode((value) => (value ? 'true' : 'false')),
                                          language_code: Type.Optional(
                                            Type.String({
                                              description:
                                                "*Optional*. [IETF language tag](https://en.wikipedia.org/wiki/IETF_language_tag) of the user's language",
                                            }),
                                          ),
                                          last_name: Type.Optional(
                                            Type.String({
                                              description: "*Optional*. User's or bot's last name",
                                            }),
                                          ),
                                          supports_inline_queries: Type.Optional(
                                            Codec(
                                              Type.String({
                                                pattern:
                                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                              }),
                                            )
                                              .Decode((value) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                              )
                                              .Encode((value) => (value ? 'true' : 'false')),
                                          ),
                                          username: Type.Optional(
                                            Type.String({
                                              description: "*Optional*. User's or bot's username",
                                            }),
                                          ),
                                        },
                                        {
                                          description:
                                            'This object represents a Telegram user or bot.',
                                          externalDocs: {
                                            url: 'https://core.telegram.org/bots/api/#user',
                                          },
                                        },
                                      ),
                                    ),
                                  },
                                  {
                                    description:
                                      'This object represents one special entity in a text message. For example, hashtags, usernames, URLs, etc.',
                                    externalDocs: {
                                      url: 'https://core.telegram.org/bots/api/#messageentity',
                                    },
                                  },
                                ),
                                {
                                  description:
                                    '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                                },
                              ),
                            ),
                            message_text: Type.String({
                              description: 'Text of the message to be sent, 1-4096 characters',
                            }),
                            parse_mode: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                              }),
                            ),
                          },
                          {
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                            },
                          },
                        ),
                        Type.Object(
                          {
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
                                  Type.String({
                                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                  }),
                                  (value) => Number.isFinite(Number(value)),
                                  () => 'must be a finite number',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                            ),
                            latitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            live_period: Type.Optional(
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
                            longitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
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
                          },
                          {
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                            },
                          },
                        ),
                        Type.Object(
                          {
                            address: Type.String({ description: 'Address of the venue' }),
                            foursquare_id: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Foursquare identifier of the venue, if known',
                              }),
                            ),
                            foursquare_type: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                              }),
                            ),
                            google_place_id: Type.Optional(
                              Type.String({
                                description: '*Optional*. Google Places identifier of the venue',
                              }),
                            ),
                            google_place_type: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                              }),
                            ),
                            latitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            longitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            title: Type.String({ description: 'Name of the venue' }),
                          },
                          {
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                            },
                          },
                        ),
                        InputContactMessageContentSchema,
                      ],
                      {
                        description:
                          'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                        },
                      },
                    ),
                  ),
                  parse_mode: Type.Optional(
                    Type.String({
                      description:
                        '*Optional*. Mode for parsing entities in the caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                    }),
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
                                          .Decode((value) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                          )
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
                                      externalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#loginurl',
                                      },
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
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                        },
                      },
                    ),
                  ),
                  thumb_mime_type: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('image/jpeg'),
                        Type.Literal('image/gif'),
                        Type.Literal('video/mp4'),
                      ],
                      {
                        description:
                          '*Optional*. MIME type of the thumbnail, must be one of “image/jpeg”, “image/gif”, or “video/mp4”. Defaults to “image/jpeg”',
                        default: 'image/jpeg',
                      },
                    ),
                  ),
                  thumb_url: Type.String({
                    description:
                      'URL of the static (JPEG or GIF) or animated (MPEG4) thumbnail for the result',
                  }),
                  title: Type.Optional(
                    Type.String({ description: '*Optional*. Title for the result' }),
                  ),
                  type: Type.String({ description: 'Type of the result, must be *gif*' }),
                },
                {
                  description:
                    'Represents a link to an animated GIF file. By default, this animated GIF file will be sent by the user with optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the animation.',
                  externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresultgif' },
                },
              ),
              Type.Object(
                {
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
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  id: Type.String({ description: 'Unique identifier for this result, 1-64 Bytes' }),
                  input_message_content: Type.Optional(
                    Type.Union(
                      [
                        Type.Object(
                          {
                            disable_web_page_preview: Type.Optional(
                              Codec(
                                Type.String({
                                  pattern:
                                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                }),
                              )
                                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                .Encode((value) => (value ? 'true' : 'false')),
                            ),
                            entities: Type.Optional(
                              Type.Array(
                                Type.Object(
                                  {
                                    language: Type.Optional(
                                      Type.String({
                                        description:
                                          '*Optional*. For “pre” only, the programming language of the entity text',
                                      }),
                                    ),
                                    length: Codec(
                                      Type.Refine(
                                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                        (value) => Number.isSafeInteger(Number(value)),
                                        () => 'must be a safe integer',
                                      ),
                                    )
                                      .Decode((value) => Number(value))
                                      .Encode((value) => String(value)),
                                    offset: Codec(
                                      Type.Refine(
                                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                        (value) => Number.isSafeInteger(Number(value)),
                                        () => 'must be a safe integer',
                                      ),
                                    )
                                      .Decode((value) => Number(value))
                                      .Encode((value) => String(value)),
                                    type: Type.Union(
                                      [
                                        Type.Literal('mention'),
                                        Type.Literal('hashtag'),
                                        Type.Literal('cashtag'),
                                        Type.Literal('bot_command'),
                                        Type.Literal('url'),
                                        Type.Literal('email'),
                                        Type.Literal('phone_number'),
                                        Type.Literal('bold'),
                                        Type.Literal('italic'),
                                        Type.Literal('underline'),
                                        Type.Literal('strikethrough'),
                                        Type.Literal('code'),
                                        Type.Literal('pre'),
                                        Type.Literal('text_link'),
                                        Type.Literal('text_mention'),
                                      ],
                                      {
                                        description:
                                          'Type of the entity. Can be “mention” (`@username`), “hashtag” (`#hashtag`), “cashtag” (`$USD`), “bot\\_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone\\_number” (`+1-212-555-0123`), “bold” (**bold text**), “italic” (*italic text*), “underline” (underlined text), “strikethrough” (strikethrough text), “code” (monowidth string), “pre” (monowidth block), “text\\_link” (for clickable text URLs), “text\\_mention” (for users [without usernames](https://telegram.org/blog/edit#new-mentions))',
                                      },
                                    ),
                                    url: Type.Optional(
                                      Type.String({
                                        description:
                                          '*Optional*. For “text\\_link” only, url that will be opened after user taps on the text',
                                      }),
                                    ),
                                    user: Type.Optional(
                                      Type.Object(
                                        {
                                          can_join_groups: Type.Optional(
                                            Codec(
                                              Type.String({
                                                pattern:
                                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                              }),
                                            )
                                              .Decode((value) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                              )
                                              .Encode((value) => (value ? 'true' : 'false')),
                                          ),
                                          can_read_all_group_messages: Type.Optional(
                                            Codec(
                                              Type.String({
                                                pattern:
                                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                              }),
                                            )
                                              .Decode((value) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                              )
                                              .Encode((value) => (value ? 'true' : 'false')),
                                          ),
                                          first_name: Type.String({
                                            description: "User's or bot's first name",
                                          }),
                                          id: Codec(
                                            Type.Refine(
                                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                              (value) => Number.isSafeInteger(Number(value)),
                                              () => 'must be a safe integer',
                                            ),
                                          )
                                            .Decode((value) => Number(value))
                                            .Encode((value) => String(value)),
                                          is_bot: Codec(
                                            Type.String({
                                              pattern:
                                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                            }),
                                          )
                                            .Decode((value) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                            )
                                            .Encode((value) => (value ? 'true' : 'false')),
                                          language_code: Type.Optional(
                                            Type.String({
                                              description:
                                                "*Optional*. [IETF language tag](https://en.wikipedia.org/wiki/IETF_language_tag) of the user's language",
                                            }),
                                          ),
                                          last_name: Type.Optional(
                                            Type.String({
                                              description: "*Optional*. User's or bot's last name",
                                            }),
                                          ),
                                          supports_inline_queries: Type.Optional(
                                            Codec(
                                              Type.String({
                                                pattern:
                                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                              }),
                                            )
                                              .Decode((value) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                              )
                                              .Encode((value) => (value ? 'true' : 'false')),
                                          ),
                                          username: Type.Optional(
                                            Type.String({
                                              description: "*Optional*. User's or bot's username",
                                            }),
                                          ),
                                        },
                                        {
                                          description:
                                            'This object represents a Telegram user or bot.',
                                          externalDocs: {
                                            url: 'https://core.telegram.org/bots/api/#user',
                                          },
                                        },
                                      ),
                                    ),
                                  },
                                  {
                                    description:
                                      'This object represents one special entity in a text message. For example, hashtags, usernames, URLs, etc.',
                                    externalDocs: {
                                      url: 'https://core.telegram.org/bots/api/#messageentity',
                                    },
                                  },
                                ),
                                {
                                  description:
                                    '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                                },
                              ),
                            ),
                            message_text: Type.String({
                              description: 'Text of the message to be sent, 1-4096 characters',
                            }),
                            parse_mode: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                              }),
                            ),
                          },
                          {
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                            },
                          },
                        ),
                        Type.Object(
                          {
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
                                  Type.String({
                                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                  }),
                                  (value) => Number.isFinite(Number(value)),
                                  () => 'must be a finite number',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                            ),
                            latitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            live_period: Type.Optional(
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
                            longitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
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
                          },
                          {
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                            },
                          },
                        ),
                        Type.Object(
                          {
                            address: Type.String({ description: 'Address of the venue' }),
                            foursquare_id: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Foursquare identifier of the venue, if known',
                              }),
                            ),
                            foursquare_type: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                              }),
                            ),
                            google_place_id: Type.Optional(
                              Type.String({
                                description: '*Optional*. Google Places identifier of the venue',
                              }),
                            ),
                            google_place_type: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                              }),
                            ),
                            latitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            longitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            title: Type.String({ description: 'Name of the venue' }),
                          },
                          {
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                            },
                          },
                        ),
                        InputContactMessageContentSchema,
                      ],
                      {
                        description:
                          'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                        },
                      },
                    ),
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
                  live_period: Type.Optional(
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
                  longitude: Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                      (value) => Number.isFinite(Number(value)),
                      () => 'must be a finite number',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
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
                                          .Decode((value) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                          )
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
                                      externalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#loginurl',
                                      },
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
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                        },
                      },
                    ),
                  ),
                  thumb_height: Type.Optional(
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
                  thumb_url: Type.Optional(
                    Type.String({ description: '*Optional*. Url of the thumbnail for the result' }),
                  ),
                  thumb_width: Type.Optional(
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
                  title: Type.String({ description: 'Location title' }),
                  type: Type.String({ description: 'Type of the result, must be *location*' }),
                },
                {
                  description:
                    'Represents a location on a map. By default, the location will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the location.',
                  externalDocs: {
                    url: 'https://core.telegram.org/bots/api/#inlinequeryresultlocation',
                  },
                },
              ),
              Type.Object(
                {
                  caption: Type.Optional(
                    Type.String({
                      description:
                        '*Optional*. Caption of the MPEG-4 file to be sent, 0-1024 characters after entities parsing',
                    }),
                  ),
                  caption_entities: Type.Optional(
                    Type.Array(
                      Type.Object(
                        {
                          language: Type.Optional(
                            Type.String({
                              description:
                                '*Optional*. For “pre” only, the programming language of the entity text',
                            }),
                          ),
                          length: Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          offset: Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          type: Type.Union(
                            [
                              Type.Literal('mention'),
                              Type.Literal('hashtag'),
                              Type.Literal('cashtag'),
                              Type.Literal('bot_command'),
                              Type.Literal('url'),
                              Type.Literal('email'),
                              Type.Literal('phone_number'),
                              Type.Literal('bold'),
                              Type.Literal('italic'),
                              Type.Literal('underline'),
                              Type.Literal('strikethrough'),
                              Type.Literal('code'),
                              Type.Literal('pre'),
                              Type.Literal('text_link'),
                              Type.Literal('text_mention'),
                            ],
                            {
                              description:
                                'Type of the entity. Can be “mention” (`@username`), “hashtag” (`#hashtag`), “cashtag” (`$USD`), “bot\\_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone\\_number” (`+1-212-555-0123`), “bold” (**bold text**), “italic” (*italic text*), “underline” (underlined text), “strikethrough” (strikethrough text), “code” (monowidth string), “pre” (monowidth block), “text\\_link” (for clickable text URLs), “text\\_mention” (for users [without usernames](https://telegram.org/blog/edit#new-mentions))',
                            },
                          ),
                          url: Type.Optional(
                            Type.String({
                              description:
                                '*Optional*. For “text\\_link” only, url that will be opened after user taps on the text',
                            }),
                          ),
                          user: Type.Optional(
                            Type.Object(
                              {
                                can_join_groups: Type.Optional(
                                  Codec(
                                    Type.String({
                                      pattern:
                                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                    }),
                                  )
                                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                    .Encode((value) => (value ? 'true' : 'false')),
                                ),
                                can_read_all_group_messages: Type.Optional(
                                  Codec(
                                    Type.String({
                                      pattern:
                                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                    }),
                                  )
                                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                    .Encode((value) => (value ? 'true' : 'false')),
                                ),
                                first_name: Type.String({
                                  description: "User's or bot's first name",
                                }),
                                id: Codec(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                is_bot: Codec(
                                  Type.String({
                                    pattern:
                                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                  }),
                                )
                                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                  .Encode((value) => (value ? 'true' : 'false')),
                                language_code: Type.Optional(
                                  Type.String({
                                    description:
                                      "*Optional*. [IETF language tag](https://en.wikipedia.org/wiki/IETF_language_tag) of the user's language",
                                  }),
                                ),
                                last_name: Type.Optional(
                                  Type.String({
                                    description: "*Optional*. User's or bot's last name",
                                  }),
                                ),
                                supports_inline_queries: Type.Optional(
                                  Codec(
                                    Type.String({
                                      pattern:
                                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                    }),
                                  )
                                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                    .Encode((value) => (value ? 'true' : 'false')),
                                ),
                                username: Type.Optional(
                                  Type.String({
                                    description: "*Optional*. User's or bot's username",
                                  }),
                                ),
                              },
                              {
                                description: 'This object represents a Telegram user or bot.',
                                externalDocs: { url: 'https://core.telegram.org/bots/api/#user' },
                              },
                            ),
                          ),
                        },
                        {
                          description:
                            'This object represents one special entity in a text message. For example, hashtags, usernames, URLs, etc.',
                          externalDocs: {
                            url: 'https://core.telegram.org/bots/api/#messageentity',
                          },
                        },
                      ),
                      {
                        description:
                          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
                      },
                    ),
                  ),
                  id: Type.String({ description: 'Unique identifier for this result, 1-64 bytes' }),
                  input_message_content: Type.Optional(
                    Type.Union(
                      [
                        Type.Object(
                          {
                            disable_web_page_preview: Type.Optional(
                              Codec(
                                Type.String({
                                  pattern:
                                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                }),
                              )
                                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                .Encode((value) => (value ? 'true' : 'false')),
                            ),
                            entities: Type.Optional(
                              Type.Array(
                                Type.Object(
                                  {
                                    language: Type.Optional(
                                      Type.String({
                                        description:
                                          '*Optional*. For “pre” only, the programming language of the entity text',
                                      }),
                                    ),
                                    length: Codec(
                                      Type.Refine(
                                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                        (value) => Number.isSafeInteger(Number(value)),
                                        () => 'must be a safe integer',
                                      ),
                                    )
                                      .Decode((value) => Number(value))
                                      .Encode((value) => String(value)),
                                    offset: Codec(
                                      Type.Refine(
                                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                        (value) => Number.isSafeInteger(Number(value)),
                                        () => 'must be a safe integer',
                                      ),
                                    )
                                      .Decode((value) => Number(value))
                                      .Encode((value) => String(value)),
                                    type: Type.Union(
                                      [
                                        Type.Literal('mention'),
                                        Type.Literal('hashtag'),
                                        Type.Literal('cashtag'),
                                        Type.Literal('bot_command'),
                                        Type.Literal('url'),
                                        Type.Literal('email'),
                                        Type.Literal('phone_number'),
                                        Type.Literal('bold'),
                                        Type.Literal('italic'),
                                        Type.Literal('underline'),
                                        Type.Literal('strikethrough'),
                                        Type.Literal('code'),
                                        Type.Literal('pre'),
                                        Type.Literal('text_link'),
                                        Type.Literal('text_mention'),
                                      ],
                                      {
                                        description:
                                          'Type of the entity. Can be “mention” (`@username`), “hashtag” (`#hashtag`), “cashtag” (`$USD`), “bot\\_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone\\_number” (`+1-212-555-0123`), “bold” (**bold text**), “italic” (*italic text*), “underline” (underlined text), “strikethrough” (strikethrough text), “code” (monowidth string), “pre” (monowidth block), “text\\_link” (for clickable text URLs), “text\\_mention” (for users [without usernames](https://telegram.org/blog/edit#new-mentions))',
                                      },
                                    ),
                                    url: Type.Optional(
                                      Type.String({
                                        description:
                                          '*Optional*. For “text\\_link” only, url that will be opened after user taps on the text',
                                      }),
                                    ),
                                    user: Type.Optional(
                                      Type.Object(
                                        {
                                          can_join_groups: Type.Optional(
                                            Codec(
                                              Type.String({
                                                pattern:
                                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                              }),
                                            )
                                              .Decode((value) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                              )
                                              .Encode((value) => (value ? 'true' : 'false')),
                                          ),
                                          can_read_all_group_messages: Type.Optional(
                                            Codec(
                                              Type.String({
                                                pattern:
                                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                              }),
                                            )
                                              .Decode((value) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                              )
                                              .Encode((value) => (value ? 'true' : 'false')),
                                          ),
                                          first_name: Type.String({
                                            description: "User's or bot's first name",
                                          }),
                                          id: Codec(
                                            Type.Refine(
                                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                              (value) => Number.isSafeInteger(Number(value)),
                                              () => 'must be a safe integer',
                                            ),
                                          )
                                            .Decode((value) => Number(value))
                                            .Encode((value) => String(value)),
                                          is_bot: Codec(
                                            Type.String({
                                              pattern:
                                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                            }),
                                          )
                                            .Decode((value) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                            )
                                            .Encode((value) => (value ? 'true' : 'false')),
                                          language_code: Type.Optional(
                                            Type.String({
                                              description:
                                                "*Optional*. [IETF language tag](https://en.wikipedia.org/wiki/IETF_language_tag) of the user's language",
                                            }),
                                          ),
                                          last_name: Type.Optional(
                                            Type.String({
                                              description: "*Optional*. User's or bot's last name",
                                            }),
                                          ),
                                          supports_inline_queries: Type.Optional(
                                            Codec(
                                              Type.String({
                                                pattern:
                                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                              }),
                                            )
                                              .Decode((value) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                              )
                                              .Encode((value) => (value ? 'true' : 'false')),
                                          ),
                                          username: Type.Optional(
                                            Type.String({
                                              description: "*Optional*. User's or bot's username",
                                            }),
                                          ),
                                        },
                                        {
                                          description:
                                            'This object represents a Telegram user or bot.',
                                          externalDocs: {
                                            url: 'https://core.telegram.org/bots/api/#user',
                                          },
                                        },
                                      ),
                                    ),
                                  },
                                  {
                                    description:
                                      'This object represents one special entity in a text message. For example, hashtags, usernames, URLs, etc.',
                                    externalDocs: {
                                      url: 'https://core.telegram.org/bots/api/#messageentity',
                                    },
                                  },
                                ),
                                {
                                  description:
                                    '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                                },
                              ),
                            ),
                            message_text: Type.String({
                              description: 'Text of the message to be sent, 1-4096 characters',
                            }),
                            parse_mode: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                              }),
                            ),
                          },
                          {
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                            },
                          },
                        ),
                        Type.Object(
                          {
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
                                  Type.String({
                                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                  }),
                                  (value) => Number.isFinite(Number(value)),
                                  () => 'must be a finite number',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                            ),
                            latitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            live_period: Type.Optional(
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
                            longitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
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
                          },
                          {
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                            },
                          },
                        ),
                        Type.Object(
                          {
                            address: Type.String({ description: 'Address of the venue' }),
                            foursquare_id: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Foursquare identifier of the venue, if known',
                              }),
                            ),
                            foursquare_type: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                              }),
                            ),
                            google_place_id: Type.Optional(
                              Type.String({
                                description: '*Optional*. Google Places identifier of the venue',
                              }),
                            ),
                            google_place_type: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                              }),
                            ),
                            latitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            longitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            title: Type.String({ description: 'Name of the venue' }),
                          },
                          {
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                            },
                          },
                        ),
                        InputContactMessageContentSchema,
                      ],
                      {
                        description:
                          'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                        },
                      },
                    ),
                  ),
                  mpeg4_duration: Type.Optional(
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
                  mpeg4_height: Type.Optional(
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
                  mpeg4_url: Type.String({
                    description: 'A valid URL for the MP4 file. File size must not exceed 1MB',
                  }),
                  mpeg4_width: Type.Optional(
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
                  parse_mode: Type.Optional(
                    Type.String({
                      description:
                        '*Optional*. Mode for parsing entities in the caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                    }),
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
                                          .Decode((value) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                          )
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
                                      externalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#loginurl',
                                      },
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
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                        },
                      },
                    ),
                  ),
                  thumb_mime_type: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('image/jpeg'),
                        Type.Literal('image/gif'),
                        Type.Literal('video/mp4'),
                      ],
                      {
                        description:
                          '*Optional*. MIME type of the thumbnail, must be one of “image/jpeg”, “image/gif”, or “video/mp4”. Defaults to “image/jpeg”',
                        default: 'image/jpeg',
                      },
                    ),
                  ),
                  thumb_url: Type.String({
                    description:
                      'URL of the static (JPEG or GIF) or animated (MPEG4) thumbnail for the result',
                  }),
                  title: Type.Optional(
                    Type.String({ description: '*Optional*. Title for the result' }),
                  ),
                  type: Type.String({ description: 'Type of the result, must be *mpeg4\\_gif*' }),
                },
                {
                  description:
                    'Represents a link to a video animation (H.264/MPEG-4 AVC video without sound). By default, this animated MPEG-4 file will be sent by the user with optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the animation.',
                  externalDocs: {
                    url: 'https://core.telegram.org/bots/api/#inlinequeryresultmpeg4gif',
                  },
                },
              ),
              Type.Object(
                {
                  caption: Type.Optional(
                    Type.String({
                      description:
                        '*Optional*. Caption of the photo to be sent, 0-1024 characters after entities parsing',
                    }),
                  ),
                  caption_entities: Type.Optional(
                    Type.Array(
                      Type.Object(
                        {
                          language: Type.Optional(
                            Type.String({
                              description:
                                '*Optional*. For “pre” only, the programming language of the entity text',
                            }),
                          ),
                          length: Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          offset: Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          type: Type.Union(
                            [
                              Type.Literal('mention'),
                              Type.Literal('hashtag'),
                              Type.Literal('cashtag'),
                              Type.Literal('bot_command'),
                              Type.Literal('url'),
                              Type.Literal('email'),
                              Type.Literal('phone_number'),
                              Type.Literal('bold'),
                              Type.Literal('italic'),
                              Type.Literal('underline'),
                              Type.Literal('strikethrough'),
                              Type.Literal('code'),
                              Type.Literal('pre'),
                              Type.Literal('text_link'),
                              Type.Literal('text_mention'),
                            ],
                            {
                              description:
                                'Type of the entity. Can be “mention” (`@username`), “hashtag” (`#hashtag`), “cashtag” (`$USD`), “bot\\_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone\\_number” (`+1-212-555-0123`), “bold” (**bold text**), “italic” (*italic text*), “underline” (underlined text), “strikethrough” (strikethrough text), “code” (monowidth string), “pre” (monowidth block), “text\\_link” (for clickable text URLs), “text\\_mention” (for users [without usernames](https://telegram.org/blog/edit#new-mentions))',
                            },
                          ),
                          url: Type.Optional(
                            Type.String({
                              description:
                                '*Optional*. For “text\\_link” only, url that will be opened after user taps on the text',
                            }),
                          ),
                          user: Type.Optional(
                            Type.Object(
                              {
                                can_join_groups: Type.Optional(
                                  Codec(
                                    Type.String({
                                      pattern:
                                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                    }),
                                  )
                                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                    .Encode((value) => (value ? 'true' : 'false')),
                                ),
                                can_read_all_group_messages: Type.Optional(
                                  Codec(
                                    Type.String({
                                      pattern:
                                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                    }),
                                  )
                                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                    .Encode((value) => (value ? 'true' : 'false')),
                                ),
                                first_name: Type.String({
                                  description: "User's or bot's first name",
                                }),
                                id: Codec(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                is_bot: Codec(
                                  Type.String({
                                    pattern:
                                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                  }),
                                )
                                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                  .Encode((value) => (value ? 'true' : 'false')),
                                language_code: Type.Optional(
                                  Type.String({
                                    description:
                                      "*Optional*. [IETF language tag](https://en.wikipedia.org/wiki/IETF_language_tag) of the user's language",
                                  }),
                                ),
                                last_name: Type.Optional(
                                  Type.String({
                                    description: "*Optional*. User's or bot's last name",
                                  }),
                                ),
                                supports_inline_queries: Type.Optional(
                                  Codec(
                                    Type.String({
                                      pattern:
                                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                    }),
                                  )
                                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                    .Encode((value) => (value ? 'true' : 'false')),
                                ),
                                username: Type.Optional(
                                  Type.String({
                                    description: "*Optional*. User's or bot's username",
                                  }),
                                ),
                              },
                              {
                                description: 'This object represents a Telegram user or bot.',
                                externalDocs: { url: 'https://core.telegram.org/bots/api/#user' },
                              },
                            ),
                          ),
                        },
                        {
                          description:
                            'This object represents one special entity in a text message. For example, hashtags, usernames, URLs, etc.',
                          externalDocs: {
                            url: 'https://core.telegram.org/bots/api/#messageentity',
                          },
                        },
                      ),
                      {
                        description:
                          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
                      },
                    ),
                  ),
                  description: Type.Optional(
                    Type.String({ description: '*Optional*. Short description of the result' }),
                  ),
                  id: Type.String({ description: 'Unique identifier for this result, 1-64 bytes' }),
                  input_message_content: Type.Optional(
                    Type.Union(
                      [
                        Type.Object(
                          {
                            disable_web_page_preview: Type.Optional(
                              Codec(
                                Type.String({
                                  pattern:
                                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                }),
                              )
                                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                .Encode((value) => (value ? 'true' : 'false')),
                            ),
                            entities: Type.Optional(
                              Type.Array(
                                Type.Object(
                                  {
                                    language: Type.Optional(
                                      Type.String({
                                        description:
                                          '*Optional*. For “pre” only, the programming language of the entity text',
                                      }),
                                    ),
                                    length: Codec(
                                      Type.Refine(
                                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                        (value) => Number.isSafeInteger(Number(value)),
                                        () => 'must be a safe integer',
                                      ),
                                    )
                                      .Decode((value) => Number(value))
                                      .Encode((value) => String(value)),
                                    offset: Codec(
                                      Type.Refine(
                                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                        (value) => Number.isSafeInteger(Number(value)),
                                        () => 'must be a safe integer',
                                      ),
                                    )
                                      .Decode((value) => Number(value))
                                      .Encode((value) => String(value)),
                                    type: Type.Union(
                                      [
                                        Type.Literal('mention'),
                                        Type.Literal('hashtag'),
                                        Type.Literal('cashtag'),
                                        Type.Literal('bot_command'),
                                        Type.Literal('url'),
                                        Type.Literal('email'),
                                        Type.Literal('phone_number'),
                                        Type.Literal('bold'),
                                        Type.Literal('italic'),
                                        Type.Literal('underline'),
                                        Type.Literal('strikethrough'),
                                        Type.Literal('code'),
                                        Type.Literal('pre'),
                                        Type.Literal('text_link'),
                                        Type.Literal('text_mention'),
                                      ],
                                      {
                                        description:
                                          'Type of the entity. Can be “mention” (`@username`), “hashtag” (`#hashtag`), “cashtag” (`$USD`), “bot\\_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone\\_number” (`+1-212-555-0123`), “bold” (**bold text**), “italic” (*italic text*), “underline” (underlined text), “strikethrough” (strikethrough text), “code” (monowidth string), “pre” (monowidth block), “text\\_link” (for clickable text URLs), “text\\_mention” (for users [without usernames](https://telegram.org/blog/edit#new-mentions))',
                                      },
                                    ),
                                    url: Type.Optional(
                                      Type.String({
                                        description:
                                          '*Optional*. For “text\\_link” only, url that will be opened after user taps on the text',
                                      }),
                                    ),
                                    user: Type.Optional(
                                      Type.Object(
                                        {
                                          can_join_groups: Type.Optional(
                                            Codec(
                                              Type.String({
                                                pattern:
                                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                              }),
                                            )
                                              .Decode((value) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                              )
                                              .Encode((value) => (value ? 'true' : 'false')),
                                          ),
                                          can_read_all_group_messages: Type.Optional(
                                            Codec(
                                              Type.String({
                                                pattern:
                                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                              }),
                                            )
                                              .Decode((value) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                              )
                                              .Encode((value) => (value ? 'true' : 'false')),
                                          ),
                                          first_name: Type.String({
                                            description: "User's or bot's first name",
                                          }),
                                          id: Codec(
                                            Type.Refine(
                                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                              (value) => Number.isSafeInteger(Number(value)),
                                              () => 'must be a safe integer',
                                            ),
                                          )
                                            .Decode((value) => Number(value))
                                            .Encode((value) => String(value)),
                                          is_bot: Codec(
                                            Type.String({
                                              pattern:
                                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                            }),
                                          )
                                            .Decode((value) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                            )
                                            .Encode((value) => (value ? 'true' : 'false')),
                                          language_code: Type.Optional(
                                            Type.String({
                                              description:
                                                "*Optional*. [IETF language tag](https://en.wikipedia.org/wiki/IETF_language_tag) of the user's language",
                                            }),
                                          ),
                                          last_name: Type.Optional(
                                            Type.String({
                                              description: "*Optional*. User's or bot's last name",
                                            }),
                                          ),
                                          supports_inline_queries: Type.Optional(
                                            Codec(
                                              Type.String({
                                                pattern:
                                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                              }),
                                            )
                                              .Decode((value) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                              )
                                              .Encode((value) => (value ? 'true' : 'false')),
                                          ),
                                          username: Type.Optional(
                                            Type.String({
                                              description: "*Optional*. User's or bot's username",
                                            }),
                                          ),
                                        },
                                        {
                                          description:
                                            'This object represents a Telegram user or bot.',
                                          externalDocs: {
                                            url: 'https://core.telegram.org/bots/api/#user',
                                          },
                                        },
                                      ),
                                    ),
                                  },
                                  {
                                    description:
                                      'This object represents one special entity in a text message. For example, hashtags, usernames, URLs, etc.',
                                    externalDocs: {
                                      url: 'https://core.telegram.org/bots/api/#messageentity',
                                    },
                                  },
                                ),
                                {
                                  description:
                                    '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                                },
                              ),
                            ),
                            message_text: Type.String({
                              description: 'Text of the message to be sent, 1-4096 characters',
                            }),
                            parse_mode: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                              }),
                            ),
                          },
                          {
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                            },
                          },
                        ),
                        Type.Object(
                          {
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
                                  Type.String({
                                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                  }),
                                  (value) => Number.isFinite(Number(value)),
                                  () => 'must be a finite number',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                            ),
                            latitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            live_period: Type.Optional(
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
                            longitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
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
                          },
                          {
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                            },
                          },
                        ),
                        Type.Object(
                          {
                            address: Type.String({ description: 'Address of the venue' }),
                            foursquare_id: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Foursquare identifier of the venue, if known',
                              }),
                            ),
                            foursquare_type: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                              }),
                            ),
                            google_place_id: Type.Optional(
                              Type.String({
                                description: '*Optional*. Google Places identifier of the venue',
                              }),
                            ),
                            google_place_type: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                              }),
                            ),
                            latitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            longitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            title: Type.String({ description: 'Name of the venue' }),
                          },
                          {
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                            },
                          },
                        ),
                        InputContactMessageContentSchema,
                      ],
                      {
                        description:
                          'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                        },
                      },
                    ),
                  ),
                  parse_mode: Type.Optional(
                    Type.String({
                      description:
                        '*Optional*. Mode for parsing entities in the photo caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                    }),
                  ),
                  photo_height: Type.Optional(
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
                  photo_url: Type.String({
                    description:
                      'A valid URL of the photo. Photo must be in **jpeg** format. Photo size must not exceed 5MB',
                  }),
                  photo_width: Type.Optional(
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
                                          .Decode((value) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                          )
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
                                      externalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#loginurl',
                                      },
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
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                        },
                      },
                    ),
                  ),
                  thumb_url: Type.String({ description: 'URL of the thumbnail for the photo' }),
                  title: Type.Optional(
                    Type.String({ description: '*Optional*. Title for the result' }),
                  ),
                  type: Type.String({ description: 'Type of the result, must be *photo*' }),
                },
                {
                  description:
                    'Represents a link to a photo. By default, this photo will be sent by the user with optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the photo.',
                  externalDocs: {
                    url: 'https://core.telegram.org/bots/api/#inlinequeryresultphoto',
                  },
                },
              ),
              Type.Object(
                {
                  address: Type.String({ description: 'Address of the venue' }),
                  foursquare_id: Type.Optional(
                    Type.String({
                      description: '*Optional*. Foursquare identifier of the venue if known',
                    }),
                  ),
                  foursquare_type: Type.Optional(
                    Type.String({
                      description:
                        '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                    }),
                  ),
                  google_place_id: Type.Optional(
                    Type.String({
                      description: '*Optional*. Google Places identifier of the venue',
                    }),
                  ),
                  google_place_type: Type.Optional(
                    Type.String({
                      description:
                        '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                    }),
                  ),
                  id: Type.String({ description: 'Unique identifier for this result, 1-64 Bytes' }),
                  input_message_content: Type.Optional(
                    Type.Union(
                      [
                        Type.Object(
                          {
                            disable_web_page_preview: Type.Optional(
                              Codec(
                                Type.String({
                                  pattern:
                                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                }),
                              )
                                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                .Encode((value) => (value ? 'true' : 'false')),
                            ),
                            entities: Type.Optional(
                              Type.Array(
                                Type.Object(
                                  {
                                    language: Type.Optional(
                                      Type.String({
                                        description:
                                          '*Optional*. For “pre” only, the programming language of the entity text',
                                      }),
                                    ),
                                    length: Codec(
                                      Type.Refine(
                                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                        (value) => Number.isSafeInteger(Number(value)),
                                        () => 'must be a safe integer',
                                      ),
                                    )
                                      .Decode((value) => Number(value))
                                      .Encode((value) => String(value)),
                                    offset: Codec(
                                      Type.Refine(
                                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                        (value) => Number.isSafeInteger(Number(value)),
                                        () => 'must be a safe integer',
                                      ),
                                    )
                                      .Decode((value) => Number(value))
                                      .Encode((value) => String(value)),
                                    type: Type.Union(
                                      [
                                        Type.Literal('mention'),
                                        Type.Literal('hashtag'),
                                        Type.Literal('cashtag'),
                                        Type.Literal('bot_command'),
                                        Type.Literal('url'),
                                        Type.Literal('email'),
                                        Type.Literal('phone_number'),
                                        Type.Literal('bold'),
                                        Type.Literal('italic'),
                                        Type.Literal('underline'),
                                        Type.Literal('strikethrough'),
                                        Type.Literal('code'),
                                        Type.Literal('pre'),
                                        Type.Literal('text_link'),
                                        Type.Literal('text_mention'),
                                      ],
                                      {
                                        description:
                                          'Type of the entity. Can be “mention” (`@username`), “hashtag” (`#hashtag`), “cashtag” (`$USD`), “bot\\_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone\\_number” (`+1-212-555-0123`), “bold” (**bold text**), “italic” (*italic text*), “underline” (underlined text), “strikethrough” (strikethrough text), “code” (monowidth string), “pre” (monowidth block), “text\\_link” (for clickable text URLs), “text\\_mention” (for users [without usernames](https://telegram.org/blog/edit#new-mentions))',
                                      },
                                    ),
                                    url: Type.Optional(
                                      Type.String({
                                        description:
                                          '*Optional*. For “text\\_link” only, url that will be opened after user taps on the text',
                                      }),
                                    ),
                                    user: Type.Optional(
                                      Type.Object(
                                        {
                                          can_join_groups: Type.Optional(
                                            Codec(
                                              Type.String({
                                                pattern:
                                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                              }),
                                            )
                                              .Decode((value) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                              )
                                              .Encode((value) => (value ? 'true' : 'false')),
                                          ),
                                          can_read_all_group_messages: Type.Optional(
                                            Codec(
                                              Type.String({
                                                pattern:
                                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                              }),
                                            )
                                              .Decode((value) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                              )
                                              .Encode((value) => (value ? 'true' : 'false')),
                                          ),
                                          first_name: Type.String({
                                            description: "User's or bot's first name",
                                          }),
                                          id: Codec(
                                            Type.Refine(
                                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                              (value) => Number.isSafeInteger(Number(value)),
                                              () => 'must be a safe integer',
                                            ),
                                          )
                                            .Decode((value) => Number(value))
                                            .Encode((value) => String(value)),
                                          is_bot: Codec(
                                            Type.String({
                                              pattern:
                                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                            }),
                                          )
                                            .Decode((value) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                            )
                                            .Encode((value) => (value ? 'true' : 'false')),
                                          language_code: Type.Optional(
                                            Type.String({
                                              description:
                                                "*Optional*. [IETF language tag](https://en.wikipedia.org/wiki/IETF_language_tag) of the user's language",
                                            }),
                                          ),
                                          last_name: Type.Optional(
                                            Type.String({
                                              description: "*Optional*. User's or bot's last name",
                                            }),
                                          ),
                                          supports_inline_queries: Type.Optional(
                                            Codec(
                                              Type.String({
                                                pattern:
                                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                              }),
                                            )
                                              .Decode((value) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                              )
                                              .Encode((value) => (value ? 'true' : 'false')),
                                          ),
                                          username: Type.Optional(
                                            Type.String({
                                              description: "*Optional*. User's or bot's username",
                                            }),
                                          ),
                                        },
                                        {
                                          description:
                                            'This object represents a Telegram user or bot.',
                                          externalDocs: {
                                            url: 'https://core.telegram.org/bots/api/#user',
                                          },
                                        },
                                      ),
                                    ),
                                  },
                                  {
                                    description:
                                      'This object represents one special entity in a text message. For example, hashtags, usernames, URLs, etc.',
                                    externalDocs: {
                                      url: 'https://core.telegram.org/bots/api/#messageentity',
                                    },
                                  },
                                ),
                                {
                                  description:
                                    '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                                },
                              ),
                            ),
                            message_text: Type.String({
                              description: 'Text of the message to be sent, 1-4096 characters',
                            }),
                            parse_mode: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                              }),
                            ),
                          },
                          {
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                            },
                          },
                        ),
                        Type.Object(
                          {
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
                                  Type.String({
                                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                  }),
                                  (value) => Number.isFinite(Number(value)),
                                  () => 'must be a finite number',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                            ),
                            latitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            live_period: Type.Optional(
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
                            longitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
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
                          },
                          {
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                            },
                          },
                        ),
                        Type.Object(
                          {
                            address: Type.String({ description: 'Address of the venue' }),
                            foursquare_id: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Foursquare identifier of the venue, if known',
                              }),
                            ),
                            foursquare_type: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                              }),
                            ),
                            google_place_id: Type.Optional(
                              Type.String({
                                description: '*Optional*. Google Places identifier of the venue',
                              }),
                            ),
                            google_place_type: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                              }),
                            ),
                            latitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            longitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            title: Type.String({ description: 'Name of the venue' }),
                          },
                          {
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                            },
                          },
                        ),
                        InputContactMessageContentSchema,
                      ],
                      {
                        description:
                          'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                        },
                      },
                    ),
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
                                          .Decode((value) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                          )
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
                                      externalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#loginurl',
                                      },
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
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                        },
                      },
                    ),
                  ),
                  thumb_height: Type.Optional(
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
                  thumb_url: Type.Optional(
                    Type.String({ description: '*Optional*. Url of the thumbnail for the result' }),
                  ),
                  thumb_width: Type.Optional(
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
                  title: Type.String({ description: 'Title of the venue' }),
                  type: Type.String({ description: 'Type of the result, must be *venue*' }),
                },
                {
                  description:
                    'Represents a venue. By default, the venue will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the venue.',
                  externalDocs: {
                    url: 'https://core.telegram.org/bots/api/#inlinequeryresultvenue',
                  },
                },
              ),
              Type.Object(
                {
                  caption: Type.Optional(
                    Type.String({
                      description:
                        '*Optional*. Caption of the video to be sent, 0-1024 characters after entities parsing',
                    }),
                  ),
                  caption_entities: Type.Optional(
                    Type.Array(
                      Type.Object(
                        {
                          language: Type.Optional(
                            Type.String({
                              description:
                                '*Optional*. For “pre” only, the programming language of the entity text',
                            }),
                          ),
                          length: Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          offset: Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          type: Type.Union(
                            [
                              Type.Literal('mention'),
                              Type.Literal('hashtag'),
                              Type.Literal('cashtag'),
                              Type.Literal('bot_command'),
                              Type.Literal('url'),
                              Type.Literal('email'),
                              Type.Literal('phone_number'),
                              Type.Literal('bold'),
                              Type.Literal('italic'),
                              Type.Literal('underline'),
                              Type.Literal('strikethrough'),
                              Type.Literal('code'),
                              Type.Literal('pre'),
                              Type.Literal('text_link'),
                              Type.Literal('text_mention'),
                            ],
                            {
                              description:
                                'Type of the entity. Can be “mention” (`@username`), “hashtag” (`#hashtag`), “cashtag” (`$USD`), “bot\\_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone\\_number” (`+1-212-555-0123`), “bold” (**bold text**), “italic” (*italic text*), “underline” (underlined text), “strikethrough” (strikethrough text), “code” (monowidth string), “pre” (monowidth block), “text\\_link” (for clickable text URLs), “text\\_mention” (for users [without usernames](https://telegram.org/blog/edit#new-mentions))',
                            },
                          ),
                          url: Type.Optional(
                            Type.String({
                              description:
                                '*Optional*. For “text\\_link” only, url that will be opened after user taps on the text',
                            }),
                          ),
                          user: Type.Optional(
                            Type.Object(
                              {
                                can_join_groups: Type.Optional(
                                  Codec(
                                    Type.String({
                                      pattern:
                                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                    }),
                                  )
                                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                    .Encode((value) => (value ? 'true' : 'false')),
                                ),
                                can_read_all_group_messages: Type.Optional(
                                  Codec(
                                    Type.String({
                                      pattern:
                                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                    }),
                                  )
                                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                    .Encode((value) => (value ? 'true' : 'false')),
                                ),
                                first_name: Type.String({
                                  description: "User's or bot's first name",
                                }),
                                id: Codec(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                is_bot: Codec(
                                  Type.String({
                                    pattern:
                                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                  }),
                                )
                                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                  .Encode((value) => (value ? 'true' : 'false')),
                                language_code: Type.Optional(
                                  Type.String({
                                    description:
                                      "*Optional*. [IETF language tag](https://en.wikipedia.org/wiki/IETF_language_tag) of the user's language",
                                  }),
                                ),
                                last_name: Type.Optional(
                                  Type.String({
                                    description: "*Optional*. User's or bot's last name",
                                  }),
                                ),
                                supports_inline_queries: Type.Optional(
                                  Codec(
                                    Type.String({
                                      pattern:
                                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                    }),
                                  )
                                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                    .Encode((value) => (value ? 'true' : 'false')),
                                ),
                                username: Type.Optional(
                                  Type.String({
                                    description: "*Optional*. User's or bot's username",
                                  }),
                                ),
                              },
                              {
                                description: 'This object represents a Telegram user or bot.',
                                externalDocs: { url: 'https://core.telegram.org/bots/api/#user' },
                              },
                            ),
                          ),
                        },
                        {
                          description:
                            'This object represents one special entity in a text message. For example, hashtags, usernames, URLs, etc.',
                          externalDocs: {
                            url: 'https://core.telegram.org/bots/api/#messageentity',
                          },
                        },
                      ),
                      {
                        description:
                          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
                      },
                    ),
                  ),
                  description: Type.Optional(
                    Type.String({ description: '*Optional*. Short description of the result' }),
                  ),
                  id: Type.String({ description: 'Unique identifier for this result, 1-64 bytes' }),
                  input_message_content: Type.Optional(
                    Type.Union(
                      [
                        Type.Object(
                          {
                            disable_web_page_preview: Type.Optional(
                              Codec(
                                Type.String({
                                  pattern:
                                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                }),
                              )
                                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                .Encode((value) => (value ? 'true' : 'false')),
                            ),
                            entities: Type.Optional(
                              Type.Array(
                                Type.Object(
                                  {
                                    language: Type.Optional(
                                      Type.String({
                                        description:
                                          '*Optional*. For “pre” only, the programming language of the entity text',
                                      }),
                                    ),
                                    length: Codec(
                                      Type.Refine(
                                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                        (value) => Number.isSafeInteger(Number(value)),
                                        () => 'must be a safe integer',
                                      ),
                                    )
                                      .Decode((value) => Number(value))
                                      .Encode((value) => String(value)),
                                    offset: Codec(
                                      Type.Refine(
                                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                        (value) => Number.isSafeInteger(Number(value)),
                                        () => 'must be a safe integer',
                                      ),
                                    )
                                      .Decode((value) => Number(value))
                                      .Encode((value) => String(value)),
                                    type: Type.Union(
                                      [
                                        Type.Literal('mention'),
                                        Type.Literal('hashtag'),
                                        Type.Literal('cashtag'),
                                        Type.Literal('bot_command'),
                                        Type.Literal('url'),
                                        Type.Literal('email'),
                                        Type.Literal('phone_number'),
                                        Type.Literal('bold'),
                                        Type.Literal('italic'),
                                        Type.Literal('underline'),
                                        Type.Literal('strikethrough'),
                                        Type.Literal('code'),
                                        Type.Literal('pre'),
                                        Type.Literal('text_link'),
                                        Type.Literal('text_mention'),
                                      ],
                                      {
                                        description:
                                          'Type of the entity. Can be “mention” (`@username`), “hashtag” (`#hashtag`), “cashtag” (`$USD`), “bot\\_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone\\_number” (`+1-212-555-0123`), “bold” (**bold text**), “italic” (*italic text*), “underline” (underlined text), “strikethrough” (strikethrough text), “code” (monowidth string), “pre” (monowidth block), “text\\_link” (for clickable text URLs), “text\\_mention” (for users [without usernames](https://telegram.org/blog/edit#new-mentions))',
                                      },
                                    ),
                                    url: Type.Optional(
                                      Type.String({
                                        description:
                                          '*Optional*. For “text\\_link” only, url that will be opened after user taps on the text',
                                      }),
                                    ),
                                    user: Type.Optional(
                                      Type.Object(
                                        {
                                          can_join_groups: Type.Optional(
                                            Codec(
                                              Type.String({
                                                pattern:
                                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                              }),
                                            )
                                              .Decode((value) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                              )
                                              .Encode((value) => (value ? 'true' : 'false')),
                                          ),
                                          can_read_all_group_messages: Type.Optional(
                                            Codec(
                                              Type.String({
                                                pattern:
                                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                              }),
                                            )
                                              .Decode((value) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                              )
                                              .Encode((value) => (value ? 'true' : 'false')),
                                          ),
                                          first_name: Type.String({
                                            description: "User's or bot's first name",
                                          }),
                                          id: Codec(
                                            Type.Refine(
                                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                              (value) => Number.isSafeInteger(Number(value)),
                                              () => 'must be a safe integer',
                                            ),
                                          )
                                            .Decode((value) => Number(value))
                                            .Encode((value) => String(value)),
                                          is_bot: Codec(
                                            Type.String({
                                              pattern:
                                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                            }),
                                          )
                                            .Decode((value) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                            )
                                            .Encode((value) => (value ? 'true' : 'false')),
                                          language_code: Type.Optional(
                                            Type.String({
                                              description:
                                                "*Optional*. [IETF language tag](https://en.wikipedia.org/wiki/IETF_language_tag) of the user's language",
                                            }),
                                          ),
                                          last_name: Type.Optional(
                                            Type.String({
                                              description: "*Optional*. User's or bot's last name",
                                            }),
                                          ),
                                          supports_inline_queries: Type.Optional(
                                            Codec(
                                              Type.String({
                                                pattern:
                                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                              }),
                                            )
                                              .Decode((value) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                              )
                                              .Encode((value) => (value ? 'true' : 'false')),
                                          ),
                                          username: Type.Optional(
                                            Type.String({
                                              description: "*Optional*. User's or bot's username",
                                            }),
                                          ),
                                        },
                                        {
                                          description:
                                            'This object represents a Telegram user or bot.',
                                          externalDocs: {
                                            url: 'https://core.telegram.org/bots/api/#user',
                                          },
                                        },
                                      ),
                                    ),
                                  },
                                  {
                                    description:
                                      'This object represents one special entity in a text message. For example, hashtags, usernames, URLs, etc.',
                                    externalDocs: {
                                      url: 'https://core.telegram.org/bots/api/#messageentity',
                                    },
                                  },
                                ),
                                {
                                  description:
                                    '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                                },
                              ),
                            ),
                            message_text: Type.String({
                              description: 'Text of the message to be sent, 1-4096 characters',
                            }),
                            parse_mode: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                              }),
                            ),
                          },
                          {
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                            },
                          },
                        ),
                        Type.Object(
                          {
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
                                  Type.String({
                                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                  }),
                                  (value) => Number.isFinite(Number(value)),
                                  () => 'must be a finite number',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                            ),
                            latitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            live_period: Type.Optional(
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
                            longitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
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
                          },
                          {
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                            },
                          },
                        ),
                        Type.Object(
                          {
                            address: Type.String({ description: 'Address of the venue' }),
                            foursquare_id: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Foursquare identifier of the venue, if known',
                              }),
                            ),
                            foursquare_type: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                              }),
                            ),
                            google_place_id: Type.Optional(
                              Type.String({
                                description: '*Optional*. Google Places identifier of the venue',
                              }),
                            ),
                            google_place_type: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                              }),
                            ),
                            latitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            longitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            title: Type.String({ description: 'Name of the venue' }),
                          },
                          {
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                            },
                          },
                        ),
                        InputContactMessageContentSchema,
                      ],
                      {
                        description:
                          'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                        },
                      },
                    ),
                  ),
                  mime_type: Type.String({
                    description:
                      'Mime type of the content of video url, “text/html” or “video/mp4”',
                  }),
                  parse_mode: Type.Optional(
                    Type.String({
                      description:
                        '*Optional*. Mode for parsing entities in the video caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                    }),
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
                                          .Decode((value) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                          )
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
                                      externalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#loginurl',
                                      },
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
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                        },
                      },
                    ),
                  ),
                  thumb_url: Type.String({
                    description: 'URL of the thumbnail (jpeg only) for the video',
                  }),
                  title: Type.String({ description: 'Title for the result' }),
                  type: Type.String({ description: 'Type of the result, must be *video*' }),
                  video_duration: Type.Optional(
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
                  video_height: Type.Optional(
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
                  video_url: Type.String({
                    description: 'A valid URL for the embedded video player or video file',
                  }),
                  video_width: Type.Optional(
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
                },
                {
                  description:
                    'Represents a link to a page containing an embedded video player or a video file. By default, this video file will be sent by the user with an optional caption. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the video.\n\nIf an InlineQueryResultVideo message contains an embedded video (e.g., YouTube), you **must** replace its content using *input\\_message\\_content*.',
                  externalDocs: {
                    url: 'https://core.telegram.org/bots/api/#inlinequeryresultvideo',
                  },
                },
              ),
              Type.Object(
                {
                  caption: Type.Optional(
                    Type.String({
                      description: '*Optional*. Caption, 0-1024 characters after entities parsing',
                    }),
                  ),
                  caption_entities: Type.Optional(
                    Type.Array(
                      Type.Object(
                        {
                          language: Type.Optional(
                            Type.String({
                              description:
                                '*Optional*. For “pre” only, the programming language of the entity text',
                            }),
                          ),
                          length: Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          offset: Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          type: Type.Union(
                            [
                              Type.Literal('mention'),
                              Type.Literal('hashtag'),
                              Type.Literal('cashtag'),
                              Type.Literal('bot_command'),
                              Type.Literal('url'),
                              Type.Literal('email'),
                              Type.Literal('phone_number'),
                              Type.Literal('bold'),
                              Type.Literal('italic'),
                              Type.Literal('underline'),
                              Type.Literal('strikethrough'),
                              Type.Literal('code'),
                              Type.Literal('pre'),
                              Type.Literal('text_link'),
                              Type.Literal('text_mention'),
                            ],
                            {
                              description:
                                'Type of the entity. Can be “mention” (`@username`), “hashtag” (`#hashtag`), “cashtag” (`$USD`), “bot\\_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone\\_number” (`+1-212-555-0123`), “bold” (**bold text**), “italic” (*italic text*), “underline” (underlined text), “strikethrough” (strikethrough text), “code” (monowidth string), “pre” (monowidth block), “text\\_link” (for clickable text URLs), “text\\_mention” (for users [without usernames](https://telegram.org/blog/edit#new-mentions))',
                            },
                          ),
                          url: Type.Optional(
                            Type.String({
                              description:
                                '*Optional*. For “text\\_link” only, url that will be opened after user taps on the text',
                            }),
                          ),
                          user: Type.Optional(
                            Type.Object(
                              {
                                can_join_groups: Type.Optional(
                                  Codec(
                                    Type.String({
                                      pattern:
                                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                    }),
                                  )
                                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                    .Encode((value) => (value ? 'true' : 'false')),
                                ),
                                can_read_all_group_messages: Type.Optional(
                                  Codec(
                                    Type.String({
                                      pattern:
                                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                    }),
                                  )
                                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                    .Encode((value) => (value ? 'true' : 'false')),
                                ),
                                first_name: Type.String({
                                  description: "User's or bot's first name",
                                }),
                                id: Codec(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                is_bot: Codec(
                                  Type.String({
                                    pattern:
                                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                  }),
                                )
                                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                  .Encode((value) => (value ? 'true' : 'false')),
                                language_code: Type.Optional(
                                  Type.String({
                                    description:
                                      "*Optional*. [IETF language tag](https://en.wikipedia.org/wiki/IETF_language_tag) of the user's language",
                                  }),
                                ),
                                last_name: Type.Optional(
                                  Type.String({
                                    description: "*Optional*. User's or bot's last name",
                                  }),
                                ),
                                supports_inline_queries: Type.Optional(
                                  Codec(
                                    Type.String({
                                      pattern:
                                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                    }),
                                  )
                                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                    .Encode((value) => (value ? 'true' : 'false')),
                                ),
                                username: Type.Optional(
                                  Type.String({
                                    description: "*Optional*. User's or bot's username",
                                  }),
                                ),
                              },
                              {
                                description: 'This object represents a Telegram user or bot.',
                                externalDocs: { url: 'https://core.telegram.org/bots/api/#user' },
                              },
                            ),
                          ),
                        },
                        {
                          description:
                            'This object represents one special entity in a text message. For example, hashtags, usernames, URLs, etc.',
                          externalDocs: {
                            url: 'https://core.telegram.org/bots/api/#messageentity',
                          },
                        },
                      ),
                      {
                        description:
                          '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
                      },
                    ),
                  ),
                  id: Type.String({ description: 'Unique identifier for this result, 1-64 bytes' }),
                  input_message_content: Type.Optional(
                    Type.Union(
                      [
                        Type.Object(
                          {
                            disable_web_page_preview: Type.Optional(
                              Codec(
                                Type.String({
                                  pattern:
                                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                }),
                              )
                                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                .Encode((value) => (value ? 'true' : 'false')),
                            ),
                            entities: Type.Optional(
                              Type.Array(
                                Type.Object(
                                  {
                                    language: Type.Optional(
                                      Type.String({
                                        description:
                                          '*Optional*. For “pre” only, the programming language of the entity text',
                                      }),
                                    ),
                                    length: Codec(
                                      Type.Refine(
                                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                        (value) => Number.isSafeInteger(Number(value)),
                                        () => 'must be a safe integer',
                                      ),
                                    )
                                      .Decode((value) => Number(value))
                                      .Encode((value) => String(value)),
                                    offset: Codec(
                                      Type.Refine(
                                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                        (value) => Number.isSafeInteger(Number(value)),
                                        () => 'must be a safe integer',
                                      ),
                                    )
                                      .Decode((value) => Number(value))
                                      .Encode((value) => String(value)),
                                    type: Type.Union(
                                      [
                                        Type.Literal('mention'),
                                        Type.Literal('hashtag'),
                                        Type.Literal('cashtag'),
                                        Type.Literal('bot_command'),
                                        Type.Literal('url'),
                                        Type.Literal('email'),
                                        Type.Literal('phone_number'),
                                        Type.Literal('bold'),
                                        Type.Literal('italic'),
                                        Type.Literal('underline'),
                                        Type.Literal('strikethrough'),
                                        Type.Literal('code'),
                                        Type.Literal('pre'),
                                        Type.Literal('text_link'),
                                        Type.Literal('text_mention'),
                                      ],
                                      {
                                        description:
                                          'Type of the entity. Can be “mention” (`@username`), “hashtag” (`#hashtag`), “cashtag” (`$USD`), “bot\\_command” (`/start@jobs_bot`), “url” (`https://telegram.org`), “email” (`do-not-reply@telegram.org`), “phone\\_number” (`+1-212-555-0123`), “bold” (**bold text**), “italic” (*italic text*), “underline” (underlined text), “strikethrough” (strikethrough text), “code” (monowidth string), “pre” (monowidth block), “text\\_link” (for clickable text URLs), “text\\_mention” (for users [without usernames](https://telegram.org/blog/edit#new-mentions))',
                                      },
                                    ),
                                    url: Type.Optional(
                                      Type.String({
                                        description:
                                          '*Optional*. For “text\\_link” only, url that will be opened after user taps on the text',
                                      }),
                                    ),
                                    user: Type.Optional(
                                      Type.Object(
                                        {
                                          can_join_groups: Type.Optional(
                                            Codec(
                                              Type.String({
                                                pattern:
                                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                              }),
                                            )
                                              .Decode((value) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                              )
                                              .Encode((value) => (value ? 'true' : 'false')),
                                          ),
                                          can_read_all_group_messages: Type.Optional(
                                            Codec(
                                              Type.String({
                                                pattern:
                                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                              }),
                                            )
                                              .Decode((value) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                              )
                                              .Encode((value) => (value ? 'true' : 'false')),
                                          ),
                                          first_name: Type.String({
                                            description: "User's or bot's first name",
                                          }),
                                          id: Codec(
                                            Type.Refine(
                                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                              (value) => Number.isSafeInteger(Number(value)),
                                              () => 'must be a safe integer',
                                            ),
                                          )
                                            .Decode((value) => Number(value))
                                            .Encode((value) => String(value)),
                                          is_bot: Codec(
                                            Type.String({
                                              pattern:
                                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                            }),
                                          )
                                            .Decode((value) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                            )
                                            .Encode((value) => (value ? 'true' : 'false')),
                                          language_code: Type.Optional(
                                            Type.String({
                                              description:
                                                "*Optional*. [IETF language tag](https://en.wikipedia.org/wiki/IETF_language_tag) of the user's language",
                                            }),
                                          ),
                                          last_name: Type.Optional(
                                            Type.String({
                                              description: "*Optional*. User's or bot's last name",
                                            }),
                                          ),
                                          supports_inline_queries: Type.Optional(
                                            Codec(
                                              Type.String({
                                                pattern:
                                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                              }),
                                            )
                                              .Decode((value) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                              )
                                              .Encode((value) => (value ? 'true' : 'false')),
                                          ),
                                          username: Type.Optional(
                                            Type.String({
                                              description: "*Optional*. User's or bot's username",
                                            }),
                                          ),
                                        },
                                        {
                                          description:
                                            'This object represents a Telegram user or bot.',
                                          externalDocs: {
                                            url: 'https://core.telegram.org/bots/api/#user',
                                          },
                                        },
                                      ),
                                    ),
                                  },
                                  {
                                    description:
                                      'This object represents one special entity in a text message. For example, hashtags, usernames, URLs, etc.',
                                    externalDocs: {
                                      url: 'https://core.telegram.org/bots/api/#messageentity',
                                    },
                                  },
                                ),
                                {
                                  description:
                                    '*Optional*. List of special entities that appear in message text, which can be specified instead of *parse\\_mode*',
                                },
                              ),
                            ),
                            message_text: Type.String({
                              description: 'Text of the message to be sent, 1-4096 characters',
                            }),
                            parse_mode: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Mode for parsing entities in the message text. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                              }),
                            ),
                          },
                          {
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a text message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputtextmessagecontent',
                            },
                          },
                        ),
                        Type.Object(
                          {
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
                                  Type.String({
                                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                  }),
                                  (value) => Number.isFinite(Number(value)),
                                  () => 'must be a finite number',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                            ),
                            latitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            live_period: Type.Optional(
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
                            longitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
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
                          },
                          {
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a location message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputlocationmessagecontent',
                            },
                          },
                        ),
                        Type.Object(
                          {
                            address: Type.String({ description: 'Address of the venue' }),
                            foursquare_id: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Foursquare identifier of the venue, if known',
                              }),
                            ),
                            foursquare_type: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Foursquare type of the venue, if known. (For example, “arts\\_entertainment/default”, “arts\\_entertainment/aquarium” or “food/icecream”.)',
                              }),
                            ),
                            google_place_id: Type.Optional(
                              Type.String({
                                description: '*Optional*. Google Places identifier of the venue',
                              }),
                            ),
                            google_place_type: Type.Optional(
                              Type.String({
                                description:
                                  '*Optional*. Google Places type of the venue. (See [supported types](https://developers.google.com/places/web-service/supported_types).)',
                              }),
                            ),
                            latitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            longitude: Codec(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            title: Type.String({ description: 'Name of the venue' }),
                          },
                          {
                            description:
                              'Represents the [content](https://core.telegram.org/bots/api/#inputmessagecontent) of a venue message to be sent as the result of an inline query.',
                            externalDocs: {
                              url: 'https://core.telegram.org/bots/api/#inputvenuemessagecontent',
                            },
                          },
                        ),
                        InputContactMessageContentSchema,
                      ],
                      {
                        description:
                          'This object represents the content of a message to be sent as a result of an inline query. Telegram clients currently support the following 4 types:',
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inputmessagecontent',
                        },
                      },
                    ),
                  ),
                  parse_mode: Type.Optional(
                    Type.String({
                      description:
                        '*Optional*. Mode for parsing entities in the voice message caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                    }),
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
                                          .Decode((value) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                          )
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
                                      externalDocs: {
                                        url: 'https://core.telegram.org/bots/api/#loginurl',
                                      },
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
                        externalDocs: {
                          url: 'https://core.telegram.org/bots/api/#inlinekeyboardmarkup',
                        },
                      },
                    ),
                  ),
                  title: Type.String({ description: 'Recording title' }),
                  type: Type.String({ description: 'Type of the result, must be *voice*' }),
                  voice_duration: Type.Optional(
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
                  voice_url: Type.String({ description: 'A valid URL for the voice recording' }),
                },
                {
                  description:
                    'Represents a link to a voice recording in an .OGG container encoded with OPUS. By default, this voice recording will be sent by the user. Alternatively, you can use *input\\_message\\_content* to send a message with the specified content instead of the the voice message.',
                  externalDocs: {
                    url: 'https://core.telegram.org/bots/api/#inlinequeryresultvoice',
                  },
                },
              ),
            ],
            {
              description:
                'This object represents one result of an inline query. Telegram clients currently support results of the following 20 types:',
              externalDocs: { url: 'https://core.telegram.org/bots/api/#inlinequeryresult' },
            },
          ),
          { description: 'A JSON-serialized array of results for the inline query' },
        ),
        switch_pm_parameter: Type.Optional(
          Type.String({
            description:
              "[Deep-linking](/bots#deep-linking) parameter for the /start message sent to the bot when user presses the switch button. 1-64 characters, only `A-Z`, `a-z`, `0-9`, `_` and `-` are allowed.  \n\n*Example:* An inline bot that sends YouTube videos can ask the user to connect the bot to their YouTube account to adapt search results accordingly. To do this, it displays a 'Connect your YouTube account' button above the results, or even before showing any. The user presses the button, switches to a private chat with the bot and, in doing so, passes a start parameter that instructs the bot to return an oauth link. Once done, the bot can offer a [*switch\\_inline*](https://core.telegram.org/bots/api/#inlinekeyboardmarkup) button so that the user can easily return to the chat where they wanted to use the bot's inline capabilities.",
          }),
        ),
        switch_pm_text: Type.Optional(
          Type.String({
            description:
              'If passed, clients will display a button with specified text that switches the user to a private chat with the bot and sends the bot a start message with the parameter *switch\\_pm\\_parameter*',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

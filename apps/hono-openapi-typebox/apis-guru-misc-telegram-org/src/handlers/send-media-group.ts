import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema, InputFileSchema, MessageSchema } from '../components'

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
              toStandardSchemaV1(
                Type.Object({
                  ok: Type.Optional(Type.Boolean({ default: true })),
                  result: Type.Array(MessageSchema),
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
    'form',
    toStandardSchemaV1(
      Type.Object({
        allow_sending_without_reply: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        chat_id: Type.Union(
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
              'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
          },
        ),
        disable_notification: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        media: Type.Array(
          Type.Union([
            Type.Object(
              {
                caption: Type.Optional(
                  Type.String({
                    description:
                      '*Optional*. Caption of the audio to be sent, 0-1024 characters after entities parsing',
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
                        externalDocs: { url: 'https://core.telegram.org/bots/api/#messageentity' },
                      },
                    ),
                    {
                      description:
                        '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
                    },
                  ),
                ),
                duration: Type.Optional(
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
                media: Type.String({
                  description:
                    'File to send. Pass a file\\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\\_attach\\_name>” to upload a new one using multipart/form-data under <file\\_attach\\_name> name. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
                }),
                parse_mode: Type.Optional(
                  Type.String({
                    description:
                      '*Optional*. Mode for parsing entities in the audio caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                  }),
                ),
                performer: Type.Optional(
                  Type.String({ description: '*Optional*. Performer of the audio' }),
                ),
                thumb: Type.Optional(
                  Type.Union([InputFileSchema, Type.String()], {
                    description:
                      "*Optional*. Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can be only uploaded as a new file, so you can pass “attach://<file\\_attach\\_name>” if the thumbnail was uploaded using multipart/form-data under <file\\_attach\\_name>. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)",
                  }),
                ),
                title: Type.Optional(
                  Type.String({ description: '*Optional*. Title of the audio' }),
                ),
                type: Type.String({ description: 'Type of the result, must be *audio*' }),
              },
              {
                description: 'Represents an audio file to be treated as music to be sent.',
                externalDocs: { url: 'https://core.telegram.org/bots/api/#inputmediaaudio' },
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
                        externalDocs: { url: 'https://core.telegram.org/bots/api/#messageentity' },
                      },
                    ),
                    {
                      description:
                        '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
                    },
                  ),
                ),
                disable_content_type_detection: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                media: Type.String({
                  description:
                    'File to send. Pass a file\\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\\_attach\\_name>” to upload a new one using multipart/form-data under <file\\_attach\\_name> name. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
                }),
                parse_mode: Type.Optional(
                  Type.String({
                    description:
                      '*Optional*. Mode for parsing entities in the document caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                  }),
                ),
                thumb: Type.Optional(
                  Type.Union([InputFileSchema, Type.String()], {
                    description:
                      "*Optional*. Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can be only uploaded as a new file, so you can pass “attach://<file\\_attach\\_name>” if the thumbnail was uploaded using multipart/form-data under <file\\_attach\\_name>. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)",
                  }),
                ),
                type: Type.String({ description: 'Type of the result, must be *document*' }),
              },
              {
                description: 'Represents a general file to be sent.',
                externalDocs: { url: 'https://core.telegram.org/bots/api/#inputmediadocument' },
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
                        externalDocs: { url: 'https://core.telegram.org/bots/api/#messageentity' },
                      },
                    ),
                    {
                      description:
                        '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
                    },
                  ),
                ),
                media: Type.String({
                  description:
                    'File to send. Pass a file\\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\\_attach\\_name>” to upload a new one using multipart/form-data under <file\\_attach\\_name> name. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
                }),
                parse_mode: Type.Optional(
                  Type.String({
                    description:
                      '*Optional*. Mode for parsing entities in the photo caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                  }),
                ),
                type: Type.String({ description: 'Type of the result, must be *photo*' }),
              },
              {
                description: 'Represents a photo to be sent.',
                externalDocs: { url: 'https://core.telegram.org/bots/api/#inputmediaphoto' },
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
                        externalDocs: { url: 'https://core.telegram.org/bots/api/#messageentity' },
                      },
                    ),
                    {
                      description:
                        '*Optional*. List of special entities that appear in the caption, which can be specified instead of *parse\\_mode*',
                    },
                  ),
                ),
                duration: Type.Optional(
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
                height: Type.Optional(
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
                media: Type.String({
                  description:
                    'File to send. Pass a file\\_id to send a file that exists on the Telegram servers (recommended), pass an HTTP URL for Telegram to get a file from the Internet, or pass “attach://<file\\_attach\\_name>” to upload a new one using multipart/form-data under <file\\_attach\\_name> name. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)',
                }),
                parse_mode: Type.Optional(
                  Type.String({
                    description:
                      '*Optional*. Mode for parsing entities in the video caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                  }),
                ),
                supports_streaming: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                thumb: Type.Optional(
                  Type.Union([InputFileSchema, Type.String()], {
                    description:
                      "*Optional*. Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can be only uploaded as a new file, so you can pass “attach://<file\\_attach\\_name>” if the thumbnail was uploaded using multipart/form-data under <file\\_attach\\_name>. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)",
                  }),
                ),
                type: Type.String({ description: 'Type of the result, must be *video*' }),
                width: Type.Optional(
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
                description: 'Represents a video to be sent.',
                externalDocs: { url: 'https://core.telegram.org/bots/api/#inputmediavideo' },
              },
            ),
          ]),
          {
            description:
              'A JSON-serialized array describing messages to be sent, must include 2-10 items',
          },
        ),
        reply_to_message_id: Type.Optional(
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
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CallbackGameSchema, ErrorSchema, InputFileSchema, MessageSchema } from '../components'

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

export const editMessageMediaHandler = new Hono().post(
  '/editMessageMedia',
  describeRoute({
    description:
      "Use this method to edit animation, audio, document, photo, or video messages. If a message is part of a message album, then it can be edited only to an audio for audio albums, only to a document for document albums and to a photo or a video otherwise. When an inline message is edited, a new file can't be uploaded. Use a previously uploaded file via its file\\_id or specify a URL. On success, if the edited message was sent by the bot, the edited [Message](https://core.telegram.org/bots/api/#message) is returned, otherwise *True* is returned.",
    externalDocs: { url: 'https://core.telegram.org/bots/api/#editmessagemedia' },
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  ok: Type.Optional(Type.Boolean({ default: true })),
                  result: Type.Union([
                    MessageSchema,
                    Type.Optional(Type.Boolean({ default: true })),
                  ]),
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
        inline_message_id: Type.Optional(
          Type.String({
            description:
              'Required if *chat\\_id* and *message\\_id* are not specified. Identifier of the inline message',
          }),
        ),
        media: Type.Union(
          [
            Type.Object(
              {
                caption: Type.Optional(
                  Type.String({
                    description:
                      '*Optional*. Caption of the animation to be sent, 0-1024 characters after entities parsing',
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
                      '*Optional*. Mode for parsing entities in the animation caption. See [formatting options](https://core.telegram.org/bots/api/#formatting-options) for more details.',
                  }),
                ),
                thumb: Type.Optional(
                  Type.Union([InputFileSchema, Type.String()], {
                    description:
                      "*Optional*. Thumbnail of the file sent; can be ignored if thumbnail generation for the file is supported server-side. The thumbnail should be in JPEG format and less than 200 kB in size. A thumbnail's width and height should not exceed 320. Ignored if the file is not uploaded using multipart/form-data. Thumbnails can't be reused and can be only uploaded as a new file, so you can pass “attach://<file\\_attach\\_name>” if the thumbnail was uploaded using multipart/form-data under <file\\_attach\\_name>. [More info on Sending Files »](https://core.telegram.org/bots/api/#sending-files)",
                  }),
                ),
                type: Type.String({ description: 'Type of the result, must be *animation*' }),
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
                description:
                  'Represents an animation file (GIF or H.264/MPEG-4 AVC video without sound) to be sent.',
                externalDocs: { url: 'https://core.telegram.org/bots/api/#inputmediaanimation' },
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
          ],
          {
            description:
              'This object represents the content of a media message to be sent. It should be one of',
            externalDocs: { url: 'https://core.telegram.org/bots/api/#inputmedia' },
          },
        ),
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
  ),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AudioSchema,
  CustomSchema,
  ErrorChannelSchema,
  ErrorChannelParamsSchema,
  ErrorClientReferenceSchema,
  ErrorInternalSchema,
  ErrorInvalidJsonSchema,
  ErrorMessageParamsSchema,
  ErrorMessageTypeSchema,
  ErrorPaymentRequiredSchema,
  ErrorRecipientSchema,
  ErrorSenderSchema,
  ErrorThrottledSchema,
  ErrorUnauthorizedInvalidApplicationSchema,
  ErrorUnauthorizedMissingCredentialsSchema,
  FileSchema,
  ImageSchema,
  LocationSchema,
  MessageUuidSchema,
  TemplateSchema,
  TextSchema,
  VideoSchema,
  ChannelOptionsMessengerSchema,
  ChannelOptionsMmsSchema,
  ChannelOptionsSmsSchema,
  ChannelOptionsViberSchema,
  ChannelOptionsViberVideoSchema,
  ChannelOptionsViberWithButtonSchema,
  ChannelOptionsWhatsappSchema,
  VCardSchema,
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

export const rootHandler = new Hono().post(
  '/',
  describeRoute({
    description: 'Send a Message',
    operationId: 'SendMessage',
    responses: {
      '202': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Union([
                  Type.Object(
                    { message_uuid: Type.Optional(MessageUuidSchema) },
                    { description: 'SMS' },
                  ),
                  Type.Object(
                    { message_uuid: Type.Optional(MessageUuidSchema) },
                    { description: 'MMS' },
                  ),
                  Type.Object(
                    { message_uuid: Type.Optional(MessageUuidSchema) },
                    { description: 'WhatsApp' },
                  ),
                  Type.Object(
                    { message_uuid: Type.Optional(MessageUuidSchema) },
                    { description: 'Messenger' },
                  ),
                  Type.Object(
                    { message_uuid: Type.Optional(MessageUuidSchema) },
                    { description: 'Viber' },
                  ),
                ]),
              ),
            ),
          },
        },
        description: 'Accepted.',
      },
      '401': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Union([
                  ErrorUnauthorizedMissingCredentialsSchema,
                  ErrorUnauthorizedInvalidApplicationSchema,
                ]),
              ),
            ),
          },
        },
        description: 'Authentication failure',
      },
      '402': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ErrorPaymentRequiredSchema)) },
        },
        description: 'Payment Required',
      },
      '422': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Union([
                  ErrorInvalidJsonSchema,
                  ErrorChannelSchema,
                  ErrorChannelParamsSchema,
                  ErrorSenderSchema,
                  ErrorRecipientSchema,
                  ErrorMessageTypeSchema,
                  ErrorMessageParamsSchema,
                  ErrorClientReferenceSchema,
                ]),
              ),
            ),
          },
        },
        description: 'Unprocessable Entity',
      },
      '429': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ErrorThrottledSchema)) },
        },
        description: 'Too Many Requests',
      },
      '500': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ErrorInternalSchema)) },
        },
        description: 'Internal error',
      },
    },
    security: [{ bearerAuth: [] }, { basicAuth: [] }],
    summary: 'Send a message to the given channel.',
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Union([
        Type.Union([
          Type.Intersect([
            TextSchema,
            Type.Object({
              text: Type.Optional(
                Type.Any({
                  description:
                    'The text of message to send; limited to 1000 characters. The Messages API automatically detects unicode characters when sending SMS and sends the message as a unicode SMS. For more information on how concatenation and encoding please visit: [developer.nexmo.com/messaging/sms/guides/concatenation-and-encoding](https://developer.nexmo.com/messaging/sms/guides/concatenation-and-encoding).\n',
                }),
              ),
            }),
            ChannelOptionsSmsSchema,
          ]),
        ]),
        Type.Union([
          Type.Intersect([
            ImageSchema,
            Type.Object({
              image: Type.Optional(
                Type.Object({
                  caption: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 2000,
                      description: 'Additional text to accompany the image.',
                      examples: ['Additional text to accompany the image.'],
                    }),
                  ),
                  url: Type.String({
                    description:
                      'The URL of the image attachment.\n\nSupports `.jpg`, `.jpeg`, `.png` and `.gif`.\n',
                    examples: ['https://example.com/image.jpg'],
                  }),
                }),
              ),
            }),
            ChannelOptionsMmsSchema,
          ]),
          Type.Intersect([
            VCardSchema,
            Type.Object({
              vcard: Type.Optional(
                Type.Object({
                  url: Type.String({
                    description: 'The URL of the vCard attachment.\n\nSupports `.vcf` only.\n',
                    examples: ['https://example.com/contact.vcf'],
                  }),
                }),
              ),
            }),
            ChannelOptionsMmsSchema,
          ]),
          Type.Intersect([
            AudioSchema,
            Type.Object({
              audio: Type.Optional(
                Type.Object({
                  caption: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 2000,
                      description: 'Additional text to accompany the audio file.',
                      examples: ['Additional text to accompany the audio file.'],
                    }),
                  ),
                  url: Type.String({
                    description: 'The URL of the audio attachment.\n',
                    examples: ['https://example.com/audio.mp3'],
                  }),
                }),
              ),
              message_type: Type.Optional(
                Type.Literal('audio', {
                  description:
                    'The type of message to send. You must provide `audio` in this field.\n\nFor best device and network support .mp3 is recommended. Not supported for US short codes.\n',
                  examples: ['audio'],
                }),
              ),
            }),
            ChannelOptionsMmsSchema,
          ]),
          Type.Intersect([
            VideoSchema,
            Type.Object({
              message_type: Type.Optional(
                Type.Literal('video', {
                  description:
                    'The type of message to send. You must provide `video` in this field.\n\nFor best device and network support .mp4 is recommended. Not supported for US short codes.\n',
                  examples: ['video'],
                }),
              ),
              video: Type.Optional(
                Type.Object({
                  caption: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 2000,
                      description: 'Additional text to accompany the video file.',
                      examples: ['Additional text to accompany the video file.'],
                    }),
                  ),
                  url: Type.String({
                    description: 'The URL of the video attachment.\n',
                    examples: ['https://example.com/video.mp4'],
                  }),
                }),
              ),
            }),
            ChannelOptionsMmsSchema,
          ]),
        ]),
        Type.Union([
          Type.Intersect([
            TextSchema,
            Type.Object({
              text: Type.Optional(
                Type.Any({
                  description:
                    'The text of message to send; limited to 4096 characters, including unicode.\n',
                }),
              ),
            }),
            ChannelOptionsWhatsappSchema,
          ]),
          Type.Intersect([
            LocationSchema,
            Type.Object({
              text: Type.Optional(
                Type.Any({ description: 'The location to be sent in the message.\n' }),
              ),
            }),
            ChannelOptionsWhatsappSchema,
          ]),
          Type.Intersect([
            ImageSchema,
            Type.Object({
              image: Type.Optional(
                Type.Object({
                  caption: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 3000,
                      description: 'Additional text to accompany the image.',
                      examples: ['Additional text to accompany the image.'],
                    }),
                  ),
                  url: Type.String({
                    description:
                      'The URL of the image attachment.\n\nSupports `.jpg`, `.jpeg`, and `.png`.\n',
                    examples: ['https://example.com/image.jpg'],
                  }),
                }),
              ),
            }),
            ChannelOptionsWhatsappSchema,
          ]),
          Type.Intersect([
            AudioSchema,
            Type.Object({
              audio: Type.Optional(
                Type.Object({
                  url: Type.Any({
                    description:
                      'The URL of the audio attachment.\n\nSupports `.aac`, `.m4a`, `.amr`, `.mp3` and `.opus`.\n',
                  }),
                }),
              ),
            }),
            ChannelOptionsWhatsappSchema,
          ]),
          Type.Intersect([
            VideoSchema,
            Type.Object({
              video: Type.Optional(
                Type.Object({
                  caption: Type.Optional(
                    Type.String({
                      description: 'Additional text to accompany the file.',
                      examples: ['Additional text.'],
                    }),
                  ),
                  url: Type.Any({
                    description:
                      'The URL of the video attachment.\n\nSupports `.mp4` and `.3gpp`. Note, only `H.264` video codec and `AAC` audio codec is supported.\n',
                  }),
                }),
              ),
            }),
            ChannelOptionsWhatsappSchema,
          ]),
          Type.Intersect([
            FileSchema,
            Type.Object({
              file: Type.Optional(
                Type.Object({
                  caption: Type.Optional(
                    Type.String({
                      description: 'Additional text to accompany the file.',
                      examples: ['Additional text.'],
                    }),
                  ),
                  url: Type.Any({
                    description:
                      'The URL of the file attachment.\n\nSupports supports a wide range of attachments including `.zip`, `.csv` and `.pdf`.\n',
                  }),
                }),
              ),
            }),
            ChannelOptionsWhatsappSchema,
          ]),
          Type.Intersect([
            Type.Any(),
            TemplateSchema,
            ChannelOptionsWhatsappSchema,
            Type.Object({
              whatsapp: Type.Optional(
                Type.Object({
                  locale: Type.String({
                    description:
                      'The [BCP 47](https://en.wikipedia.org/wiki/IETF_language_tag) language of the template. See [the WhatsApp documentation](https://developers.facebook.com/docs/whatsapp/api/messages/message-templates#supported-languages-) for supported languages.',
                    examples: ['en_US'],
                  }),
                  policy: Type.Optional(
                    Type.Literal('deterministic', {
                      description:
                        'Policy for resolving what language template to use. As of right now the only valid choice is `deterministic`.',
                      examples: ['deterministic'],
                    }),
                  ),
                }),
              ),
            }),
          ]),
          Type.Intersect([Type.Any(), CustomSchema, ChannelOptionsWhatsappSchema]),
        ]),
        Type.Union([
          Type.Intersect([
            TextSchema,
            Type.Object({
              text: Type.Optional(
                Type.Any({
                  description:
                    'The text of message to send; limited to 640 characters, including unicode.\n',
                }),
              ),
            }),
            ChannelOptionsMessengerSchema,
          ]),
          Type.Intersect([
            ImageSchema,
            Type.Object({
              image: Type.Optional(
                Type.Object({
                  url: Type.Optional(
                    Type.String({
                      description:
                        'The URL of the image attachment.\n\nSupports `.jpg`, `.jpeg`, `.png` and `.gif`.\n',
                      examples: ['https://example.com/image.jpg'],
                    }),
                  ),
                }),
              ),
            }),
            ChannelOptionsMessengerSchema,
          ]),
          Type.Intersect([
            AudioSchema,
            Type.Object({
              audio: Type.Optional(
                Type.Object({
                  url: Type.Optional(
                    Type.Any({
                      description:
                        'The URL of the audio attachment.\n\nOnly supports `.mp3` files\n',
                    }),
                  ),
                }),
              ),
            }),
            ChannelOptionsMessengerSchema,
          ]),
          Type.Intersect([
            VideoSchema,
            Type.Object({
              video: Type.Optional(
                Type.Object({
                  url: Type.Optional(
                    Type.Any({
                      description:
                        'The URL of the video attachment.\n\nSupports `.mp4` files. Note, only `H.264` video codec and `AAC` audio codec is supported.\n',
                    }),
                  ),
                }),
              ),
            }),
            ChannelOptionsMessengerSchema,
          ]),
          Type.Intersect([
            FileSchema,
            Type.Object({
              file: Type.Optional(
                Type.Object({
                  url: Type.Optional(
                    Type.Any({
                      description:
                        'The URL of the file attachment.\n\nSupports a wide range of attachments including `.zip`, `.csv` and `.pdf`.\n',
                    }),
                  ),
                }),
              ),
            }),
            ChannelOptionsMessengerSchema,
          ]),
        ]),
        Type.Union([
          Type.Intersect([
            TextSchema,
            Type.Object({
              text: Type.Optional(
                Type.Any({
                  description:
                    'The text of message to send; limited to 1000 characters, including unicode.\n',
                }),
              ),
            }),
            ChannelOptionsViberWithButtonSchema,
          ]),
          Type.Intersect([
            ImageSchema,
            Type.Object({
              image: Type.Optional(
                Type.Object({
                  caption: Type.Optional(
                    Type.String({
                      description:
                        'A caption to accompany the image. Required if the message includes an action button.',
                      examples: ['Check out this new promotion'],
                    }),
                  ),
                  url: Type.Optional(
                    Type.String({
                      description:
                        'The URL of the image attachment.\n\nSupports `.jpg`, `.jpeg`, and `.png`.\n',
                      examples: ['https://example.com/image.jpg'],
                    }),
                  ),
                }),
              ),
            }),
            ChannelOptionsViberWithButtonSchema,
          ]),
          Type.Intersect([
            VideoSchema,
            Type.Object({
              video: Type.Optional(
                Type.Object({
                  caption: Type.Optional(
                    Type.String({
                      description: 'Text caption to accompany message.',
                      examples: ['Check out this new video'],
                    }),
                  ),
                  thumb_url: Type.String({
                    maxLength: 1000,
                    description: 'URL to an image file for a thumbnail preview of the video.',
                    examples: ['https://example.com/file1.jpg'],
                  }),
                  url: Type.String({
                    description: 'The URL of the video attachment.',
                    examples: ['https://example.com/image.jpg'],
                  }),
                  duration: Type.Unknown(),
                  file_size: Type.Unknown(),
                }),
              ),
            }),
            ChannelOptionsViberVideoSchema,
          ]),
          Type.Intersect([
            FileSchema,
            Type.Object({
              file: Type.Optional(
                Type.Object(
                  {
                    name: Type.Optional(
                      Type.String({
                        maxLength: 25,
                        description: 'The name and extension of the file.',
                        examples: ['example.pdf'],
                      }),
                    ),
                    url: Type.Optional(
                      Type.String({
                        description:
                          'The URL for the file attachment *or* the path for the location of the file attachement. If `name` is included, can just be the path. If  `name` is not included, must include the filename and extension.',
                        examples: ['https://example.com/files/'],
                      }),
                    ),
                  },
                  {
                    description:
                      'An object containing details of the file to be sent. Note: allowed file types are `.doc,` `.docx`, `.rtf`, `.dot`, `.dotx`, `.odt`, `.odf`, `.fodt`, `.txt`, `.info`, `.pdf`, `.xps`, `.pdax`, `.eps`, `.xls`, `.xlsx`, `.ods`, `.fods`, `.csv`, `.xlsm`, `.xltx`. Maximum file size is 200MB',
                  },
                ),
              ),
            }),
            ChannelOptionsViberSchema,
          ]),
        ]),
      ]),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

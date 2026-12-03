import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z.xor([
                z
                  .object({ message_uuid: MessageUuidSchema.exactOptional() })
                  .meta({ description: 'SMS' }),
                z
                  .object({ message_uuid: MessageUuidSchema.exactOptional() })
                  .meta({ description: 'MMS' }),
                z
                  .object({ message_uuid: MessageUuidSchema.exactOptional() })
                  .meta({ description: 'WhatsApp' }),
                z
                  .object({ message_uuid: MessageUuidSchema.exactOptional() })
                  .meta({ description: 'Messenger' }),
                z
                  .object({ message_uuid: MessageUuidSchema.exactOptional() })
                  .meta({ description: 'Viber' }),
              ]),
            ),
          },
        },
        description: 'Accepted.',
      },
      '401': {
        content: {
          'application/json': {
            schema: resolver(
              z.xor([
                ErrorUnauthorizedMissingCredentialsSchema,
                ErrorUnauthorizedInvalidApplicationSchema,
              ]),
            ),
          },
        },
        description: 'Authentication failure',
      },
      '402': {
        content: { 'application/json': { schema: resolver(ErrorPaymentRequiredSchema) } },
        description: 'Payment Required',
      },
      '422': {
        content: {
          'application/json': {
            schema: resolver(
              z.xor([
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
          },
        },
        description: 'Unprocessable Entity',
      },
      '429': {
        content: { 'application/json': { schema: resolver(ErrorThrottledSchema) } },
        description: 'Too Many Requests',
      },
      '500': {
        content: { 'application/json': { schema: resolver(ErrorInternalSchema) } },
        description: 'Internal error',
      },
    },
    security: [{ bearerAuth: [] }, { basicAuth: [] }],
    summary: 'Send a message to the given channel.',
  }),
  validator(
    'json',
    z.xor([
      z.xor([
        z.intersection(
          z.intersection(
            TextSchema,
            z.object({
              text: z
                .any()
                .meta({
                  description:
                    'The text of message to send; limited to 1000 characters. The Messages API automatically detects unicode characters when sending SMS and sends the message as a unicode SMS. For more information on how concatenation and encoding please visit: [developer.nexmo.com/messaging/sms/guides/concatenation-and-encoding](https://developer.nexmo.com/messaging/sms/guides/concatenation-and-encoding).\n',
                })
                .exactOptional(),
            }),
          ),
          ChannelOptionsSmsSchema,
        ),
      ]),
      z.xor([
        z.intersection(
          z.intersection(
            ImageSchema,
            z.object({
              image: z
                .object({
                  caption: z
                    .string()
                    .min(1)
                    .max(2000)
                    .meta({
                      description: 'Additional text to accompany the image.',
                      examples: ['Additional text to accompany the image.'],
                    })
                    .exactOptional(),
                  url: z
                    .string()
                    .meta({
                      description:
                        'The URL of the image attachment.\n\nSupports `.jpg`, `.jpeg`, `.png` and `.gif`.\n',
                      examples: ['https://example.com/image.jpg'],
                    }),
                })
                .exactOptional(),
            }),
          ),
          ChannelOptionsMmsSchema,
        ),
        z.intersection(
          z.intersection(
            VCardSchema,
            z.object({
              vcard: z
                .object({
                  url: z
                    .string()
                    .meta({
                      description: 'The URL of the vCard attachment.\n\nSupports `.vcf` only.\n',
                      examples: ['https://example.com/contact.vcf'],
                    }),
                })
                .exactOptional(),
            }),
          ),
          ChannelOptionsMmsSchema,
        ),
        z.intersection(
          z.intersection(
            AudioSchema,
            z.object({
              audio: z
                .object({
                  caption: z
                    .string()
                    .min(1)
                    .max(2000)
                    .meta({
                      description: 'Additional text to accompany the audio file.',
                      examples: ['Additional text to accompany the audio file.'],
                    })
                    .exactOptional(),
                  url: z
                    .string()
                    .meta({
                      description: 'The URL of the audio attachment.\n',
                      examples: ['https://example.com/audio.mp3'],
                    }),
                })
                .exactOptional(),
              message_type: z
                .literal('audio')
                .meta({
                  description:
                    'The type of message to send. You must provide `audio` in this field.\n\nFor best device and network support .mp3 is recommended. Not supported for US short codes.\n',
                  examples: ['audio'],
                })
                .exactOptional(),
            }),
          ),
          ChannelOptionsMmsSchema,
        ),
        z.intersection(
          z.intersection(
            VideoSchema,
            z.object({
              message_type: z
                .literal('video')
                .meta({
                  description:
                    'The type of message to send. You must provide `video` in this field.\n\nFor best device and network support .mp4 is recommended. Not supported for US short codes.\n',
                  examples: ['video'],
                })
                .exactOptional(),
              video: z
                .object({
                  caption: z
                    .string()
                    .min(1)
                    .max(2000)
                    .meta({
                      description: 'Additional text to accompany the video file.',
                      examples: ['Additional text to accompany the video file.'],
                    })
                    .exactOptional(),
                  url: z
                    .string()
                    .meta({
                      description: 'The URL of the video attachment.\n',
                      examples: ['https://example.com/video.mp4'],
                    }),
                })
                .exactOptional(),
            }),
          ),
          ChannelOptionsMmsSchema,
        ),
      ]),
      z.xor([
        z.intersection(
          z.intersection(
            TextSchema,
            z.object({
              text: z
                .any()
                .meta({
                  description:
                    'The text of message to send; limited to 4096 characters, including unicode.\n',
                })
                .exactOptional(),
            }),
          ),
          ChannelOptionsWhatsappSchema,
        ),
        z.intersection(
          z.intersection(
            LocationSchema,
            z.object({
              text: z
                .any()
                .meta({ description: 'The location to be sent in the message.\n' })
                .exactOptional(),
            }),
          ),
          ChannelOptionsWhatsappSchema,
        ),
        z.intersection(
          z.intersection(
            ImageSchema,
            z.object({
              image: z
                .object({
                  caption: z
                    .string()
                    .min(1)
                    .max(3000)
                    .meta({
                      description: 'Additional text to accompany the image.',
                      examples: ['Additional text to accompany the image.'],
                    })
                    .exactOptional(),
                  url: z
                    .string()
                    .meta({
                      description:
                        'The URL of the image attachment.\n\nSupports `.jpg`, `.jpeg`, and `.png`.\n',
                      examples: ['https://example.com/image.jpg'],
                    }),
                })
                .exactOptional(),
            }),
          ),
          ChannelOptionsWhatsappSchema,
        ),
        z.intersection(
          z.intersection(
            AudioSchema,
            z.object({
              audio: z
                .object({
                  url: z
                    .any()
                    .meta({
                      description:
                        'The URL of the audio attachment.\n\nSupports `.aac`, `.m4a`, `.amr`, `.mp3` and `.opus`.\n',
                    }),
                })
                .exactOptional(),
            }),
          ),
          ChannelOptionsWhatsappSchema,
        ),
        z.intersection(
          z.intersection(
            VideoSchema,
            z.object({
              video: z
                .object({
                  caption: z
                    .string()
                    .meta({
                      description: 'Additional text to accompany the file.',
                      examples: ['Additional text.'],
                    })
                    .exactOptional(),
                  url: z
                    .any()
                    .meta({
                      description:
                        'The URL of the video attachment.\n\nSupports `.mp4` and `.3gpp`. Note, only `H.264` video codec and `AAC` audio codec is supported.\n',
                    }),
                })
                .exactOptional(),
            }),
          ),
          ChannelOptionsWhatsappSchema,
        ),
        z.intersection(
          z.intersection(
            FileSchema,
            z.object({
              file: z
                .object({
                  caption: z
                    .string()
                    .meta({
                      description: 'Additional text to accompany the file.',
                      examples: ['Additional text.'],
                    })
                    .exactOptional(),
                  url: z
                    .any()
                    .meta({
                      description:
                        'The URL of the file attachment.\n\nSupports supports a wide range of attachments including `.zip`, `.csv` and `.pdf`.\n',
                    }),
                })
                .exactOptional(),
            }),
          ),
          ChannelOptionsWhatsappSchema,
        ),
        z.intersection(
          z.intersection(z.intersection(z.any(), TemplateSchema), ChannelOptionsWhatsappSchema),
          z.object({
            whatsapp: z
              .object({
                locale: z
                  .string()
                  .meta({
                    description:
                      'The [BCP 47](https://en.wikipedia.org/wiki/IETF_language_tag) language of the template. See [the WhatsApp documentation](https://developers.facebook.com/docs/whatsapp/api/messages/message-templates#supported-languages-) for supported languages.',
                    examples: ['en_US'],
                  }),
                policy: z
                  .literal('deterministic')
                  .meta({
                    description:
                      'Policy for resolving what language template to use. As of right now the only valid choice is `deterministic`.',
                    examples: ['deterministic'],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
          }),
        ),
        z.intersection(z.intersection(z.any(), CustomSchema), ChannelOptionsWhatsappSchema),
      ]),
      z.xor([
        z.intersection(
          z.intersection(
            TextSchema,
            z.object({
              text: z
                .any()
                .meta({
                  description:
                    'The text of message to send; limited to 640 characters, including unicode.\n',
                })
                .exactOptional(),
            }),
          ),
          ChannelOptionsMessengerSchema,
        ),
        z.intersection(
          z.intersection(
            ImageSchema,
            z.object({
              image: z
                .object({
                  url: z
                    .string()
                    .meta({
                      description:
                        'The URL of the image attachment.\n\nSupports `.jpg`, `.jpeg`, `.png` and `.gif`.\n',
                      examples: ['https://example.com/image.jpg'],
                    })
                    .exactOptional(),
                })
                .exactOptional(),
            }),
          ),
          ChannelOptionsMessengerSchema,
        ),
        z.intersection(
          z.intersection(
            AudioSchema,
            z.object({
              audio: z
                .object({
                  url: z
                    .any()
                    .meta({
                      description:
                        'The URL of the audio attachment.\n\nOnly supports `.mp3` files\n',
                    })
                    .exactOptional(),
                })
                .exactOptional(),
            }),
          ),
          ChannelOptionsMessengerSchema,
        ),
        z.intersection(
          z.intersection(
            VideoSchema,
            z.object({
              video: z
                .object({
                  url: z
                    .any()
                    .meta({
                      description:
                        'The URL of the video attachment.\n\nSupports `.mp4` files. Note, only `H.264` video codec and `AAC` audio codec is supported.\n',
                    })
                    .exactOptional(),
                })
                .exactOptional(),
            }),
          ),
          ChannelOptionsMessengerSchema,
        ),
        z.intersection(
          z.intersection(
            FileSchema,
            z.object({
              file: z
                .object({
                  url: z
                    .any()
                    .meta({
                      description:
                        'The URL of the file attachment.\n\nSupports a wide range of attachments including `.zip`, `.csv` and `.pdf`.\n',
                    })
                    .exactOptional(),
                })
                .exactOptional(),
            }),
          ),
          ChannelOptionsMessengerSchema,
        ),
      ]),
      z.xor([
        z.intersection(
          z.intersection(
            TextSchema,
            z.object({
              text: z
                .any()
                .meta({
                  description:
                    'The text of message to send; limited to 1000 characters, including unicode.\n',
                })
                .exactOptional(),
            }),
          ),
          ChannelOptionsViberWithButtonSchema,
        ),
        z.intersection(
          z.intersection(
            ImageSchema,
            z.object({
              image: z
                .object({
                  caption: z
                    .string()
                    .meta({
                      description:
                        'A caption to accompany the image. Required if the message includes an action button.',
                      examples: ['Check out this new promotion'],
                    })
                    .exactOptional(),
                  url: z
                    .string()
                    .meta({
                      description:
                        'The URL of the image attachment.\n\nSupports `.jpg`, `.jpeg`, and `.png`.\n',
                      examples: ['https://example.com/image.jpg'],
                    })
                    .exactOptional(),
                })
                .exactOptional(),
            }),
          ),
          ChannelOptionsViberWithButtonSchema,
        ),
        z.intersection(
          z.intersection(
            VideoSchema,
            z.object({
              video: z
                .looseObject({
                  caption: z
                    .string()
                    .meta({
                      description: 'Text caption to accompany message.',
                      examples: ['Check out this new video'],
                    })
                    .exactOptional(),
                  thumb_url: z
                    .string()
                    .max(1000)
                    .meta({
                      description: 'URL to an image file for a thumbnail preview of the video.',
                      examples: ['https://example.com/file1.jpg'],
                    }),
                  url: z
                    .string()
                    .meta({
                      description: 'The URL of the video attachment.',
                      examples: ['https://example.com/image.jpg'],
                    }),
                })
                .refine((val) => ['duration', 'file_size'].every((key) => key in val))
                .exactOptional(),
            }),
          ),
          ChannelOptionsViberVideoSchema,
        ),
        z.intersection(
          z.intersection(
            FileSchema,
            z.object({
              file: z
                .object({
                  name: z
                    .string()
                    .max(25)
                    .meta({
                      description: 'The name and extension of the file.',
                      examples: ['example.pdf'],
                    })
                    .exactOptional(),
                  url: z
                    .string()
                    .meta({
                      description:
                        'The URL for the file attachment *or* the path for the location of the file attachement. If `name` is included, can just be the path. If  `name` is not included, must include the filename and extension.',
                      examples: ['https://example.com/files/'],
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'An object containing details of the file to be sent. Note: allowed file types are `.doc,` `.docx`, `.rtf`, `.dot`, `.dotx`, `.odt`, `.odf`, `.fodt`, `.txt`, `.info`, `.pdf`, `.xps`, `.pdax`, `.eps`, `.xls`, `.xlsx`, `.ods`, `.fods`, `.csv`, `.xlsm`, `.xltx`. Maximum file size is 200MB',
                })
                .exactOptional(),
            }),
          ),
          ChannelOptionsViberSchema,
        ),
      ]),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)

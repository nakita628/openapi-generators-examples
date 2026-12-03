import { t, type UnwrapSchema } from 'elysia'
import {
  AudioSchema,
  CustomSchema,
  ErrorChannelSchema,
  ErrorChannelParamsSchema,
  ErrorClientReferenceSchema,
  ErrorInvalidJsonSchema,
  ErrorMessageParamsSchema,
  ErrorMessageTypeSchema,
  ErrorRecipientSchema,
  ErrorSenderSchema,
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
} from '../../components/schemas'

export const RootModel = {
  SendMessageBody: t.Union([
    t.Intersect([TextSchema, t.Object({ text: t.Optional(t.Unknown()) }), ChannelOptionsSmsSchema]),
    t.Union(
      [
        t.Intersect([
          ImageSchema,
          t.Object({
            image: t.Optional(
              t.Object({
                caption: t.Optional(
                  t.String({
                    minLength: 1,
                    maxLength: 2000,
                    example: 'Additional text to accompany the image.',
                    description: 'Additional text to accompany the image.',
                  }),
                ),
                url: t.String({
                  example: 'https://example.com/image.jpg',
                  description:
                    'The URL of the image attachment.\n\nSupports `.jpg`, `.jpeg`, `.png` and `.gif`.\n',
                }),
              }),
            ),
          }),
          ChannelOptionsMmsSchema,
        ]),
        t.Intersect([
          VCardSchema,
          t.Object({
            vcard: t.Optional(
              t.Object({
                url: t.String({
                  example: 'https://example.com/contact.vcf',
                  description: 'The URL of the vCard attachment.\n\nSupports `.vcf` only.\n',
                }),
              }),
            ),
          }),
          ChannelOptionsMmsSchema,
        ]),
        t.Intersect([
          AudioSchema,
          t.Object({
            audio: t.Optional(
              t.Object({
                caption: t.Optional(
                  t.String({
                    minLength: 1,
                    maxLength: 2000,
                    example: 'Additional text to accompany the audio file.',
                    description: 'Additional text to accompany the audio file.',
                  }),
                ),
                url: t.String({
                  example: 'https://example.com/audio.mp3',
                  description: 'The URL of the audio attachment.\n',
                }),
              }),
            ),
            message_type: t.Optional(
              t.Literal('audio', {
                example: 'audio',
                description:
                  'The type of message to send. You must provide `audio` in this field.\n\nFor best device and network support .mp3 is recommended. Not supported for US short codes.\n',
              }),
            ),
          }),
          ChannelOptionsMmsSchema,
        ]),
        t.Intersect([
          VideoSchema,
          t.Object({
            message_type: t.Optional(
              t.Literal('video', {
                example: 'video',
                description:
                  'The type of message to send. You must provide `video` in this field.\n\nFor best device and network support .mp4 is recommended. Not supported for US short codes.\n',
              }),
            ),
            video: t.Optional(
              t.Object({
                caption: t.Optional(
                  t.String({
                    minLength: 1,
                    maxLength: 2000,
                    example: 'Additional text to accompany the video file.',
                    description: 'Additional text to accompany the video file.',
                  }),
                ),
                url: t.String({
                  example: 'https://example.com/video.mp4',
                  description: 'The URL of the video attachment.\n',
                }),
              }),
            ),
          }),
          ChannelOptionsMmsSchema,
        ]),
      ],
      { title: 'MMS' },
    ),
    t.Union(
      [
        t.Intersect([
          TextSchema,
          t.Object({ text: t.Optional(t.Unknown()) }),
          ChannelOptionsWhatsappSchema,
        ]),
        t.Intersect([
          LocationSchema,
          t.Object({ text: t.Optional(t.Unknown()) }),
          ChannelOptionsWhatsappSchema,
        ]),
        t.Intersect([
          ImageSchema,
          t.Object({
            image: t.Optional(
              t.Object({
                caption: t.Optional(
                  t.String({
                    minLength: 1,
                    maxLength: 3000,
                    example: 'Additional text to accompany the image.',
                    description: 'Additional text to accompany the image.',
                  }),
                ),
                url: t.String({
                  example: 'https://example.com/image.jpg',
                  description:
                    'The URL of the image attachment.\n\nSupports `.jpg`, `.jpeg`, and `.png`.\n',
                }),
              }),
            ),
          }),
          ChannelOptionsWhatsappSchema,
        ]),
        t.Intersect([
          AudioSchema,
          t.Object({ audio: t.Optional(t.Object({ url: t.Unknown() })) }),
          ChannelOptionsWhatsappSchema,
        ]),
        t.Intersect([
          VideoSchema,
          t.Object({
            video: t.Optional(
              t.Object({
                caption: t.Optional(
                  t.String({
                    example: 'Additional text.',
                    description: 'Additional text to accompany the file.',
                  }),
                ),
                url: t.Unknown(),
              }),
            ),
          }),
          ChannelOptionsWhatsappSchema,
        ]),
        t.Intersect([
          FileSchema,
          t.Object({
            file: t.Optional(
              t.Object({
                caption: t.Optional(
                  t.String({
                    example: 'Additional text.',
                    description: 'Additional text to accompany the file.',
                  }),
                ),
                url: t.Unknown(),
              }),
            ),
          }),
          ChannelOptionsWhatsappSchema,
        ]),
        t.Intersect([
          t.Unknown(),
          TemplateSchema,
          ChannelOptionsWhatsappSchema,
          t.Object({
            whatsapp: t.Optional(
              t.Object({
                locale: t.String({
                  example: 'en_US',
                  description:
                    'The [BCP 47](https://en.wikipedia.org/wiki/IETF_language_tag) language of the template. See [the WhatsApp documentation](https://developers.facebook.com/docs/whatsapp/api/messages/message-templates#supported-languages-) for supported languages.',
                }),
                policy: t.Optional(
                  t.Literal('deterministic', {
                    example: 'deterministic',
                    description:
                      'Policy for resolving what language template to use. As of right now the only valid choice is `deterministic`.',
                  }),
                ),
              }),
            ),
          }),
        ]),
        t.Intersect([t.Unknown(), CustomSchema, ChannelOptionsWhatsappSchema]),
      ],
      { title: 'WhatsApp' },
    ),
    t.Union(
      [
        t.Intersect([
          TextSchema,
          t.Object({ text: t.Optional(t.Unknown()) }),
          ChannelOptionsMessengerSchema,
        ]),
        t.Intersect([
          ImageSchema,
          t.Object({
            image: t.Optional(
              t.Object({
                url: t.Optional(
                  t.String({
                    example: 'https://example.com/image.jpg',
                    description:
                      'The URL of the image attachment.\n\nSupports `.jpg`, `.jpeg`, `.png` and `.gif`.\n',
                  }),
                ),
              }),
            ),
          }),
          ChannelOptionsMessengerSchema,
        ]),
        t.Intersect([
          AudioSchema,
          t.Object({ audio: t.Optional(t.Object({ url: t.Optional(t.Unknown()) })) }),
          ChannelOptionsMessengerSchema,
        ]),
        t.Intersect([
          VideoSchema,
          t.Object({ video: t.Optional(t.Object({ url: t.Optional(t.Unknown()) })) }),
          ChannelOptionsMessengerSchema,
        ]),
        t.Intersect([
          FileSchema,
          t.Object({ file: t.Optional(t.Object({ url: t.Optional(t.Unknown()) })) }),
          ChannelOptionsMessengerSchema,
        ]),
      ],
      { title: 'Messenger' },
    ),
    t.Union(
      [
        t.Intersect([
          TextSchema,
          t.Object({ text: t.Optional(t.Unknown()) }),
          ChannelOptionsViberWithButtonSchema,
        ]),
        t.Intersect([
          ImageSchema,
          t.Object({
            image: t.Optional(
              t.Object({
                caption: t.Optional(
                  t.String({
                    example: 'Check out this new promotion',
                    description:
                      'A caption to accompany the image. Required if the message includes an action button.',
                  }),
                ),
                url: t.Optional(
                  t.String({
                    example: 'https://example.com/image.jpg',
                    description:
                      'The URL of the image attachment.\n\nSupports `.jpg`, `.jpeg`, and `.png`.\n',
                  }),
                ),
              }),
            ),
          }),
          ChannelOptionsViberWithButtonSchema,
        ]),
        t.Intersect([
          VideoSchema,
          t.Object({
            video: t.Optional(
              t.Object({
                caption: t.Optional(
                  t.String({
                    example: 'Check out this new video',
                    description: 'Text caption to accompany message.',
                  }),
                ),
                thumb_url: t.String({
                  maxLength: 1000,
                  example: 'https://example.com/file1.jpg',
                  description: 'URL to an image file for a thumbnail preview of the video.',
                }),
                url: t.String({
                  example: 'https://example.com/image.jpg',
                  description: 'The URL of the video attachment.',
                }),
              }),
            ),
          }),
          ChannelOptionsViberVideoSchema,
        ]),
        t.Intersect([
          FileSchema,
          t.Object({
            file: t.Optional(
              t.Object(
                {
                  name: t.Optional(
                    t.String({
                      maxLength: 25,
                      example: 'example.pdf',
                      description: 'The name and extension of the file.',
                    }),
                  ),
                  url: t.Optional(
                    t.String({
                      example: 'https://example.com/files/',
                      description:
                        'The URL for the file attachment *or* the path for the location of the file attachement. If `name` is included, can just be the path. If  `name` is not included, must include the filename and extension.',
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
      ],
      { title: 'Viber' },
    ),
  ]),
  SendMessageResponse202: t.Union([
    t.Object({ message_uuid: t.Optional(MessageUuidSchema) }, { description: 'SMS' }),
    t.Object({ message_uuid: t.Optional(MessageUuidSchema) }, { description: 'MMS' }),
    t.Object({ message_uuid: t.Optional(MessageUuidSchema) }, { description: 'WhatsApp' }),
    t.Object({ message_uuid: t.Optional(MessageUuidSchema) }, { description: 'Messenger' }),
    t.Object({ message_uuid: t.Optional(MessageUuidSchema) }, { description: 'Viber' }),
  ]),
  SendMessageResponse401: t.Union([
    ErrorUnauthorizedMissingCredentialsSchema,
    ErrorUnauthorizedInvalidApplicationSchema,
  ]),
  SendMessageResponse422: t.Union([
    ErrorInvalidJsonSchema,
    ErrorChannelSchema,
    ErrorChannelParamsSchema,
    ErrorSenderSchema,
    ErrorRecipientSchema,
    ErrorMessageTypeSchema,
    ErrorMessageParamsSchema,
    ErrorClientReferenceSchema,
  ]),
} as const

export type RootModel = { [k in keyof typeof RootModel]: UnwrapSchema<(typeof RootModel)[k]> }

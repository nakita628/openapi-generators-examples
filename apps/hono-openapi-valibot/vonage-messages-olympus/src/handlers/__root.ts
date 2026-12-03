import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.union([
                v.pipe(
                  v.partial(v.object({ message_uuid: MessageUuidSchema })),
                  v.description('SMS'),
                ),
                v.pipe(
                  v.partial(v.object({ message_uuid: MessageUuidSchema })),
                  v.description('MMS'),
                ),
                v.pipe(
                  v.partial(v.object({ message_uuid: MessageUuidSchema })),
                  v.description('WhatsApp'),
                ),
                v.pipe(
                  v.partial(v.object({ message_uuid: MessageUuidSchema })),
                  v.description('Messenger'),
                ),
                v.pipe(
                  v.partial(v.object({ message_uuid: MessageUuidSchema })),
                  v.description('Viber'),
                ),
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
              v.union([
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
              v.union([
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
    v.union([
      v.union([
        v.intersect([
          TextSchema,
          v.partial(
            v.object({
              text: v.pipe(
                v.any(),
                v.description(
                  'The text of message to send; limited to 1000 characters. The Messages API automatically detects unicode characters when sending SMS and sends the message as a unicode SMS. For more information on how concatenation and encoding please visit: [developer.nexmo.com/messaging/sms/guides/concatenation-and-encoding](https://developer.nexmo.com/messaging/sms/guides/concatenation-and-encoding).\n',
                ),
              ),
            }),
          ),
          ChannelOptionsSmsSchema,
        ]),
      ]),
      v.union([
        v.intersect([
          ImageSchema,
          v.partial(
            v.object({
              image: v.object({
                caption: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
                    v.description('Additional text to accompany the image.'),
                    v.metadata({ examples: ['Additional text to accompany the image.'] }),
                  ),
                ),
                url: v.pipe(
                  v.string(),
                  v.description(
                    'The URL of the image attachment.\n\nSupports `.jpg`, `.jpeg`, `.png` and `.gif`.\n',
                  ),
                  v.metadata({ examples: ['https://example.com/image.jpg'] }),
                ),
              }),
            }),
          ),
          ChannelOptionsMmsSchema,
        ]),
        v.intersect([
          VCardSchema,
          v.partial(
            v.object({
              vcard: v.object({
                url: v.pipe(
                  v.string(),
                  v.description('The URL of the vCard attachment.\n\nSupports `.vcf` only.\n'),
                  v.metadata({ examples: ['https://example.com/contact.vcf'] }),
                ),
              }),
            }),
          ),
          ChannelOptionsMmsSchema,
        ]),
        v.intersect([
          AudioSchema,
          v.partial(
            v.object({
              audio: v.object({
                caption: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
                    v.description('Additional text to accompany the audio file.'),
                    v.metadata({ examples: ['Additional text to accompany the audio file.'] }),
                  ),
                ),
                url: v.pipe(
                  v.string(),
                  v.description('The URL of the audio attachment.\n'),
                  v.metadata({ examples: ['https://example.com/audio.mp3'] }),
                ),
              }),
              message_type: v.pipe(
                v.literal('audio'),
                v.description(
                  'The type of message to send. You must provide `audio` in this field.\n\nFor best device and network support .mp3 is recommended. Not supported for US short codes.\n',
                ),
                v.metadata({ examples: ['audio'] }),
              ),
            }),
          ),
          ChannelOptionsMmsSchema,
        ]),
        v.intersect([
          VideoSchema,
          v.partial(
            v.object({
              message_type: v.pipe(
                v.literal('video'),
                v.description(
                  'The type of message to send. You must provide `video` in this field.\n\nFor best device and network support .mp4 is recommended. Not supported for US short codes.\n',
                ),
                v.metadata({ examples: ['video'] }),
              ),
              video: v.object({
                caption: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
                    v.description('Additional text to accompany the video file.'),
                    v.metadata({ examples: ['Additional text to accompany the video file.'] }),
                  ),
                ),
                url: v.pipe(
                  v.string(),
                  v.description('The URL of the video attachment.\n'),
                  v.metadata({ examples: ['https://example.com/video.mp4'] }),
                ),
              }),
            }),
          ),
          ChannelOptionsMmsSchema,
        ]),
      ]),
      v.union([
        v.intersect([
          TextSchema,
          v.partial(
            v.object({
              text: v.pipe(
                v.any(),
                v.description(
                  'The text of message to send; limited to 4096 characters, including unicode.\n',
                ),
              ),
            }),
          ),
          ChannelOptionsWhatsappSchema,
        ]),
        v.intersect([
          LocationSchema,
          v.partial(
            v.object({
              text: v.pipe(v.any(), v.description('The location to be sent in the message.\n')),
            }),
          ),
          ChannelOptionsWhatsappSchema,
        ]),
        v.intersect([
          ImageSchema,
          v.partial(
            v.object({
              image: v.object({
                caption: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(3000)),
                    v.description('Additional text to accompany the image.'),
                    v.metadata({ examples: ['Additional text to accompany the image.'] }),
                  ),
                ),
                url: v.pipe(
                  v.string(),
                  v.description(
                    'The URL of the image attachment.\n\nSupports `.jpg`, `.jpeg`, and `.png`.\n',
                  ),
                  v.metadata({ examples: ['https://example.com/image.jpg'] }),
                ),
              }),
            }),
          ),
          ChannelOptionsWhatsappSchema,
        ]),
        v.intersect([
          AudioSchema,
          v.partial(
            v.object({
              audio: v.object({
                url: v.pipe(
                  v.any(),
                  v.description(
                    'The URL of the audio attachment.\n\nSupports `.aac`, `.m4a`, `.amr`, `.mp3` and `.opus`.\n',
                  ),
                ),
              }),
            }),
          ),
          ChannelOptionsWhatsappSchema,
        ]),
        v.intersect([
          VideoSchema,
          v.partial(
            v.object({
              video: v.object({
                caption: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('Additional text to accompany the file.'),
                    v.metadata({ examples: ['Additional text.'] }),
                  ),
                ),
                url: v.pipe(
                  v.any(),
                  v.description(
                    'The URL of the video attachment.\n\nSupports `.mp4` and `.3gpp`. Note, only `H.264` video codec and `AAC` audio codec is supported.\n',
                  ),
                ),
              }),
            }),
          ),
          ChannelOptionsWhatsappSchema,
        ]),
        v.intersect([
          FileSchema,
          v.partial(
            v.object({
              file: v.object({
                caption: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('Additional text to accompany the file.'),
                    v.metadata({ examples: ['Additional text.'] }),
                  ),
                ),
                url: v.pipe(
                  v.any(),
                  v.description(
                    'The URL of the file attachment.\n\nSupports supports a wide range of attachments including `.zip`, `.csv` and `.pdf`.\n',
                  ),
                ),
              }),
            }),
          ),
          ChannelOptionsWhatsappSchema,
        ]),
        v.intersect([
          v.any(),
          TemplateSchema,
          ChannelOptionsWhatsappSchema,
          v.partial(
            v.object({
              whatsapp: v.object({
                locale: v.pipe(
                  v.string(),
                  v.description(
                    'The [BCP 47](https://en.wikipedia.org/wiki/IETF_language_tag) language of the template. See [the WhatsApp documentation](https://developers.facebook.com/docs/whatsapp/api/messages/message-templates#supported-languages-) for supported languages.',
                  ),
                  v.metadata({ examples: ['en_US'] }),
                ),
                policy: v.optional(
                  v.pipe(
                    v.literal('deterministic'),
                    v.description(
                      'Policy for resolving what language template to use. As of right now the only valid choice is `deterministic`.',
                    ),
                    v.metadata({ examples: ['deterministic'] }),
                  ),
                ),
              }),
            }),
          ),
        ]),
        v.intersect([v.any(), CustomSchema, ChannelOptionsWhatsappSchema]),
      ]),
      v.union([
        v.intersect([
          TextSchema,
          v.partial(
            v.object({
              text: v.pipe(
                v.any(),
                v.description(
                  'The text of message to send; limited to 640 characters, including unicode.\n',
                ),
              ),
            }),
          ),
          ChannelOptionsMessengerSchema,
        ]),
        v.intersect([
          ImageSchema,
          v.partial(
            v.object({
              image: v.partial(
                v.object({
                  url: v.pipe(
                    v.string(),
                    v.description(
                      'The URL of the image attachment.\n\nSupports `.jpg`, `.jpeg`, `.png` and `.gif`.\n',
                    ),
                    v.metadata({ examples: ['https://example.com/image.jpg'] }),
                  ),
                }),
              ),
            }),
          ),
          ChannelOptionsMessengerSchema,
        ]),
        v.intersect([
          AudioSchema,
          v.partial(
            v.object({
              audio: v.partial(
                v.object({
                  url: v.pipe(
                    v.any(),
                    v.description(
                      'The URL of the audio attachment.\n\nOnly supports `.mp3` files\n',
                    ),
                  ),
                }),
              ),
            }),
          ),
          ChannelOptionsMessengerSchema,
        ]),
        v.intersect([
          VideoSchema,
          v.partial(
            v.object({
              video: v.partial(
                v.object({
                  url: v.pipe(
                    v.any(),
                    v.description(
                      'The URL of the video attachment.\n\nSupports `.mp4` files. Note, only `H.264` video codec and `AAC` audio codec is supported.\n',
                    ),
                  ),
                }),
              ),
            }),
          ),
          ChannelOptionsMessengerSchema,
        ]),
        v.intersect([
          FileSchema,
          v.partial(
            v.object({
              file: v.partial(
                v.object({
                  url: v.pipe(
                    v.any(),
                    v.description(
                      'The URL of the file attachment.\n\nSupports a wide range of attachments including `.zip`, `.csv` and `.pdf`.\n',
                    ),
                  ),
                }),
              ),
            }),
          ),
          ChannelOptionsMessengerSchema,
        ]),
      ]),
      v.union([
        v.intersect([
          TextSchema,
          v.partial(
            v.object({
              text: v.pipe(
                v.any(),
                v.description(
                  'The text of message to send; limited to 1000 characters, including unicode.\n',
                ),
              ),
            }),
          ),
          ChannelOptionsViberWithButtonSchema,
        ]),
        v.intersect([
          ImageSchema,
          v.partial(
            v.object({
              image: v.partial(
                v.object({
                  caption: v.pipe(
                    v.string(),
                    v.description(
                      'A caption to accompany the image. Required if the message includes an action button.',
                    ),
                    v.metadata({ examples: ['Check out this new promotion'] }),
                  ),
                  url: v.pipe(
                    v.string(),
                    v.description(
                      'The URL of the image attachment.\n\nSupports `.jpg`, `.jpeg`, and `.png`.\n',
                    ),
                    v.metadata({ examples: ['https://example.com/image.jpg'] }),
                  ),
                }),
              ),
            }),
          ),
          ChannelOptionsViberWithButtonSchema,
        ]),
        v.intersect([
          VideoSchema,
          v.partial(
            v.object({
              video: v.pipe(
                v.looseObject({
                  caption: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('Text caption to accompany message.'),
                      v.metadata({ examples: ['Check out this new video'] }),
                    ),
                  ),
                  thumb_url: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(1000)),
                    v.description('URL to an image file for a thumbnail preview of the video.'),
                    v.metadata({ examples: ['https://example.com/file1.jpg'] }),
                  ),
                  url: v.pipe(
                    v.string(),
                    v.description('The URL of the video attachment.'),
                    v.metadata({ examples: ['https://example.com/image.jpg'] }),
                  ),
                }),
                v.check((input) => ['duration', 'file_size'].every((key) => key in input)),
              ),
            }),
          ),
          ChannelOptionsViberVideoSchema,
        ]),
        v.intersect([
          FileSchema,
          v.partial(
            v.object({
              file: v.pipe(
                v.partial(
                  v.object({
                    name: v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(25)),
                      v.description('The name and extension of the file.'),
                      v.metadata({ examples: ['example.pdf'] }),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description(
                        'The URL for the file attachment *or* the path for the location of the file attachement. If `name` is included, can just be the path. If  `name` is not included, must include the filename and extension.',
                      ),
                      v.metadata({ examples: ['https://example.com/files/'] }),
                    ),
                  }),
                ),
                v.description(
                  'An object containing details of the file to be sent. Note: allowed file types are `.doc,` `.docx`, `.rtf`, `.dot`, `.dotx`, `.odt`, `.odf`, `.fodt`, `.txt`, `.info`, `.pdf`, `.xps`, `.pdax`, `.eps`, `.xls`, `.xlsx`, `.ods`, `.fods`, `.csv`, `.xlsm`, `.xltx`. Maximum file size is 200MB',
                ),
              ),
            }),
          ),
          ChannelOptionsViberSchema,
        ]),
      ]),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)

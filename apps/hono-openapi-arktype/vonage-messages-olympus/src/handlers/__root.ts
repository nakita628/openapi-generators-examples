import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              type(
                type(
                  type(
                    type(type({ 'message_uuid?': MessageUuidSchema }).describe('SMS')).or(
                      type({ 'message_uuid?': MessageUuidSchema }).describe('MMS'),
                    ),
                  ).or(type({ 'message_uuid?': MessageUuidSchema }).describe('WhatsApp')),
                ).or(type({ 'message_uuid?': MessageUuidSchema }).describe('Messenger')),
              ).or(type({ 'message_uuid?': MessageUuidSchema }).describe('Viber')),
            ),
          },
        },
        description: 'Accepted.',
      },
      '401': {
        content: {
          'application/json': {
            schema: resolver(
              type(ErrorUnauthorizedMissingCredentialsSchema).or(
                ErrorUnauthorizedInvalidApplicationSchema,
              ),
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
              type(
                type(
                  type(
                    type(
                      type(
                        type(type(ErrorInvalidJsonSchema).or(ErrorChannelSchema)).or(
                          ErrorChannelParamsSchema,
                        ),
                      ).or(ErrorSenderSchema),
                    ).or(ErrorRecipientSchema),
                  ).or(ErrorMessageTypeSchema),
                ).or(ErrorMessageParamsSchema),
              ).or(ErrorClientReferenceSchema),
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
    type(
      type(
        type(
          type(
            type(
              type(TextSchema).and(
                type({
                  'text?': type('unknown').describe(
                    'The text of message to send; limited to 1000 characters. The Messages API automatically detects unicode characters when sending SMS and sends the message as a unicode SMS. For more information on how concatenation and encoding please visit: [developer.nexmo.com/messaging/sms/guides/concatenation-and-encoding](https://developer.nexmo.com/messaging/sms/guides/concatenation-and-encoding).\n',
                  ),
                }),
              ),
            ).and(ChannelOptionsSmsSchema),
          ).or(
            type(
              type(
                type(
                  type(
                    type(ImageSchema).and(
                      type({
                        'image?': type({
                          'caption?': type('string')
                            .narrow(
                              (data, ctx) =>
                                [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                            )
                            .narrow(
                              (data, ctx) =>
                                [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                            )
                            .describe('Additional text to accompany the image.'),
                          url: type('string').describe(
                            'The URL of the image attachment.\n\nSupports `.jpg`, `.jpeg`, `.png` and `.gif`.\n',
                          ),
                        }),
                      }),
                    ),
                  ).and(ChannelOptionsMmsSchema),
                ).or(
                  type(
                    type(VCardSchema).and(
                      type({
                        'vcard?': type({
                          url: type('string').describe(
                            'The URL of the vCard attachment.\n\nSupports `.vcf` only.\n',
                          ),
                        }),
                      }),
                    ),
                  ).and(ChannelOptionsMmsSchema),
                ),
              ).or(
                type(
                  type(AudioSchema).and(
                    type({
                      'audio?': type({
                        'caption?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                          )
                          .describe('Additional text to accompany the audio file.'),
                        url: type('string').describe('The URL of the audio attachment.\n'),
                      }),
                      'message_type?': type("'audio'").describe(
                        'The type of message to send. You must provide `audio` in this field.\n\nFor best device and network support .mp3 is recommended. Not supported for US short codes.\n',
                      ),
                    }),
                  ),
                ).and(ChannelOptionsMmsSchema),
              ),
            ).or(
              type(
                type(VideoSchema).and(
                  type({
                    'message_type?': type("'video'").describe(
                      'The type of message to send. You must provide `video` in this field.\n\nFor best device and network support .mp4 is recommended. Not supported for US short codes.\n',
                    ),
                    'video?': type({
                      'caption?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
                        )
                        .describe('Additional text to accompany the video file.'),
                      url: type('string').describe('The URL of the video attachment.\n'),
                    }),
                  }),
                ),
              ).and(ChannelOptionsMmsSchema),
            ),
          ),
        ).or(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(TextSchema).and(
                            type({
                              'text?': type('unknown').describe(
                                'The text of message to send; limited to 4096 characters, including unicode.\n',
                              ),
                            }),
                          ),
                        ).and(ChannelOptionsWhatsappSchema),
                      ).or(
                        type(
                          type(LocationSchema).and(
                            type({
                              'text?': type('unknown').describe(
                                'The location to be sent in the message.\n',
                              ),
                            }),
                          ),
                        ).and(ChannelOptionsWhatsappSchema),
                      ),
                    ).or(
                      type(
                        type(ImageSchema).and(
                          type({
                            'image?': type({
                              'caption?': type('string')
                                .narrow(
                                  (data, ctx) =>
                                    [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                                )
                                .narrow(
                                  (data, ctx) =>
                                    [...data].length <= 3000 ||
                                    ctx.mustBe('at most 3000 characters'),
                                )
                                .describe('Additional text to accompany the image.'),
                              url: type('string').describe(
                                'The URL of the image attachment.\n\nSupports `.jpg`, `.jpeg`, and `.png`.\n',
                              ),
                            }),
                          }),
                        ),
                      ).and(ChannelOptionsWhatsappSchema),
                    ),
                  ).or(
                    type(
                      type(AudioSchema).and(
                        type({
                          'audio?': type({
                            url: type('unknown').describe(
                              'The URL of the audio attachment.\n\nSupports `.aac`, `.m4a`, `.amr`, `.mp3` and `.opus`.\n',
                            ),
                          }),
                        }),
                      ),
                    ).and(ChannelOptionsWhatsappSchema),
                  ),
                ).or(
                  type(
                    type(VideoSchema).and(
                      type({
                        'video?': type({
                          'caption?': type('string').describe(
                            'Additional text to accompany the file.',
                          ),
                          url: type('unknown').describe(
                            'The URL of the video attachment.\n\nSupports `.mp4` and `.3gpp`. Note, only `H.264` video codec and `AAC` audio codec is supported.\n',
                          ),
                        }),
                      }),
                    ),
                  ).and(ChannelOptionsWhatsappSchema),
                ),
              ).or(
                type(
                  type(FileSchema).and(
                    type({
                      'file?': type({
                        'caption?': type('string').describe(
                          'Additional text to accompany the file.',
                        ),
                        url: type('unknown').describe(
                          'The URL of the file attachment.\n\nSupports supports a wide range of attachments including `.zip`, `.csv` and `.pdf`.\n',
                        ),
                      }),
                    }),
                  ),
                ).and(ChannelOptionsWhatsappSchema),
              ),
            ).or(
              type(type(type('unknown').and(TemplateSchema)).and(ChannelOptionsWhatsappSchema)).and(
                type({
                  'whatsapp?': type({
                    locale: type('string').describe(
                      'The [BCP 47](https://en.wikipedia.org/wiki/IETF_language_tag) language of the template. See [the WhatsApp documentation](https://developers.facebook.com/docs/whatsapp/api/messages/message-templates#supported-languages-) for supported languages.',
                    ),
                    'policy?': type("'deterministic'").describe(
                      'Policy for resolving what language template to use. As of right now the only valid choice is `deterministic`.',
                    ),
                  }),
                }),
              ),
            ),
          ).or(type(type('unknown').and(CustomSchema)).and(ChannelOptionsWhatsappSchema)),
        ),
      ).or(
        type(
          type(
            type(
              type(
                type(
                  type(TextSchema).and(
                    type({
                      'text?': type('unknown').describe(
                        'The text of message to send; limited to 640 characters, including unicode.\n',
                      ),
                    }),
                  ),
                ).and(ChannelOptionsMessengerSchema),
              ).or(
                type(
                  type(ImageSchema).and(
                    type({
                      'image?': type({
                        'url?': type('string').describe(
                          'The URL of the image attachment.\n\nSupports `.jpg`, `.jpeg`, `.png` and `.gif`.\n',
                        ),
                      }),
                    }),
                  ),
                ).and(ChannelOptionsMessengerSchema),
              ),
            ).or(
              type(
                type(AudioSchema).and(
                  type({
                    'audio?': type({
                      'url?': type('unknown').describe(
                        'The URL of the audio attachment.\n\nOnly supports `.mp3` files\n',
                      ),
                    }),
                  }),
                ),
              ).and(ChannelOptionsMessengerSchema),
            ),
          ).or(
            type(
              type(VideoSchema).and(
                type({
                  'video?': type({
                    'url?': type('unknown').describe(
                      'The URL of the video attachment.\n\nSupports `.mp4` files. Note, only `H.264` video codec and `AAC` audio codec is supported.\n',
                    ),
                  }),
                }),
              ),
            ).and(ChannelOptionsMessengerSchema),
          ),
        ).or(
          type(
            type(FileSchema).and(
              type({
                'file?': type({
                  'url?': type('unknown').describe(
                    'The URL of the file attachment.\n\nSupports a wide range of attachments including `.zip`, `.csv` and `.pdf`.\n',
                  ),
                }),
              }),
            ),
          ).and(ChannelOptionsMessengerSchema),
        ),
      ),
    ).or(
      type(
        type(
          type(
            type(
              type(TextSchema).and(
                type({
                  'text?': type('unknown').describe(
                    'The text of message to send; limited to 1000 characters, including unicode.\n',
                  ),
                }),
              ),
            ).and(ChannelOptionsViberWithButtonSchema),
          ).or(
            type(
              type(ImageSchema).and(
                type({
                  'image?': type({
                    'caption?': type('string').describe(
                      'A caption to accompany the image. Required if the message includes an action button.',
                    ),
                    'url?': type('string').describe(
                      'The URL of the image attachment.\n\nSupports `.jpg`, `.jpeg`, and `.png`.\n',
                    ),
                  }),
                }),
              ),
            ).and(ChannelOptionsViberWithButtonSchema),
          ),
        ).or(
          type(
            type(VideoSchema).and(
              type({
                'video?': type({
                  'caption?': type('string').describe('Text caption to accompany message.'),
                  thumb_url: type('string')
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
                    )
                    .describe('URL to an image file for a thumbnail preview of the video.'),
                  url: type('string').describe('The URL of the video attachment.'),
                  duration: 'unknown',
                  file_size: 'unknown',
                }),
              }),
            ),
          ).and(ChannelOptionsViberVideoSchema),
        ),
      ).or(
        type(
          type(FileSchema).and(
            type({
              'file?': type({
                'name?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'),
                  )
                  .describe('The name and extension of the file.'),
                'url?': type('string').describe(
                  'The URL for the file attachment *or* the path for the location of the file attachement. If `name` is included, can just be the path. If  `name` is not included, must include the filename and extension.',
                ),
              }).describe(
                'An object containing details of the file to be sent. Note: allowed file types are `.doc,` `.docx`, `.rtf`, `.dot`, `.dotx`, `.odt`, `.odf`, `.fodt`, `.txt`, `.info`, `.pdf`, `.xps`, `.pdax`, `.eps`, `.xls`, `.xlsx`, `.ods`, `.fods`, `.csv`, `.xlsm`, `.xltx`. Maximum file size is 200MB',
              ),
            }),
          ),
        ).and(ChannelOptionsViberSchema),
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

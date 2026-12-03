import { t } from 'elysia'

export const AudioPropertySchema = t.Object({
  url: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 2000,
      example: 'https://example.com/audio.mp3',
      description:
        'The URL of the audio attachment. `messenger` supports .mp3. `whatsapp` supports .aac, .m4a, .amr, .mp3 and .opus.',
    }),
  ),
})

export const ErrorSchema = t.Object(
  {
    detail: t.String({ example: 'Your request parameters did not validate.' }),
    instance: t.String({ example: null }),
    invalid_parameters: t.Optional(
      t.Object({
        name: t.Optional(t.String({ example: 'Invalid `from` parameter' })),
        reason: t.Optional(t.String({ example: 'Invalid `from` parameter' })),
      }),
    ),
    type: t.String({ example: 'https://www.nexmo.com/messages/Errors#InvalidParams' }),
  },
  {
    description:
      'The error format is standardized to the 4xx/5xx range with a code and a human readable explanation.',
  },
)

export const FailoverPropertySchema = t.Object(
  {
    condition_status: t.Optional(
      t.UnionEnum(['delivered', 'read'], {
        example: 'delivered',
        description:
          'Set the status the message must reach in the expiry_time before failing over. Options are delivered or read.',
        default: undefined,
      }),
    ),
    expiry_time: t.Optional(
      t.Integer({
        minimum: 15,
        maximum: 86400,
        example: 600,
        description: 'In seconds. Minimum value is 15 and maximum value is 86,400 seconds (1 day).',
      }),
    ),
  },
  {
    description:
      'Please note that last message does not have failover attribute inside it. All other messages must contain a failover attribute.',
  },
)

export const FilePropertySchema = t.Object({
  caption: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 3000,
      example: 'Additional text to accompany the image.',
      description: 'Additional text to accompany the image. Supported by WhatsApp and MMS.',
    }),
  ),
  url: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 2000,
      example: 'https://example.com/file.zip',
      description:
        'The URL of the file attachment. `messenger` supports a wide range of attachments including .zip, .csv and .pdf. `whatsapp` supports .pdf, .doc(x), .ppt(x) and .xls(x).',
    }),
  ),
})

export const FromPropertySchema = t.Object({
  id: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 50,
      example: '0123456789012345',
      description:
        'Your ID for the platform that you are sending from.\n\n**Messenger**: This value should be the `to.id` value you received in the inbound messenger event.\n\n**Viber**: This is your Service Message ID given to you by your Vonage Account Manager. To find out more please visit [vonage.com](https://www.vonage.com/communications-apis/messages/).\n\n**SMS**: **MMS**: or **WhatsApp** This value is not required.\n',
    }),
  ),
  number: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 50,
      example: '447700900000',
      description:
        '**SMS**: or **MMS**: The phone number of the message sender in the [E.164](https://en.wikipedia.org/wiki/E.164) format.\n\n**WhatsApp**: This is your WhatsApp Business Number given to you by your Vonage Account Manager. To find out more please visit [vonage.com](https://www.vonage.com/communications-apis/messages/).\n\n**Messenger**: or **Viber**: This value is not required.\n',
    }),
  ),
  type: t.UnionEnum(['sms', 'viber_service_msg', 'messenger', 'whatsapp'], {
    example: 'sms',
    description: 'The type of message that you want to send.',
    default: undefined,
  }),
})

export const ImagePropertySchema = t.Object({
  caption: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 3000,
      example: 'Additional text to accompany the image.',
      description: 'Additional text to accompany the image. Supported by WhatsApp and MMS.',
    }),
  ),
  url: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 2000,
      example: 'https://example.com/image.jpg',
      description:
        'The URL of the image attachment. `messenger` and `mms` supports .jpg, .jpeg, .png and .gif. `viber_service_msg` supports .jpg .jpeg, and .png. `whatsapp` supports .jpg .jpeg, and .png.',
    }),
  ),
})

export const TemplatePropertySchema = t.Object({
  name: t.Optional(
    t.String({
      example: 'whatsapp:hsm:technology:vonage:verify',
      description: 'The name of the template.',
    }),
  ),
  parameters: t.Optional(
    t.Array(
      t.Object({
        default: t.Optional(
          t.String({
            example: '1234',
            description:
              'The parameters are an array. The first value being {{1}} in the template.',
          }),
        ),
      }),
    ),
  ),
})

export const VideoPropertySchema = t.Object({
  url: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 2000,
      example: 'https://example.com/video.mp4',
      description:
        'The URL of the video attachment.\n\n**messenger** supports .mp4\n\n**whatsapp** supports .mp4 and .3gpp. Note, only H.264 video codec and AAC audio codec is supported.\n',
    }),
  ),
})

export const MessagePropertySchema = t.Object({
  content: t.Object({
    audio: t.Optional(AudioPropertySchema),
    file: t.Optional(FilePropertySchema),
    image: t.Optional(ImagePropertySchema),
    template: t.Optional(TemplatePropertySchema),
    text: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 4096,
        example: 'Vonage Verification code: 64873. Valid for 10 minutes.',
        description:
          'The text of the message.\n\n**Messenger**: Is limited to 640 characters\n\n**SMS** or **Viber**: Is 1000 characters\n\n**WhatsApp**: is 4096 characters\n',
      }),
    ),
    type: t.UnionEnum(['text', 'image', 'audio', 'video', 'file', 'template', 'custom'], {
      example: 'text',
      description:
        'The type of message that you are sending.\n\n**Messenger**: supports `text`, `image`, `audio`, `video` and `file`.\n\n**Viber Business Messages**: supports `image` and `text`.\n\n**WhatsApp**: supports `template`, `text`, `image`, `audio`, `video` and `file`.\n\n**SMS**: supports `text`.\n',
      default: undefined,
    }),
    video: t.Optional(VideoPropertySchema),
  }),
  messenger: t.Optional(
    t.Object({
      category: t.Optional(
        t.UnionEnum(['response', 'update', 'message_tag'], {
          example: 'message_tag',
          description:
            'The use of different category tags enables the business to send messages for different use cases. For Facebook Messenger they need to comply with their [Messaging Types policy]( https://developers.facebook.com/docs/messenger-platform/send-messages#messaging_types). Vonage maps our `category` to their `messaging_type`. If `message_tag` is used, then an additional `tag` for that type is mandatory. By default Vonage sends the `response` category to Facebook Messenger.',
          default: undefined,
        }),
      ),
      tag: t.Optional(
        t.String({
          example: 'ticket_update',
          description:
            "‘A full list of the possible tags is available on [developers.facebook.com](https://developers.facebook.com/docs/messenger-platform/send-messages/message-tags)'",
        }),
      ),
    }),
  ),
  viber_service_msg: t.Optional(
    t.Object({
      category: t.Optional(
        t.UnionEnum(['transaction', 'promotion'], {
          example: 'transaction',
          description:
            'The use of different category tags enables the business to send messages for different use cases. For Viber Business Messages the first message sent from a business to a user must be personal, informative and a targeted message - not promotional. By default Vonage sends the `transaction` category to Viber Business Messages.',
          default: undefined,
        }),
      ),
      ttl: t.Optional(
        t.Integer({
          minimum: 30,
          maximum: 86400,
          example: 600,
          description:
            'Only valid for Viber Business Messages. Set the time-to-live of message to be delivered in seconds. i.e. if the message is not delivered in 600 seconds then delete the message.',
        }),
      ),
    }),
  ),
  whatsapp: t.Optional(
    t.Object({
      locale: t.Optional(
        t.String({
          example: 'en-GB',
          description:
            'We are using the industry standard, BCP 47, for locales. So in your API call to the /messages API you will need to put “en-GB” and this will refer to the “en_GB” template for WhatsApp. A full list of the possible locales is available on [developers.facebook.com](https://developers.facebook.com/docs/whatsapp/message-templates/creation#translations).',
        }),
      ),
      policy: t.Optional(
        t.UnionEnum(['fallback', 'deterministic'], {
          example: 'deterministic',
          description:
            'Please note that WhatsApp will deprecate `fallback` policy in January 2020. There are two policies that you can specify when sending a Message Template: `deterministic` and `fallback`. `deterministic` — Deliver the Message Template in exactly the language and locale asked for. `fallback` — Deliver the Message Template in the language that matches users language/locale setting on device. If one can not be found, deliver using the specified fallback language.',
          default: undefined,
        }),
      ),
    }),
  ),
})

export const TimestampPropertySchema = t.String({
  example: '2020-01-01T14:00:00.000Z',
  description: 'The datetime of when the event occurred.',
})

export const ToPropertySchema = t.Object({
  id: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 50,
      example: '0123456789012345',
      description:
        'The ID of the message recipient.\n\n**Messenger**: This value should be the `from.id` value you received in the inbound messenger event.\n\n**SMS**: or **Viber**: or **WhatsApp** This value is not required.\n',
    }),
  ),
  number: t.Optional(
    t.String({
      minLength: 1,
      maxLength: 50,
      example: '447700900000',
      description:
        "**SMS**: or **MMS**: or **Viber**: or **WhatsApp** The phone number of the message recipient in the [E.164](https://en.wikipedia.org/wiki/E.164) format. Don't use a leading + or 00 when entering a phone number, start with the country code, for example, 447700900000.\n\n**Messenger**: This value is not required.\n",
    }),
  ),
  type: t.UnionEnum(['sms', 'viber_service_msg', 'messenger', 'whatsapp'], {
    example: 'sms',
    description: 'The type of message that you want to send.',
    default: undefined,
  }),
})

export const MessageStatusSchema = t.Object(
  {
    _links: t.Optional(
      t.Object({
        workflow: t.Optional(
          t.Object({
            dispatch_uuid: t.Optional(
              t.String({ example: 'aaaaaaaa-bbbb-cccc-dddd-0123456789ab' }),
            ),
            href: t.Optional(
              t.String({
                example: '/workflows/aaaaaaaa-bbbb-cccc-dddd-0123456789ab',
                description: 'Please note GET is not currently supported',
              }),
            ),
          }),
        ),
      }),
    ),
    error: t.Optional(
      t.Object({
        code: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 1300,
            description:
              'The error code. See [our errors list](/api-errors/messages-olympus) for a list of possible errors',
          }),
        ),
        reason: t.Optional(
          t.String({
            example: 'Not part of the provider network',
            description:
              'Text describing the error. See [our errors list](/api-errors/messages-olympus) for a list of possible errors',
          }),
        ),
      }),
    ),
    from: t.Optional(FromPropertySchema),
    message_uuid: t.Optional(t.String({ example: 'aaaaaaaa-bbbb-cccc-dddd-0123456789ab' })),
    status: t.Optional(
      t.UnionEnum(['submitted', 'delivered', 'read', 'rejected', 'undeliverable'], {
        example: 'delivered',
        description: 'The status of the message.',
        default: undefined,
      }),
    ),
    timestamp: t.Optional(TimestampPropertySchema),
    to: t.Optional(ToPropertySchema),
    usage: t.Optional(
      t.Object({
        currency: t.Optional(
          t.Literal('EUR', {
            example: 'EUR',
            description: 'The charge currency in ISO 4217 format.',
          }),
        ),
        price: t.Optional(
          t.String({
            example: '0.0333',
            description: 'The charge amount as a stringified number.',
          }),
        ),
      }),
    ),
  },
  {
    description:
      'The callbacks for the message status are the same as defined in the Messaging API. The only difference will be that dispatch_uuid and link will be appended.',
  },
)

export const ResponseSchema = t.Object({
  dispatch_uuid: t.String({
    example: 'aaaaaaaa-bbbb-cccc-dddd-0123456789ab',
    description: 'The parent ID for workflow request.',
  }),
})

export const SendWithFailoverMessageSchema = t.Object(
  {
    failover: t.Optional(FailoverPropertySchema),
    from: FromPropertySchema,
    message: MessagePropertySchema,
    to: ToPropertySchema,
  },
  { description: 'Send With Failover Message' },
)

export const SendMessageSchema = t.Object(
  { from: FromPropertySchema, message: MessagePropertySchema, to: ToPropertySchema },
  { description: 'Send Message' },
)

export const CreateWorkflowSchema = t.Object({
  template: t.Optional(
    t.Literal('failover', {
      example: 'failover',
      description:
        'The template that the Dispatch API will execute. For the initial version of the API the only available value will be failover',
    }),
  ),
  workflow: t.Optional(
    t.Array(t.Union([SendWithFailoverMessageSchema, SendMessageSchema]), {
      description:
        'Contains a message object that must reflect the current /messages resource. All parameters within the content object reflect the /messages docs.',
    }),
  ),
})

export const FinalReportSchema = t.Object({
  _links: t.Optional(
    t.Object({
      messages: t.Optional(
        t.Array(
          t.Object({
            channel: t.Optional(
              t.UnionEnum(['messenger', 'viber_sevice_msg', 'sms', 'whatsapp', 'mms'], {
                example: 'viber_service_msg',
                default: undefined,
              }),
            ),
            href: t.Optional(
              t.String({
                example: 'aaaaaaaa-bbbb-cccc-dddd-0123456789ab',
                description: 'Please note GET is not currently supported',
              }),
            ),
            message_uuid: t.Optional(t.String({ example: 'aaaaaaaa-bbbb-cccc-dddd-0123456789ab' })),
            status: t.Optional(
              t.UnionEnum(['submitted', 'delivered', 'read', 'rejected', 'undeliverable'], {
                default: undefined,
              }),
            ),
            usage: t.Optional(
              t.Object({
                currency: t.Optional(
                  t.Literal('EUR', {
                    example: 'EUR',
                    description: 'The charge currency in ISO 4217 format.',
                  }),
                ),
                price: t.Optional(
                  t.String({
                    example: '0.0333',
                    description: 'The charge amount as a stringified number.',
                  }),
                ),
              }),
            ),
          }),
        ),
      ),
    }),
  ),
  dispatch_uuid: t.Optional(t.String({ example: 'aaaaaaaa-bbbb-cccc-dddd-0123456789ab' })),
  status: t.Optional(
    t.UnionEnum(['completed', 'error'], { example: 'completed', default: undefined }),
  ),
  template: t.Optional(t.Literal('failover', { example: 'failover' })),
  timestamp: t.Optional(TimestampPropertySchema),
  usage: t.Optional(
    t.Object(
      {
        currency: t.Optional(
          t.Literal('EUR', {
            example: 'EUR',
            description: 'The charge currency in ISO 4217 format.',
          }),
        ),
        price: t.Optional(
          t.String({ example: '0.02', description: 'The charge amount as a stringified number.' }),
        ),
      },
      {
        description:
          'This is the total cost of your Workflow request. Please note if a preceding message in the workflow request is delivered after the final message in the workflow is delivered it may not reflect the true total cost of the workflow.',
      },
    ),
  ),
})

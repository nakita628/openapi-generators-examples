import { Type, type Static } from 'typebox'

export const AudioPropertySchema = Type.Object(
  {
    url: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 2000,
        description:
          'The URL of the audio attachment. `messenger` supports .mp3. `whatsapp` supports .aac, .m4a, .amr, .mp3 and .opus.',
        examples: ['https://example.com/audio.mp3'],
      }),
    ),
  },
  { ref: 'AudioProperty' },
)

export type AudioProperty = Static<typeof AudioPropertySchema>

export const ErrorSchema = Type.Object(
  {
    detail: Type.String({ examples: ['Your request parameters did not validate.'] }),
    instance: Type.String({ examples: [null] }),
    invalid_parameters: Type.Optional(
      Type.Object({
        name: Type.Optional(Type.String({ examples: ['Invalid `from` parameter'] })),
        reason: Type.Optional(Type.String({ examples: ['Invalid `from` parameter'] })),
      }),
    ),
    type: Type.String({ examples: ['https://www.nexmo.com/messages/Errors#InvalidParams'] }),
    title: Type.Unknown(),
  },
  {
    ref: 'Error',
    description:
      'The error format is standardized to the 4xx/5xx range with a code and a human readable explanation.',
  },
)

export type Error = Static<typeof ErrorSchema>

export const FailoverPropertySchema = Type.Object(
  {
    condition_status: Type.Optional(
      Type.Union([Type.Literal('delivered'), Type.Literal('read')], {
        description:
          'Set the status the message must reach in the expiry_time before failing over. Options are delivered or read.',
        examples: ['delivered'],
      }),
    ),
    expiry_time: Type.Optional(
      Type.Integer({
        minimum: 15,
        maximum: 86400,
        description: 'In seconds. Minimum value is 15 and maximum value is 86,400 seconds (1 day).',
        examples: [600],
      }),
    ),
  },
  {
    ref: 'FailoverProperty',
    description:
      'Please note that last message does not have failover attribute inside it. All other messages must contain a failover attribute.',
  },
)

export type FailoverProperty = Static<typeof FailoverPropertySchema>

export const FilePropertySchema = Type.Object(
  {
    caption: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 3000,
        description: 'Additional text to accompany the image. Supported by WhatsApp and MMS.',
        examples: ['Additional text to accompany the image.'],
      }),
    ),
    url: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 2000,
        description:
          'The URL of the file attachment. `messenger` supports a wide range of attachments including .zip, .csv and .pdf. `whatsapp` supports .pdf, .doc(x), .ppt(x) and .xls(x).',
        examples: ['https://example.com/file.zip'],
      }),
    ),
  },
  { ref: 'FileProperty' },
)

export type FileProperty = Static<typeof FilePropertySchema>

export const FromPropertySchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 50,
        description:
          'Your ID for the platform that you are sending from.\n\n**Messenger**: This value should be the `to.id` value you received in the inbound messenger event.\n\n**Viber**: This is your Service Message ID given to you by your Vonage Account Manager. To find out more please visit [vonage.com](https://www.vonage.com/communications-apis/messages/).\n\n**SMS**: **MMS**: or **WhatsApp** This value is not required.\n',
        examples: ['0123456789012345'],
      }),
    ),
    number: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 50,
        description:
          '**SMS**: or **MMS**: The phone number of the message sender in the [E.164](https://en.wikipedia.org/wiki/E.164) format.\n\n**WhatsApp**: This is your WhatsApp Business Number given to you by your Vonage Account Manager. To find out more please visit [vonage.com](https://www.vonage.com/communications-apis/messages/).\n\n**Messenger**: or **Viber**: This value is not required.\n',
        examples: ['447700900000'],
      }),
    ),
    type: Type.Union(
      [
        Type.Literal('sms'),
        Type.Literal('viber_service_msg'),
        Type.Literal('messenger'),
        Type.Literal('whatsapp'),
      ],
      { description: 'The type of message that you want to send.', examples: ['sms'] },
    ),
  },
  { ref: 'FromProperty' },
)

export type FromProperty = Static<typeof FromPropertySchema>

export const ImagePropertySchema = Type.Object(
  {
    caption: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 3000,
        description: 'Additional text to accompany the image. Supported by WhatsApp and MMS.',
        examples: ['Additional text to accompany the image.'],
      }),
    ),
    url: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 2000,
        description:
          'The URL of the image attachment. `messenger` and `mms` supports .jpg, .jpeg, .png and .gif. `viber_service_msg` supports .jpg .jpeg, and .png. `whatsapp` supports .jpg .jpeg, and .png.',
        examples: ['https://example.com/image.jpg'],
      }),
    ),
  },
  { ref: 'ImageProperty' },
)

export type ImageProperty = Static<typeof ImagePropertySchema>

export const TemplatePropertySchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description: 'The name of the template.',
        examples: ['whatsapp:hsm:technology:vonage:verify'],
      }),
    ),
    parameters: Type.Optional(
      Type.Array(
        Type.Object({
          default: Type.Optional(
            Type.String({
              description:
                'The parameters are an array. The first value being {{1}} in the template.',
              examples: ['1234'],
            }),
          ),
        }),
      ),
    ),
  },
  { ref: 'TemplateProperty' },
)

export type TemplateProperty = Static<typeof TemplatePropertySchema>

export const VideoPropertySchema = Type.Object(
  {
    url: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 2000,
        description:
          'The URL of the video attachment.\n\n**messenger** supports .mp4\n\n**whatsapp** supports .mp4 and .3gpp. Note, only H.264 video codec and AAC audio codec is supported.\n',
        examples: ['https://example.com/video.mp4'],
      }),
    ),
  },
  { ref: 'VideoProperty' },
)

export type VideoProperty = Static<typeof VideoPropertySchema>

export const MessagePropertySchema = Type.Object(
  {
    content: Type.Object({
      audio: Type.Optional(AudioPropertySchema),
      file: Type.Optional(FilePropertySchema),
      image: Type.Optional(ImagePropertySchema),
      template: Type.Optional(TemplatePropertySchema),
      text: Type.Optional(
        Type.String({
          minLength: 1,
          maxLength: 4096,
          description:
            'The text of the message.\n\n**Messenger**: Is limited to 640 characters\n\n**SMS** or **Viber**: Is 1000 characters\n\n**WhatsApp**: is 4096 characters\n',
          examples: ['Vonage Verification code: 64873. Valid for 10 minutes.'],
        }),
      ),
      type: Type.Union(
        [
          Type.Literal('text'),
          Type.Literal('image'),
          Type.Literal('audio'),
          Type.Literal('video'),
          Type.Literal('file'),
          Type.Literal('template'),
          Type.Literal('custom'),
        ],
        {
          description:
            'The type of message that you are sending.\n\n**Messenger**: supports `text`, `image`, `audio`, `video` and `file`.\n\n**Viber Business Messages**: supports `image` and `text`.\n\n**WhatsApp**: supports `template`, `text`, `image`, `audio`, `video` and `file`.\n\n**SMS**: supports `text`.\n',
          examples: ['text'],
        },
      ),
      video: Type.Optional(VideoPropertySchema),
    }),
    messenger: Type.Optional(
      Type.Object({
        category: Type.Optional(
          Type.Union(
            [Type.Literal('response'), Type.Literal('update'), Type.Literal('message_tag')],
            {
              description:
                'The use of different category tags enables the business to send messages for different use cases. For Facebook Messenger they need to comply with their [Messaging Types policy]( https://developers.facebook.com/docs/messenger-platform/send-messages#messaging_types). Vonage maps our `category` to their `messaging_type`. If `message_tag` is used, then an additional `tag` for that type is mandatory. By default Vonage sends the `response` category to Facebook Messenger.',
              examples: ['message_tag'],
            },
          ),
        ),
        tag: Type.Optional(
          Type.String({
            description:
              "‘A full list of the possible tags is available on [developers.facebook.com](https://developers.facebook.com/docs/messenger-platform/send-messages/message-tags)'",
            examples: ['ticket_update'],
          }),
        ),
      }),
    ),
    viber_service_msg: Type.Optional(
      Type.Object({
        category: Type.Optional(
          Type.Union([Type.Literal('transaction'), Type.Literal('promotion')], {
            description:
              'The use of different category tags enables the business to send messages for different use cases. For Viber Business Messages the first message sent from a business to a user must be personal, informative and a targeted message - not promotional. By default Vonage sends the `transaction` category to Viber Business Messages.',
            examples: ['transaction'],
          }),
        ),
        ttl: Type.Optional(
          Type.Integer({
            minimum: 30,
            maximum: 86400,
            description:
              'Only valid for Viber Business Messages. Set the time-to-live of message to be delivered in seconds. i.e. if the message is not delivered in 600 seconds then delete the message.',
            examples: [600],
          }),
        ),
      }),
    ),
    whatsapp: Type.Optional(
      Type.Object({
        locale: Type.Optional(
          Type.String({
            description:
              'We are using the industry standard, BCP 47, for locales. So in your API call to the /messages API you will need to put “en-GB” and this will refer to the “en_GB” template for WhatsApp. A full list of the possible locales is available on [developers.facebook.com](https://developers.facebook.com/docs/whatsapp/message-templates/creation#translations).',
            examples: ['en-GB'],
          }),
        ),
        policy: Type.Optional(
          Type.Union([Type.Literal('fallback'), Type.Literal('deterministic')], {
            description:
              'Please note that WhatsApp will deprecate `fallback` policy in January 2020. There are two policies that you can specify when sending a Message Template: `deterministic` and `fallback`. `deterministic` — Deliver the Message Template in exactly the language and locale asked for. `fallback` — Deliver the Message Template in the language that matches users language/locale setting on device. If one can not be found, deliver using the specified fallback language.',
            examples: ['deterministic'],
          }),
        ),
      }),
    ),
  },
  { ref: 'MessageProperty' },
)

export type MessageProperty = Static<typeof MessagePropertySchema>

export const TimestampPropertySchema = Type.String({
  ref: 'TimestampProperty',
  description: 'The datetime of when the event occurred.',
  examples: ['2020-01-01T14:00:00.000Z'],
})

export type TimestampProperty = Static<typeof TimestampPropertySchema>

export const ToPropertySchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 50,
        description:
          'The ID of the message recipient.\n\n**Messenger**: This value should be the `from.id` value you received in the inbound messenger event.\n\n**SMS**: or **Viber**: or **WhatsApp** This value is not required.\n',
        examples: ['0123456789012345'],
      }),
    ),
    number: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 50,
        description:
          "**SMS**: or **MMS**: or **Viber**: or **WhatsApp** The phone number of the message recipient in the [E.164](https://en.wikipedia.org/wiki/E.164) format. Don't use a leading + or 00 when entering a phone number, start with the country code, for example, 447700900000.\n\n**Messenger**: This value is not required.\n",
        examples: ['447700900000'],
      }),
    ),
    type: Type.Union(
      [
        Type.Literal('sms'),
        Type.Literal('viber_service_msg'),
        Type.Literal('messenger'),
        Type.Literal('whatsapp'),
      ],
      { description: 'The type of message that you want to send.', examples: ['sms'] },
    ),
  },
  { ref: 'ToProperty' },
)

export type ToProperty = Static<typeof ToPropertySchema>

export const MessageStatusSchema = Type.Object(
  {
    _links: Type.Optional(
      Type.Object({
        workflow: Type.Optional(
          Type.Object({
            dispatch_uuid: Type.Optional(
              Type.String({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
            ),
            href: Type.Optional(
              Type.String({
                description: 'Please note GET is not currently supported',
                examples: ['/workflows/aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
              }),
            ),
          }),
        ),
      }),
    ),
    error: Type.Optional(
      Type.Object({
        code: Type.Optional(
          Type.Integer({
            description:
              'The error code. See [our errors list](/api-errors/messages-olympus) for a list of possible errors',
            examples: [1300],
          }),
        ),
        reason: Type.Optional(
          Type.String({
            description:
              'Text describing the error. See [our errors list](/api-errors/messages-olympus) for a list of possible errors',
            examples: ['Not part of the provider network'],
          }),
        ),
      }),
    ),
    from: Type.Optional(FromPropertySchema),
    message_uuid: Type.Optional(
      Type.String({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('submitted'),
          Type.Literal('delivered'),
          Type.Literal('read'),
          Type.Literal('rejected'),
          Type.Literal('undeliverable'),
        ],
        { description: 'The status of the message.', examples: ['delivered'] },
      ),
    ),
    timestamp: Type.Optional(TimestampPropertySchema),
    to: Type.Optional(ToPropertySchema),
    usage: Type.Optional(
      Type.Object({
        currency: Type.Optional(
          Type.Literal('EUR', {
            description: 'The charge currency in ISO 4217 format.',
            examples: ['EUR'],
          }),
        ),
        price: Type.Optional(
          Type.String({
            description: 'The charge amount as a stringified number.',
            examples: ['0.0333'],
          }),
        ),
      }),
    ),
  },
  {
    ref: 'MessageStatus',
    description:
      'The callbacks for the message status are the same as defined in the Messaging API. The only difference will be that dispatch_uuid and link will be appended.',
  },
)

export type MessageStatus = Static<typeof MessageStatusSchema>

export const ResponseSchema = Type.Object(
  {
    dispatch_uuid: Type.String({
      description: 'The parent ID for workflow request.',
      examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
    }),
  },
  { ref: 'Response' },
)

export type Response = Static<typeof ResponseSchema>

export const SendWithFailoverMessageSchema = Type.Object(
  {
    failover: Type.Optional(FailoverPropertySchema),
    from: FromPropertySchema,
    message: MessagePropertySchema,
    to: ToPropertySchema,
  },
  { ref: 'sendWithFailoverMessage', description: 'Send With Failover Message' },
)

export type SendWithFailoverMessage = Static<typeof SendWithFailoverMessageSchema>

export const SendMessageSchema = Type.Object(
  { from: FromPropertySchema, message: MessagePropertySchema, to: ToPropertySchema },
  { ref: 'sendMessage', description: 'Send Message' },
)

export type SendMessage = Static<typeof SendMessageSchema>

export const CreateWorkflowSchema = Type.Object(
  {
    template: Type.Optional(
      Type.Literal('failover', {
        description:
          'The template that the Dispatch API will execute. For the initial version of the API the only available value will be failover',
        examples: ['failover'],
      }),
    ),
    workflow: Type.Optional(
      Type.Array(Type.Union([SendWithFailoverMessageSchema, SendMessageSchema]), {
        description:
          'Contains a message object that must reflect the current /messages resource. All parameters within the content object reflect the /messages docs.',
      }),
    ),
  },
  { ref: 'createWorkflow' },
)

export type CreateWorkflow = Static<typeof CreateWorkflowSchema>

export const FinalReportSchema = Type.Object(
  {
    _links: Type.Optional(
      Type.Object({
        messages: Type.Optional(
          Type.Array(
            Type.Object({
              channel: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('messenger'),
                    Type.Literal('viber_sevice_msg'),
                    Type.Literal('sms'),
                    Type.Literal('whatsapp'),
                    Type.Literal('mms'),
                  ],
                  { examples: ['viber_service_msg'] },
                ),
              ),
              href: Type.Optional(
                Type.String({
                  description: 'Please note GET is not currently supported',
                  examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
                }),
              ),
              message_uuid: Type.Optional(
                Type.String({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
              ),
              status: Type.Optional(
                Type.Union([
                  Type.Literal('submitted'),
                  Type.Literal('delivered'),
                  Type.Literal('read'),
                  Type.Literal('rejected'),
                  Type.Literal('undeliverable'),
                ]),
              ),
              usage: Type.Optional(
                Type.Object({
                  currency: Type.Optional(
                    Type.Literal('EUR', {
                      description: 'The charge currency in ISO 4217 format.',
                      examples: ['EUR'],
                    }),
                  ),
                  price: Type.Optional(
                    Type.String({
                      description: 'The charge amount as a stringified number.',
                      examples: ['0.0333'],
                    }),
                  ),
                }),
              ),
            }),
          ),
        ),
      }),
    ),
    dispatch_uuid: Type.Optional(
      Type.String({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('completed'), Type.Literal('error')], { examples: ['completed'] }),
    ),
    template: Type.Optional(Type.Literal('failover', { examples: ['failover'] })),
    timestamp: Type.Optional(TimestampPropertySchema),
    usage: Type.Optional(
      Type.Object(
        {
          currency: Type.Optional(
            Type.Literal('EUR', {
              description: 'The charge currency in ISO 4217 format.',
              examples: ['EUR'],
            }),
          ),
          price: Type.Optional(
            Type.String({
              description: 'The charge amount as a stringified number.',
              examples: ['0.02'],
            }),
          ),
        },
        {
          description:
            'This is the total cost of your Workflow request. Please note if a preceding message in the workflow request is delivered after the final message in the workflow is delivered it may not reflect the true total cost of the workflow.',
        },
      ),
    ),
  },
  { ref: 'finalReport' },
)

export type FinalReport = Static<typeof FinalReportSchema>

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }
export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

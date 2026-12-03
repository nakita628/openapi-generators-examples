import * as v from 'valibot'

export const AudioPropertySchema = v.pipe(
  v.partial(
    v.object({
      url: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
        v.description(
          'The URL of the audio attachment. `messenger` supports .mp3. `whatsapp` supports .aac, .m4a, .amr, .mp3 and .opus.',
        ),
        v.metadata({ examples: ['https://example.com/audio.mp3'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'AudioProperty' }),
)

export type AudioProperty = v.InferOutput<typeof AudioPropertySchema>

export const ErrorSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.looseObject({
        detail: v.pipe(
          v.string(),
          v.metadata({ examples: ['Your request parameters did not validate.'] }),
        ),
        instance: v.pipe(v.string(), v.metadata({ examples: [null] })),
        invalid_parameters: v.optional(
          v.partial(
            v.object({
              name: v.pipe(v.string(), v.metadata({ examples: ['Invalid `from` parameter'] })),
              reason: v.pipe(v.string(), v.metadata({ examples: ['Invalid `from` parameter'] })),
            }),
          ),
        ),
        type: v.pipe(
          v.string(),
          v.metadata({ examples: ['https://www.nexmo.com/messages/Errors#InvalidParams'] }),
        ),
      }),
      v.check((input) => ['title'].every((key) => key in input)),
    ),
    v.description(
      'The error format is standardized to the 4xx/5xx range with a code and a human readable explanation.',
    ),
  ),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const FailoverPropertySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        condition_status: v.pipe(
          v.picklist(['delivered', 'read']),
          v.description(
            'Set the status the message must reach in the expiry_time before failing over. Options are delivered or read.',
          ),
          v.metadata({ examples: ['delivered'] }),
        ),
        expiry_time: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(15), v.maxValue(86400)),
          v.description(
            'In seconds. Minimum value is 15 and maximum value is 86,400 seconds (1 day).',
          ),
          v.metadata({ examples: [600] }),
        ),
      }),
    ),
    v.description(
      'Please note that last message does not have failover attribute inside it. All other messages must contain a failover attribute.',
    ),
  ),
  v.metadata({ ref: 'FailoverProperty' }),
)

export type FailoverProperty = v.InferOutput<typeof FailoverPropertySchema>

export const FilePropertySchema = v.pipe(
  v.partial(
    v.object({
      caption: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(3000)),
        v.description('Additional text to accompany the image. Supported by WhatsApp and MMS.'),
        v.metadata({ examples: ['Additional text to accompany the image.'] }),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
        v.description(
          'The URL of the file attachment. `messenger` supports a wide range of attachments including .zip, .csv and .pdf. `whatsapp` supports .pdf, .doc(x), .ppt(x) and .xls(x).',
        ),
        v.metadata({ examples: ['https://example.com/file.zip'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'FileProperty' }),
)

export type FileProperty = v.InferOutput<typeof FilePropertySchema>

export const FromPropertySchema = v.pipe(
  v.object({
    id: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description(
          'Your ID for the platform that you are sending from.\n\n**Messenger**: This value should be the `to.id` value you received in the inbound messenger event.\n\n**Viber**: This is your Service Message ID given to you by your Vonage Account Manager. To find out more please visit [vonage.com](https://www.vonage.com/communications-apis/messages/).\n\n**SMS**: **MMS**: or **WhatsApp** This value is not required.\n',
        ),
        v.metadata({ examples: ['0123456789012345'] }),
      ),
    ),
    number: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description(
          '**SMS**: or **MMS**: The phone number of the message sender in the [E.164](https://en.wikipedia.org/wiki/E.164) format.\n\n**WhatsApp**: This is your WhatsApp Business Number given to you by your Vonage Account Manager. To find out more please visit [vonage.com](https://www.vonage.com/communications-apis/messages/).\n\n**Messenger**: or **Viber**: This value is not required.\n',
        ),
        v.metadata({ examples: ['447700900000'] }),
      ),
    ),
    type: v.pipe(
      v.picklist(['sms', 'viber_service_msg', 'messenger', 'whatsapp']),
      v.description('The type of message that you want to send.'),
      v.metadata({ examples: ['sms'] }),
    ),
  }),
  v.metadata({ ref: 'FromProperty' }),
)

export type FromProperty = v.InferOutput<typeof FromPropertySchema>

export const ImagePropertySchema = v.pipe(
  v.partial(
    v.object({
      caption: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(3000)),
        v.description('Additional text to accompany the image. Supported by WhatsApp and MMS.'),
        v.metadata({ examples: ['Additional text to accompany the image.'] }),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
        v.description(
          'The URL of the image attachment. `messenger` and `mms` supports .jpg, .jpeg, .png and .gif. `viber_service_msg` supports .jpg .jpeg, and .png. `whatsapp` supports .jpg .jpeg, and .png.',
        ),
        v.metadata({ examples: ['https://example.com/image.jpg'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'ImageProperty' }),
)

export type ImageProperty = v.InferOutput<typeof ImagePropertySchema>

export const TemplatePropertySchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('The name of the template.'),
        v.metadata({ examples: ['whatsapp:hsm:technology:vonage:verify'] }),
      ),
      parameters: v.array(
        v.partial(
          v.object({
            default: v.pipe(
              v.string(),
              v.description(
                'The parameters are an array. The first value being {{1}} in the template.',
              ),
              v.metadata({ examples: ['1234'] }),
            ),
          }),
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'TemplateProperty' }),
)

export type TemplateProperty = v.InferOutput<typeof TemplatePropertySchema>

export const VideoPropertySchema = v.pipe(
  v.partial(
    v.object({
      url: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
        v.description(
          'The URL of the video attachment.\n\n**messenger** supports .mp4\n\n**whatsapp** supports .mp4 and .3gpp. Note, only H.264 video codec and AAC audio codec is supported.\n',
        ),
        v.metadata({ examples: ['https://example.com/video.mp4'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'VideoProperty' }),
)

export type VideoProperty = v.InferOutput<typeof VideoPropertySchema>

export const MessagePropertySchema = v.pipe(
  v.object({
    content: v.object({
      audio: v.optional(AudioPropertySchema),
      file: v.optional(FilePropertySchema),
      image: v.optional(ImagePropertySchema),
      template: v.optional(TemplatePropertySchema),
      text: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4096)),
          v.description(
            'The text of the message.\n\n**Messenger**: Is limited to 640 characters\n\n**SMS** or **Viber**: Is 1000 characters\n\n**WhatsApp**: is 4096 characters\n',
          ),
          v.metadata({ examples: ['Vonage Verification code: 64873. Valid for 10 minutes.'] }),
        ),
      ),
      type: v.pipe(
        v.picklist(['text', 'image', 'audio', 'video', 'file', 'template', 'custom']),
        v.description(
          'The type of message that you are sending.\n\n**Messenger**: supports `text`, `image`, `audio`, `video` and `file`.\n\n**Viber Business Messages**: supports `image` and `text`.\n\n**WhatsApp**: supports `template`, `text`, `image`, `audio`, `video` and `file`.\n\n**SMS**: supports `text`.\n',
        ),
        v.metadata({ examples: ['text'] }),
      ),
      video: v.optional(VideoPropertySchema),
    }),
    messenger: v.optional(
      v.partial(
        v.object({
          category: v.pipe(
            v.picklist(['response', 'update', 'message_tag']),
            v.description(
              'The use of different category tags enables the business to send messages for different use cases. For Facebook Messenger they need to comply with their [Messaging Types policy]( https://developers.facebook.com/docs/messenger-platform/send-messages#messaging_types). Vonage maps our `category` to their `messaging_type`. If `message_tag` is used, then an additional `tag` for that type is mandatory. By default Vonage sends the `response` category to Facebook Messenger.',
            ),
            v.metadata({ examples: ['message_tag'] }),
          ),
          tag: v.pipe(
            v.string(),
            v.description(
              "‘A full list of the possible tags is available on [developers.facebook.com](https://developers.facebook.com/docs/messenger-platform/send-messages/message-tags)'",
            ),
            v.metadata({ examples: ['ticket_update'] }),
          ),
        }),
      ),
    ),
    viber_service_msg: v.optional(
      v.partial(
        v.object({
          category: v.pipe(
            v.picklist(['transaction', 'promotion']),
            v.description(
              'The use of different category tags enables the business to send messages for different use cases. For Viber Business Messages the first message sent from a business to a user must be personal, informative and a targeted message - not promotional. By default Vonage sends the `transaction` category to Viber Business Messages.',
            ),
            v.metadata({ examples: ['transaction'] }),
          ),
          ttl: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(30), v.maxValue(86400)),
            v.description(
              'Only valid for Viber Business Messages. Set the time-to-live of message to be delivered in seconds. i.e. if the message is not delivered in 600 seconds then delete the message.',
            ),
            v.metadata({ examples: [600] }),
          ),
        }),
      ),
    ),
    whatsapp: v.optional(
      v.partial(
        v.object({
          locale: v.pipe(
            v.string(),
            v.description(
              'We are using the industry standard, BCP 47, for locales. So in your API call to the /messages API you will need to put “en-GB” and this will refer to the “en_GB” template for WhatsApp. A full list of the possible locales is available on [developers.facebook.com](https://developers.facebook.com/docs/whatsapp/message-templates/creation#translations).',
            ),
            v.metadata({ examples: ['en-GB'] }),
          ),
          policy: v.pipe(
            v.picklist(['fallback', 'deterministic']),
            v.description(
              'Please note that WhatsApp will deprecate `fallback` policy in January 2020. There are two policies that you can specify when sending a Message Template: `deterministic` and `fallback`. `deterministic` — Deliver the Message Template in exactly the language and locale asked for. `fallback` — Deliver the Message Template in the language that matches users language/locale setting on device. If one can not be found, deliver using the specified fallback language.',
            ),
            v.metadata({ examples: ['deterministic'] }),
          ),
        }),
      ),
    ),
  }),
  v.metadata({ ref: 'MessageProperty' }),
)

export type MessageProperty = v.InferOutput<typeof MessagePropertySchema>

export const TimestampPropertySchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('The datetime of when the event occurred.'),
    v.metadata({ examples: ['2020-01-01T14:00:00.000Z'] }),
  ),
  v.metadata({ ref: 'TimestampProperty' }),
)

export type TimestampProperty = v.InferOutput<typeof TimestampPropertySchema>

export const ToPropertySchema = v.pipe(
  v.object({
    id: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description(
          'The ID of the message recipient.\n\n**Messenger**: This value should be the `from.id` value you received in the inbound messenger event.\n\n**SMS**: or **Viber**: or **WhatsApp** This value is not required.\n',
        ),
        v.metadata({ examples: ['0123456789012345'] }),
      ),
    ),
    number: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
        v.description(
          "**SMS**: or **MMS**: or **Viber**: or **WhatsApp** The phone number of the message recipient in the [E.164](https://en.wikipedia.org/wiki/E.164) format. Don't use a leading + or 00 when entering a phone number, start with the country code, for example, 447700900000.\n\n**Messenger**: This value is not required.\n",
        ),
        v.metadata({ examples: ['447700900000'] }),
      ),
    ),
    type: v.pipe(
      v.picklist(['sms', 'viber_service_msg', 'messenger', 'whatsapp']),
      v.description('The type of message that you want to send.'),
      v.metadata({ examples: ['sms'] }),
    ),
  }),
  v.metadata({ ref: 'ToProperty' }),
)

export type ToProperty = v.InferOutput<typeof ToPropertySchema>

export const MessageStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        _links: v.partial(
          v.object({
            workflow: v.partial(
              v.object({
                dispatch_uuid: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
                ),
                href: v.pipe(
                  v.string(),
                  v.description('Please note GET is not currently supported'),
                  v.metadata({ examples: ['/workflows/aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
                ),
              }),
            ),
          }),
        ),
        error: v.partial(
          v.object({
            code: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'The error code. See [our errors list](/api-errors/messages-olympus) for a list of possible errors',
              ),
              v.metadata({ examples: [1300] }),
            ),
            reason: v.pipe(
              v.string(),
              v.description(
                'Text describing the error. See [our errors list](/api-errors/messages-olympus) for a list of possible errors',
              ),
              v.metadata({ examples: ['Not part of the provider network'] }),
            ),
          }),
        ),
        from: FromPropertySchema,
        message_uuid: v.pipe(
          v.string(),
          v.metadata({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
        ),
        status: v.pipe(
          v.picklist(['submitted', 'delivered', 'read', 'rejected', 'undeliverable']),
          v.description('The status of the message.'),
          v.metadata({ examples: ['delivered'] }),
        ),
        timestamp: TimestampPropertySchema,
        to: ToPropertySchema,
        usage: v.partial(
          v.object({
            currency: v.pipe(
              v.literal('EUR'),
              v.description('The charge currency in ISO 4217 format.'),
              v.metadata({ examples: ['EUR'] }),
            ),
            price: v.pipe(
              v.string(),
              v.description('The charge amount as a stringified number.'),
              v.metadata({ examples: ['0.0333'] }),
            ),
          }),
        ),
      }),
    ),
    v.description(
      'The callbacks for the message status are the same as defined in the Messaging API. The only difference will be that dispatch_uuid and link will be appended.',
    ),
  ),
  v.metadata({ ref: 'MessageStatus' }),
)

export type MessageStatus = v.InferOutput<typeof MessageStatusSchema>

export const ResponseSchema = v.pipe(
  v.object({
    dispatch_uuid: v.pipe(
      v.string(),
      v.description('The parent ID for workflow request.'),
      v.metadata({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
    ),
  }),
  v.metadata({ ref: 'Response' }),
)

export type Response = v.InferOutput<typeof ResponseSchema>

export const SendWithFailoverMessageSchema = v.pipe(
  v.pipe(
    v.object({
      failover: v.optional(FailoverPropertySchema),
      from: FromPropertySchema,
      message: MessagePropertySchema,
      to: ToPropertySchema,
    }),
    v.description('Send With Failover Message'),
  ),
  v.metadata({ ref: 'sendWithFailoverMessage' }),
)

export type SendWithFailoverMessage = v.InferOutput<typeof SendWithFailoverMessageSchema>

export const SendMessageSchema = v.pipe(
  v.pipe(
    v.object({ from: FromPropertySchema, message: MessagePropertySchema, to: ToPropertySchema }),
    v.description('Send Message'),
  ),
  v.metadata({ ref: 'sendMessage' }),
)

export type SendMessage = v.InferOutput<typeof SendMessageSchema>

export const CreateWorkflowSchema = v.pipe(
  v.partial(
    v.object({
      template: v.pipe(
        v.literal('failover'),
        v.description(
          'The template that the Dispatch API will execute. For the initial version of the API the only available value will be failover',
        ),
        v.metadata({ examples: ['failover'] }),
      ),
      workflow: v.pipe(
        v.array(v.union([SendWithFailoverMessageSchema, SendMessageSchema])),
        v.description(
          'Contains a message object that must reflect the current /messages resource. All parameters within the content object reflect the /messages docs.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'createWorkflow' }),
)

export type CreateWorkflow = v.InferOutput<typeof CreateWorkflowSchema>

export const FinalReportSchema = v.pipe(
  v.partial(
    v.object({
      _links: v.partial(
        v.object({
          messages: v.array(
            v.partial(
              v.object({
                channel: v.pipe(
                  v.picklist(['messenger', 'viber_sevice_msg', 'sms', 'whatsapp', 'mms']),
                  v.metadata({ examples: ['viber_service_msg'] }),
                ),
                href: v.pipe(
                  v.string(),
                  v.description('Please note GET is not currently supported'),
                  v.metadata({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
                ),
                message_uuid: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
                ),
                status: v.picklist(['submitted', 'delivered', 'read', 'rejected', 'undeliverable']),
                usage: v.partial(
                  v.object({
                    currency: v.pipe(
                      v.literal('EUR'),
                      v.description('The charge currency in ISO 4217 format.'),
                      v.metadata({ examples: ['EUR'] }),
                    ),
                    price: v.pipe(
                      v.string(),
                      v.description('The charge amount as a stringified number.'),
                      v.metadata({ examples: ['0.0333'] }),
                    ),
                  }),
                ),
              }),
            ),
          ),
        }),
      ),
      dispatch_uuid: v.pipe(
        v.string(),
        v.metadata({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
      ),
      status: v.pipe(v.picklist(['completed', 'error']), v.metadata({ examples: ['completed'] })),
      template: v.pipe(v.literal('failover'), v.metadata({ examples: ['failover'] })),
      timestamp: TimestampPropertySchema,
      usage: v.pipe(
        v.partial(
          v.object({
            currency: v.pipe(
              v.literal('EUR'),
              v.description('The charge currency in ISO 4217 format.'),
              v.metadata({ examples: ['EUR'] }),
            ),
            price: v.pipe(
              v.string(),
              v.description('The charge amount as a stringified number.'),
              v.metadata({ examples: ['0.02'] }),
            ),
          }),
        ),
        v.description(
          'This is the total cost of your Workflow request. Please note if a preceding message in the workflow request is delivered after the final message in the workflow is delivered it may not reflect the true total cost of the workflow.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'finalReport' }),
)

export type FinalReport = v.InferOutput<typeof FinalReportSchema>

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }
export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

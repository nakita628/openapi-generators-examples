import { Schema } from 'effect'

export const AudioPropertySchema = Schema.Struct({
  url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ).annotate({
      description:
        'The URL of the audio attachment. `messenger` supports .mp3. `whatsapp` supports .aac, .m4a, .amr, .mp3 and .opus.',
      jsonSchemaExamples: ['https://example.com/audio.mp3'],
    }),
  ),
}).annotate({ identifier: 'AudioProperty' })

export type AudioProperty = Schema.Schema.Type<typeof AudioPropertySchema>

export const ErrorSchema = Schema.StructWithRest(
  Schema.Struct({
    detail: Schema.String.annotate({
      jsonSchemaExamples: ['Your request parameters did not validate.'],
    }),
    instance: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    invalid_parameters: Schema.optionalKey(
      Schema.Struct({
        name: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Invalid `from` parameter'] }),
        ),
        reason: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Invalid `from` parameter'] }),
        ),
      }),
    ),
    type: Schema.String.annotate({
      jsonSchemaExamples: ['https://www.nexmo.com/messages/Errors#InvalidParams'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['title'].every((key) => key in input)))
  .annotate({
    description:
      'The error format is standardized to the 4xx/5xx range with a code and a human readable explanation.',
  })
  .annotate({ identifier: 'Error' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const FailoverPropertySchema = Schema.Struct({
  condition_status: Schema.optionalKey(
    Schema.Literals(['delivered', 'read']).annotate({
      description:
        'Set the status the message must reach in the expiry_time before failing over. Options are delivered or read.',
      jsonSchemaExamples: ['delivered'],
    }),
  ),
  expiry_time: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(15),
      Schema.isLessThanOrEqualTo(86400),
    ).annotate({
      description: 'In seconds. Minimum value is 15 and maximum value is 86,400 seconds (1 day).',
      jsonSchemaExamples: [600],
    }),
  ),
})
  .annotate({
    description:
      'Please note that last message does not have failover attribute inside it. All other messages must contain a failover attribute.',
  })
  .annotate({ identifier: 'FailoverProperty' })

export type FailoverProperty = Schema.Schema.Type<typeof FailoverPropertySchema>

export const FilePropertySchema = Schema.Struct({
  caption: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 3000, {
        expected: 'a string of at most 3000 characters',
      }),
    ).annotate({
      description: 'Additional text to accompany the image. Supported by WhatsApp and MMS.',
      jsonSchemaExamples: ['Additional text to accompany the image.'],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ).annotate({
      description:
        'The URL of the file attachment. `messenger` supports a wide range of attachments including .zip, .csv and .pdf. `whatsapp` supports .pdf, .doc(x), .ppt(x) and .xls(x).',
      jsonSchemaExamples: ['https://example.com/file.zip'],
    }),
  ),
}).annotate({ identifier: 'FileProperty' })

export type FileProperty = Schema.Schema.Type<typeof FilePropertySchema>

export const FromPropertySchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({
      description:
        'Your ID for the platform that you are sending from.\n\n**Messenger**: This value should be the `to.id` value you received in the inbound messenger event.\n\n**Viber**: This is your Service Message ID given to you by your Vonage Account Manager. To find out more please visit [vonage.com](https://www.vonage.com/communications-apis/messages/).\n\n**SMS**: **MMS**: or **WhatsApp** This value is not required.\n',
      jsonSchemaExamples: ['0123456789012345'],
    }),
  ),
  number: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({
      description:
        '**SMS**: or **MMS**: The phone number of the message sender in the [E.164](https://en.wikipedia.org/wiki/E.164) format.\n\n**WhatsApp**: This is your WhatsApp Business Number given to you by your Vonage Account Manager. To find out more please visit [vonage.com](https://www.vonage.com/communications-apis/messages/).\n\n**Messenger**: or **Viber**: This value is not required.\n',
      jsonSchemaExamples: ['447700900000'],
    }),
  ),
  type: Schema.Literals(['sms', 'viber_service_msg', 'messenger', 'whatsapp']).annotate({
    description: 'The type of message that you want to send.',
    jsonSchemaExamples: ['sms'],
  }),
}).annotate({ identifier: 'FromProperty' })

export type FromProperty = Schema.Schema.Type<typeof FromPropertySchema>

export const ImagePropertySchema = Schema.Struct({
  caption: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 3000, {
        expected: 'a string of at most 3000 characters',
      }),
    ).annotate({
      description: 'Additional text to accompany the image. Supported by WhatsApp and MMS.',
      jsonSchemaExamples: ['Additional text to accompany the image.'],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ).annotate({
      description:
        'The URL of the image attachment. `messenger` and `mms` supports .jpg, .jpeg, .png and .gif. `viber_service_msg` supports .jpg .jpeg, and .png. `whatsapp` supports .jpg .jpeg, and .png.',
      jsonSchemaExamples: ['https://example.com/image.jpg'],
    }),
  ),
}).annotate({ identifier: 'ImageProperty' })

export type ImageProperty = Schema.Schema.Type<typeof ImagePropertySchema>

export const TemplatePropertySchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the template.',
      jsonSchemaExamples: ['whatsapp:hsm:technology:vonage:verify'],
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        default: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The parameters are an array. The first value being {{1}} in the template.',
            jsonSchemaExamples: ['1234'],
          }),
        ),
      }),
    ),
  ),
}).annotate({ identifier: 'TemplateProperty' })

export type TemplateProperty = Schema.Schema.Type<typeof TemplatePropertySchema>

export const VideoPropertySchema = Schema.Struct({
  url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ).annotate({
      description:
        'The URL of the video attachment.\n\n**messenger** supports .mp4\n\n**whatsapp** supports .mp4 and .3gpp. Note, only H.264 video codec and AAC audio codec is supported.\n',
      jsonSchemaExamples: ['https://example.com/video.mp4'],
    }),
  ),
}).annotate({ identifier: 'VideoProperty' })

export type VideoProperty = Schema.Schema.Type<typeof VideoPropertySchema>

export const MessagePropertySchema = Schema.Struct({
  content: Schema.Struct({
    audio: Schema.optionalKey(AudioPropertySchema),
    file: Schema.optionalKey(FilePropertySchema),
    image: Schema.optionalKey(ImagePropertySchema),
    template: Schema.optionalKey(TemplatePropertySchema),
    text: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 4096, {
          expected: 'a string of at most 4096 characters',
        }),
      ).annotate({
        description:
          'The text of the message.\n\n**Messenger**: Is limited to 640 characters\n\n**SMS** or **Viber**: Is 1000 characters\n\n**WhatsApp**: is 4096 characters\n',
        jsonSchemaExamples: ['Vonage Verification code: 64873. Valid for 10 minutes.'],
      }),
    ),
    type: Schema.Literals([
      'text',
      'image',
      'audio',
      'video',
      'file',
      'template',
      'custom',
    ]).annotate({
      description:
        'The type of message that you are sending.\n\n**Messenger**: supports `text`, `image`, `audio`, `video` and `file`.\n\n**Viber Business Messages**: supports `image` and `text`.\n\n**WhatsApp**: supports `template`, `text`, `image`, `audio`, `video` and `file`.\n\n**SMS**: supports `text`.\n',
      jsonSchemaExamples: ['text'],
    }),
    video: Schema.optionalKey(VideoPropertySchema),
  }),
  messenger: Schema.optionalKey(
    Schema.Struct({
      category: Schema.optionalKey(
        Schema.Literals(['response', 'update', 'message_tag']).annotate({
          description:
            'The use of different category tags enables the business to send messages for different use cases. For Facebook Messenger they need to comply with their [Messaging Types policy]( https://developers.facebook.com/docs/messenger-platform/send-messages#messaging_types). Vonage maps our `category` to their `messaging_type`. If `message_tag` is used, then an additional `tag` for that type is mandatory. By default Vonage sends the `response` category to Facebook Messenger.',
          jsonSchemaExamples: ['message_tag'],
        }),
      ),
      tag: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "‘A full list of the possible tags is available on [developers.facebook.com](https://developers.facebook.com/docs/messenger-platform/send-messages/message-tags)'",
          jsonSchemaExamples: ['ticket_update'],
        }),
      ),
    }),
  ),
  viber_service_msg: Schema.optionalKey(
    Schema.Struct({
      category: Schema.optionalKey(
        Schema.Literals(['transaction', 'promotion']).annotate({
          description:
            'The use of different category tags enables the business to send messages for different use cases. For Viber Business Messages the first message sent from a business to a user must be personal, informative and a targeted message - not promotional. By default Vonage sends the `transaction` category to Viber Business Messages.',
          jsonSchemaExamples: ['transaction'],
        }),
      ),
      ttl: Schema.optionalKey(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(30),
          Schema.isLessThanOrEqualTo(86400),
        ).annotate({
          description:
            'Only valid for Viber Business Messages. Set the time-to-live of message to be delivered in seconds. i.e. if the message is not delivered in 600 seconds then delete the message.',
          jsonSchemaExamples: [600],
        }),
      ),
    }),
  ),
  whatsapp: Schema.optionalKey(
    Schema.Struct({
      locale: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'We are using the industry standard, BCP 47, for locales. So in your API call to the /messages API you will need to put “en-GB” and this will refer to the “en_GB” template for WhatsApp. A full list of the possible locales is available on [developers.facebook.com](https://developers.facebook.com/docs/whatsapp/message-templates/creation#translations).',
          jsonSchemaExamples: ['en-GB'],
        }),
      ),
      policy: Schema.optionalKey(
        Schema.Literals(['fallback', 'deterministic']).annotate({
          description:
            'Please note that WhatsApp will deprecate `fallback` policy in January 2020. There are two policies that you can specify when sending a Message Template: `deterministic` and `fallback`. `deterministic` — Deliver the Message Template in exactly the language and locale asked for. `fallback` — Deliver the Message Template in the language that matches users language/locale setting on device. If one can not be found, deliver using the specified fallback language.',
          jsonSchemaExamples: ['deterministic'],
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'MessageProperty' })

export type MessageProperty = Schema.Schema.Type<typeof MessagePropertySchema>

export const TimestampPropertySchema = Schema.String.annotate({
  description: 'The datetime of when the event occurred.',
  jsonSchemaExamples: ['2020-01-01T14:00:00.000Z'],
}).annotate({ identifier: 'TimestampProperty' })

export type TimestampProperty = Schema.Schema.Type<typeof TimestampPropertySchema>

export const ToPropertySchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({
      description:
        'The ID of the message recipient.\n\n**Messenger**: This value should be the `from.id` value you received in the inbound messenger event.\n\n**SMS**: or **Viber**: or **WhatsApp** This value is not required.\n',
      jsonSchemaExamples: ['0123456789012345'],
    }),
  ),
  number: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({
      description:
        "**SMS**: or **MMS**: or **Viber**: or **WhatsApp** The phone number of the message recipient in the [E.164](https://en.wikipedia.org/wiki/E.164) format. Don't use a leading + or 00 when entering a phone number, start with the country code, for example, 447700900000.\n\n**Messenger**: This value is not required.\n",
      jsonSchemaExamples: ['447700900000'],
    }),
  ),
  type: Schema.Literals(['sms', 'viber_service_msg', 'messenger', 'whatsapp']).annotate({
    description: 'The type of message that you want to send.',
    jsonSchemaExamples: ['sms'],
  }),
}).annotate({ identifier: 'ToProperty' })

export type ToProperty = Schema.Schema.Type<typeof ToPropertySchema>

export const MessageStatusSchema = Schema.Struct({
  _links: Schema.optionalKey(
    Schema.Struct({
      workflow: Schema.optionalKey(
        Schema.Struct({
          dispatch_uuid: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
            }),
          ),
          href: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Please note GET is not currently supported',
              jsonSchemaExamples: ['/workflows/aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
            }),
          ),
        }),
      ),
    }),
  ),
  error: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The error code. See [our errors list](/api-errors/messages-olympus) for a list of possible errors',
          jsonSchemaExamples: [1300],
        }),
      ),
      reason: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Text describing the error. See [our errors list](/api-errors/messages-olympus) for a list of possible errors',
          jsonSchemaExamples: ['Not part of the provider network'],
        }),
      ),
    }),
  ),
  from: Schema.optionalKey(FromPropertySchema),
  message_uuid: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['submitted', 'delivered', 'read', 'rejected', 'undeliverable']).annotate({
      description: 'The status of the message.',
      jsonSchemaExamples: ['delivered'],
    }),
  ),
  timestamp: Schema.optionalKey(TimestampPropertySchema),
  to: Schema.optionalKey(ToPropertySchema),
  usage: Schema.optionalKey(
    Schema.Struct({
      currency: Schema.optionalKey(
        Schema.Literal('EUR').annotate({
          description: 'The charge currency in ISO 4217 format.',
          jsonSchemaExamples: ['EUR'],
        }),
      ),
      price: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The charge amount as a stringified number.',
          jsonSchemaExamples: ['0.0333'],
        }),
      ),
    }),
  ),
})
  .annotate({
    description:
      'The callbacks for the message status are the same as defined in the Messaging API. The only difference will be that dispatch_uuid and link will be appended.',
  })
  .annotate({ identifier: 'MessageStatus' })

export type MessageStatus = Schema.Schema.Type<typeof MessageStatusSchema>

export const ResponseSchema = Schema.Struct({
  dispatch_uuid: Schema.String.annotate({
    description: 'The parent ID for workflow request.',
    jsonSchemaExamples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
  }),
}).annotate({ identifier: 'Response' })

export type Response = Schema.Schema.Type<typeof ResponseSchema>

export const SendWithFailoverMessageSchema = Schema.Struct({
  failover: Schema.optionalKey(FailoverPropertySchema),
  from: FromPropertySchema,
  message: MessagePropertySchema,
  to: ToPropertySchema,
})
  .annotate({ description: 'Send With Failover Message' })
  .annotate({ identifier: 'sendWithFailoverMessage' })

export type SendWithFailoverMessage = Schema.Schema.Type<typeof SendWithFailoverMessageSchema>

export const SendMessageSchema = Schema.Struct({
  from: FromPropertySchema,
  message: MessagePropertySchema,
  to: ToPropertySchema,
})
  .annotate({ description: 'Send Message' })
  .annotate({ identifier: 'sendMessage' })

export type SendMessage = Schema.Schema.Type<typeof SendMessageSchema>

export const CreateWorkflowSchema = Schema.Struct({
  template: Schema.optionalKey(
    Schema.Literal('failover').annotate({
      description:
        'The template that the Dispatch API will execute. For the initial version of the API the only available value will be failover',
      jsonSchemaExamples: ['failover'],
    }),
  ),
  workflow: Schema.optionalKey(
    Schema.Array(Schema.Union([SendWithFailoverMessageSchema, SendMessageSchema])).annotate({
      description:
        'Contains a message object that must reflect the current /messages resource. All parameters within the content object reflect the /messages docs.',
    }),
  ),
}).annotate({ identifier: 'createWorkflow' })

export type CreateWorkflow = Schema.Schema.Type<typeof CreateWorkflowSchema>

export const FinalReportSchema = Schema.Struct({
  _links: Schema.optionalKey(
    Schema.Struct({
      messages: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            channel: Schema.optionalKey(
              Schema.Literals(['messenger', 'viber_sevice_msg', 'sms', 'whatsapp', 'mms']).annotate(
                { jsonSchemaExamples: ['viber_service_msg'] },
              ),
            ),
            href: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Please note GET is not currently supported',
                jsonSchemaExamples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
              }),
            ),
            message_uuid: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
              }),
            ),
            status: Schema.optionalKey(
              Schema.Literals(['submitted', 'delivered', 'read', 'rejected', 'undeliverable']),
            ),
            usage: Schema.optionalKey(
              Schema.Struct({
                currency: Schema.optionalKey(
                  Schema.Literal('EUR').annotate({
                    description: 'The charge currency in ISO 4217 format.',
                    jsonSchemaExamples: ['EUR'],
                  }),
                ),
                price: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The charge amount as a stringified number.',
                    jsonSchemaExamples: ['0.0333'],
                  }),
                ),
              }),
            ),
          }),
        ),
      ),
    }),
  ),
  dispatch_uuid: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['completed', 'error']).annotate({ jsonSchemaExamples: ['completed'] }),
  ),
  template: Schema.optionalKey(
    Schema.Literal('failover').annotate({ jsonSchemaExamples: ['failover'] }),
  ),
  timestamp: Schema.optionalKey(TimestampPropertySchema),
  usage: Schema.optionalKey(
    Schema.Struct({
      currency: Schema.optionalKey(
        Schema.Literal('EUR').annotate({
          description: 'The charge currency in ISO 4217 format.',
          jsonSchemaExamples: ['EUR'],
        }),
      ),
      price: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The charge amount as a stringified number.',
          jsonSchemaExamples: ['0.02'],
        }),
      ),
    }).annotate({
      description:
        'This is the total cost of your Workflow request. Please note if a preceding message in the workflow request is delivered after the final message in the workflow is delivered it may not reflect the true total cost of the workflow.',
    }),
  ),
}).annotate({ identifier: 'finalReport' })

export type FinalReport = Schema.Schema.Type<typeof FinalReportSchema>

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }
export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

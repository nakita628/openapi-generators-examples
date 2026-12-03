import * as z from 'zod'

export const AudioPropertySchema = z
  .object({
    url: z
      .string()
      .min(1)
      .max(2000)
      .meta({
        description:
          'The URL of the audio attachment. `messenger` supports .mp3. `whatsapp` supports .aac, .m4a, .amr, .mp3 and .opus.',
        examples: ['https://example.com/audio.mp3'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'AudioProperty' })

export type AudioProperty = z.infer<typeof AudioPropertySchema>

export const ErrorSchema = z
  .looseObject({
    detail: z.string().meta({ examples: ['Your request parameters did not validate.'] }),
    instance: z.string().meta({ examples: [null] }),
    invalid_parameters: z
      .object({
        name: z
          .string()
          .meta({ examples: ['Invalid `from` parameter'] })
          .exactOptional(),
        reason: z
          .string()
          .meta({ examples: ['Invalid `from` parameter'] })
          .exactOptional(),
      })
      .exactOptional(),
    type: z.string().meta({ examples: ['https://www.nexmo.com/messages/Errors#InvalidParams'] }),
  })
  .refine((val) => ['title'].every((key) => key in val))
  .meta({
    description:
      'The error format is standardized to the 4xx/5xx range with a code and a human readable explanation.',
  })
  .meta({ ref: 'Error' })

export type Error = z.infer<typeof ErrorSchema>

export const FailoverPropertySchema = z
  .object({
    condition_status: z
      .enum(['delivered', 'read'])
      .meta({
        description:
          'Set the status the message must reach in the expiry_time before failing over. Options are delivered or read.',
        examples: ['delivered'],
      })
      .exactOptional(),
    expiry_time: z
      .int()
      .min(15)
      .max(86400)
      .meta({
        description: 'In seconds. Minimum value is 15 and maximum value is 86,400 seconds (1 day).',
        examples: [600],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Please note that last message does not have failover attribute inside it. All other messages must contain a failover attribute.',
  })
  .meta({ ref: 'FailoverProperty' })

export type FailoverProperty = z.infer<typeof FailoverPropertySchema>

export const FilePropertySchema = z
  .object({
    caption: z
      .string()
      .min(1)
      .max(3000)
      .meta({
        description: 'Additional text to accompany the image. Supported by WhatsApp and MMS.',
        examples: ['Additional text to accompany the image.'],
      })
      .exactOptional(),
    url: z
      .string()
      .min(1)
      .max(2000)
      .meta({
        description:
          'The URL of the file attachment. `messenger` supports a wide range of attachments including .zip, .csv and .pdf. `whatsapp` supports .pdf, .doc(x), .ppt(x) and .xls(x).',
        examples: ['https://example.com/file.zip'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'FileProperty' })

export type FileProperty = z.infer<typeof FilePropertySchema>

export const FromPropertySchema = z
  .object({
    id: z
      .string()
      .min(1)
      .max(50)
      .meta({
        description:
          'Your ID for the platform that you are sending from.\n\n**Messenger**: This value should be the `to.id` value you received in the inbound messenger event.\n\n**Viber**: This is your Service Message ID given to you by your Vonage Account Manager. To find out more please visit [vonage.com](https://www.vonage.com/communications-apis/messages/).\n\n**SMS**: **MMS**: or **WhatsApp** This value is not required.\n',
        examples: ['0123456789012345'],
      })
      .exactOptional(),
    number: z
      .string()
      .min(1)
      .max(50)
      .meta({
        description:
          '**SMS**: or **MMS**: The phone number of the message sender in the [E.164](https://en.wikipedia.org/wiki/E.164) format.\n\n**WhatsApp**: This is your WhatsApp Business Number given to you by your Vonage Account Manager. To find out more please visit [vonage.com](https://www.vonage.com/communications-apis/messages/).\n\n**Messenger**: or **Viber**: This value is not required.\n',
        examples: ['447700900000'],
      })
      .exactOptional(),
    type: z
      .enum(['sms', 'viber_service_msg', 'messenger', 'whatsapp'])
      .meta({ description: 'The type of message that you want to send.', examples: ['sms'] }),
  })
  .meta({ ref: 'FromProperty' })

export type FromProperty = z.infer<typeof FromPropertySchema>

export const ImagePropertySchema = z
  .object({
    caption: z
      .string()
      .min(1)
      .max(3000)
      .meta({
        description: 'Additional text to accompany the image. Supported by WhatsApp and MMS.',
        examples: ['Additional text to accompany the image.'],
      })
      .exactOptional(),
    url: z
      .string()
      .min(1)
      .max(2000)
      .meta({
        description:
          'The URL of the image attachment. `messenger` and `mms` supports .jpg, .jpeg, .png and .gif. `viber_service_msg` supports .jpg .jpeg, and .png. `whatsapp` supports .jpg .jpeg, and .png.',
        examples: ['https://example.com/image.jpg'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'ImageProperty' })

export type ImageProperty = z.infer<typeof ImagePropertySchema>

export const TemplatePropertySchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'The name of the template.',
        examples: ['whatsapp:hsm:technology:vonage:verify'],
      })
      .exactOptional(),
    parameters: z
      .array(
        z.object({
          default: z
            .string()
            .meta({
              description:
                'The parameters are an array. The first value being {{1}} in the template.',
              examples: ['1234'],
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'TemplateProperty' })

export type TemplateProperty = z.infer<typeof TemplatePropertySchema>

export const VideoPropertySchema = z
  .object({
    url: z
      .string()
      .min(1)
      .max(2000)
      .meta({
        description:
          'The URL of the video attachment.\n\n**messenger** supports .mp4\n\n**whatsapp** supports .mp4 and .3gpp. Note, only H.264 video codec and AAC audio codec is supported.\n',
        examples: ['https://example.com/video.mp4'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'VideoProperty' })

export type VideoProperty = z.infer<typeof VideoPropertySchema>

export const MessagePropertySchema = z
  .object({
    content: z.object({
      audio: AudioPropertySchema.exactOptional(),
      file: FilePropertySchema.exactOptional(),
      image: ImagePropertySchema.exactOptional(),
      template: TemplatePropertySchema.exactOptional(),
      text: z
        .string()
        .min(1)
        .max(4096)
        .meta({
          description:
            'The text of the message.\n\n**Messenger**: Is limited to 640 characters\n\n**SMS** or **Viber**: Is 1000 characters\n\n**WhatsApp**: is 4096 characters\n',
          examples: ['Vonage Verification code: 64873. Valid for 10 minutes.'],
        })
        .exactOptional(),
      type: z
        .enum(['text', 'image', 'audio', 'video', 'file', 'template', 'custom'])
        .meta({
          description:
            'The type of message that you are sending.\n\n**Messenger**: supports `text`, `image`, `audio`, `video` and `file`.\n\n**Viber Business Messages**: supports `image` and `text`.\n\n**WhatsApp**: supports `template`, `text`, `image`, `audio`, `video` and `file`.\n\n**SMS**: supports `text`.\n',
          examples: ['text'],
        }),
      video: VideoPropertySchema.exactOptional(),
    }),
    messenger: z
      .object({
        category: z
          .enum(['response', 'update', 'message_tag'])
          .meta({
            description:
              'The use of different category tags enables the business to send messages for different use cases. For Facebook Messenger they need to comply with their [Messaging Types policy]( https://developers.facebook.com/docs/messenger-platform/send-messages#messaging_types). Vonage maps our `category` to their `messaging_type`. If `message_tag` is used, then an additional `tag` for that type is mandatory. By default Vonage sends the `response` category to Facebook Messenger.',
            examples: ['message_tag'],
          })
          .exactOptional(),
        tag: z
          .string()
          .meta({
            description:
              "‘A full list of the possible tags is available on [developers.facebook.com](https://developers.facebook.com/docs/messenger-platform/send-messages/message-tags)'",
            examples: ['ticket_update'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    viber_service_msg: z
      .object({
        category: z
          .enum(['transaction', 'promotion'])
          .meta({
            description:
              'The use of different category tags enables the business to send messages for different use cases. For Viber Business Messages the first message sent from a business to a user must be personal, informative and a targeted message - not promotional. By default Vonage sends the `transaction` category to Viber Business Messages.',
            examples: ['transaction'],
          })
          .exactOptional(),
        ttl: z
          .int()
          .min(30)
          .max(86400)
          .meta({
            description:
              'Only valid for Viber Business Messages. Set the time-to-live of message to be delivered in seconds. i.e. if the message is not delivered in 600 seconds then delete the message.',
            examples: [600],
          })
          .exactOptional(),
      })
      .exactOptional(),
    whatsapp: z
      .object({
        locale: z
          .string()
          .meta({
            description:
              'We are using the industry standard, BCP 47, for locales. So in your API call to the /messages API you will need to put “en-GB” and this will refer to the “en_GB” template for WhatsApp. A full list of the possible locales is available on [developers.facebook.com](https://developers.facebook.com/docs/whatsapp/message-templates/creation#translations).',
            examples: ['en-GB'],
          })
          .exactOptional(),
        policy: z
          .enum(['fallback', 'deterministic'])
          .meta({
            description:
              'Please note that WhatsApp will deprecate `fallback` policy in January 2020. There are two policies that you can specify when sending a Message Template: `deterministic` and `fallback`. `deterministic` — Deliver the Message Template in exactly the language and locale asked for. `fallback` — Deliver the Message Template in the language that matches users language/locale setting on device. If one can not be found, deliver using the specified fallback language.',
            examples: ['deterministic'],
          })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'MessageProperty' })

export type MessageProperty = z.infer<typeof MessagePropertySchema>

export const TimestampPropertySchema = z
  .string()
  .meta({
    description: 'The datetime of when the event occurred.',
    examples: ['2020-01-01T14:00:00.000Z'],
  })
  .meta({ ref: 'TimestampProperty' })

export type TimestampProperty = z.infer<typeof TimestampPropertySchema>

export const ToPropertySchema = z
  .object({
    id: z
      .string()
      .min(1)
      .max(50)
      .meta({
        description:
          'The ID of the message recipient.\n\n**Messenger**: This value should be the `from.id` value you received in the inbound messenger event.\n\n**SMS**: or **Viber**: or **WhatsApp** This value is not required.\n',
        examples: ['0123456789012345'],
      })
      .exactOptional(),
    number: z
      .string()
      .min(1)
      .max(50)
      .meta({
        description:
          "**SMS**: or **MMS**: or **Viber**: or **WhatsApp** The phone number of the message recipient in the [E.164](https://en.wikipedia.org/wiki/E.164) format. Don't use a leading + or 00 when entering a phone number, start with the country code, for example, 447700900000.\n\n**Messenger**: This value is not required.\n",
        examples: ['447700900000'],
      })
      .exactOptional(),
    type: z
      .enum(['sms', 'viber_service_msg', 'messenger', 'whatsapp'])
      .meta({ description: 'The type of message that you want to send.', examples: ['sms'] }),
  })
  .meta({ ref: 'ToProperty' })

export type ToProperty = z.infer<typeof ToPropertySchema>

export const MessageStatusSchema = z
  .object({
    _links: z
      .object({
        workflow: z
          .object({
            dispatch_uuid: z
              .string()
              .meta({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] })
              .exactOptional(),
            href: z
              .string()
              .meta({
                description: 'Please note GET is not currently supported',
                examples: ['/workflows/aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
              })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    error: z
      .object({
        code: z
          .int()
          .meta({
            description:
              'The error code. See [our errors list](/api-errors/messages-olympus) for a list of possible errors',
            examples: [1300],
          })
          .exactOptional(),
        reason: z
          .string()
          .meta({
            description:
              'Text describing the error. See [our errors list](/api-errors/messages-olympus) for a list of possible errors',
            examples: ['Not part of the provider network'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    from: FromPropertySchema.exactOptional(),
    message_uuid: z
      .string()
      .meta({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] })
      .exactOptional(),
    status: z
      .enum(['submitted', 'delivered', 'read', 'rejected', 'undeliverable'])
      .meta({ description: 'The status of the message.', examples: ['delivered'] })
      .exactOptional(),
    timestamp: TimestampPropertySchema.exactOptional(),
    to: ToPropertySchema.exactOptional(),
    usage: z
      .object({
        currency: z
          .literal('EUR')
          .meta({ description: 'The charge currency in ISO 4217 format.', examples: ['EUR'] })
          .exactOptional(),
        price: z
          .string()
          .meta({ description: 'The charge amount as a stringified number.', examples: ['0.0333'] })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The callbacks for the message status are the same as defined in the Messaging API. The only difference will be that dispatch_uuid and link will be appended.',
  })
  .meta({ ref: 'MessageStatus' })

export type MessageStatus = z.infer<typeof MessageStatusSchema>

export const ResponseSchema = z
  .object({
    dispatch_uuid: z
      .string()
      .meta({
        description: 'The parent ID for workflow request.',
        examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
      }),
  })
  .meta({ ref: 'Response' })

export type Response = z.infer<typeof ResponseSchema>

export const SendWithFailoverMessageSchema = z
  .object({
    failover: FailoverPropertySchema.exactOptional(),
    from: FromPropertySchema,
    message: MessagePropertySchema,
    to: ToPropertySchema,
  })
  .meta({ description: 'Send With Failover Message' })
  .meta({ ref: 'sendWithFailoverMessage' })

export type SendWithFailoverMessage = z.infer<typeof SendWithFailoverMessageSchema>

export const SendMessageSchema = z
  .object({ from: FromPropertySchema, message: MessagePropertySchema, to: ToPropertySchema })
  .meta({ description: 'Send Message' })
  .meta({ ref: 'sendMessage' })

export type SendMessage = z.infer<typeof SendMessageSchema>

export const CreateWorkflowSchema = z
  .object({
    template: z
      .literal('failover')
      .meta({
        description:
          'The template that the Dispatch API will execute. For the initial version of the API the only available value will be failover',
        examples: ['failover'],
      })
      .exactOptional(),
    workflow: z
      .array(z.xor([SendWithFailoverMessageSchema, SendMessageSchema]))
      .meta({
        description:
          'Contains a message object that must reflect the current /messages resource. All parameters within the content object reflect the /messages docs.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'createWorkflow' })

export type CreateWorkflow = z.infer<typeof CreateWorkflowSchema>

export const FinalReportSchema = z
  .object({
    _links: z
      .object({
        messages: z
          .array(
            z.object({
              channel: z
                .enum(['messenger', 'viber_sevice_msg', 'sms', 'whatsapp', 'mms'])
                .meta({ examples: ['viber_service_msg'] })
                .exactOptional(),
              href: z
                .string()
                .meta({
                  description: 'Please note GET is not currently supported',
                  examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
                })
                .exactOptional(),
              message_uuid: z
                .string()
                .meta({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] })
                .exactOptional(),
              status: z
                .enum(['submitted', 'delivered', 'read', 'rejected', 'undeliverable'])
                .exactOptional(),
              usage: z
                .object({
                  currency: z
                    .literal('EUR')
                    .meta({
                      description: 'The charge currency in ISO 4217 format.',
                      examples: ['EUR'],
                    })
                    .exactOptional(),
                  price: z
                    .string()
                    .meta({
                      description: 'The charge amount as a stringified number.',
                      examples: ['0.0333'],
                    })
                    .exactOptional(),
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    dispatch_uuid: z
      .string()
      .meta({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] })
      .exactOptional(),
    status: z
      .enum(['completed', 'error'])
      .meta({ examples: ['completed'] })
      .exactOptional(),
    template: z
      .literal('failover')
      .meta({ examples: ['failover'] })
      .exactOptional(),
    timestamp: TimestampPropertySchema.exactOptional(),
    usage: z
      .object({
        currency: z
          .literal('EUR')
          .meta({ description: 'The charge currency in ISO 4217 format.', examples: ['EUR'] })
          .exactOptional(),
        price: z
          .string()
          .meta({ description: 'The charge amount as a stringified number.', examples: ['0.02'] })
          .exactOptional(),
      })
      .meta({
        description:
          'This is the total cost of your Workflow request. Please note if a preceding message in the workflow request is delivered after the final message in the workflow is delivered it may not reflect the true total cost of the workflow.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'finalReport' })

export type FinalReport = z.infer<typeof FinalReportSchema>

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }
export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

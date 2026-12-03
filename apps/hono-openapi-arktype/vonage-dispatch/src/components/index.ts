import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AudioPropertySchema = type({
  'url?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe(
      'The URL of the audio attachment. `messenger` supports .mp3. `whatsapp` supports .aac, .m4a, .amr, .mp3 and .opus.',
    ),
}).configure({ ref: 'AudioProperty' })

export type AudioProperty = typeof AudioPropertySchema.infer

export const ErrorSchema = type({
  detail: 'string',
  instance: 'string',
  'invalid_parameters?': type({ 'name?': 'string', 'reason?': 'string' }),
  type: 'string',
  title: 'unknown',
})
  .describe(
    'The error format is standardized to the 4xx/5xx range with a code and a human readable explanation.',
  )
  .configure({ ref: 'Error' })

export type Error = typeof ErrorSchema.infer

export const FailoverPropertySchema = type({
  'condition_status?': type("'delivered' | 'read'").describe(
    'Set the status the message must reach in the expiry_time before failing over. Options are delivered or read.',
  ),
  'expiry_time?': type('number.integer >= 15 & number.integer <= 86400').describe(
    'In seconds. Minimum value is 15 and maximum value is 86,400 seconds (1 day).',
  ),
})
  .describe(
    'Please note that last message does not have failover attribute inside it. All other messages must contain a failover attribute.',
  )
  .configure({ ref: 'FailoverProperty' })

export type FailoverProperty = typeof FailoverPropertySchema.infer

export const FilePropertySchema = type({
  'caption?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
    .describe('Additional text to accompany the image. Supported by WhatsApp and MMS.'),
  'url?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe(
      'The URL of the file attachment. `messenger` supports a wide range of attachments including .zip, .csv and .pdf. `whatsapp` supports .pdf, .doc(x), .ppt(x) and .xls(x).',
    ),
}).configure({ ref: 'FileProperty' })

export type FileProperty = typeof FilePropertySchema.infer

export const FromPropertySchema = type({
  'id?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe(
      'Your ID for the platform that you are sending from.\n\n**Messenger**: This value should be the `to.id` value you received in the inbound messenger event.\n\n**Viber**: This is your Service Message ID given to you by your Vonage Account Manager. To find out more please visit [vonage.com](https://www.vonage.com/communications-apis/messages/).\n\n**SMS**: **MMS**: or **WhatsApp** This value is not required.\n',
    ),
  'number?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe(
      '**SMS**: or **MMS**: The phone number of the message sender in the [E.164](https://en.wikipedia.org/wiki/E.164) format.\n\n**WhatsApp**: This is your WhatsApp Business Number given to you by your Vonage Account Manager. To find out more please visit [vonage.com](https://www.vonage.com/communications-apis/messages/).\n\n**Messenger**: or **Viber**: This value is not required.\n',
    ),
  type: type("'sms' | 'viber_service_msg' | 'messenger' | 'whatsapp'").describe(
    'The type of message that you want to send.',
  ),
}).configure({ ref: 'FromProperty' })

export type FromProperty = typeof FromPropertySchema.infer

export const ImagePropertySchema = type({
  'caption?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
    .describe('Additional text to accompany the image. Supported by WhatsApp and MMS.'),
  'url?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe(
      'The URL of the image attachment. `messenger` and `mms` supports .jpg, .jpeg, .png and .gif. `viber_service_msg` supports .jpg .jpeg, and .png. `whatsapp` supports .jpg .jpeg, and .png.',
    ),
}).configure({ ref: 'ImageProperty' })

export type ImageProperty = typeof ImagePropertySchema.infer

export const TemplatePropertySchema = type({
  'name?': type('string').describe('The name of the template.'),
  'parameters?': type(
    type({
      'default?': type('string').describe(
        'The parameters are an array. The first value being {{1}} in the template.',
      ),
    }),
  ).array(),
}).configure({ ref: 'TemplateProperty' })

export type TemplateProperty = typeof TemplatePropertySchema.infer

export const VideoPropertySchema = type({
  'url?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe(
      'The URL of the video attachment.\n\n**messenger** supports .mp4\n\n**whatsapp** supports .mp4 and .3gpp. Note, only H.264 video codec and AAC audio codec is supported.\n',
    ),
}).configure({ ref: 'VideoProperty' })

export type VideoProperty = typeof VideoPropertySchema.infer

export const MessagePropertySchema = type({
  content: type({
    'audio?': AudioPropertySchema,
    'file?': FilePropertySchema,
    'image?': ImagePropertySchema,
    'template?': TemplatePropertySchema,
    'text?': type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
      .describe(
        'The text of the message.\n\n**Messenger**: Is limited to 640 characters\n\n**SMS** or **Viber**: Is 1000 characters\n\n**WhatsApp**: is 4096 characters\n',
      ),
    type: type("'text' | 'image' | 'audio' | 'video' | 'file' | 'template' | 'custom'").describe(
      'The type of message that you are sending.\n\n**Messenger**: supports `text`, `image`, `audio`, `video` and `file`.\n\n**Viber Business Messages**: supports `image` and `text`.\n\n**WhatsApp**: supports `template`, `text`, `image`, `audio`, `video` and `file`.\n\n**SMS**: supports `text`.\n',
    ),
    'video?': VideoPropertySchema,
  }),
  'messenger?': type({
    'category?': type("'response' | 'update' | 'message_tag'").describe(
      'The use of different category tags enables the business to send messages for different use cases. For Facebook Messenger they need to comply with their [Messaging Types policy]( https://developers.facebook.com/docs/messenger-platform/send-messages#messaging_types). Vonage maps our `category` to their `messaging_type`. If `message_tag` is used, then an additional `tag` for that type is mandatory. By default Vonage sends the `response` category to Facebook Messenger.',
    ),
    'tag?': type('string').describe(
      "‘A full list of the possible tags is available on [developers.facebook.com](https://developers.facebook.com/docs/messenger-platform/send-messages/message-tags)'",
    ),
  }),
  'viber_service_msg?': type({
    'category?': type("'transaction' | 'promotion'").describe(
      'The use of different category tags enables the business to send messages for different use cases. For Viber Business Messages the first message sent from a business to a user must be personal, informative and a targeted message - not promotional. By default Vonage sends the `transaction` category to Viber Business Messages.',
    ),
    'ttl?': type('number.integer >= 30 & number.integer <= 86400').describe(
      'Only valid for Viber Business Messages. Set the time-to-live of message to be delivered in seconds. i.e. if the message is not delivered in 600 seconds then delete the message.',
    ),
  }),
  'whatsapp?': type({
    'locale?': type('string').describe(
      'We are using the industry standard, BCP 47, for locales. So in your API call to the /messages API you will need to put “en-GB” and this will refer to the “en_GB” template for WhatsApp. A full list of the possible locales is available on [developers.facebook.com](https://developers.facebook.com/docs/whatsapp/message-templates/creation#translations).',
    ),
    'policy?': type("'fallback' | 'deterministic'").describe(
      'Please note that WhatsApp will deprecate `fallback` policy in January 2020. There are two policies that you can specify when sending a Message Template: `deterministic` and `fallback`. `deterministic` — Deliver the Message Template in exactly the language and locale asked for. `fallback` — Deliver the Message Template in the language that matches users language/locale setting on device. If one can not be found, deliver using the specified fallback language.',
    ),
  }),
}).configure({ ref: 'MessageProperty' })

export type MessageProperty = typeof MessagePropertySchema.infer

export const TimestampPropertySchema = type('string')
  .describe('The datetime of when the event occurred.')
  .configure({ ref: 'TimestampProperty' })

export type TimestampProperty = typeof TimestampPropertySchema.infer

export const ToPropertySchema = type({
  'id?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe(
      'The ID of the message recipient.\n\n**Messenger**: This value should be the `from.id` value you received in the inbound messenger event.\n\n**SMS**: or **Viber**: or **WhatsApp** This value is not required.\n',
    ),
  'number?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe(
      "**SMS**: or **MMS**: or **Viber**: or **WhatsApp** The phone number of the message recipient in the [E.164](https://en.wikipedia.org/wiki/E.164) format. Don't use a leading + or 00 when entering a phone number, start with the country code, for example, 447700900000.\n\n**Messenger**: This value is not required.\n",
    ),
  type: type("'sms' | 'viber_service_msg' | 'messenger' | 'whatsapp'").describe(
    'The type of message that you want to send.',
  ),
}).configure({ ref: 'ToProperty' })

export type ToProperty = typeof ToPropertySchema.infer

export const MessageStatusSchema = type({
  '_links?': type({
    'workflow?': type({
      'dispatch_uuid?': 'string',
      'href?': type('string').describe('Please note GET is not currently supported'),
    }),
  }),
  'error?': type({
    'code?': type('number.integer').describe(
      'The error code. See [our errors list](/api-errors/messages-olympus) for a list of possible errors',
    ),
    'reason?': type('string').describe(
      'Text describing the error. See [our errors list](/api-errors/messages-olympus) for a list of possible errors',
    ),
  }),
  'from?': FromPropertySchema,
  'message_uuid?': 'string',
  'status?': type("'submitted' | 'delivered' | 'read' | 'rejected' | 'undeliverable'").describe(
    'The status of the message.',
  ),
  'timestamp?': TimestampPropertySchema,
  'to?': ToPropertySchema,
  'usage?': type({
    'currency?': type("'EUR'").describe('The charge currency in ISO 4217 format.'),
    'price?': type('string').describe('The charge amount as a stringified number.'),
  }),
})
  .describe(
    'The callbacks for the message status are the same as defined in the Messaging API. The only difference will be that dispatch_uuid and link will be appended.',
  )
  .configure({ ref: 'MessageStatus' })

export type MessageStatus = typeof MessageStatusSchema.infer

export const ResponseSchema = type({
  dispatch_uuid: type('string').describe('The parent ID for workflow request.'),
}).configure({ ref: 'Response' })

export type Response = typeof ResponseSchema.infer

export const SendWithFailoverMessageSchema = type({
  'failover?': FailoverPropertySchema,
  from: FromPropertySchema,
  message: MessagePropertySchema,
  to: ToPropertySchema,
})
  .describe('Send With Failover Message')
  .configure({ ref: 'sendWithFailoverMessage' })

export type SendWithFailoverMessage = typeof SendWithFailoverMessageSchema.infer

export const SendMessageSchema = type({
  from: FromPropertySchema,
  message: MessagePropertySchema,
  to: ToPropertySchema,
})
  .describe('Send Message')
  .configure({ ref: 'sendMessage' })

export type SendMessage = typeof SendMessageSchema.infer

export const CreateWorkflowSchema = type({
  'template?': type("'failover'").describe(
    'The template that the Dispatch API will execute. For the initial version of the API the only available value will be failover',
  ),
  'workflow?': type(type(SendWithFailoverMessageSchema).or(SendMessageSchema))
    .array()
    .describe(
      'Contains a message object that must reflect the current /messages resource. All parameters within the content object reflect the /messages docs.',
    ),
}).configure({ ref: 'createWorkflow' })

export type CreateWorkflow = typeof CreateWorkflowSchema.infer

export const FinalReportSchema = type({
  '_links?': type({
    'messages?': type(
      type({
        'channel?': "'messenger' | 'viber_sevice_msg' | 'sms' | 'whatsapp' | 'mms'",
        'href?': type('string').describe('Please note GET is not currently supported'),
        'message_uuid?': 'string',
        'status?': "'submitted' | 'delivered' | 'read' | 'rejected' | 'undeliverable'",
        'usage?': type({
          'currency?': type("'EUR'").describe('The charge currency in ISO 4217 format.'),
          'price?': type('string').describe('The charge amount as a stringified number.'),
        }),
      }),
    ).array(),
  }),
  'dispatch_uuid?': 'string',
  'status?': "'completed' | 'error'",
  'template?': "'failover'",
  'timestamp?': TimestampPropertySchema,
  'usage?': type({
    'currency?': type("'EUR'").describe('The charge currency in ISO 4217 format.'),
    'price?': type('string').describe('The charge amount as a stringified number.'),
  }).describe(
    'This is the total cost of your Workflow request. Please note if a preceding message in the workflow request is delivered after the final message in the workflow is delivered it may not reflect the true total cost of the workflow.',
  ),
}).configure({ ref: 'finalReport' })

export type FinalReport = typeof FinalReportSchema.infer

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }
export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

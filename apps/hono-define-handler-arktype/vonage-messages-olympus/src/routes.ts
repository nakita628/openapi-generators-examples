import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const BaseMessageTypeSchema = type({
  'client_ref?': type('string').describe(
    'Client reference of up to 100 characters. The reference will be present in every message status.',
  ),
  to: 'unknown',
  from: 'unknown',
  message: 'unknown',
  message_type: 'unknown',
  channel: 'unknown',
})

export type BaseMessageType = typeof BaseMessageTypeSchema.infer

export const AudioSchema = type(BaseMessageTypeSchema).and(
  type({
    audio: type({ url: 'string.url' }),
    'message_type?': type("'audio'").describe(
      'The type of message to send. You must provide `audio` in this field',
    ),
  }),
)

export type Audio = typeof AudioSchema.infer

export const ContextSchema = type({
  message_from: type('string').describe(
    "The phone number of the **original sender** of the message being quoted in the [E.164](https://en.wikipedia.org/wiki/E.164) format. Not present in a `context` object which is the result of a user selecting 'Message Business' in a `product` message.",
  ),
  message_uuid: type('string').describe(
    "The UUID of the message being quoted. Not present in a `context` object which is the result of a user selecting 'Message Business' in a `product` message.",
  ),
  'whatsapp_referred_product?': type({
    catalog_id: type('string').describe(
      "The ID of the catalog associated with the product from the `product` message being quoted or replied to using the 'Message Business' option.",
    ),
    product_retailer_id: type('string').describe(
      "The ID of the product from the `product` message being quoted or replied to using the 'Message Business' option.",
    ),
  }).describe(
    "An object containing details of a product from a `product` message being quoted or replied to using the 'Message Business' option.\n",
  ),
}).describe(
  "This is only present for the Inbound Message where the user is quoting another message, or for a `product` message where the user has selected the 'Message Business' \noption. It provides information about the quoted message and/or the product message being responded to. \n",
)

export type Context = typeof ContextSchema.infer

export const CustomSchema = type(BaseMessageTypeSchema).and(
  type({
    'custom?': type('unknown').describe(
      'A custom payload, which is passed directly to WhatsApp for certain features such as templates and interactive messages. The schema of a custom object can vary widely. [Read more about Custom Objects](https://developer.vonage.com/messages/concepts/custom-objects).',
    ),
    'message_type?': type("'custom'").describe(
      'The type of message to send. You must provide `custom` in this field',
    ),
  }),
)

export type Custom = typeof CustomSchema.infer

export const ErrorChannelSchema = type({
  detail: type('string').describe('Additional information about the error'),
  instance: type('string').describe('Internal Trace ID'),
  title: type('string').describe('Generic error message'),
  type: type('string').describe('Link to error / remediation options'),
}).describe('Unsupported channel')

export type ErrorChannel = typeof ErrorChannelSchema.infer

export const ErrorChannelParamsSchema = type({
  detail: type('string').describe('Additional information about the error'),
  instance: type('string').describe('Internal Trace ID'),
  'invalid_parameters?': type(
    type({
      'name?': type('string').describe('Name of invalid parameter'),
      'reason?': type('string').describe('Reason of failure'),
    }),
  ).array(),
  title: type('string').describe('Generic error message'),
  type: type('string').describe('Link to error / remediation options'),
}).describe('Invalid channel parameters')

export type ErrorChannelParams = typeof ErrorChannelParamsSchema.infer

export const ErrorClientReferenceSchema = type({
  detail: type('string').describe('Additional information about the error'),
  instance: type('string').describe('Internal Trace ID'),
  title: type('string').describe('Generic error message'),
  type: type('string').describe('Link to error / remediation options'),
}).describe('Invalid client reference')

export type ErrorClientReference = typeof ErrorClientReferenceSchema.infer

export const ErrorInternalSchema = type({
  detail: type('string').describe('Additional information about the error'),
  instance: type('string').describe('Internal Trace ID'),
  title: type('string').describe('Generic error message'),
  type: type('string').describe('Link to error / remediation options'),
})

export type ErrorInternal = typeof ErrorInternalSchema.infer

export const ErrorInvalidJsonSchema = type({
  detail: type('string').describe('Additional information about the error'),
  instance: type('string').describe('Internal Trace ID'),
  title: type('string').describe('Generic error message'),
  type: type('string').describe('Link to error / remediation options'),
}).describe('Invalid JSON')

export type ErrorInvalidJson = typeof ErrorInvalidJsonSchema.infer

export const ErrorMessageParamsSchema = type({
  detail: type('string').describe('Additional information about the error'),
  instance: type('string').describe('Internal Trace ID'),
  'invalid_parameters?': type(
    type({
      'name?': type('string').describe('Name of invalid parameter'),
      'reason?': type('string').describe('Reason of failure'),
    }),
  ).array(),
  title: type('string').describe('Generic error message'),
  type: type('string').describe('Link to error / remediation options'),
}).describe('Invalid message parameters')

export type ErrorMessageParams = typeof ErrorMessageParamsSchema.infer

export const ErrorMessageTypeSchema = type({
  detail: type('string').describe('Additional information about the error'),
  instance: type('string').describe('Internal Trace ID'),
  title: type('string').describe('Generic error message'),
  type: type('string').describe('Link to error / remediation options'),
}).describe('Invalid message type')

export type ErrorMessageType = typeof ErrorMessageTypeSchema.infer

export const ErrorPaymentRequiredSchema = type({
  detail: type('string').describe('Additional information about the error'),
  instance: type('string').describe('Internal Trace ID'),
  title: type('string').describe('Generic error message'),
  type: type('string').describe('Link to error / remediation options'),
})

export type ErrorPaymentRequired = typeof ErrorPaymentRequiredSchema.infer

export const ErrorRecipientSchema = type({
  detail: type('string').describe('Additional information about the error'),
  instance: type('string').describe('Internal Trace ID'),
  title: type('string').describe('Generic error message'),
  type: type('string').describe('Link to error / remediation options'),
}).describe('Invalid recipient')

export type ErrorRecipient = typeof ErrorRecipientSchema.infer

export const ErrorSenderSchema = type({
  detail: type('string').describe('Additional information about the error'),
  instance: type('string').describe('Internal Trace ID'),
  title: type('string').describe('Generic error message'),
  type: type('string').describe('Link to error / remediation options'),
}).describe('Invalid sender')

export type ErrorSender = typeof ErrorSenderSchema.infer

export const ErrorThrottledSchema = type({
  detail: type('string').describe('Additional information about the error'),
  instance: type('string').describe('Internal Trace ID'),
  title: type('string').describe('Generic error message'),
  type: type('string').describe('Link to error / remediation options'),
})

export type ErrorThrottled = typeof ErrorThrottledSchema.infer

export const ErrorUnauthorizedInvalidApplicationSchema = type({
  'detail?': type('string').describe('Additional information about the error'),
  instance: type('string').describe('Internal Trace ID'),
  title: type('string').describe('Generic error message'),
  type: type('string').describe('Link to error / remediation options'),
  details: 'unknown',
}).describe('Invalid Application Type')

export type ErrorUnauthorizedInvalidApplication =
  typeof ErrorUnauthorizedInvalidApplicationSchema.infer

export const ErrorUnauthorizedMissingCredentialsSchema = type({
  'detail?': type('string').describe('Additional information about the error'),
  instance: type('string').describe('Internal Trace ID'),
  title: type('string').describe('Generic error message'),
  type: type('string').describe('Link to error / remediation options'),
  details: 'unknown',
}).describe('Missing or Invalid Credentials')

export type ErrorUnauthorizedMissingCredentials =
  typeof ErrorUnauthorizedMissingCredentialsSchema.infer

export const FileSchema = type(BaseMessageTypeSchema).and(
  type({
    file: type({ url: 'string' }),
    'message_type?': type("'file'").describe(
      'The type of message to send. You must provide `file` in this field',
    ),
  }),
)

export type File = typeof FileSchema.infer

export const FromIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .describe('The ID of the message sender\n')

export type FromId = typeof FromIdSchema.infer

export const FromNumberSchema = type('string').describe(
  "The phone number of the message **sender** in the [E.164](https://en.wikipedia.org/wiki/E.164) format. Don't use a leading + or 00 when entering a phone number, start with the country code, for example, 447700900000. For SMS in certain localities alpha-numeric sender id's will work as well, see [Global Messaging](https://developer.nexmo.com/messaging/sms/guides/country-specific-features#country-specific-features) for more details\n",
)

export type FromNumber = typeof FromNumberSchema.infer

export const ImageSchema = type(BaseMessageTypeSchema).and(
  type({
    image: type({
      url: type('string.url').describe(
        'The publicly accessible URL of the image attachment. The image file is available for 48 hours after it is created. Supported types are .jpg, .jpeg, and .png',
      ),
    }),
    'message_type?': type("'image'").describe(
      'The type of message to send. You must provide `image` in this field',
    ),
  }),
)

export type Image = typeof ImageSchema.infer

export const MessageUuidSchema = type('string').describe('The UUID of the message')

export type MessageUuid = typeof MessageUuidSchema.infer

export const TimestampSchema = type('string').describe(
  'The datetime of when the event occurred, in `ISO 8601` format.',
)

export type Timestamp = typeof TimestampSchema.infer

export const ToIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .describe('The ID of the message recipient\n')

export type ToId = typeof ToIdSchema.infer

export const InboundMessengerMessageCommonSchema = type({
  channel: type("'messenger'").describe('The channel that the message came in on'),
  from: FromIdSchema,
  message_uuid: MessageUuidSchema,
  timestamp: TimestampSchema,
  to: ToIdSchema,
})

export type InboundMessengerMessageCommon = typeof InboundMessengerMessageCommonSchema.infer

export const InboundViberMessageCommonSchema = type({
  channel: type("'viber_service'").describe('The channel that the message came in on'),
  'context?': type({
    'message_uuid?': type('string').describe('The ID of the message being replied to.'),
  }).describe(
    'Object containing contextual details for the inbound message when it is a response to another message.',
  ),
  from: FromNumberSchema,
  message_uuid: MessageUuidSchema,
  timestamp: TimestampSchema,
  to: ToIdSchema,
})

export type InboundViberMessageCommon = typeof InboundViberMessageCommonSchema.infer

export const LocationSchema = type(BaseMessageTypeSchema).and(
  type({
    location: type({
      'address?': type('string').describe(
        'Address of the location. Only displayed if `name` is present.',
      ),
      lat: type('number').describe('Latitude of the location.'),
      long: type('number').describe('Longitude of the location.'),
      'name?': type('string').describe('Name of the location.'),
    }),
    'message_type?': type("'location'").describe(
      'The type of message to send. You must provide `location` in this field',
    ),
  }),
)

export type Location = typeof LocationSchema.infer

export const OrderSchema = type(BaseMessageTypeSchema).and(
  type({
    'message_type?': type("'order'").describe('The type of message to send.'),
    order: type({
      catalog_id: type('string').describe(
        'The ID of the catalog containing the products in this order.',
      ),
      product_items: type(
        type({
          'currency?': type('string').describe(
            'The currency code representing the currency for this specific item.',
          ),
          'item_price?': type('string').describe('The unit price for this specific item.'),
          'product_retailer_id?': type('string').describe(
            'The ID of the specific product being ordered.',
          ),
          'quantity?': type('string').describe('The quantity ordered for this specific item.'),
        }),
      ).array(),
    }),
  }),
)

export type Order = typeof OrderSchema.infer

export const ProfileSchema = type({
  name: type('string').describe("The WhatsApp number's displayed profile name"),
})

export type Profile = typeof ProfileSchema.infer

export const ReplySchema = type(BaseMessageTypeSchema).and(
  type({
    'message_type?': type("'reply'").describe(
      'The type of message to send. You must provide `custom` in this field.',
    ),
    reply: type({
      'description?': type('string').describe(
        'A description that may be added to the interactive options presented (available only on interactive lists).',
      ),
      id: type('string').describe(
        'An identifier to help identify the exact interactive message response.',
      ),
      title: type('string').describe('The title displayed on the interactive option chosen.'),
    }),
  }),
)

export type Reply = typeof ReplySchema.infer

export const TemplateParametersSchema = type('string[]').describe(
  'The parameters are an array of strings, with the first string being used for {{1}} in the template, with the second being {{2}} etc. Only required if the template specified by `name` contains parameters.',
)

export type TemplateParameters = typeof TemplateParametersSchema.infer

export const TemplateSchema = type(BaseMessageTypeSchema).and(
  type({
    'message_type?': type("'template'").describe(
      'The type of message to send. You must provide `template` in this field',
    ),
    template: type({
      name: type('string').describe(
        'The name of the template. For WhatsApp use your WhatsApp namespace (available via Facebook Business Manager), followed by a colon : and the name of the template to use.',
      ),
      'parameters?': TemplateParametersSchema,
    }),
  }),
)

export type Template = typeof TemplateSchema.infer

export const TextSchema = type(BaseMessageTypeSchema).and(
  type({
    'message_type?': type("'text'").describe(
      'The type of message to send. You must provide `text` in this field',
    ),
    text: 'string',
  }).describe('The text of message to send.'),
)

export type Text = typeof TextSchema.infer

export const ToNumberSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 7 || ctx.mustBe('at least 7 characters'))
  .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
  .describe(
    "The phone number of the message **recipient** in the [E.164](https://en.wikipedia.org/wiki/E.164) format. Don't use a leading + or 00 when entering a phone number, start with the country code, for example, 447700900000.\n",
  )

export type ToNumber = typeof ToNumberSchema.infer

export const UnsupportedSchema = type(BaseMessageTypeSchema).and(
  type({
    message_type: type("'unsupported'").describe(
      'The type of message to send. Will be `unsupported` if the type of message received from user is not supported by the channel.',
    ),
  }),
)

export type Unsupported = typeof UnsupportedSchema.infer

export const UsageSchema = type({
  'currency?': type("'EUR'").describe('The charge currency in ISO 4217 format.'),
  'price?': type('string').describe('The charge amount as a stringified number.'),
})

export type Usage = typeof UsageSchema.infer

export const VideoSchema = type(BaseMessageTypeSchema).and(
  type({
    'message_type?': type("'video'").describe(
      'The type of message to send. You must provide `video` in this field',
    ),
    video: type({
      url: type('string.url').describe(
        'Publicly accessible URL of the video attachment. Supports file types .mp4 and .3gpp\n> Note: Only supports video codec H.264 and audio codec AAC\n',
      ),
    }),
  }),
)

export type Video = typeof VideoSchema.infer

export const ChannelOptionsMessengerSchema = type({
  'channel?': type("'messenger'").describe(
    'The channel to send to. You must provide `messenger` in this field',
  ),
  'from?': FromIdSchema,
  'messenger?': type({
    'category?': type("'response' | 'update' | 'message_tag'").describe(
      'The use of different category tags enables the business to send messages for different use cases. For Facebook Messenger they need to comply with their [Messaging Types policy](https://developers.facebook.com/docs/messenger-platform/send-messages#messaging_types). Vonage maps our `category` to their `messaging_type`. If `message_tag` is used, then an additional `tag` for that type is mandatory. By default Vonage sends the `response` category to Facebook Messenger.',
    ),
    'tag?': type('string').describe(
      'A tag describing the type and relevance of the 1:1 communication between your app and the end user. A full list of available tags is available [here](https://developers.facebook.com/docs/messenger-platform/send-messages/message-tags)',
    ),
  }),
  'to?': ToIdSchema,
})

export type ChannelOptionsMessenger = typeof ChannelOptionsMessengerSchema.infer

export const ChannelOptionsMmsSchema = type({
  'channel?': type("'mms'").describe(
    'The channel to send to. You must provide `mms` in this field',
  ),
  'from?': FromNumberSchema,
  'to?': ToNumberSchema,
})

export type ChannelOptionsMms = typeof ChannelOptionsMmsSchema.infer

export const ChannelOptionsSmsSchema = type({
  'channel?': type("'sms'").describe(
    'The channel to send to. You must provide `sms` in this field',
  ),
  'from?': FromNumberSchema,
  'to?': ToNumberSchema,
})

export type ChannelOptionsSms = typeof ChannelOptionsSmsSchema.infer

export const ChannelOptionsViberSchema = type({
  'channel?': type("'viber_service'").describe(
    'The channel to send to. You must provide `viber_service` in this field',
  ),
  'from?': FromIdSchema,
  'to?': ToNumberSchema,
  'viber_service?': type({
    'category?': type("'transaction' | 'promotion'").describe(
      'The use of different category tags enables the business to send messages for different use cases. For Viber Business Messages the first message sent from a business to a user must be personal, informative & a targeted message - not promotional. By default Vonage sends the `transaction` category to Viber Business Messages.',
    ),
    'ttl?': type('number.integer >= 30 & number.integer <= 259200').describe(
      'Set the time-to-live of message to be delivered in seconds. i.e. if the message is not delivered in 600 seconds then delete the message.',
    ),
    'type?': type('string').describe(
      'Viber-specific type definition. To use "template", please contact your Vonage Account Manager to setup your templates. To find out more please visit the [product page](https://www.vonage.com/communications-apis/messages/)',
    ),
  }),
})

export type ChannelOptionsViber = typeof ChannelOptionsViberSchema.infer

export const ChannelOptionsViberVideoSchema = type({
  'channel?': type("'viber_service'").describe(
    'The channel to send to. You must provide `viber_service` in this field',
  ),
  'from?': FromIdSchema,
  'to?': ToNumberSchema,
  'viber_service?': type({
    'category?': type("'transaction' | 'promotion'").describe(
      'The use of different category tags enables the business to send messages for different use cases. For Viber Business Messages the first message sent from a business to a user must be personal, informative & a targeted message - not promotional. By default Vonage sends the `transaction` category to Viber Business Messages.',
    ),
    'duration?': type('string').describe('The duration of the video in seconds.'),
    'file_size?': type('string').describe('The file size of the video in MB.'),
    'ttl?': type('number.integer >= 30 & number.integer <= 259200').describe(
      'Set the time-to-live of message to be delivered in seconds. i.e. if the message is not delivered in 600 seconds then delete the message.',
    ),
    'type?': type('string').describe(
      'Viber-specific type definition. To use "template", please contact your Vonage Account Manager to setup your templates. To find out more please visit the [product page](https://www.vonage.com/communications-apis/messages/)',
    ),
  }),
})

export type ChannelOptionsViberVideo = typeof ChannelOptionsViberVideoSchema.infer

export const ChannelOptionsViberWithButtonSchema = type({
  'channel?': type("'viber_service'").describe(
    'The channel to send to. You must provide `viber_service` in this field',
  ),
  'from?': FromIdSchema,
  'to?': ToNumberSchema,
  'viber_service?': type({
    'action?': type({
      'text?': type('string')
        .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
        .describe('Text which is rendered on the action button.'),
      'url?': type('string').describe(
        'A URL which is requested when the action button is clicked.',
      ),
    }).describe('Node for Viber action buttons.'),
    'category?': type("'transaction' | 'promotion'").describe(
      'The use of different category tags enables the business to send messages for different use cases. For Viber Business Messages the first message sent from a business to a user must be personal, informative & a targeted message - not promotional. By default Vonage sends the `transaction` category to Viber Business Messages.',
    ),
    'ttl?': type('number.integer >= 30 & number.integer <= 259200').describe(
      'Set the time-to-live of message to be delivered in seconds. i.e. if the message is not delivered in 600 seconds then delete the message.',
    ),
    'type?': type('string').describe(
      'Viber-specific type definition. To use "template", please contact your Vonage Account Manager to setup your templates. To find out more please visit the [product page](https://www.vonage.com/communications-apis/messages/)',
    ),
  }),
})

export type ChannelOptionsViberWithButton = typeof ChannelOptionsViberWithButtonSchema.infer

export const ChannelOptionsWhatsappSchema = type({
  'channel?': type("'whatsapp'").describe(
    'The channel to send to. You must provide `whatsapp` in this field',
  ),
  'from?': FromNumberSchema,
  'to?': ToNumberSchema,
})

export type ChannelOptionsWhatsapp = typeof ChannelOptionsWhatsappSchema.infer

export const InboundMessageMMSSchema = type({
  channel: type("'mms'").describe('The channel the message came in on'),
  from: FromNumberSchema,
  message_uuid: MessageUuidSchema,
  timestamp: TimestampSchema,
  to: ToNumberSchema,
})

export type InboundMessageMMS = typeof InboundMessageMMSSchema.infer

export const InboundMessageSMSSchema = type({
  channel: type("'sms'").describe('The channel the message came in on'),
  from: FromNumberSchema,
  message_uuid: MessageUuidSchema,
  'sms?': type({
    'keyword?': type('string').describe('The first word of the message sent to uppercase.'),
    'num_messages?': type('string').describe(
      'The number of inbound SMS messages concatenated together to comprise this message. SMS messages are 160 characters, if an inbound message exceeds that size they are concatenated together to forma single message. This number indicates how many messages formed this webhook.',
    ),
  }).describe('Channel specific metadata for SMS'),
  text: type('string').describe('The UTF-8 encoded text of the inbound message.\n'),
  timestamp: TimestampSchema,
  to: ToNumberSchema,
  'usage?': UsageSchema,
})

export type InboundMessageSMS = typeof InboundMessageSMSSchema.infer

export const InboundWhatsAppMessageCommonSchema = type({
  channel: type("'whatsapp'").describe('The channel that the message came in on'),
  'context?': ContextSchema,
  from: FromNumberSchema,
  message_uuid: MessageUuidSchema,
  'profile?': ProfileSchema,
  'provider_message?': type('string').describe(
    'A message from the channel provider, which may contain a description, error codes or other information',
  ),
  timestamp: TimestampSchema,
  to: ToNumberSchema,
})

export type InboundWhatsAppMessageCommon = typeof InboundWhatsAppMessageCommonSchema.infer

export const MessageStatusBaseSchema = type({
  'client_ref?': type('string').describe(
    'Client reference of up to 100 characters. The reference will be present in every message status.',
  ),
  'error?': type({
    'detail?': type('string').describe(
      'Text describing the error. See [our errors list](https://developer.nexmo.com/api-errors/messages-olympus) for a list of possible errors',
    ),
    'instance?': type('string').describe("The record id of this error's occurrence."),
    'title?': type('string').describe(
      'The error code encountered when sending the message. See [our errors list](https://developer.nexmo.com/api-errors/messages-olympus) for a list of possible errors',
    ),
    'type?': type('string.url').describe(
      'The type of error encountered, follow URL for more details',
    ),
  }).describe(
    'If the message encountered a problem a descriptive error will be supplied in this object.',
  ),
  from: FromNumberSchema,
  message_uuid: MessageUuidSchema,
  status: type("'submitted' | 'delivered' | 'rejected' | 'undeliverable'").describe(
    'The status of the message.',
  ),
  timestamp: type('string').describe(
    'The datetime of when the event occurred, in `ISO 8601` format.',
  ),
  to: ToNumberSchema,
  'usage?': type({
    'currency?': type("'EUR'").describe('The charge currency in ISO 4217 format.'),
    'price?': type('string').describe('The charge amount as a stringified number.'),
  }),
  channel: 'unknown',
})

export type MessageStatusBase = typeof MessageStatusBaseSchema.infer

export const MessageStatusMMSSchema = type(MessageStatusBaseSchema).and(
  type({ 'channel?': type("'mms'").describe('The channel sending to.') }).describe('MMS'),
)

export type MessageStatusMMS = typeof MessageStatusMMSSchema.infer

export const MessageStatusMessengerSchema = type(MessageStatusBaseSchema).and(
  type({
    'channel?': type("'messenger'").describe('The channel sending to.'),
    'from?': FromIdSchema,
    'status?': "'submitted' | 'delivered' | 'rejected' | 'undeliverable' | 'read'",
    'to?': ToIdSchema,
  }).describe('Messenger'),
)

export type MessageStatusMessenger = typeof MessageStatusMessengerSchema.infer

export const MessageStatusSMSSchema = type(MessageStatusBaseSchema).and(
  type({ 'channel?': type("'sms'").describe('The channel sending to.') }).describe('SMS'),
)

export type MessageStatusSMS = typeof MessageStatusSMSSchema.infer

export const MessageStatusViberSchema = type(MessageStatusBaseSchema).and(
  type({
    'channel?': type("'viber_service'").describe('The channel sending to.'),
    'status?': "'submitted' | 'delivered' | 'rejected' | 'undeliverable' | 'read'",
  }).describe('Viber'),
)

export type MessageStatusViber = typeof MessageStatusViberSchema.infer

export const MessageStatusWhatsAppSchema = type(MessageStatusBaseSchema).and(
  type({
    'channel?': type("'whatsapp'").describe('The channel sending to.'),
    'status?': "'submitted' | 'delivered' | 'rejected' | 'undeliverable' | 'read'",
    'usage?': type({
      'currency?': type("'EUR'").describe('The charge currency in ISO 4217 format.'),
      'price?': type('string').describe(
        'The charge amount as a stringified number. For WhatsApp this is the default Vonage charge per conversation.',
      ),
    }),
    'whatsapp?': type({
      'conversation?': type({
        'id?': type('string').describe('The id of the conversation.'),
        'origin?': type({ 'type?': type('string').describe('The conversation type.') }).describe(
          'An object contining data related to the origin of the conversation.',
        ),
      }).describe('An object contining data for the conversation to which the message relates.'),
    }).describe(
      'An object contining meta-data related to the WhatsApp message that triggered this callback. Only present for callbacks with a `status` of `delivered`.',
    ),
  }).describe('WhatsApp'),
)

export type MessageStatusWhatsApp = typeof MessageStatusWhatsAppSchema.infer

export const VCardSchema = type(BaseMessageTypeSchema).and(
  type({
    'message_type?': type("'vcard'").describe(
      'The type of message to send. You must provide `vcard` in this field',
    ),
    vcard: type({
      url: type('string.url').describe(
        'The publicly accessible URL of the vCard attachment. Supported types are .vcf only',
      ),
    }),
  }),
)

export type VCard = typeof VCardSchema.infer

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }
export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const postHandler = defineHandler({
  json: {
    '~standard': type(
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
    )['~standard'],
  },
  response: {
    '~standard': type(
      type(
        type(
          type(type({ 'message_uuid?': MessageUuidSchema }).describe('SMS')).or(
            type({ 'message_uuid?': MessageUuidSchema }).describe('MMS'),
          ),
        ).or(type({ 'message_uuid?': MessageUuidSchema }).describe('WhatsApp')),
      ).or(type({ 'message_uuid?': MessageUuidSchema }).describe('Messenger')),
    ).or(type({ 'message_uuid?': MessageUuidSchema }).describe('Viber'))['~standard'],
  },
})

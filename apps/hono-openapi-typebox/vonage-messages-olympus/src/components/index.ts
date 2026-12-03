import { Type, type Static } from 'typebox'

export const BaseMessageTypeSchema = Type.Object(
  {
    client_ref: Type.Optional(
      Type.String({
        description:
          'Client reference of up to 100 characters. The reference will be present in every message status.',
      }),
    ),
    to: Type.Unknown(),
    from: Type.Unknown(),
    message: Type.Unknown(),
    message_type: Type.Unknown(),
    channel: Type.Unknown(),
  },
  { ref: 'baseMessageType' },
)

export type BaseMessageType = Static<typeof BaseMessageTypeSchema>

export const AudioSchema = Type.Intersect(
  [
    BaseMessageTypeSchema,
    Type.Object({
      audio: Type.Object({ url: Type.String({ examples: ['https://example.com/audio.mp3'] }) }),
      message_type: Type.Optional(
        Type.Literal('audio', {
          description: 'The type of message to send. You must provide `audio` in this field',
          examples: ['audio'],
        }),
      ),
    }),
  ],
  { ref: 'Audio' },
)

export type Audio = Static<typeof AudioSchema>

export const ContextSchema = Type.Object(
  {
    message_from: Type.String({
      description:
        "The phone number of the **original sender** of the message being quoted in the [E.164](https://en.wikipedia.org/wiki/E.164) format. Not present in a `context` object which is the result of a user selecting 'Message Business' in a `product` message.",
      examples: ['447700900000'],
    }),
    message_uuid: Type.String({
      description:
        "The UUID of the message being quoted. Not present in a `context` object which is the result of a user selecting 'Message Business' in a `product` message.",
      examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
    }),
    whatsapp_referred_product: Type.Optional(
      Type.Object(
        {
          catalog_id: Type.String({
            description:
              "The ID of the catalog associated with the product from the `product` message being quoted or replied to using the 'Message Business' option.",
            examples: ['1267260820787549'],
          }),
          product_retailer_id: Type.String({
            description:
              "The ID of the product from the `product` message being quoted or replied to using the 'Message Business' option.",
            examples: ['r07qei73l7'],
          }),
        },
        {
          description:
            "An object containing details of a product from a `product` message being quoted or replied to using the 'Message Business' option.\n",
        },
      ),
    ),
  },
  {
    ref: 'Context',
    description:
      "This is only present for the Inbound Message where the user is quoting another message, or for a `product` message where the user has selected the 'Message Business' \noption. It provides information about the quoted message and/or the product message being responded to. \n",
  },
)

export type Context = Static<typeof ContextSchema>

export const CustomSchema = Type.Intersect(
  [
    BaseMessageTypeSchema,
    Type.Object({
      custom: Type.Optional(
        Type.Any({
          description:
            'A custom payload, which is passed directly to WhatsApp for certain features such as templates and interactive messages. The schema of a custom object can vary widely. [Read more about Custom Objects](https://developer.vonage.com/messages/concepts/custom-objects).',
        }),
      ),
      message_type: Type.Optional(
        Type.Literal('custom', {
          description: 'The type of message to send. You must provide `custom` in this field',
          examples: ['custom'],
        }),
      ),
    }),
  ],
  { ref: 'Custom' },
)

export type Custom = Static<typeof CustomSchema>

export const ErrorChannelSchema = Type.Object(
  {
    detail: Type.String({
      description: 'Additional information about the error',
      examples: ['The specified channel is not supported.'],
    }),
    instance: Type.String({
      description: 'Internal Trace ID',
      examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
    }),
    title: Type.String({ description: 'Generic error message', examples: ['Unsupported channel'] }),
    type: Type.String({
      description: 'Link to error / remediation options',
      examples: ['https://developer.nexmo.com/api-errors/messages-olympus#1100'],
    }),
  },
  { ref: 'ErrorChannel', description: 'Unsupported channel' },
)

export type ErrorChannel = Static<typeof ErrorChannelSchema>

export const ErrorChannelParamsSchema = Type.Object(
  {
    detail: Type.String({
      description: 'Additional information about the error',
      examples: ['The value of one or more parameters is invalid.'],
    }),
    instance: Type.String({
      description: 'Internal Trace ID',
      examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
    }),
    invalid_parameters: Type.Optional(
      Type.Array(
        Type.Object({
          name: Type.Optional(
            Type.String({
              description: 'Name of invalid parameter',
              examples: ['messenger.category'],
            }),
          ),
          reason: Type.Optional(
            Type.String({
              description: 'Reason of failure',
              examples: ['Must be one of `response`, `update` or `message_tag`.'],
            }),
          ),
        }),
      ),
    ),
    title: Type.String({
      description: 'Generic error message',
      examples: ['Invalid channel parameters'],
    }),
    type: Type.String({
      description: 'Link to error / remediation options',
      examples: ['https://developer.nexmo.com/api-errors/messages-olympus#1110'],
    }),
  },
  { ref: 'ErrorChannelParams', description: 'Invalid channel parameters' },
)

export type ErrorChannelParams = Static<typeof ErrorChannelParamsSchema>

export const ErrorClientReferenceSchema = Type.Object(
  {
    detail: Type.String({
      description: 'Additional information about the error',
      examples: ['The client reference can be a string of up to 40 characters.'],
    }),
    instance: Type.String({
      description: 'Internal Trace ID',
      examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
    }),
    title: Type.String({
      description: 'Generic error message',
      examples: ['Invalid client reference'],
    }),
    type: Type.String({
      description: 'Link to error / remediation options',
      examples: ['https://developer.nexmo.com/api-errors/messages-olympus#1060'],
    }),
  },
  { ref: 'ErrorClientReference', description: 'Invalid client reference' },
)

export type ErrorClientReference = Static<typeof ErrorClientReferenceSchema>

export const ErrorInternalSchema = Type.Object(
  {
    detail: Type.String({
      description: 'Additional information about the error',
      examples: ['There was an error processing your request in the Platform.'],
    }),
    instance: Type.String({
      description: 'Internal Trace ID',
      examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
    }),
    title: Type.String({ description: 'Generic error message', examples: ['Internal error'] }),
    type: Type.String({
      description: 'Link to error / remediation options',
      examples: ['https://developer.nexmo.com/api-errors/messages-olympus#1000'],
    }),
  },
  { ref: 'ErrorInternal' },
)

export type ErrorInternal = Static<typeof ErrorInternalSchema>

export const ErrorInvalidJsonSchema = Type.Object(
  {
    detail: Type.String({
      description: 'Additional information about the error',
      examples: [
        "Unexpected character ('\"' (code 34)): was expecting comma to separate Object entries",
      ],
    }),
    instance: Type.String({
      description: 'Internal Trace ID',
      examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
    }),
    title: Type.String({
      description: 'Generic error message',
      examples: ['The request body did not contain valid JSON'],
    }),
    type: Type.String({
      description: 'Link to error / remediation options',
      examples: ['https://developer.nexmo.com/api-errors#invalid-json'],
    }),
  },
  { ref: 'ErrorInvalidJson', description: 'Invalid JSON' },
)

export type ErrorInvalidJson = Static<typeof ErrorInvalidJsonSchema>

export const ErrorMessageParamsSchema = Type.Object(
  {
    detail: Type.String({
      description: 'Additional information about the error',
      examples: ['The value of one or more parameters is invalid.'],
    }),
    instance: Type.String({
      description: 'Internal Trace ID',
      examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
    }),
    invalid_parameters: Type.Optional(
      Type.Array(
        Type.Object({
          name: Type.Optional(
            Type.String({ description: 'Name of invalid parameter', examples: ['image.url'] }),
          ),
          reason: Type.Optional(
            Type.String({ description: 'Reason of failure', examples: ['is required.'] }),
          ),
        }),
      ),
    ),
    title: Type.String({ description: 'Generic error message', examples: ['Invalid params'] }),
    type: Type.String({
      description: 'Link to error / remediation options',
      examples: ['https://developer.nexmo.com/api-errors/messages-olympus#1150'],
    }),
  },
  { ref: 'ErrorMessageParams', description: 'Invalid message parameters' },
)

export type ErrorMessageParams = Static<typeof ErrorMessageParamsSchema>

export const ErrorMessageTypeSchema = Type.Object(
  {
    detail: Type.String({
      description: 'Additional information about the error',
      examples: ['The `to` parameter is invalid for the given channel.'],
    }),
    instance: Type.String({
      description: 'Internal Trace ID',
      examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
    }),
    title: Type.String({
      description: 'Generic error message',
      examples: ['Invalid message type'],
    }),
    type: Type.String({
      description: 'Link to error / remediation options',
      examples: ['https://developer.nexmo.com/api-errors/messages-olympus#1140'],
    }),
  },
  { ref: 'ErrorMessageType', description: 'Invalid message type' },
)

export type ErrorMessageType = Static<typeof ErrorMessageTypeSchema>

export const ErrorPaymentRequiredSchema = Type.Object(
  {
    detail: Type.String({
      description: 'Additional information about the error',
      examples: ['This request could not be performed due to your account balance being low.'],
    }),
    instance: Type.String({
      description: 'Internal Trace ID',
      examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
    }),
    title: Type.String({ description: 'Generic error message', examples: ['Low balance'] }),
    type: Type.String({
      description: 'Link to error / remediation options',
      examples: ['https://developer.nexmo.com/api-errors/#low-balance'],
    }),
  },
  { ref: 'ErrorPaymentRequired' },
)

export type ErrorPaymentRequired = Static<typeof ErrorPaymentRequiredSchema>

export const ErrorRecipientSchema = Type.Object(
  {
    detail: Type.String({
      description: 'Additional information about the error',
      examples: ['The `to` parameter is invalid for the given channel.'],
    }),
    instance: Type.String({
      description: 'Internal Trace ID',
      examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
    }),
    title: Type.String({ description: 'Generic error message', examples: ['Invalid recipient'] }),
    type: Type.String({
      description: 'Link to error / remediation options',
      examples: ['https://developer.nexmo.com/api-errors/messages-olympus#110'],
    }),
  },
  { ref: 'ErrorRecipient', description: 'Invalid recipient' },
)

export type ErrorRecipient = Static<typeof ErrorRecipientSchema>

export const ErrorSenderSchema = Type.Object(
  {
    detail: Type.String({
      description: 'Additional information about the error',
      examples: ['The `from` parameter is invalid for the given channel.'],
    }),
    instance: Type.String({
      description: 'Internal Trace ID',
      examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
    }),
    title: Type.String({ description: 'Generic error message', examples: ['Invalid sender'] }),
    type: Type.String({
      description: 'Link to error / remediation options',
      examples: ['https://developer.nexmo.com/api-errors/messages-olympus#1120'],
    }),
  },
  { ref: 'ErrorSender', description: 'Invalid sender' },
)

export type ErrorSender = Static<typeof ErrorSenderSchema>

export const ErrorThrottledSchema = Type.Object(
  {
    detail: Type.String({
      description: 'Additional information about the error',
      examples: ['Please wait, then retry your request'],
    }),
    instance: Type.String({
      description: 'Internal Trace ID',
      examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
    }),
    title: Type.String({ description: 'Generic error message', examples: ['Rate Limit Hit'] }),
    type: Type.String({
      description: 'Link to error / remediation options',
      examples: ['https://developer.nexmo.com/api-errors/messages-olympus#1000'],
    }),
  },
  { ref: 'ErrorThrottled' },
)

export type ErrorThrottled = Static<typeof ErrorThrottledSchema>

export const ErrorUnauthorizedInvalidApplicationSchema = Type.Object(
  {
    detail: Type.Optional(
      Type.String({
        description: 'Additional information about the error',
        examples: ['Check your API key is correct and has been whitelisted'],
      }),
    ),
    instance: Type.String({
      description: 'Internal Trace ID',
      examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
    }),
    title: Type.String({
      description: 'Generic error message',
      examples: ['The crendentials provided do not have access to the requested product'],
    }),
    type: Type.String({
      description: 'Link to error / remediation options',
      examples: ['https://developer.nexmo.com/api-errors/#unprovisioned'],
    }),
    details: Type.Unknown(),
  },
  { ref: 'ErrorUnauthorizedInvalidApplication', description: 'Invalid Application Type' },
)

export type ErrorUnauthorizedInvalidApplication = Static<
  typeof ErrorUnauthorizedInvalidApplicationSchema
>

export const ErrorUnauthorizedMissingCredentialsSchema = Type.Object(
  {
    detail: Type.Optional(
      Type.String({
        description: 'Additional information about the error',
        examples: [
          "Check that you're using the correct credentials, and that your account has this feature enabled",
        ],
      }),
    ),
    instance: Type.String({
      description: 'Internal Trace ID',
      examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
    }),
    title: Type.String({
      description: 'Generic error message',
      examples: ['You did not provide correct credentials.'],
    }),
    type: Type.String({
      description: 'Link to error / remediation options',
      examples: ['https://developer.nexmo.com/api-errors/#unathorized'],
    }),
    details: Type.Unknown(),
  },
  { ref: 'ErrorUnauthorizedMissingCredentials', description: 'Missing or Invalid Credentials' },
)

export type ErrorUnauthorizedMissingCredentials = Static<
  typeof ErrorUnauthorizedMissingCredentialsSchema
>

export const FileSchema = Type.Intersect(
  [
    BaseMessageTypeSchema,
    Type.Object({
      file: Type.Object({ url: Type.String({ examples: ['https://example.com/file.pdf'] }) }),
      message_type: Type.Optional(
        Type.Literal('file', {
          description: 'The type of message to send. You must provide `file` in this field',
          examples: ['file'],
        }),
      ),
    }),
  ],
  { ref: 'File' },
)

export type File = Static<typeof FileSchema>

export const FromIdSchema = Type.String({
  ref: 'FromId',
  minLength: 1,
  maxLength: 50,
  description: 'The ID of the message sender\n',
  examples: ['9876543210'],
})

export type FromId = Static<typeof FromIdSchema>

export const FromNumberSchema = Type.String({
  ref: 'FromNumber',
  description:
    "The phone number of the message **sender** in the [E.164](https://en.wikipedia.org/wiki/E.164) format. Don't use a leading + or 00 when entering a phone number, start with the country code, for example, 447700900000. For SMS in certain localities alpha-numeric sender id's will work as well, see [Global Messaging](https://developer.nexmo.com/messaging/sms/guides/country-specific-features#country-specific-features) for more details\n",
  examples: ['447700900001'],
})

export type FromNumber = Static<typeof FromNumberSchema>

export const ImageSchema = Type.Intersect(
  [
    BaseMessageTypeSchema,
    Type.Object({
      image: Type.Object({
        url: Type.String({
          description:
            'The publicly accessible URL of the image attachment. The image file is available for 48 hours after it is created. Supported types are .jpg, .jpeg, and .png',
          examples: ['https://example.com/image.jpg'],
        }),
      }),
      message_type: Type.Optional(
        Type.Literal('image', {
          description: 'The type of message to send. You must provide `image` in this field',
          examples: ['image'],
        }),
      ),
    }),
  ],
  { ref: 'Image' },
)

export type Image = Static<typeof ImageSchema>

export const MessageUuidSchema = Type.String({
  ref: 'MessageUuid',
  description: 'The UUID of the message',
  examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
})

export type MessageUuid = Static<typeof MessageUuidSchema>

export const TimestampSchema = Type.String({
  ref: 'Timestamp',
  description: 'The datetime of when the event occurred, in `ISO 8601` format.',
  examples: ['2020-01-01T14:00:00.000Z'],
})

export type Timestamp = Static<typeof TimestampSchema>

export const ToIdSchema = Type.String({
  ref: 'ToId',
  minLength: 1,
  maxLength: 50,
  description: 'The ID of the message recipient\n',
  examples: ['0123456789'],
})

export type ToId = Static<typeof ToIdSchema>

export const InboundMessengerMessageCommonSchema = Type.Object(
  {
    channel: Type.Literal('messenger', {
      description: 'The channel that the message came in on',
      examples: ['messenger'],
    }),
    from: FromIdSchema,
    message_uuid: MessageUuidSchema,
    timestamp: TimestampSchema,
    to: ToIdSchema,
  },
  { ref: 'InboundMessengerMessageCommon' },
)

export type InboundMessengerMessageCommon = Static<typeof InboundMessengerMessageCommonSchema>

export const InboundViberMessageCommonSchema = Type.Object(
  {
    channel: Type.Literal('viber_service', {
      description: 'The channel that the message came in on',
      examples: ['viber_service'],
    }),
    context: Type.Optional(
      Type.Object(
        {
          message_uuid: Type.Optional(
            Type.String({
              description: 'The ID of the message being replied to.',
              examples: ['1234567890abcdef'],
            }),
          ),
        },
        {
          description:
            'Object containing contextual details for the inbound message when it is a response to another message.',
        },
      ),
    ),
    from: FromNumberSchema,
    message_uuid: MessageUuidSchema,
    timestamp: TimestampSchema,
    to: ToIdSchema,
  },
  { ref: 'InboundViberMessageCommon' },
)

export type InboundViberMessageCommon = Static<typeof InboundViberMessageCommonSchema>

export const LocationSchema = Type.Intersect(
  [
    BaseMessageTypeSchema,
    Type.Object({
      location: Type.Object({
        address: Type.Optional(
          Type.String({
            description: 'Address of the location. Only displayed if `name` is present.',
            examples: ['23 Main St, Holmdel, NJ 07733, USA'],
          }),
        ),
        lat: Type.Number({ description: 'Latitude of the location.', examples: [40.34772] }),
        long: Type.Number({ description: 'Longitude of the location.', examples: [-74.18847] }),
        name: Type.Optional(
          Type.String({ description: 'Name of the location.', examples: ['Vonage'] }),
        ),
      }),
      message_type: Type.Optional(
        Type.Literal('location', {
          description: 'The type of message to send. You must provide `location` in this field',
          examples: ['location'],
        }),
      ),
    }),
  ],
  { ref: 'Location' },
)

export type Location = Static<typeof LocationSchema>

export const OrderSchema = Type.Intersect(
  [
    BaseMessageTypeSchema,
    Type.Object({
      message_type: Type.Optional(
        Type.Literal('order', { description: 'The type of message to send.', examples: ['order'] }),
      ),
      order: Type.Object({
        catalog_id: Type.String({
          description: 'The ID of the catalog containing the products in this order.',
          examples: ['2806150799683508'],
        }),
        product_items: Type.Array(
          Type.Object({
            currency: Type.Optional(
              Type.String({
                description: 'The currency code representing the currency for this specific item.',
                examples: ['USD'],
              }),
            ),
            item_price: Type.Optional(
              Type.String({
                description: 'The unit price for this specific item.',
                examples: ['9.99'],
              }),
            ),
            product_retailer_id: Type.Optional(
              Type.String({
                description: 'The ID of the specific product being ordered.',
                examples: ['pk1v7rudbg'],
              }),
            ),
            quantity: Type.Optional(
              Type.String({
                description: 'The quantity ordered for this specific item.',
                examples: ['1'],
              }),
            ),
          }),
        ),
      }),
    }),
  ],
  { ref: 'Order' },
)

export type Order = Static<typeof OrderSchema>

export const ProfileSchema = Type.Object(
  {
    name: Type.String({
      description: "The WhatsApp number's displayed profile name",
      examples: ['Jane Smith'],
    }),
  },
  { ref: 'Profile' },
)

export type Profile = Static<typeof ProfileSchema>

export const ReplySchema = Type.Intersect(
  [
    BaseMessageTypeSchema,
    Type.Object({
      message_type: Type.Optional(
        Type.Literal('reply', {
          description: 'The type of message to send. You must provide `custom` in this field.',
          examples: ['reply'],
        }),
      ),
      reply: Type.Object({
        description: Type.Optional(
          Type.String({
            description:
              'A description that may be added to the interactive options presented (available only on interactive lists).',
            examples: ['Select 9am appointmaent time'],
          }),
        ),
        id: Type.String({
          description: 'An identifier to help identify the exact interactive message response.',
          examples: ['row1'],
        }),
        title: Type.String({
          description: 'The title displayed on the interactive option chosen.',
          examples: ['9am'],
        }),
      }),
    }),
  ],
  { ref: 'Reply' },
)

export type Reply = Static<typeof ReplySchema>

export const TemplateParametersSchema = Type.Array(Type.String(), {
  ref: 'TemplateParameters',
  description:
    'The parameters are an array of strings, with the first string being used for {{1}} in the template, with the second being {{2}} etc. Only required if the template specified by `name` contains parameters.',
  examples: [['Verification', '2526', '5']],
})

export type TemplateParameters = Static<typeof TemplateParametersSchema>

export const TemplateSchema = Type.Intersect(
  [
    BaseMessageTypeSchema,
    Type.Object({
      message_type: Type.Optional(
        Type.Literal('template', {
          description: 'The type of message to send. You must provide `template` in this field',
          examples: ['template'],
        }),
      ),
      template: Type.Object({
        name: Type.String({
          description:
            'The name of the template. For WhatsApp use your WhatsApp namespace (available via Facebook Business Manager), followed by a colon : and the name of the template to use.',
          examples: ['9b6b4fcb_da19_4a26_8fe8_78074a91b584:verify'],
        }),
        parameters: Type.Optional(TemplateParametersSchema),
      }),
    }),
  ],
  { ref: 'Template' },
)

export type Template = Static<typeof TemplateSchema>

export const TextSchema = Type.Intersect(
  [
    BaseMessageTypeSchema,
    Type.Object(
      {
        message_type: Type.Optional(
          Type.Literal('text', {
            description: 'The type of message to send. You must provide `text` in this field',
            examples: ['text'],
          }),
        ),
        text: Type.String({
          examples: ['Nexmo Verification code: 12345.<br />Valid for 10 minutes.'],
        }),
      },
      { description: 'The text of message to send.' },
    ),
  ],
  { ref: 'Text' },
)

export type Text = Static<typeof TextSchema>

export const ToNumberSchema = Type.String({
  ref: 'ToNumber',
  minLength: 7,
  maxLength: 15,
  description:
    "The phone number of the message **recipient** in the [E.164](https://en.wikipedia.org/wiki/E.164) format. Don't use a leading + or 00 when entering a phone number, start with the country code, for example, 447700900000.\n",
  examples: ['447700900000'],
})

export type ToNumber = Static<typeof ToNumberSchema>

export const UnsupportedSchema = Type.Intersect(
  [
    BaseMessageTypeSchema,
    Type.Object({
      message_type: Type.Literal('unsupported', {
        description:
          'The type of message to send. Will be `unsupported` if the type of message received from user is not supported by the channel.',
        examples: ['unsupported'],
      }),
    }),
  ],
  { ref: 'Unsupported' },
)

export type Unsupported = Static<typeof UnsupportedSchema>

export const UsageSchema = Type.Object(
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
        examples: ['0.0333'],
      }),
    ),
  },
  { ref: 'Usage' },
)

export type Usage = Static<typeof UsageSchema>

export const VideoSchema = Type.Intersect(
  [
    BaseMessageTypeSchema,
    Type.Object({
      message_type: Type.Optional(
        Type.Literal('video', {
          description: 'The type of message to send. You must provide `video` in this field',
          examples: ['video'],
        }),
      ),
      video: Type.Object({
        url: Type.String({
          description:
            'Publicly accessible URL of the video attachment. Supports file types .mp4 and .3gpp\n> Note: Only supports video codec H.264 and audio codec AAC\n',
          examples: ['https://example.com/video.mp4'],
        }),
      }),
    }),
  ],
  { ref: 'Video' },
)

export type Video = Static<typeof VideoSchema>

export const ChannelOptionsMessengerSchema = Type.Object(
  {
    channel: Type.Optional(
      Type.Literal('messenger', {
        description: 'The channel to send to. You must provide `messenger` in this field',
        examples: ['messenger'],
      }),
    ),
    from: Type.Optional(FromIdSchema),
    messenger: Type.Optional(
      Type.Object({
        category: Type.Optional(
          Type.Union(
            [Type.Literal('response'), Type.Literal('update'), Type.Literal('message_tag')],
            {
              description:
                'The use of different category tags enables the business to send messages for different use cases. For Facebook Messenger they need to comply with their [Messaging Types policy](https://developers.facebook.com/docs/messenger-platform/send-messages#messaging_types). Vonage maps our `category` to their `messaging_type`. If `message_tag` is used, then an additional `tag` for that type is mandatory. By default Vonage sends the `response` category to Facebook Messenger.',
              examples: ['response'],
            },
          ),
        ),
        tag: Type.Optional(
          Type.String({
            description:
              'A tag describing the type and relevance of the 1:1 communication between your app and the end user. A full list of available tags is available [here](https://developers.facebook.com/docs/messenger-platform/send-messages/message-tags)',
            examples: ['CONFIRMED_EVENT_UPDATE'],
          }),
        ),
      }),
    ),
    to: Type.Optional(ToIdSchema),
  },
  { ref: 'channelOptionsMessenger' },
)

export type ChannelOptionsMessenger = Static<typeof ChannelOptionsMessengerSchema>

export const ChannelOptionsMmsSchema = Type.Object(
  {
    channel: Type.Optional(
      Type.Literal('mms', {
        description: 'The channel to send to. You must provide `mms` in this field',
        examples: ['mms'],
      }),
    ),
    from: Type.Optional(FromNumberSchema),
    to: Type.Optional(ToNumberSchema),
  },
  { ref: 'channelOptionsMms' },
)

export type ChannelOptionsMms = Static<typeof ChannelOptionsMmsSchema>

export const ChannelOptionsSmsSchema = Type.Object(
  {
    channel: Type.Optional(
      Type.Literal('sms', {
        description: 'The channel to send to. You must provide `sms` in this field',
        examples: ['sms'],
      }),
    ),
    from: Type.Optional(FromNumberSchema),
    to: Type.Optional(ToNumberSchema),
  },
  { ref: 'channelOptionsSms' },
)

export type ChannelOptionsSms = Static<typeof ChannelOptionsSmsSchema>

export const ChannelOptionsViberSchema = Type.Object(
  {
    channel: Type.Optional(
      Type.Literal('viber_service', {
        description: 'The channel to send to. You must provide `viber_service` in this field',
        examples: ['viber_service'],
      }),
    ),
    from: Type.Optional(FromIdSchema),
    to: Type.Optional(ToNumberSchema),
    viber_service: Type.Optional(
      Type.Object({
        category: Type.Optional(
          Type.Union([Type.Literal('transaction'), Type.Literal('promotion')], {
            description:
              'The use of different category tags enables the business to send messages for different use cases. For Viber Business Messages the first message sent from a business to a user must be personal, informative & a targeted message - not promotional. By default Vonage sends the `transaction` category to Viber Business Messages.',
          }),
        ),
        ttl: Type.Optional(
          Type.Integer({
            minimum: 30,
            maximum: 259200,
            description:
              'Set the time-to-live of message to be delivered in seconds. i.e. if the message is not delivered in 600 seconds then delete the message.',
            examples: [600],
          }),
        ),
        type: Type.Optional(
          Type.String({
            description:
              'Viber-specific type definition. To use "template", please contact your Vonage Account Manager to setup your templates. To find out more please visit the [product page](https://www.vonage.com/communications-apis/messages/)',
          }),
        ),
      }),
    ),
  },
  { ref: 'channelOptionsViber' },
)

export type ChannelOptionsViber = Static<typeof ChannelOptionsViberSchema>

export const ChannelOptionsViberVideoSchema = Type.Object(
  {
    channel: Type.Optional(
      Type.Literal('viber_service', {
        description: 'The channel to send to. You must provide `viber_service` in this field',
        examples: ['viber_service'],
      }),
    ),
    from: Type.Optional(FromIdSchema),
    to: Type.Optional(ToNumberSchema),
    viber_service: Type.Optional(
      Type.Object({
        category: Type.Optional(
          Type.Union([Type.Literal('transaction'), Type.Literal('promotion')], {
            description:
              'The use of different category tags enables the business to send messages for different use cases. For Viber Business Messages the first message sent from a business to a user must be personal, informative & a targeted message - not promotional. By default Vonage sends the `transaction` category to Viber Business Messages.',
          }),
        ),
        duration: Type.Optional(
          Type.String({ description: 'The duration of the video in seconds.', examples: ['123'] }),
        ),
        file_size: Type.Optional(
          Type.String({ description: 'The file size of the video in MB.', examples: ['1'] }),
        ),
        ttl: Type.Optional(
          Type.Integer({
            minimum: 30,
            maximum: 259200,
            description:
              'Set the time-to-live of message to be delivered in seconds. i.e. if the message is not delivered in 600 seconds then delete the message.',
            examples: [600],
          }),
        ),
        type: Type.Optional(
          Type.String({
            description:
              'Viber-specific type definition. To use "template", please contact your Vonage Account Manager to setup your templates. To find out more please visit the [product page](https://www.vonage.com/communications-apis/messages/)',
          }),
        ),
      }),
    ),
  },
  { ref: 'channelOptionsViberVideo' },
)

export type ChannelOptionsViberVideo = Static<typeof ChannelOptionsViberVideoSchema>

export const ChannelOptionsViberWithButtonSchema = Type.Object(
  {
    channel: Type.Optional(
      Type.Literal('viber_service', {
        description: 'The channel to send to. You must provide `viber_service` in this field',
        examples: ['viber_service'],
      }),
    ),
    from: Type.Optional(FromIdSchema),
    to: Type.Optional(ToNumberSchema),
    viber_service: Type.Optional(
      Type.Object({
        action: Type.Optional(
          Type.Object(
            {
              text: Type.Optional(
                Type.String({
                  maxLength: 30,
                  description: 'Text which is rendered on the action button.',
                  examples: ['Find out more'],
                }),
              ),
              url: Type.Optional(
                Type.String({
                  description: 'A URL which is requested when the action button is clicked.',
                  examples: ['https://example.com/page1.html'],
                }),
              ),
            },
            { description: 'Node for Viber action buttons.' },
          ),
        ),
        category: Type.Optional(
          Type.Union([Type.Literal('transaction'), Type.Literal('promotion')], {
            description:
              'The use of different category tags enables the business to send messages for different use cases. For Viber Business Messages the first message sent from a business to a user must be personal, informative & a targeted message - not promotional. By default Vonage sends the `transaction` category to Viber Business Messages.',
          }),
        ),
        ttl: Type.Optional(
          Type.Integer({
            minimum: 30,
            maximum: 259200,
            description:
              'Set the time-to-live of message to be delivered in seconds. i.e. if the message is not delivered in 600 seconds then delete the message.',
            examples: [600],
          }),
        ),
        type: Type.Optional(
          Type.String({
            description:
              'Viber-specific type definition. To use "template", please contact your Vonage Account Manager to setup your templates. To find out more please visit the [product page](https://www.vonage.com/communications-apis/messages/)',
          }),
        ),
      }),
    ),
  },
  { ref: 'channelOptionsViberWithButton' },
)

export type ChannelOptionsViberWithButton = Static<typeof ChannelOptionsViberWithButtonSchema>

export const ChannelOptionsWhatsappSchema = Type.Object(
  {
    channel: Type.Optional(
      Type.Literal('whatsapp', {
        description: 'The channel to send to. You must provide `whatsapp` in this field',
        examples: ['whatsapp'],
      }),
    ),
    from: Type.Optional(FromNumberSchema),
    to: Type.Optional(ToNumberSchema),
  },
  { ref: 'channelOptionsWhatsapp' },
)

export type ChannelOptionsWhatsapp = Static<typeof ChannelOptionsWhatsappSchema>

export const InboundMessageMMSSchema = Type.Object(
  {
    channel: Type.Literal('mms', {
      description: 'The channel the message came in on',
      examples: ['mms'],
    }),
    from: FromNumberSchema,
    message_uuid: MessageUuidSchema,
    timestamp: TimestampSchema,
    to: ToNumberSchema,
  },
  { ref: 'inboundMessageMMS' },
)

export type InboundMessageMMS = Static<typeof InboundMessageMMSSchema>

export const InboundMessageSMSSchema = Type.Object(
  {
    channel: Type.Literal('sms', {
      description: 'The channel the message came in on',
      examples: ['sms'],
    }),
    from: FromNumberSchema,
    message_uuid: MessageUuidSchema,
    sms: Type.Optional(
      Type.Object(
        {
          keyword: Type.Optional(
            Type.String({
              description: 'The first word of the message sent to uppercase.',
              examples: ['HELLO'],
            }),
          ),
          num_messages: Type.Optional(
            Type.String({
              description:
                'The number of inbound SMS messages concatenated together to comprise this message. SMS messages are 160 characters, if an inbound message exceeds that size they are concatenated together to forma single message. This number indicates how many messages formed this webhook.',
              examples: ['2'],
            }),
          ),
        },
        { description: 'Channel specific metadata for SMS' },
      ),
    ),
    text: Type.String({
      description: 'The UTF-8 encoded text of the inbound message.\n',
      examples: ['Hello From Vonage!'],
    }),
    timestamp: TimestampSchema,
    to: ToNumberSchema,
    usage: Type.Optional(UsageSchema),
  },
  { ref: 'inboundMessageSMS' },
)

export type InboundMessageSMS = Static<typeof InboundMessageSMSSchema>

export const InboundWhatsAppMessageCommonSchema = Type.Object(
  {
    channel: Type.Literal('whatsapp', {
      description: 'The channel that the message came in on',
      examples: ['whatsapp'],
    }),
    context: Type.Optional(ContextSchema),
    from: FromNumberSchema,
    message_uuid: MessageUuidSchema,
    profile: Type.Optional(ProfileSchema),
    provider_message: Type.Optional(
      Type.String({
        description:
          'A message from the channel provider, which may contain a description, error codes or other information',
      }),
    ),
    timestamp: TimestampSchema,
    to: ToNumberSchema,
  },
  { ref: 'inboundWhatsAppMessageCommon' },
)

export type InboundWhatsAppMessageCommon = Static<typeof InboundWhatsAppMessageCommonSchema>

export const MessageStatusBaseSchema = Type.Object(
  {
    client_ref: Type.Optional(
      Type.String({
        description:
          'Client reference of up to 100 characters. The reference will be present in every message status.',
      }),
    ),
    error: Type.Optional(
      Type.Object(
        {
          detail: Type.Optional(
            Type.String({
              description:
                'Text describing the error. See [our errors list](https://developer.nexmo.com/api-errors/messages-olympus) for a list of possible errors',
              examples: [
                'Throttled - You have exceeded the submission capacity allowed on this account. Please wait and retry',
              ],
            }),
          ),
          instance: Type.Optional(
            Type.String({
              description: "The record id of this error's occurrence.",
              examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
            }),
          ),
          title: Type.Optional(
            Type.String({
              description:
                'The error code encountered when sending the message. See [our errors list](https://developer.nexmo.com/api-errors/messages-olympus) for a list of possible errors',
              examples: [1000],
            }),
          ),
          type: Type.Optional(
            Type.String({
              description: 'The type of error encountered, follow URL for more details',
              examples: ['https://developer.nexmo.com/api-errors/messages-olympus#1000'],
            }),
          ),
        },
        {
          description:
            'If the message encountered a problem a descriptive error will be supplied in this object.',
        },
      ),
    ),
    from: FromNumberSchema,
    message_uuid: MessageUuidSchema,
    status: Type.Union(
      [
        Type.Literal('submitted'),
        Type.Literal('delivered'),
        Type.Literal('rejected'),
        Type.Literal('undeliverable'),
      ],
      { description: 'The status of the message.', examples: ['submitted'] },
    ),
    timestamp: Type.String({
      description: 'The datetime of when the event occurred, in `ISO 8601` format.',
      examples: ['2020-01-01T14:00:00.000Z'],
    }),
    to: ToNumberSchema,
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
    channel: Type.Unknown(),
  },
  { ref: 'messageStatusBase' },
)

export type MessageStatusBase = Static<typeof MessageStatusBaseSchema>

export const MessageStatusMMSSchema = Type.Intersect(
  [
    MessageStatusBaseSchema,
    Type.Object(
      {
        channel: Type.Optional(
          Type.Literal('mms', { description: 'The channel sending to.', examples: ['mms'] }),
        ),
      },
      { description: 'MMS' },
    ),
  ],
  { ref: 'messageStatusMMS' },
)

export type MessageStatusMMS = Static<typeof MessageStatusMMSSchema>

export const MessageStatusMessengerSchema = Type.Intersect(
  [
    MessageStatusBaseSchema,
    Type.Object(
      {
        channel: Type.Optional(
          Type.Literal('messenger', {
            description: 'The channel sending to.',
            examples: ['messenger'],
          }),
        ),
        from: Type.Optional(FromIdSchema),
        status: Type.Optional(
          Type.Union(
            [
              Type.Literal('submitted'),
              Type.Literal('delivered'),
              Type.Literal('rejected'),
              Type.Literal('undeliverable'),
              Type.Literal('read'),
            ],
            { examples: ['read'] },
          ),
        ),
        to: Type.Optional(ToIdSchema),
      },
      { description: 'Messenger' },
    ),
  ],
  { ref: 'messageStatusMessenger' },
)

export type MessageStatusMessenger = Static<typeof MessageStatusMessengerSchema>

export const MessageStatusSMSSchema = Type.Intersect(
  [
    MessageStatusBaseSchema,
    Type.Object(
      {
        channel: Type.Optional(
          Type.Literal('sms', { description: 'The channel sending to.', examples: ['sms'] }),
        ),
      },
      { description: 'SMS' },
    ),
  ],
  { ref: 'messageStatusSMS' },
)

export type MessageStatusSMS = Static<typeof MessageStatusSMSSchema>

export const MessageStatusViberSchema = Type.Intersect(
  [
    MessageStatusBaseSchema,
    Type.Object(
      {
        channel: Type.Optional(
          Type.Literal('viber_service', {
            description: 'The channel sending to.',
            examples: ['viber_service'],
          }),
        ),
        status: Type.Optional(
          Type.Union(
            [
              Type.Literal('submitted'),
              Type.Literal('delivered'),
              Type.Literal('rejected'),
              Type.Literal('undeliverable'),
              Type.Literal('read'),
            ],
            { examples: ['read'] },
          ),
        ),
      },
      { description: 'Viber' },
    ),
  ],
  { ref: 'messageStatusViber' },
)

export type MessageStatusViber = Static<typeof MessageStatusViberSchema>

export const MessageStatusWhatsAppSchema = Type.Intersect(
  [
    MessageStatusBaseSchema,
    Type.Object(
      {
        channel: Type.Optional(
          Type.Literal('whatsapp', {
            description: 'The channel sending to.',
            examples: ['whatsapp'],
          }),
        ),
        status: Type.Optional(
          Type.Union(
            [
              Type.Literal('submitted'),
              Type.Literal('delivered'),
              Type.Literal('rejected'),
              Type.Literal('undeliverable'),
              Type.Literal('read'),
            ],
            { examples: ['read'] },
          ),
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
                description:
                  'The charge amount as a stringified number. For WhatsApp this is the default Vonage charge per conversation.',
                examples: ['0.0333'],
              }),
            ),
          }),
        ),
        whatsapp: Type.Optional(
          Type.Object(
            {
              conversation: Type.Optional(
                Type.Object(
                  {
                    id: Type.Optional(
                      Type.String({
                        description: 'The id of the conversation.',
                        examples: ['1234567890'],
                      }),
                    ),
                    origin: Type.Optional(
                      Type.Object(
                        {
                          type: Type.Optional(
                            Type.String({
                              description: 'The conversation type.',
                              examples: ['user_initiated'],
                            }),
                          ),
                        },
                        {
                          description:
                            'An object contining data related to the origin of the conversation.',
                        },
                      ),
                    ),
                  },
                  {
                    description:
                      'An object contining data for the conversation to which the message relates.',
                  },
                ),
              ),
            },
            {
              description:
                'An object contining meta-data related to the WhatsApp message that triggered this callback. Only present for callbacks with a `status` of `delivered`.',
            },
          ),
        ),
      },
      { description: 'WhatsApp' },
    ),
  ],
  { ref: 'messageStatusWhatsApp' },
)

export type MessageStatusWhatsApp = Static<typeof MessageStatusWhatsAppSchema>

export const VCardSchema = Type.Intersect(
  [
    BaseMessageTypeSchema,
    Type.Object({
      message_type: Type.Optional(
        Type.Literal('vcard', {
          description: 'The type of message to send. You must provide `vcard` in this field',
          examples: ['vcard'],
        }),
      ),
      vcard: Type.Object({
        url: Type.String({
          description:
            'The publicly accessible URL of the vCard attachment. Supported types are .vcf only',
          examples: ['https://example.com/conatact.vcf'],
        }),
      }),
    }),
  ],
  { ref: 'vCard' },
)

export type VCard = Static<typeof VCardSchema>

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }
export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

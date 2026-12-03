import { t } from 'elysia'

export const BaseMessageTypeSchema = t.Object({
  client_ref: t.Optional(
    t.String({
      description:
        'Client reference of up to 100 characters. The reference will be present in every message status.',
    }),
  ),
})

export const AudioSchema = t.Intersect([
  BaseMessageTypeSchema,
  t.Object(
    {
      audio: t.Object({
        url: t.String({ format: 'url', example: 'https://example.com/audio.mp3' }),
      }),
      message_type: t.Optional(
        t.Literal('audio', {
          example: 'audio',
          description: 'The type of message to send. You must provide `audio` in this field',
        }),
      ),
    },
    { title: 'Audio' },
  ),
])

export const ContextSchema = t.Object(
  {
    message_from: t.String({
      example: '447700900000',
      description:
        "The phone number of the **original sender** of the message being quoted in the [E.164](https://en.wikipedia.org/wiki/E.164) format. Not present in a `context` object which is the result of a user selecting 'Message Business' in a `product` message.",
    }),
    message_uuid: t.String({
      example: 'aaaaaaaa-bbbb-cccc-dddd-0123456789ab',
      description:
        "The UUID of the message being quoted. Not present in a `context` object which is the result of a user selecting 'Message Business' in a `product` message.",
    }),
    whatsapp_referred_product: t.Optional(
      t.Object(
        {
          catalog_id: t.String({
            example: '1267260820787549',
            description:
              "The ID of the catalog associated with the product from the `product` message being quoted or replied to using the 'Message Business' option.",
          }),
          product_retailer_id: t.String({
            example: 'r07qei73l7',
            description:
              "The ID of the product from the `product` message being quoted or replied to using the 'Message Business' option.",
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
    description:
      "This is only present for the Inbound Message where the user is quoting another message, or for a `product` message where the user has selected the 'Message Business' \noption. It provides information about the quoted message and/or the product message being responded to. \n",
  },
)

export const CustomSchema = t.Intersect([
  BaseMessageTypeSchema,
  t.Object(
    {
      custom: t.Optional(
        t.Object(
          {},
          {
            description:
              'A custom payload, which is passed directly to WhatsApp for certain features such as templates and interactive messages. The schema of a custom object can vary widely. [Read more about Custom Objects](https://developer.vonage.com/messages/concepts/custom-objects).',
          },
        ),
      ),
      message_type: t.Optional(
        t.Literal('custom', {
          example: 'custom',
          description: 'The type of message to send. You must provide `custom` in this field',
        }),
      ),
    },
    { title: 'Custom' },
  ),
])

export const ErrorChannelSchema = t.Object(
  {
    detail: t.String({
      example: 'The specified channel is not supported.',
      description: 'Additional information about the error',
    }),
    instance: t.String({
      example: 'bf0ca0bf927b3b52e3cb03217e1a1ddf',
      description: 'Internal Trace ID',
    }),
    title: t.String({ example: 'Unsupported channel', description: 'Generic error message' }),
    type: t.String({
      example: 'https://developer.nexmo.com/api-errors/messages-olympus#1100',
      description: 'Link to error / remediation options',
    }),
  },
  { description: 'Unsupported channel' },
)

export const ErrorChannelParamsSchema = t.Object(
  {
    detail: t.String({
      example: 'The value of one or more parameters is invalid.',
      description: 'Additional information about the error',
    }),
    instance: t.String({
      example: 'bf0ca0bf927b3b52e3cb03217e1a1ddf',
      description: 'Internal Trace ID',
    }),
    invalid_parameters: t.Optional(
      t.Array(
        t.Object({
          name: t.Optional(
            t.String({ example: 'messenger.category', description: 'Name of invalid parameter' }),
          ),
          reason: t.Optional(
            t.String({
              example: 'Must be one of `response`, `update` or `message_tag`.',
              description: 'Reason of failure',
            }),
          ),
        }),
      ),
    ),
    title: t.String({
      example: 'Invalid channel parameters',
      description: 'Generic error message',
    }),
    type: t.String({
      example: 'https://developer.nexmo.com/api-errors/messages-olympus#1110',
      description: 'Link to error / remediation options',
    }),
  },
  { description: 'Invalid channel parameters' },
)

export const ErrorClientReferenceSchema = t.Object(
  {
    detail: t.String({
      example: 'The client reference can be a string of up to 40 characters.',
      description: 'Additional information about the error',
    }),
    instance: t.String({
      example: 'bf0ca0bf927b3b52e3cb03217e1a1ddf',
      description: 'Internal Trace ID',
    }),
    title: t.String({ example: 'Invalid client reference', description: 'Generic error message' }),
    type: t.String({
      example: 'https://developer.nexmo.com/api-errors/messages-olympus#1060',
      description: 'Link to error / remediation options',
    }),
  },
  { description: 'Invalid client reference' },
)

export const ErrorInternalSchema = t.Object({
  detail: t.String({
    example: 'There was an error processing your request in the Platform.',
    description: 'Additional information about the error',
  }),
  instance: t.String({
    example: 'bf0ca0bf927b3b52e3cb03217e1a1ddf',
    description: 'Internal Trace ID',
  }),
  title: t.String({ example: 'Internal error', description: 'Generic error message' }),
  type: t.String({
    example: 'https://developer.nexmo.com/api-errors/messages-olympus#1000',
    description: 'Link to error / remediation options',
  }),
})

export const ErrorInvalidJsonSchema = t.Object(
  {
    detail: t.String({
      example:
        "Unexpected character ('\"' (code 34)): was expecting comma to separate Object entries",
      description: 'Additional information about the error',
    }),
    instance: t.String({
      example: 'bf0ca0bf927b3b52e3cb03217e1a1ddf',
      description: 'Internal Trace ID',
    }),
    title: t.String({
      example: 'The request body did not contain valid JSON',
      description: 'Generic error message',
    }),
    type: t.String({
      example: 'https://developer.nexmo.com/api-errors#invalid-json',
      description: 'Link to error / remediation options',
    }),
  },
  { description: 'Invalid JSON' },
)

export const ErrorMessageParamsSchema = t.Object(
  {
    detail: t.String({
      example: 'The value of one or more parameters is invalid.',
      description: 'Additional information about the error',
    }),
    instance: t.String({
      example: 'bf0ca0bf927b3b52e3cb03217e1a1ddf',
      description: 'Internal Trace ID',
    }),
    invalid_parameters: t.Optional(
      t.Array(
        t.Object({
          name: t.Optional(
            t.String({ example: 'image.url', description: 'Name of invalid parameter' }),
          ),
          reason: t.Optional(
            t.String({ example: 'is required.', description: 'Reason of failure' }),
          ),
        }),
      ),
    ),
    title: t.String({ example: 'Invalid params', description: 'Generic error message' }),
    type: t.String({
      example: 'https://developer.nexmo.com/api-errors/messages-olympus#1150',
      description: 'Link to error / remediation options',
    }),
  },
  { description: 'Invalid message parameters' },
)

export const ErrorMessageTypeSchema = t.Object(
  {
    detail: t.String({
      example: 'The `to` parameter is invalid for the given channel.',
      description: 'Additional information about the error',
    }),
    instance: t.String({
      example: 'bf0ca0bf927b3b52e3cb03217e1a1ddf',
      description: 'Internal Trace ID',
    }),
    title: t.String({ example: 'Invalid message type', description: 'Generic error message' }),
    type: t.String({
      example: 'https://developer.nexmo.com/api-errors/messages-olympus#1140',
      description: 'Link to error / remediation options',
    }),
  },
  { description: 'Invalid message type' },
)

export const ErrorPaymentRequiredSchema = t.Object({
  detail: t.String({
    example: 'This request could not be performed due to your account balance being low.',
    description: 'Additional information about the error',
  }),
  instance: t.String({
    example: 'bf0ca0bf927b3b52e3cb03217e1a1ddf',
    description: 'Internal Trace ID',
  }),
  title: t.String({ example: 'Low balance', description: 'Generic error message' }),
  type: t.String({
    example: 'https://developer.nexmo.com/api-errors/#low-balance',
    description: 'Link to error / remediation options',
  }),
})

export const ErrorRecipientSchema = t.Object(
  {
    detail: t.String({
      example: 'The `to` parameter is invalid for the given channel.',
      description: 'Additional information about the error',
    }),
    instance: t.String({
      example: 'bf0ca0bf927b3b52e3cb03217e1a1ddf',
      description: 'Internal Trace ID',
    }),
    title: t.String({ example: 'Invalid recipient', description: 'Generic error message' }),
    type: t.String({
      example: 'https://developer.nexmo.com/api-errors/messages-olympus#110',
      description: 'Link to error / remediation options',
    }),
  },
  { description: 'Invalid recipient' },
)

export const ErrorSenderSchema = t.Object(
  {
    detail: t.String({
      example: 'The `from` parameter is invalid for the given channel.',
      description: 'Additional information about the error',
    }),
    instance: t.String({
      example: 'bf0ca0bf927b3b52e3cb03217e1a1ddf',
      description: 'Internal Trace ID',
    }),
    title: t.String({ example: 'Invalid sender', description: 'Generic error message' }),
    type: t.String({
      example: 'https://developer.nexmo.com/api-errors/messages-olympus#1120',
      description: 'Link to error / remediation options',
    }),
  },
  { description: 'Invalid sender' },
)

export const ErrorThrottledSchema = t.Object({
  detail: t.String({
    example: 'Please wait, then retry your request',
    description: 'Additional information about the error',
  }),
  instance: t.String({
    example: 'bf0ca0bf927b3b52e3cb03217e1a1ddf',
    description: 'Internal Trace ID',
  }),
  title: t.String({ example: 'Rate Limit Hit', description: 'Generic error message' }),
  type: t.String({
    example: 'https://developer.nexmo.com/api-errors/messages-olympus#1000',
    description: 'Link to error / remediation options',
  }),
})

export const ErrorUnauthorizedInvalidApplicationSchema = t.Object(
  {
    detail: t.Optional(
      t.String({
        example: 'Check your API key is correct and has been whitelisted',
        description: 'Additional information about the error',
      }),
    ),
    instance: t.String({
      example: 'bf0ca0bf927b3b52e3cb03217e1a1ddf',
      description: 'Internal Trace ID',
    }),
    title: t.String({
      example: 'The crendentials provided do not have access to the requested product',
      description: 'Generic error message',
    }),
    type: t.String({
      example: 'https://developer.nexmo.com/api-errors/#unprovisioned',
      description: 'Link to error / remediation options',
    }),
  },
  { description: 'Invalid Application Type' },
)

export const ErrorUnauthorizedMissingCredentialsSchema = t.Object(
  {
    detail: t.Optional(
      t.String({
        example:
          "Check that you're using the correct credentials, and that your account has this feature enabled",
        description: 'Additional information about the error',
      }),
    ),
    instance: t.String({
      example: 'bf0ca0bf927b3b52e3cb03217e1a1ddf',
      description: 'Internal Trace ID',
    }),
    title: t.String({
      example: 'You did not provide correct credentials.',
      description: 'Generic error message',
    }),
    type: t.String({
      example: 'https://developer.nexmo.com/api-errors/#unathorized',
      description: 'Link to error / remediation options',
    }),
  },
  { description: 'Missing or Invalid Credentials' },
)

export const FileSchema = t.Intersect([
  BaseMessageTypeSchema,
  t.Object(
    {
      file: t.Object({ url: t.String({ example: 'https://example.com/file.pdf' }) }),
      message_type: t.Optional(
        t.Literal('file', {
          example: 'file',
          description: 'The type of message to send. You must provide `file` in this field',
        }),
      ),
    },
    { title: 'File' },
  ),
])

export const FromIdSchema = t.String({
  minLength: 1,
  maxLength: 50,
  example: '9876543210',
  description: 'The ID of the message sender\n',
})

export const FromNumberSchema = t.String({
  example: '447700900001',
  description:
    "The phone number of the message **sender** in the [E.164](https://en.wikipedia.org/wiki/E.164) format. Don't use a leading + or 00 when entering a phone number, start with the country code, for example, 447700900000. For SMS in certain localities alpha-numeric sender id's will work as well, see [Global Messaging](https://developer.nexmo.com/messaging/sms/guides/country-specific-features#country-specific-features) for more details\n",
})

export const ImageSchema = t.Intersect([
  BaseMessageTypeSchema,
  t.Object(
    {
      image: t.Object({
        url: t.String({
          format: 'url',
          example: 'https://example.com/image.jpg',
          description:
            'The publicly accessible URL of the image attachment. The image file is available for 48 hours after it is created. Supported types are .jpg, .jpeg, and .png',
        }),
      }),
      message_type: t.Optional(
        t.Literal('image', {
          example: 'image',
          description: 'The type of message to send. You must provide `image` in this field',
        }),
      ),
    },
    { title: 'Image' },
  ),
])

export const MessageUuidSchema = t.String({
  example: 'aaaaaaaa-bbbb-cccc-dddd-0123456789ab',
  description: 'The UUID of the message',
})

export const TimestampSchema = t.String({
  example: '2020-01-01T14:00:00.000Z',
  description: 'The datetime of when the event occurred, in `ISO 8601` format.',
})

export const ToIdSchema = t.String({
  minLength: 1,
  maxLength: 50,
  example: '0123456789',
  description: 'The ID of the message recipient\n',
})

export const InboundMessengerMessageCommonSchema = t.Object(
  {
    channel: t.Literal('messenger', {
      example: 'messenger',
      description: 'The channel that the message came in on',
    }),
    from: FromIdSchema,
    message_uuid: MessageUuidSchema,
    timestamp: TimestampSchema,
    to: ToIdSchema,
  },
  { title: 'Messenger' },
)

export const InboundViberMessageCommonSchema = t.Object(
  {
    channel: t.Literal('viber_service', {
      example: 'viber_service',
      description: 'The channel that the message came in on',
    }),
    context: t.Optional(
      t.Object(
        {
          message_uuid: t.Optional(
            t.String({
              example: '1234567890abcdef',
              description: 'The ID of the message being replied to.',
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
  { title: 'Viber' },
)

export const LocationSchema = t.Intersect([
  BaseMessageTypeSchema,
  t.Object(
    {
      location: t.Object({
        address: t.Optional(
          t.String({
            example: '23 Main St, Holmdel, NJ 07733, USA',
            description: 'Address of the location. Only displayed if `name` is present.',
          }),
        ),
        lat: t.Number({ example: 40.34772, description: 'Latitude of the location.' }),
        long: t.Number({ example: -74.18847, description: 'Longitude of the location.' }),
        name: t.Optional(t.String({ example: 'Vonage', description: 'Name of the location.' })),
      }),
      message_type: t.Optional(
        t.Literal('location', {
          example: 'location',
          description: 'The type of message to send. You must provide `location` in this field',
        }),
      ),
    },
    { title: 'Location' },
  ),
])

export const OrderSchema = t.Intersect([
  BaseMessageTypeSchema,
  t.Object(
    {
      message_type: t.Optional(
        t.Literal('order', { example: 'order', description: 'The type of message to send.' }),
      ),
      order: t.Object({
        catalog_id: t.String({
          example: '2806150799683508',
          description: 'The ID of the catalog containing the products in this order.',
        }),
        product_items: t.Array(
          t.Object({
            currency: t.Optional(
              t.String({
                example: 'USD',
                description: 'The currency code representing the currency for this specific item.',
              }),
            ),
            item_price: t.Optional(
              t.String({ example: '9.99', description: 'The unit price for this specific item.' }),
            ),
            product_retailer_id: t.Optional(
              t.String({
                example: 'pk1v7rudbg',
                description: 'The ID of the specific product being ordered.',
              }),
            ),
            quantity: t.Optional(
              t.String({
                example: '1',
                description: 'The quantity ordered for this specific item.',
              }),
            ),
          }),
        ),
      }),
    },
    { title: 'Order' },
  ),
])

export const ProfileSchema = t.Object({
  name: t.String({
    example: 'Jane Smith',
    description: "The WhatsApp number's displayed profile name",
  }),
})

export const ReplySchema = t.Intersect([
  BaseMessageTypeSchema,
  t.Object(
    {
      message_type: t.Optional(
        t.Literal('reply', {
          example: 'reply',
          description: 'The type of message to send. You must provide `custom` in this field.',
        }),
      ),
      reply: t.Object({
        description: t.Optional(
          t.String({
            example: 'Select 9am appointmaent time',
            description:
              'A description that may be added to the interactive options presented (available only on interactive lists).',
          }),
        ),
        id: t.String({
          example: 'row1',
          description: 'An identifier to help identify the exact interactive message response.',
        }),
        title: t.String({
          example: '9am',
          description: 'The title displayed on the interactive option chosen.',
        }),
      }),
    },
    { title: 'Reply' },
  ),
])

export const TemplateParametersSchema = t.Array(t.String(), {
  example: ['Verification', '2526', '5'],
  description:
    'The parameters are an array of strings, with the first string being used for {{1}} in the template, with the second being {{2}} etc. Only required if the template specified by `name` contains parameters.',
})

export const TemplateSchema = t.Intersect([
  BaseMessageTypeSchema,
  t.Object(
    {
      message_type: t.Optional(
        t.Literal('template', {
          example: 'template',
          description: 'The type of message to send. You must provide `template` in this field',
        }),
      ),
      template: t.Object({
        name: t.String({
          example: '9b6b4fcb_da19_4a26_8fe8_78074a91b584:verify',
          description:
            'The name of the template. For WhatsApp use your WhatsApp namespace (available via Facebook Business Manager), followed by a colon : and the name of the template to use.',
        }),
        parameters: t.Optional(TemplateParametersSchema),
      }),
    },
    { title: 'Template' },
  ),
])

export const TextSchema = t.Intersect([
  BaseMessageTypeSchema,
  t.Object(
    {
      message_type: t.Optional(
        t.Literal('text', {
          example: 'text',
          description: 'The type of message to send. You must provide `text` in this field',
        }),
      ),
      text: t.String({ example: 'Nexmo Verification code: 12345.<br />Valid for 10 minutes.' }),
    },
    { title: 'Text', description: 'The text of message to send.' },
  ),
])

export const ToNumberSchema = t.String({
  minLength: 7,
  maxLength: 15,
  example: '447700900000',
  description:
    "The phone number of the message **recipient** in the [E.164](https://en.wikipedia.org/wiki/E.164) format. Don't use a leading + or 00 when entering a phone number, start with the country code, for example, 447700900000.\n",
})

export const UnsupportedSchema = t.Intersect([
  BaseMessageTypeSchema,
  t.Object(
    {
      message_type: t.Literal('unsupported', {
        example: 'unsupported',
        description:
          'The type of message to send. Will be `unsupported` if the type of message received from user is not supported by the channel.',
      }),
    },
    { title: 'Unsupported' },
  ),
])

export const UsageSchema = t.Object({
  currency: t.Optional(
    t.Literal('EUR', { example: 'EUR', description: 'The charge currency in ISO 4217 format.' }),
  ),
  price: t.Optional(
    t.String({ example: '0.0333', description: 'The charge amount as a stringified number.' }),
  ),
})

export const VideoSchema = t.Intersect([
  BaseMessageTypeSchema,
  t.Object(
    {
      message_type: t.Optional(
        t.Literal('video', {
          example: 'video',
          description: 'The type of message to send. You must provide `video` in this field',
        }),
      ),
      video: t.Object({
        url: t.String({
          format: 'url',
          example: 'https://example.com/video.mp4',
          description:
            'Publicly accessible URL of the video attachment. Supports file types .mp4 and .3gpp\n> Note: Only supports video codec H.264 and audio codec AAC\n',
        }),
      }),
    },
    { title: 'Video' },
  ),
])

export const ChannelOptionsMessengerSchema = t.Object({
  channel: t.Optional(
    t.Literal('messenger', {
      example: 'messenger',
      description: 'The channel to send to. You must provide `messenger` in this field',
    }),
  ),
  from: t.Optional(FromIdSchema),
  messenger: t.Optional(
    t.Object({
      category: t.Optional(
        t.UnionEnum(['response', 'update', 'message_tag'], {
          example: 'response',
          description:
            'The use of different category tags enables the business to send messages for different use cases. For Facebook Messenger they need to comply with their [Messaging Types policy](https://developers.facebook.com/docs/messenger-platform/send-messages#messaging_types). Vonage maps our `category` to their `messaging_type`. If `message_tag` is used, then an additional `tag` for that type is mandatory. By default Vonage sends the `response` category to Facebook Messenger.',
          default: undefined,
        }),
      ),
      tag: t.Optional(
        t.String({
          example: 'CONFIRMED_EVENT_UPDATE',
          description:
            'A tag describing the type and relevance of the 1:1 communication between your app and the end user. A full list of available tags is available [here](https://developers.facebook.com/docs/messenger-platform/send-messages/message-tags)',
        }),
      ),
    }),
  ),
  to: t.Optional(ToIdSchema),
})

export const ChannelOptionsMmsSchema = t.Object({
  channel: t.Optional(
    t.Literal('mms', {
      example: 'mms',
      description: 'The channel to send to. You must provide `mms` in this field',
    }),
  ),
  from: t.Optional(FromNumberSchema),
  to: t.Optional(ToNumberSchema),
})

export const ChannelOptionsSmsSchema = t.Object({
  channel: t.Optional(
    t.Literal('sms', {
      example: 'sms',
      description: 'The channel to send to. You must provide `sms` in this field',
    }),
  ),
  from: t.Optional(FromNumberSchema),
  to: t.Optional(ToNumberSchema),
})

export const ChannelOptionsViberSchema = t.Object({
  channel: t.Optional(
    t.Literal('viber_service', {
      example: 'viber_service',
      description: 'The channel to send to. You must provide `viber_service` in this field',
    }),
  ),
  from: t.Optional(FromIdSchema),
  to: t.Optional(ToNumberSchema),
  viber_service: t.Optional(
    t.Object({
      category: t.Optional(
        t.UnionEnum(['transaction', 'promotion'], {
          description:
            'The use of different category tags enables the business to send messages for different use cases. For Viber Business Messages the first message sent from a business to a user must be personal, informative & a targeted message - not promotional. By default Vonage sends the `transaction` category to Viber Business Messages.',
          default: undefined,
        }),
      ),
      ttl: t.Optional(
        t.Integer({
          minimum: 30,
          maximum: 259200,
          example: 600,
          description:
            'Set the time-to-live of message to be delivered in seconds. i.e. if the message is not delivered in 600 seconds then delete the message.',
        }),
      ),
      type: t.Optional(
        t.String({
          description:
            'Viber-specific type definition. To use "template", please contact your Vonage Account Manager to setup your templates. To find out more please visit the [product page](https://www.vonage.com/communications-apis/messages/)',
        }),
      ),
    }),
  ),
})

export const ChannelOptionsViberVideoSchema = t.Object({
  channel: t.Optional(
    t.Literal('viber_service', {
      example: 'viber_service',
      description: 'The channel to send to. You must provide `viber_service` in this field',
    }),
  ),
  from: t.Optional(FromIdSchema),
  to: t.Optional(ToNumberSchema),
  viber_service: t.Optional(
    t.Object({
      category: t.Optional(
        t.UnionEnum(['transaction', 'promotion'], {
          description:
            'The use of different category tags enables the business to send messages for different use cases. For Viber Business Messages the first message sent from a business to a user must be personal, informative & a targeted message - not promotional. By default Vonage sends the `transaction` category to Viber Business Messages.',
          default: undefined,
        }),
      ),
      duration: t.Optional(
        t.String({ example: '123', description: 'The duration of the video in seconds.' }),
      ),
      file_size: t.Optional(
        t.String({ example: '1', description: 'The file size of the video in MB.' }),
      ),
      ttl: t.Optional(
        t.Integer({
          minimum: 30,
          maximum: 259200,
          example: 600,
          description:
            'Set the time-to-live of message to be delivered in seconds. i.e. if the message is not delivered in 600 seconds then delete the message.',
        }),
      ),
      type: t.Optional(
        t.String({
          description:
            'Viber-specific type definition. To use "template", please contact your Vonage Account Manager to setup your templates. To find out more please visit the [product page](https://www.vonage.com/communications-apis/messages/)',
        }),
      ),
    }),
  ),
})

export const ChannelOptionsViberWithButtonSchema = t.Object({
  channel: t.Optional(
    t.Literal('viber_service', {
      example: 'viber_service',
      description: 'The channel to send to. You must provide `viber_service` in this field',
    }),
  ),
  from: t.Optional(FromIdSchema),
  to: t.Optional(ToNumberSchema),
  viber_service: t.Optional(
    t.Object({
      action: t.Optional(
        t.Object(
          {
            text: t.Optional(
              t.String({
                maxLength: 30,
                example: 'Find out more',
                description: 'Text which is rendered on the action button.',
              }),
            ),
            url: t.Optional(
              t.String({
                example: 'https://example.com/page1.html',
                description: 'A URL which is requested when the action button is clicked.',
              }),
            ),
          },
          { description: 'Node for Viber action buttons.' },
        ),
      ),
      category: t.Optional(
        t.UnionEnum(['transaction', 'promotion'], {
          description:
            'The use of different category tags enables the business to send messages for different use cases. For Viber Business Messages the first message sent from a business to a user must be personal, informative & a targeted message - not promotional. By default Vonage sends the `transaction` category to Viber Business Messages.',
          default: undefined,
        }),
      ),
      ttl: t.Optional(
        t.Integer({
          minimum: 30,
          maximum: 259200,
          example: 600,
          description:
            'Set the time-to-live of message to be delivered in seconds. i.e. if the message is not delivered in 600 seconds then delete the message.',
        }),
      ),
      type: t.Optional(
        t.String({
          description:
            'Viber-specific type definition. To use "template", please contact your Vonage Account Manager to setup your templates. To find out more please visit the [product page](https://www.vonage.com/communications-apis/messages/)',
        }),
      ),
    }),
  ),
})

export const ChannelOptionsWhatsappSchema = t.Object({
  channel: t.Optional(
    t.Literal('whatsapp', {
      example: 'whatsapp',
      description: 'The channel to send to. You must provide `whatsapp` in this field',
    }),
  ),
  from: t.Optional(FromNumberSchema),
  to: t.Optional(ToNumberSchema),
})

export const InboundMessageMMSSchema = t.Object(
  {
    channel: t.Literal('mms', {
      example: 'mms',
      description: 'The channel the message came in on',
    }),
    from: FromNumberSchema,
    message_uuid: MessageUuidSchema,
    timestamp: TimestampSchema,
    to: ToNumberSchema,
  },
  { title: 'MMS' },
)

export const InboundMessageSMSSchema = t.Object(
  {
    channel: t.Literal('sms', {
      example: 'sms',
      description: 'The channel the message came in on',
    }),
    from: FromNumberSchema,
    message_uuid: MessageUuidSchema,
    sms: t.Optional(
      t.Object(
        {
          keyword: t.Optional(
            t.String({
              example: 'HELLO',
              description: 'The first word of the message sent to uppercase.',
            }),
          ),
          num_messages: t.Optional(
            t.String({
              example: '2',
              description:
                'The number of inbound SMS messages concatenated together to comprise this message. SMS messages are 160 characters, if an inbound message exceeds that size they are concatenated together to forma single message. This number indicates how many messages formed this webhook.',
            }),
          ),
        },
        { description: 'Channel specific metadata for SMS' },
      ),
    ),
    text: t.String({
      example: 'Hello From Vonage!',
      description: 'The UTF-8 encoded text of the inbound message.\n',
    }),
    timestamp: TimestampSchema,
    to: ToNumberSchema,
    usage: t.Optional(UsageSchema),
  },
  { title: 'SMS' },
)

export const InboundWhatsAppMessageCommonSchema = t.Object(
  {
    channel: t.Literal('whatsapp', {
      example: 'whatsapp',
      description: 'The channel that the message came in on',
    }),
    context: t.Optional(ContextSchema),
    from: FromNumberSchema,
    message_uuid: MessageUuidSchema,
    profile: t.Optional(ProfileSchema),
    provider_message: t.Optional(
      t.String({
        description:
          'A message from the channel provider, which may contain a description, error codes or other information',
      }),
    ),
    timestamp: TimestampSchema,
    to: ToNumberSchema,
  },
  { title: 'WhatsApp' },
)

export const MessageStatusBaseSchema = t.Object({
  client_ref: t.Optional(
    t.String({
      description:
        'Client reference of up to 100 characters. The reference will be present in every message status.',
    }),
  ),
  error: t.Optional(
    t.Object(
      {
        detail: t.Optional(
          t.String({
            example:
              'Throttled - You have exceeded the submission capacity allowed on this account. Please wait and retry',
            description:
              'Text describing the error. See [our errors list](https://developer.nexmo.com/api-errors/messages-olympus) for a list of possible errors',
          }),
        ),
        instance: t.Optional(
          t.String({
            example: 'bf0ca0bf927b3b52e3cb03217e1a1ddf',
            description: "The record id of this error's occurrence.",
          }),
        ),
        title: t.Optional(
          t.String({
            example: 1000,
            description:
              'The error code encountered when sending the message. See [our errors list](https://developer.nexmo.com/api-errors/messages-olympus) for a list of possible errors',
          }),
        ),
        type: t.Optional(
          t.String({
            format: 'url',
            example: 'https://developer.nexmo.com/api-errors/messages-olympus#1000',
            description: 'The type of error encountered, follow URL for more details',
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
  status: t.UnionEnum(['submitted', 'delivered', 'rejected', 'undeliverable'], {
    example: 'submitted',
    description: 'The status of the message.',
    default: undefined,
  }),
  timestamp: t.String({
    example: '2020-01-01T14:00:00.000Z',
    description: 'The datetime of when the event occurred, in `ISO 8601` format.',
  }),
  to: ToNumberSchema,
  usage: t.Optional(
    t.Object({
      currency: t.Optional(
        t.Literal('EUR', {
          example: 'EUR',
          description: 'The charge currency in ISO 4217 format.',
        }),
      ),
      price: t.Optional(
        t.String({ example: '0.0333', description: 'The charge amount as a stringified number.' }),
      ),
    }),
  ),
})

export const MessageStatusMMSSchema = t.Intersect([
  MessageStatusBaseSchema,
  t.Object(
    {
      channel: t.Optional(
        t.Literal('mms', { example: 'mms', description: 'The channel sending to.' }),
      ),
    },
    { title: 'MMS', description: 'MMS' },
  ),
])

export const MessageStatusMessengerSchema = t.Intersect([
  MessageStatusBaseSchema,
  t.Object(
    {
      channel: t.Optional(
        t.Literal('messenger', { example: 'messenger', description: 'The channel sending to.' }),
      ),
      from: t.Optional(FromIdSchema),
      status: t.Optional(
        t.UnionEnum(['submitted', 'delivered', 'rejected', 'undeliverable', 'read'], {
          example: 'read',
          default: undefined,
        }),
      ),
      to: t.Optional(ToIdSchema),
    },
    { title: 'Messenger', description: 'Messenger' },
  ),
])

export const MessageStatusSMSSchema = t.Intersect([
  MessageStatusBaseSchema,
  t.Object(
    {
      channel: t.Optional(
        t.Literal('sms', { example: 'sms', description: 'The channel sending to.' }),
      ),
    },
    { title: 'SMS', description: 'SMS' },
  ),
])

export const MessageStatusViberSchema = t.Intersect([
  MessageStatusBaseSchema,
  t.Object(
    {
      channel: t.Optional(
        t.Literal('viber_service', {
          example: 'viber_service',
          description: 'The channel sending to.',
        }),
      ),
      status: t.Optional(
        t.UnionEnum(['submitted', 'delivered', 'rejected', 'undeliverable', 'read'], {
          example: 'read',
          default: undefined,
        }),
      ),
    },
    { title: 'Viber', description: 'Viber' },
  ),
])

export const MessageStatusWhatsAppSchema = t.Intersect([
  MessageStatusBaseSchema,
  t.Object(
    {
      channel: t.Optional(
        t.Literal('whatsapp', { example: 'whatsapp', description: 'The channel sending to.' }),
      ),
      status: t.Optional(
        t.UnionEnum(['submitted', 'delivered', 'rejected', 'undeliverable', 'read'], {
          example: 'read',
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
              description:
                'The charge amount as a stringified number. For WhatsApp this is the default Vonage charge per conversation.',
            }),
          ),
        }),
      ),
      whatsapp: t.Optional(
        t.Object(
          {
            conversation: t.Optional(
              t.Object(
                {
                  id: t.Optional(
                    t.String({ example: '1234567890', description: 'The id of the conversation.' }),
                  ),
                  origin: t.Optional(
                    t.Object(
                      {
                        type: t.Optional(
                          t.String({
                            example: 'user_initiated',
                            description: 'The conversation type.',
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
    { title: 'WhatsApp', description: 'WhatsApp' },
  ),
])

export const VCardSchema = t.Intersect([
  BaseMessageTypeSchema,
  t.Object(
    {
      message_type: t.Optional(
        t.Literal('vcard', {
          example: 'vcard',
          description: 'The type of message to send. You must provide `vcard` in this field',
        }),
      ),
      vcard: t.Object({
        url: t.String({
          format: 'url',
          example: 'https://example.com/conatact.vcf',
          description:
            'The publicly accessible URL of the vCard attachment. Supported types are .vcf only',
        }),
      }),
    },
    { title: 'vCard' },
  ),
])

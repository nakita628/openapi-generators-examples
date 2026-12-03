import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const BaseMessageTypeSchema = z
  .looseObject({
    client_ref: z
      .string()
      .meta({
        description:
          'Client reference of up to 100 characters. The reference will be present in every message status.',
      })
      .exactOptional(),
  })
  .refine((val) => ['to', 'from', 'message', 'message_type', 'channel'].every((key) => key in val))

export type BaseMessageType = z.infer<typeof BaseMessageTypeSchema>

export const AudioSchema = z.intersection(
  BaseMessageTypeSchema,
  z.object({
    audio: z.object({ url: z.url().meta({ examples: ['https://example.com/audio.mp3'] }) }),
    message_type: z
      .literal('audio')
      .meta({
        description: 'The type of message to send. You must provide `audio` in this field',
        examples: ['audio'],
      })
      .exactOptional(),
  }),
)

export type Audio = z.infer<typeof AudioSchema>

export const ContextSchema = z
  .object({
    message_from: z
      .string()
      .meta({
        description:
          "The phone number of the **original sender** of the message being quoted in the [E.164](https://en.wikipedia.org/wiki/E.164) format. Not present in a `context` object which is the result of a user selecting 'Message Business' in a `product` message.",
        examples: ['447700900000'],
      }),
    message_uuid: z
      .string()
      .meta({
        description:
          "The UUID of the message being quoted. Not present in a `context` object which is the result of a user selecting 'Message Business' in a `product` message.",
        examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
      }),
    whatsapp_referred_product: z
      .object({
        catalog_id: z
          .string()
          .meta({
            description:
              "The ID of the catalog associated with the product from the `product` message being quoted or replied to using the 'Message Business' option.",
            examples: ['1267260820787549'],
          }),
        product_retailer_id: z
          .string()
          .meta({
            description:
              "The ID of the product from the `product` message being quoted or replied to using the 'Message Business' option.",
            examples: ['r07qei73l7'],
          }),
      })
      .meta({
        description:
          "An object containing details of a product from a `product` message being quoted or replied to using the 'Message Business' option.\n",
      })
      .exactOptional(),
  })
  .meta({
    description:
      "This is only present for the Inbound Message where the user is quoting another message, or for a `product` message where the user has selected the 'Message Business' \noption. It provides information about the quoted message and/or the product message being responded to. \n",
  })

export type Context = z.infer<typeof ContextSchema>

export const CustomSchema = z.intersection(
  BaseMessageTypeSchema,
  z.object({
    custom: z
      .any()
      .meta({
        description:
          'A custom payload, which is passed directly to WhatsApp for certain features such as templates and interactive messages. The schema of a custom object can vary widely. [Read more about Custom Objects](https://developer.vonage.com/messages/concepts/custom-objects).',
      })
      .exactOptional(),
    message_type: z
      .literal('custom')
      .meta({
        description: 'The type of message to send. You must provide `custom` in this field',
        examples: ['custom'],
      })
      .exactOptional(),
  }),
)

export type Custom = z.infer<typeof CustomSchema>

export const ErrorChannelSchema = z
  .object({
    detail: z
      .string()
      .meta({
        description: 'Additional information about the error',
        examples: ['The specified channel is not supported.'],
      }),
    instance: z
      .string()
      .meta({ description: 'Internal Trace ID', examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'] }),
    title: z
      .string()
      .meta({ description: 'Generic error message', examples: ['Unsupported channel'] }),
    type: z
      .string()
      .meta({
        description: 'Link to error / remediation options',
        examples: ['https://developer.nexmo.com/api-errors/messages-olympus#1100'],
      }),
  })
  .meta({ description: 'Unsupported channel' })

export type ErrorChannel = z.infer<typeof ErrorChannelSchema>

export const ErrorChannelParamsSchema = z
  .object({
    detail: z
      .string()
      .meta({
        description: 'Additional information about the error',
        examples: ['The value of one or more parameters is invalid.'],
      }),
    instance: z
      .string()
      .meta({ description: 'Internal Trace ID', examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'] }),
    invalid_parameters: z
      .array(
        z.object({
          name: z
            .string()
            .meta({ description: 'Name of invalid parameter', examples: ['messenger.category'] })
            .exactOptional(),
          reason: z
            .string()
            .meta({
              description: 'Reason of failure',
              examples: ['Must be one of `response`, `update` or `message_tag`.'],
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'Generic error message', examples: ['Invalid channel parameters'] }),
    type: z
      .string()
      .meta({
        description: 'Link to error / remediation options',
        examples: ['https://developer.nexmo.com/api-errors/messages-olympus#1110'],
      }),
  })
  .meta({ description: 'Invalid channel parameters' })

export type ErrorChannelParams = z.infer<typeof ErrorChannelParamsSchema>

export const ErrorClientReferenceSchema = z
  .object({
    detail: z
      .string()
      .meta({
        description: 'Additional information about the error',
        examples: ['The client reference can be a string of up to 40 characters.'],
      }),
    instance: z
      .string()
      .meta({ description: 'Internal Trace ID', examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'] }),
    title: z
      .string()
      .meta({ description: 'Generic error message', examples: ['Invalid client reference'] }),
    type: z
      .string()
      .meta({
        description: 'Link to error / remediation options',
        examples: ['https://developer.nexmo.com/api-errors/messages-olympus#1060'],
      }),
  })
  .meta({ description: 'Invalid client reference' })

export type ErrorClientReference = z.infer<typeof ErrorClientReferenceSchema>

export const ErrorInternalSchema = z.object({
  detail: z
    .string()
    .meta({
      description: 'Additional information about the error',
      examples: ['There was an error processing your request in the Platform.'],
    }),
  instance: z
    .string()
    .meta({ description: 'Internal Trace ID', examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'] }),
  title: z.string().meta({ description: 'Generic error message', examples: ['Internal error'] }),
  type: z
    .string()
    .meta({
      description: 'Link to error / remediation options',
      examples: ['https://developer.nexmo.com/api-errors/messages-olympus#1000'],
    }),
})

export type ErrorInternal = z.infer<typeof ErrorInternalSchema>

export const ErrorInvalidJsonSchema = z
  .object({
    detail: z
      .string()
      .meta({
        description: 'Additional information about the error',
        examples: [
          "Unexpected character ('\"' (code 34)): was expecting comma to separate Object entries",
        ],
      }),
    instance: z
      .string()
      .meta({ description: 'Internal Trace ID', examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'] }),
    title: z
      .string()
      .meta({
        description: 'Generic error message',
        examples: ['The request body did not contain valid JSON'],
      }),
    type: z
      .string()
      .meta({
        description: 'Link to error / remediation options',
        examples: ['https://developer.nexmo.com/api-errors#invalid-json'],
      }),
  })
  .meta({ description: 'Invalid JSON' })

export type ErrorInvalidJson = z.infer<typeof ErrorInvalidJsonSchema>

export const ErrorMessageParamsSchema = z
  .object({
    detail: z
      .string()
      .meta({
        description: 'Additional information about the error',
        examples: ['The value of one or more parameters is invalid.'],
      }),
    instance: z
      .string()
      .meta({ description: 'Internal Trace ID', examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'] }),
    invalid_parameters: z
      .array(
        z.object({
          name: z
            .string()
            .meta({ description: 'Name of invalid parameter', examples: ['image.url'] })
            .exactOptional(),
          reason: z
            .string()
            .meta({ description: 'Reason of failure', examples: ['is required.'] })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    title: z.string().meta({ description: 'Generic error message', examples: ['Invalid params'] }),
    type: z
      .string()
      .meta({
        description: 'Link to error / remediation options',
        examples: ['https://developer.nexmo.com/api-errors/messages-olympus#1150'],
      }),
  })
  .meta({ description: 'Invalid message parameters' })

export type ErrorMessageParams = z.infer<typeof ErrorMessageParamsSchema>

export const ErrorMessageTypeSchema = z
  .object({
    detail: z
      .string()
      .meta({
        description: 'Additional information about the error',
        examples: ['The `to` parameter is invalid for the given channel.'],
      }),
    instance: z
      .string()
      .meta({ description: 'Internal Trace ID', examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'] }),
    title: z
      .string()
      .meta({ description: 'Generic error message', examples: ['Invalid message type'] }),
    type: z
      .string()
      .meta({
        description: 'Link to error / remediation options',
        examples: ['https://developer.nexmo.com/api-errors/messages-olympus#1140'],
      }),
  })
  .meta({ description: 'Invalid message type' })

export type ErrorMessageType = z.infer<typeof ErrorMessageTypeSchema>

export const ErrorPaymentRequiredSchema = z.object({
  detail: z
    .string()
    .meta({
      description: 'Additional information about the error',
      examples: ['This request could not be performed due to your account balance being low.'],
    }),
  instance: z
    .string()
    .meta({ description: 'Internal Trace ID', examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'] }),
  title: z.string().meta({ description: 'Generic error message', examples: ['Low balance'] }),
  type: z
    .string()
    .meta({
      description: 'Link to error / remediation options',
      examples: ['https://developer.nexmo.com/api-errors/#low-balance'],
    }),
})

export type ErrorPaymentRequired = z.infer<typeof ErrorPaymentRequiredSchema>

export const ErrorRecipientSchema = z
  .object({
    detail: z
      .string()
      .meta({
        description: 'Additional information about the error',
        examples: ['The `to` parameter is invalid for the given channel.'],
      }),
    instance: z
      .string()
      .meta({ description: 'Internal Trace ID', examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'] }),
    title: z
      .string()
      .meta({ description: 'Generic error message', examples: ['Invalid recipient'] }),
    type: z
      .string()
      .meta({
        description: 'Link to error / remediation options',
        examples: ['https://developer.nexmo.com/api-errors/messages-olympus#110'],
      }),
  })
  .meta({ description: 'Invalid recipient' })

export type ErrorRecipient = z.infer<typeof ErrorRecipientSchema>

export const ErrorSenderSchema = z
  .object({
    detail: z
      .string()
      .meta({
        description: 'Additional information about the error',
        examples: ['The `from` parameter is invalid for the given channel.'],
      }),
    instance: z
      .string()
      .meta({ description: 'Internal Trace ID', examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'] }),
    title: z.string().meta({ description: 'Generic error message', examples: ['Invalid sender'] }),
    type: z
      .string()
      .meta({
        description: 'Link to error / remediation options',
        examples: ['https://developer.nexmo.com/api-errors/messages-olympus#1120'],
      }),
  })
  .meta({ description: 'Invalid sender' })

export type ErrorSender = z.infer<typeof ErrorSenderSchema>

export const ErrorThrottledSchema = z.object({
  detail: z
    .string()
    .meta({
      description: 'Additional information about the error',
      examples: ['Please wait, then retry your request'],
    }),
  instance: z
    .string()
    .meta({ description: 'Internal Trace ID', examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'] }),
  title: z.string().meta({ description: 'Generic error message', examples: ['Rate Limit Hit'] }),
  type: z
    .string()
    .meta({
      description: 'Link to error / remediation options',
      examples: ['https://developer.nexmo.com/api-errors/messages-olympus#1000'],
    }),
})

export type ErrorThrottled = z.infer<typeof ErrorThrottledSchema>

export const ErrorUnauthorizedInvalidApplicationSchema = z
  .looseObject({
    detail: z
      .string()
      .meta({
        description: 'Additional information about the error',
        examples: ['Check your API key is correct and has been whitelisted'],
      })
      .exactOptional(),
    instance: z
      .string()
      .meta({ description: 'Internal Trace ID', examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'] }),
    title: z
      .string()
      .meta({
        description: 'Generic error message',
        examples: ['The crendentials provided do not have access to the requested product'],
      }),
    type: z
      .string()
      .meta({
        description: 'Link to error / remediation options',
        examples: ['https://developer.nexmo.com/api-errors/#unprovisioned'],
      }),
  })
  .refine((val) => ['details'].every((key) => key in val))
  .meta({ description: 'Invalid Application Type' })

export type ErrorUnauthorizedInvalidApplication = z.infer<
  typeof ErrorUnauthorizedInvalidApplicationSchema
>

export const ErrorUnauthorizedMissingCredentialsSchema = z
  .looseObject({
    detail: z
      .string()
      .meta({
        description: 'Additional information about the error',
        examples: [
          "Check that you're using the correct credentials, and that your account has this feature enabled",
        ],
      })
      .exactOptional(),
    instance: z
      .string()
      .meta({ description: 'Internal Trace ID', examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'] }),
    title: z
      .string()
      .meta({
        description: 'Generic error message',
        examples: ['You did not provide correct credentials.'],
      }),
    type: z
      .string()
      .meta({
        description: 'Link to error / remediation options',
        examples: ['https://developer.nexmo.com/api-errors/#unathorized'],
      }),
  })
  .refine((val) => ['details'].every((key) => key in val))
  .meta({ description: 'Missing or Invalid Credentials' })

export type ErrorUnauthorizedMissingCredentials = z.infer<
  typeof ErrorUnauthorizedMissingCredentialsSchema
>

export const FileSchema = z.intersection(
  BaseMessageTypeSchema,
  z.object({
    file: z.object({ url: z.string().meta({ examples: ['https://example.com/file.pdf'] }) }),
    message_type: z
      .literal('file')
      .meta({
        description: 'The type of message to send. You must provide `file` in this field',
        examples: ['file'],
      })
      .exactOptional(),
  }),
)

export type File = z.infer<typeof FileSchema>

export const FromIdSchema = z
  .string()
  .min(1)
  .max(50)
  .meta({ description: 'The ID of the message sender\n', examples: ['9876543210'] })

export type FromId = z.infer<typeof FromIdSchema>

export const FromNumberSchema = z
  .string()
  .meta({
    description:
      "The phone number of the message **sender** in the [E.164](https://en.wikipedia.org/wiki/E.164) format. Don't use a leading + or 00 when entering a phone number, start with the country code, for example, 447700900000. For SMS in certain localities alpha-numeric sender id's will work as well, see [Global Messaging](https://developer.nexmo.com/messaging/sms/guides/country-specific-features#country-specific-features) for more details\n",
    examples: ['447700900001'],
  })

export type FromNumber = z.infer<typeof FromNumberSchema>

export const ImageSchema = z.intersection(
  BaseMessageTypeSchema,
  z.object({
    image: z.object({
      url: z
        .url()
        .meta({
          description:
            'The publicly accessible URL of the image attachment. The image file is available for 48 hours after it is created. Supported types are .jpg, .jpeg, and .png',
          examples: ['https://example.com/image.jpg'],
        }),
    }),
    message_type: z
      .literal('image')
      .meta({
        description: 'The type of message to send. You must provide `image` in this field',
        examples: ['image'],
      })
      .exactOptional(),
  }),
)

export type Image = z.infer<typeof ImageSchema>

export const MessageUuidSchema = z
  .string()
  .meta({
    description: 'The UUID of the message',
    examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
  })

export type MessageUuid = z.infer<typeof MessageUuidSchema>

export const TimestampSchema = z
  .string()
  .meta({
    description: 'The datetime of when the event occurred, in `ISO 8601` format.',
    examples: ['2020-01-01T14:00:00.000Z'],
  })

export type Timestamp = z.infer<typeof TimestampSchema>

export const ToIdSchema = z
  .string()
  .min(1)
  .max(50)
  .meta({ description: 'The ID of the message recipient\n', examples: ['0123456789'] })

export type ToId = z.infer<typeof ToIdSchema>

export const InboundMessengerMessageCommonSchema = z.object({
  channel: z
    .literal('messenger')
    .meta({ description: 'The channel that the message came in on', examples: ['messenger'] }),
  from: FromIdSchema,
  message_uuid: MessageUuidSchema,
  timestamp: TimestampSchema,
  to: ToIdSchema,
})

export type InboundMessengerMessageCommon = z.infer<typeof InboundMessengerMessageCommonSchema>

export const InboundViberMessageCommonSchema = z.object({
  channel: z
    .literal('viber_service')
    .meta({ description: 'The channel that the message came in on', examples: ['viber_service'] }),
  context: z
    .object({
      message_uuid: z
        .string()
        .meta({
          description: 'The ID of the message being replied to.',
          examples: ['1234567890abcdef'],
        })
        .exactOptional(),
    })
    .meta({
      description:
        'Object containing contextual details for the inbound message when it is a response to another message.',
    })
    .exactOptional(),
  from: FromNumberSchema,
  message_uuid: MessageUuidSchema,
  timestamp: TimestampSchema,
  to: ToIdSchema,
})

export type InboundViberMessageCommon = z.infer<typeof InboundViberMessageCommonSchema>

export const LocationSchema = z.intersection(
  BaseMessageTypeSchema,
  z.object({
    location: z.object({
      address: z
        .string()
        .meta({
          description: 'Address of the location. Only displayed if `name` is present.',
          examples: ['23 Main St, Holmdel, NJ 07733, USA'],
        })
        .exactOptional(),
      lat: z.number().meta({ description: 'Latitude of the location.', examples: [40.34772] }),
      long: z.number().meta({ description: 'Longitude of the location.', examples: [-74.18847] }),
      name: z
        .string()
        .meta({ description: 'Name of the location.', examples: ['Vonage'] })
        .exactOptional(),
    }),
    message_type: z
      .literal('location')
      .meta({
        description: 'The type of message to send. You must provide `location` in this field',
        examples: ['location'],
      })
      .exactOptional(),
  }),
)

export type Location = z.infer<typeof LocationSchema>

export const OrderSchema = z.intersection(
  BaseMessageTypeSchema,
  z.object({
    message_type: z
      .literal('order')
      .meta({ description: 'The type of message to send.', examples: ['order'] })
      .exactOptional(),
    order: z.object({
      catalog_id: z
        .string()
        .meta({
          description: 'The ID of the catalog containing the products in this order.',
          examples: ['2806150799683508'],
        }),
      product_items: z.array(
        z.object({
          currency: z
            .string()
            .meta({
              description: 'The currency code representing the currency for this specific item.',
              examples: ['USD'],
            })
            .exactOptional(),
          item_price: z
            .string()
            .meta({ description: 'The unit price for this specific item.', examples: ['9.99'] })
            .exactOptional(),
          product_retailer_id: z
            .string()
            .meta({
              description: 'The ID of the specific product being ordered.',
              examples: ['pk1v7rudbg'],
            })
            .exactOptional(),
          quantity: z
            .string()
            .meta({ description: 'The quantity ordered for this specific item.', examples: ['1'] })
            .exactOptional(),
        }),
      ),
    }),
  }),
)

export type Order = z.infer<typeof OrderSchema>

export const ProfileSchema = z.object({
  name: z
    .string()
    .meta({
      description: "The WhatsApp number's displayed profile name",
      examples: ['Jane Smith'],
    }),
})

export type Profile = z.infer<typeof ProfileSchema>

export const ReplySchema = z.intersection(
  BaseMessageTypeSchema,
  z.object({
    message_type: z
      .literal('reply')
      .meta({
        description: 'The type of message to send. You must provide `custom` in this field.',
        examples: ['reply'],
      })
      .exactOptional(),
    reply: z.object({
      description: z
        .string()
        .meta({
          description:
            'A description that may be added to the interactive options presented (available only on interactive lists).',
          examples: ['Select 9am appointmaent time'],
        })
        .exactOptional(),
      id: z
        .string()
        .meta({
          description: 'An identifier to help identify the exact interactive message response.',
          examples: ['row1'],
        }),
      title: z
        .string()
        .meta({
          description: 'The title displayed on the interactive option chosen.',
          examples: ['9am'],
        }),
    }),
  }),
)

export type Reply = z.infer<typeof ReplySchema>

export const TemplateParametersSchema = z
  .array(z.string())
  .meta({
    description:
      'The parameters are an array of strings, with the first string being used for {{1}} in the template, with the second being {{2}} etc. Only required if the template specified by `name` contains parameters.',
    examples: [['Verification', '2526', '5']],
  })

export type TemplateParameters = z.infer<typeof TemplateParametersSchema>

export const TemplateSchema = z.intersection(
  BaseMessageTypeSchema,
  z.object({
    message_type: z
      .literal('template')
      .meta({
        description: 'The type of message to send. You must provide `template` in this field',
        examples: ['template'],
      })
      .exactOptional(),
    template: z.object({
      name: z
        .string()
        .meta({
          description:
            'The name of the template. For WhatsApp use your WhatsApp namespace (available via Facebook Business Manager), followed by a colon : and the name of the template to use.',
          examples: ['9b6b4fcb_da19_4a26_8fe8_78074a91b584:verify'],
        }),
      parameters: TemplateParametersSchema.exactOptional(),
    }),
  }),
)

export type Template = z.infer<typeof TemplateSchema>

export const TextSchema = z.intersection(
  BaseMessageTypeSchema,
  z
    .object({
      message_type: z
        .literal('text')
        .meta({
          description: 'The type of message to send. You must provide `text` in this field',
          examples: ['text'],
        })
        .exactOptional(),
      text: z
        .string()
        .meta({ examples: ['Nexmo Verification code: 12345.<br />Valid for 10 minutes.'] }),
    })
    .meta({ description: 'The text of message to send.' }),
)

export type Text = z.infer<typeof TextSchema>

export const ToNumberSchema = z
  .string()
  .min(7)
  .max(15)
  .meta({
    description:
      "The phone number of the message **recipient** in the [E.164](https://en.wikipedia.org/wiki/E.164) format. Don't use a leading + or 00 when entering a phone number, start with the country code, for example, 447700900000.\n",
    examples: ['447700900000'],
  })

export type ToNumber = z.infer<typeof ToNumberSchema>

export const UnsupportedSchema = z.intersection(
  BaseMessageTypeSchema,
  z.object({
    message_type: z
      .literal('unsupported')
      .meta({
        description:
          'The type of message to send. Will be `unsupported` if the type of message received from user is not supported by the channel.',
        examples: ['unsupported'],
      }),
  }),
)

export type Unsupported = z.infer<typeof UnsupportedSchema>

export const UsageSchema = z.object({
  currency: z
    .literal('EUR')
    .meta({ description: 'The charge currency in ISO 4217 format.', examples: ['EUR'] })
    .exactOptional(),
  price: z
    .string()
    .meta({ description: 'The charge amount as a stringified number.', examples: ['0.0333'] })
    .exactOptional(),
})

export type Usage = z.infer<typeof UsageSchema>

export const VideoSchema = z.intersection(
  BaseMessageTypeSchema,
  z.object({
    message_type: z
      .literal('video')
      .meta({
        description: 'The type of message to send. You must provide `video` in this field',
        examples: ['video'],
      })
      .exactOptional(),
    video: z.object({
      url: z
        .url()
        .meta({
          description:
            'Publicly accessible URL of the video attachment. Supports file types .mp4 and .3gpp\n> Note: Only supports video codec H.264 and audio codec AAC\n',
          examples: ['https://example.com/video.mp4'],
        }),
    }),
  }),
)

export type Video = z.infer<typeof VideoSchema>

export const ChannelOptionsMessengerSchema = z.object({
  channel: z
    .literal('messenger')
    .meta({
      description: 'The channel to send to. You must provide `messenger` in this field',
      examples: ['messenger'],
    })
    .exactOptional(),
  from: FromIdSchema.exactOptional(),
  messenger: z
    .object({
      category: z
        .enum(['response', 'update', 'message_tag'])
        .meta({
          description:
            'The use of different category tags enables the business to send messages for different use cases. For Facebook Messenger they need to comply with their [Messaging Types policy](https://developers.facebook.com/docs/messenger-platform/send-messages#messaging_types). Vonage maps our `category` to their `messaging_type`. If `message_tag` is used, then an additional `tag` for that type is mandatory. By default Vonage sends the `response` category to Facebook Messenger.',
          examples: ['response'],
        })
        .exactOptional(),
      tag: z
        .string()
        .meta({
          description:
            'A tag describing the type and relevance of the 1:1 communication between your app and the end user. A full list of available tags is available [here](https://developers.facebook.com/docs/messenger-platform/send-messages/message-tags)',
          examples: ['CONFIRMED_EVENT_UPDATE'],
        })
        .exactOptional(),
    })
    .exactOptional(),
  to: ToIdSchema.exactOptional(),
})

export type ChannelOptionsMessenger = z.infer<typeof ChannelOptionsMessengerSchema>

export const ChannelOptionsMmsSchema = z.object({
  channel: z
    .literal('mms')
    .meta({
      description: 'The channel to send to. You must provide `mms` in this field',
      examples: ['mms'],
    })
    .exactOptional(),
  from: FromNumberSchema.exactOptional(),
  to: ToNumberSchema.exactOptional(),
})

export type ChannelOptionsMms = z.infer<typeof ChannelOptionsMmsSchema>

export const ChannelOptionsSmsSchema = z.object({
  channel: z
    .literal('sms')
    .meta({
      description: 'The channel to send to. You must provide `sms` in this field',
      examples: ['sms'],
    })
    .exactOptional(),
  from: FromNumberSchema.exactOptional(),
  to: ToNumberSchema.exactOptional(),
})

export type ChannelOptionsSms = z.infer<typeof ChannelOptionsSmsSchema>

export const ChannelOptionsViberSchema = z.object({
  channel: z
    .literal('viber_service')
    .meta({
      description: 'The channel to send to. You must provide `viber_service` in this field',
      examples: ['viber_service'],
    })
    .exactOptional(),
  from: FromIdSchema.exactOptional(),
  to: ToNumberSchema.exactOptional(),
  viber_service: z
    .object({
      category: z
        .enum(['transaction', 'promotion'])
        .meta({
          description:
            'The use of different category tags enables the business to send messages for different use cases. For Viber Business Messages the first message sent from a business to a user must be personal, informative & a targeted message - not promotional. By default Vonage sends the `transaction` category to Viber Business Messages.',
        })
        .exactOptional(),
      ttl: z
        .int()
        .min(30)
        .max(259200)
        .meta({
          description:
            'Set the time-to-live of message to be delivered in seconds. i.e. if the message is not delivered in 600 seconds then delete the message.',
          examples: [600],
        })
        .exactOptional(),
      type: z
        .string()
        .meta({
          description:
            'Viber-specific type definition. To use "template", please contact your Vonage Account Manager to setup your templates. To find out more please visit the [product page](https://www.vonage.com/communications-apis/messages/)',
        })
        .exactOptional(),
    })
    .exactOptional(),
})

export type ChannelOptionsViber = z.infer<typeof ChannelOptionsViberSchema>

export const ChannelOptionsViberVideoSchema = z.object({
  channel: z
    .literal('viber_service')
    .meta({
      description: 'The channel to send to. You must provide `viber_service` in this field',
      examples: ['viber_service'],
    })
    .exactOptional(),
  from: FromIdSchema.exactOptional(),
  to: ToNumberSchema.exactOptional(),
  viber_service: z
    .object({
      category: z
        .enum(['transaction', 'promotion'])
        .meta({
          description:
            'The use of different category tags enables the business to send messages for different use cases. For Viber Business Messages the first message sent from a business to a user must be personal, informative & a targeted message - not promotional. By default Vonage sends the `transaction` category to Viber Business Messages.',
        })
        .exactOptional(),
      duration: z
        .string()
        .meta({ description: 'The duration of the video in seconds.', examples: ['123'] })
        .exactOptional(),
      file_size: z
        .string()
        .meta({ description: 'The file size of the video in MB.', examples: ['1'] })
        .exactOptional(),
      ttl: z
        .int()
        .min(30)
        .max(259200)
        .meta({
          description:
            'Set the time-to-live of message to be delivered in seconds. i.e. if the message is not delivered in 600 seconds then delete the message.',
          examples: [600],
        })
        .exactOptional(),
      type: z
        .string()
        .meta({
          description:
            'Viber-specific type definition. To use "template", please contact your Vonage Account Manager to setup your templates. To find out more please visit the [product page](https://www.vonage.com/communications-apis/messages/)',
        })
        .exactOptional(),
    })
    .exactOptional(),
})

export type ChannelOptionsViberVideo = z.infer<typeof ChannelOptionsViberVideoSchema>

export const ChannelOptionsViberWithButtonSchema = z.object({
  channel: z
    .literal('viber_service')
    .meta({
      description: 'The channel to send to. You must provide `viber_service` in this field',
      examples: ['viber_service'],
    })
    .exactOptional(),
  from: FromIdSchema.exactOptional(),
  to: ToNumberSchema.exactOptional(),
  viber_service: z
    .object({
      action: z
        .object({
          text: z
            .string()
            .max(30)
            .meta({
              description: 'Text which is rendered on the action button.',
              examples: ['Find out more'],
            })
            .exactOptional(),
          url: z
            .string()
            .meta({
              description: 'A URL which is requested when the action button is clicked.',
              examples: ['https://example.com/page1.html'],
            })
            .exactOptional(),
        })
        .meta({ description: 'Node for Viber action buttons.' })
        .exactOptional(),
      category: z
        .enum(['transaction', 'promotion'])
        .meta({
          description:
            'The use of different category tags enables the business to send messages for different use cases. For Viber Business Messages the first message sent from a business to a user must be personal, informative & a targeted message - not promotional. By default Vonage sends the `transaction` category to Viber Business Messages.',
        })
        .exactOptional(),
      ttl: z
        .int()
        .min(30)
        .max(259200)
        .meta({
          description:
            'Set the time-to-live of message to be delivered in seconds. i.e. if the message is not delivered in 600 seconds then delete the message.',
          examples: [600],
        })
        .exactOptional(),
      type: z
        .string()
        .meta({
          description:
            'Viber-specific type definition. To use "template", please contact your Vonage Account Manager to setup your templates. To find out more please visit the [product page](https://www.vonage.com/communications-apis/messages/)',
        })
        .exactOptional(),
    })
    .exactOptional(),
})

export type ChannelOptionsViberWithButton = z.infer<typeof ChannelOptionsViberWithButtonSchema>

export const ChannelOptionsWhatsappSchema = z.object({
  channel: z
    .literal('whatsapp')
    .meta({
      description: 'The channel to send to. You must provide `whatsapp` in this field',
      examples: ['whatsapp'],
    })
    .exactOptional(),
  from: FromNumberSchema.exactOptional(),
  to: ToNumberSchema.exactOptional(),
})

export type ChannelOptionsWhatsapp = z.infer<typeof ChannelOptionsWhatsappSchema>

export const InboundMessageMMSSchema = z.object({
  channel: z
    .literal('mms')
    .meta({ description: 'The channel the message came in on', examples: ['mms'] }),
  from: FromNumberSchema,
  message_uuid: MessageUuidSchema,
  timestamp: TimestampSchema,
  to: ToNumberSchema,
})

export type InboundMessageMMS = z.infer<typeof InboundMessageMMSSchema>

export const InboundMessageSMSSchema = z.object({
  channel: z
    .literal('sms')
    .meta({ description: 'The channel the message came in on', examples: ['sms'] }),
  from: FromNumberSchema,
  message_uuid: MessageUuidSchema,
  sms: z
    .object({
      keyword: z
        .string()
        .meta({
          description: 'The first word of the message sent to uppercase.',
          examples: ['HELLO'],
        })
        .exactOptional(),
      num_messages: z
        .string()
        .meta({
          description:
            'The number of inbound SMS messages concatenated together to comprise this message. SMS messages are 160 characters, if an inbound message exceeds that size they are concatenated together to forma single message. This number indicates how many messages formed this webhook.',
          examples: ['2'],
        })
        .exactOptional(),
    })
    .meta({ description: 'Channel specific metadata for SMS' })
    .exactOptional(),
  text: z
    .string()
    .meta({
      description: 'The UTF-8 encoded text of the inbound message.\n',
      examples: ['Hello From Vonage!'],
    }),
  timestamp: TimestampSchema,
  to: ToNumberSchema,
  usage: UsageSchema.exactOptional(),
})

export type InboundMessageSMS = z.infer<typeof InboundMessageSMSSchema>

export const InboundWhatsAppMessageCommonSchema = z.object({
  channel: z
    .literal('whatsapp')
    .meta({ description: 'The channel that the message came in on', examples: ['whatsapp'] }),
  context: ContextSchema.exactOptional(),
  from: FromNumberSchema,
  message_uuid: MessageUuidSchema,
  profile: ProfileSchema.exactOptional(),
  provider_message: z
    .string()
    .meta({
      description:
        'A message from the channel provider, which may contain a description, error codes or other information',
    })
    .exactOptional(),
  timestamp: TimestampSchema,
  to: ToNumberSchema,
})

export type InboundWhatsAppMessageCommon = z.infer<typeof InboundWhatsAppMessageCommonSchema>

export const MessageStatusBaseSchema = z
  .looseObject({
    client_ref: z
      .string()
      .meta({
        description:
          'Client reference of up to 100 characters. The reference will be present in every message status.',
      })
      .exactOptional(),
    error: z
      .object({
        detail: z
          .string()
          .meta({
            description:
              'Text describing the error. See [our errors list](https://developer.nexmo.com/api-errors/messages-olympus) for a list of possible errors',
            examples: [
              'Throttled - You have exceeded the submission capacity allowed on this account. Please wait and retry',
            ],
          })
          .exactOptional(),
        instance: z
          .string()
          .meta({
            description: "The record id of this error's occurrence.",
            examples: ['bf0ca0bf927b3b52e3cb03217e1a1ddf'],
          })
          .exactOptional(),
        title: z
          .string()
          .meta({
            description:
              'The error code encountered when sending the message. See [our errors list](https://developer.nexmo.com/api-errors/messages-olympus) for a list of possible errors',
            examples: [1000],
          })
          .exactOptional(),
        type: z
          .url()
          .meta({
            description: 'The type of error encountered, follow URL for more details',
            examples: ['https://developer.nexmo.com/api-errors/messages-olympus#1000'],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'If the message encountered a problem a descriptive error will be supplied in this object.',
      })
      .exactOptional(),
    from: FromNumberSchema,
    message_uuid: MessageUuidSchema,
    status: z
      .enum(['submitted', 'delivered', 'rejected', 'undeliverable'])
      .meta({ description: 'The status of the message.', examples: ['submitted'] }),
    timestamp: z
      .string()
      .meta({
        description: 'The datetime of when the event occurred, in `ISO 8601` format.',
        examples: ['2020-01-01T14:00:00.000Z'],
      }),
    to: ToNumberSchema,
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
  .refine((val) => ['channel'].every((key) => key in val))

export type MessageStatusBase = z.infer<typeof MessageStatusBaseSchema>

export const MessageStatusMMSSchema = z.intersection(
  MessageStatusBaseSchema,
  z
    .object({
      channel: z
        .literal('mms')
        .meta({ description: 'The channel sending to.', examples: ['mms'] })
        .exactOptional(),
    })
    .meta({ description: 'MMS' }),
)

export type MessageStatusMMS = z.infer<typeof MessageStatusMMSSchema>

export const MessageStatusMessengerSchema = z.intersection(
  MessageStatusBaseSchema,
  z
    .object({
      channel: z
        .literal('messenger')
        .meta({ description: 'The channel sending to.', examples: ['messenger'] })
        .exactOptional(),
      from: FromIdSchema.exactOptional(),
      status: z
        .enum(['submitted', 'delivered', 'rejected', 'undeliverable', 'read'])
        .meta({ examples: ['read'] })
        .exactOptional(),
      to: ToIdSchema.exactOptional(),
    })
    .meta({ description: 'Messenger' }),
)

export type MessageStatusMessenger = z.infer<typeof MessageStatusMessengerSchema>

export const MessageStatusSMSSchema = z.intersection(
  MessageStatusBaseSchema,
  z
    .object({
      channel: z
        .literal('sms')
        .meta({ description: 'The channel sending to.', examples: ['sms'] })
        .exactOptional(),
    })
    .meta({ description: 'SMS' }),
)

export type MessageStatusSMS = z.infer<typeof MessageStatusSMSSchema>

export const MessageStatusViberSchema = z.intersection(
  MessageStatusBaseSchema,
  z
    .object({
      channel: z
        .literal('viber_service')
        .meta({ description: 'The channel sending to.', examples: ['viber_service'] })
        .exactOptional(),
      status: z
        .enum(['submitted', 'delivered', 'rejected', 'undeliverable', 'read'])
        .meta({ examples: ['read'] })
        .exactOptional(),
    })
    .meta({ description: 'Viber' }),
)

export type MessageStatusViber = z.infer<typeof MessageStatusViberSchema>

export const MessageStatusWhatsAppSchema = z.intersection(
  MessageStatusBaseSchema,
  z
    .object({
      channel: z
        .literal('whatsapp')
        .meta({ description: 'The channel sending to.', examples: ['whatsapp'] })
        .exactOptional(),
      status: z
        .enum(['submitted', 'delivered', 'rejected', 'undeliverable', 'read'])
        .meta({ examples: ['read'] })
        .exactOptional(),
      usage: z
        .object({
          currency: z
            .literal('EUR')
            .meta({ description: 'The charge currency in ISO 4217 format.', examples: ['EUR'] })
            .exactOptional(),
          price: z
            .string()
            .meta({
              description:
                'The charge amount as a stringified number. For WhatsApp this is the default Vonage charge per conversation.',
              examples: ['0.0333'],
            })
            .exactOptional(),
        })
        .exactOptional(),
      whatsapp: z
        .object({
          conversation: z
            .object({
              id: z
                .string()
                .meta({ description: 'The id of the conversation.', examples: ['1234567890'] })
                .exactOptional(),
              origin: z
                .object({
                  type: z
                    .string()
                    .meta({ description: 'The conversation type.', examples: ['user_initiated'] })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'An object contining data related to the origin of the conversation.',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'An object contining data for the conversation to which the message relates.',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'An object contining meta-data related to the WhatsApp message that triggered this callback. Only present for callbacks with a `status` of `delivered`.',
        })
        .exactOptional(),
    })
    .meta({ description: 'WhatsApp' }),
)

export type MessageStatusWhatsApp = z.infer<typeof MessageStatusWhatsAppSchema>

export const VCardSchema = z.intersection(
  BaseMessageTypeSchema,
  z.object({
    message_type: z
      .literal('vcard')
      .meta({
        description: 'The type of message to send. You must provide `vcard` in this field',
        examples: ['vcard'],
      })
      .exactOptional(),
    vcard: z.object({
      url: z
        .url()
        .meta({
          description:
            'The publicly accessible URL of the vCard attachment. Supported types are .vcf only',
          examples: ['https://example.com/conatact.vcf'],
        }),
    }),
  }),
)

export type VCard = z.infer<typeof VCardSchema>

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }
export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const postHandler = defineHandler({
  json: z.xor([
    z.xor([
      z.intersection(
        z.intersection(
          TextSchema,
          z.object({
            text: z
              .any()
              .meta({
                description:
                  'The text of message to send; limited to 1000 characters. The Messages API automatically detects unicode characters when sending SMS and sends the message as a unicode SMS. For more information on how concatenation and encoding please visit: [developer.nexmo.com/messaging/sms/guides/concatenation-and-encoding](https://developer.nexmo.com/messaging/sms/guides/concatenation-and-encoding).\n',
              })
              .exactOptional(),
          }),
        ),
        ChannelOptionsSmsSchema,
      ),
    ]),
    z.xor([
      z.intersection(
        z.intersection(
          ImageSchema,
          z.object({
            image: z
              .object({
                caption: z
                  .string()
                  .min(1)
                  .max(2000)
                  .meta({
                    description: 'Additional text to accompany the image.',
                    examples: ['Additional text to accompany the image.'],
                  })
                  .exactOptional(),
                url: z
                  .string()
                  .meta({
                    description:
                      'The URL of the image attachment.\n\nSupports `.jpg`, `.jpeg`, `.png` and `.gif`.\n',
                    examples: ['https://example.com/image.jpg'],
                  }),
              })
              .exactOptional(),
          }),
        ),
        ChannelOptionsMmsSchema,
      ),
      z.intersection(
        z.intersection(
          VCardSchema,
          z.object({
            vcard: z
              .object({
                url: z
                  .string()
                  .meta({
                    description: 'The URL of the vCard attachment.\n\nSupports `.vcf` only.\n',
                    examples: ['https://example.com/contact.vcf'],
                  }),
              })
              .exactOptional(),
          }),
        ),
        ChannelOptionsMmsSchema,
      ),
      z.intersection(
        z.intersection(
          AudioSchema,
          z.object({
            audio: z
              .object({
                caption: z
                  .string()
                  .min(1)
                  .max(2000)
                  .meta({
                    description: 'Additional text to accompany the audio file.',
                    examples: ['Additional text to accompany the audio file.'],
                  })
                  .exactOptional(),
                url: z
                  .string()
                  .meta({
                    description: 'The URL of the audio attachment.\n',
                    examples: ['https://example.com/audio.mp3'],
                  }),
              })
              .exactOptional(),
            message_type: z
              .literal('audio')
              .meta({
                description:
                  'The type of message to send. You must provide `audio` in this field.\n\nFor best device and network support .mp3 is recommended. Not supported for US short codes.\n',
                examples: ['audio'],
              })
              .exactOptional(),
          }),
        ),
        ChannelOptionsMmsSchema,
      ),
      z.intersection(
        z.intersection(
          VideoSchema,
          z.object({
            message_type: z
              .literal('video')
              .meta({
                description:
                  'The type of message to send. You must provide `video` in this field.\n\nFor best device and network support .mp4 is recommended. Not supported for US short codes.\n',
                examples: ['video'],
              })
              .exactOptional(),
            video: z
              .object({
                caption: z
                  .string()
                  .min(1)
                  .max(2000)
                  .meta({
                    description: 'Additional text to accompany the video file.',
                    examples: ['Additional text to accompany the video file.'],
                  })
                  .exactOptional(),
                url: z
                  .string()
                  .meta({
                    description: 'The URL of the video attachment.\n',
                    examples: ['https://example.com/video.mp4'],
                  }),
              })
              .exactOptional(),
          }),
        ),
        ChannelOptionsMmsSchema,
      ),
    ]),
    z.xor([
      z.intersection(
        z.intersection(
          TextSchema,
          z.object({
            text: z
              .any()
              .meta({
                description:
                  'The text of message to send; limited to 4096 characters, including unicode.\n',
              })
              .exactOptional(),
          }),
        ),
        ChannelOptionsWhatsappSchema,
      ),
      z.intersection(
        z.intersection(
          LocationSchema,
          z.object({
            text: z
              .any()
              .meta({ description: 'The location to be sent in the message.\n' })
              .exactOptional(),
          }),
        ),
        ChannelOptionsWhatsappSchema,
      ),
      z.intersection(
        z.intersection(
          ImageSchema,
          z.object({
            image: z
              .object({
                caption: z
                  .string()
                  .min(1)
                  .max(3000)
                  .meta({
                    description: 'Additional text to accompany the image.',
                    examples: ['Additional text to accompany the image.'],
                  })
                  .exactOptional(),
                url: z
                  .string()
                  .meta({
                    description:
                      'The URL of the image attachment.\n\nSupports `.jpg`, `.jpeg`, and `.png`.\n',
                    examples: ['https://example.com/image.jpg'],
                  }),
              })
              .exactOptional(),
          }),
        ),
        ChannelOptionsWhatsappSchema,
      ),
      z.intersection(
        z.intersection(
          AudioSchema,
          z.object({
            audio: z
              .object({
                url: z
                  .any()
                  .meta({
                    description:
                      'The URL of the audio attachment.\n\nSupports `.aac`, `.m4a`, `.amr`, `.mp3` and `.opus`.\n',
                  }),
              })
              .exactOptional(),
          }),
        ),
        ChannelOptionsWhatsappSchema,
      ),
      z.intersection(
        z.intersection(
          VideoSchema,
          z.object({
            video: z
              .object({
                caption: z
                  .string()
                  .meta({
                    description: 'Additional text to accompany the file.',
                    examples: ['Additional text.'],
                  })
                  .exactOptional(),
                url: z
                  .any()
                  .meta({
                    description:
                      'The URL of the video attachment.\n\nSupports `.mp4` and `.3gpp`. Note, only `H.264` video codec and `AAC` audio codec is supported.\n',
                  }),
              })
              .exactOptional(),
          }),
        ),
        ChannelOptionsWhatsappSchema,
      ),
      z.intersection(
        z.intersection(
          FileSchema,
          z.object({
            file: z
              .object({
                caption: z
                  .string()
                  .meta({
                    description: 'Additional text to accompany the file.',
                    examples: ['Additional text.'],
                  })
                  .exactOptional(),
                url: z
                  .any()
                  .meta({
                    description:
                      'The URL of the file attachment.\n\nSupports supports a wide range of attachments including `.zip`, `.csv` and `.pdf`.\n',
                  }),
              })
              .exactOptional(),
          }),
        ),
        ChannelOptionsWhatsappSchema,
      ),
      z.intersection(
        z.intersection(z.intersection(z.any(), TemplateSchema), ChannelOptionsWhatsappSchema),
        z.object({
          whatsapp: z
            .object({
              locale: z
                .string()
                .meta({
                  description:
                    'The [BCP 47](https://en.wikipedia.org/wiki/IETF_language_tag) language of the template. See [the WhatsApp documentation](https://developers.facebook.com/docs/whatsapp/api/messages/message-templates#supported-languages-) for supported languages.',
                  examples: ['en_US'],
                }),
              policy: z
                .literal('deterministic')
                .meta({
                  description:
                    'Policy for resolving what language template to use. As of right now the only valid choice is `deterministic`.',
                  examples: ['deterministic'],
                })
                .exactOptional(),
            })
            .exactOptional(),
        }),
      ),
      z.intersection(z.intersection(z.any(), CustomSchema), ChannelOptionsWhatsappSchema),
    ]),
    z.xor([
      z.intersection(
        z.intersection(
          TextSchema,
          z.object({
            text: z
              .any()
              .meta({
                description:
                  'The text of message to send; limited to 640 characters, including unicode.\n',
              })
              .exactOptional(),
          }),
        ),
        ChannelOptionsMessengerSchema,
      ),
      z.intersection(
        z.intersection(
          ImageSchema,
          z.object({
            image: z
              .object({
                url: z
                  .string()
                  .meta({
                    description:
                      'The URL of the image attachment.\n\nSupports `.jpg`, `.jpeg`, `.png` and `.gif`.\n',
                    examples: ['https://example.com/image.jpg'],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
          }),
        ),
        ChannelOptionsMessengerSchema,
      ),
      z.intersection(
        z.intersection(
          AudioSchema,
          z.object({
            audio: z
              .object({
                url: z
                  .any()
                  .meta({
                    description: 'The URL of the audio attachment.\n\nOnly supports `.mp3` files\n',
                  })
                  .exactOptional(),
              })
              .exactOptional(),
          }),
        ),
        ChannelOptionsMessengerSchema,
      ),
      z.intersection(
        z.intersection(
          VideoSchema,
          z.object({
            video: z
              .object({
                url: z
                  .any()
                  .meta({
                    description:
                      'The URL of the video attachment.\n\nSupports `.mp4` files. Note, only `H.264` video codec and `AAC` audio codec is supported.\n',
                  })
                  .exactOptional(),
              })
              .exactOptional(),
          }),
        ),
        ChannelOptionsMessengerSchema,
      ),
      z.intersection(
        z.intersection(
          FileSchema,
          z.object({
            file: z
              .object({
                url: z
                  .any()
                  .meta({
                    description:
                      'The URL of the file attachment.\n\nSupports a wide range of attachments including `.zip`, `.csv` and `.pdf`.\n',
                  })
                  .exactOptional(),
              })
              .exactOptional(),
          }),
        ),
        ChannelOptionsMessengerSchema,
      ),
    ]),
    z.xor([
      z.intersection(
        z.intersection(
          TextSchema,
          z.object({
            text: z
              .any()
              .meta({
                description:
                  'The text of message to send; limited to 1000 characters, including unicode.\n',
              })
              .exactOptional(),
          }),
        ),
        ChannelOptionsViberWithButtonSchema,
      ),
      z.intersection(
        z.intersection(
          ImageSchema,
          z.object({
            image: z
              .object({
                caption: z
                  .string()
                  .meta({
                    description:
                      'A caption to accompany the image. Required if the message includes an action button.',
                    examples: ['Check out this new promotion'],
                  })
                  .exactOptional(),
                url: z
                  .string()
                  .meta({
                    description:
                      'The URL of the image attachment.\n\nSupports `.jpg`, `.jpeg`, and `.png`.\n',
                    examples: ['https://example.com/image.jpg'],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
          }),
        ),
        ChannelOptionsViberWithButtonSchema,
      ),
      z.intersection(
        z.intersection(
          VideoSchema,
          z.object({
            video: z
              .looseObject({
                caption: z
                  .string()
                  .meta({
                    description: 'Text caption to accompany message.',
                    examples: ['Check out this new video'],
                  })
                  .exactOptional(),
                thumb_url: z
                  .string()
                  .max(1000)
                  .meta({
                    description: 'URL to an image file for a thumbnail preview of the video.',
                    examples: ['https://example.com/file1.jpg'],
                  }),
                url: z
                  .string()
                  .meta({
                    description: 'The URL of the video attachment.',
                    examples: ['https://example.com/image.jpg'],
                  }),
              })
              .refine((val) => ['duration', 'file_size'].every((key) => key in val))
              .exactOptional(),
          }),
        ),
        ChannelOptionsViberVideoSchema,
      ),
      z.intersection(
        z.intersection(
          FileSchema,
          z.object({
            file: z
              .object({
                name: z
                  .string()
                  .max(25)
                  .meta({
                    description: 'The name and extension of the file.',
                    examples: ['example.pdf'],
                  })
                  .exactOptional(),
                url: z
                  .string()
                  .meta({
                    description:
                      'The URL for the file attachment *or* the path for the location of the file attachement. If `name` is included, can just be the path. If  `name` is not included, must include the filename and extension.',
                    examples: ['https://example.com/files/'],
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'An object containing details of the file to be sent. Note: allowed file types are `.doc,` `.docx`, `.rtf`, `.dot`, `.dotx`, `.odt`, `.odf`, `.fodt`, `.txt`, `.info`, `.pdf`, `.xps`, `.pdax`, `.eps`, `.xls`, `.xlsx`, `.ods`, `.fods`, `.csv`, `.xlsm`, `.xltx`. Maximum file size is 200MB',
              })
              .exactOptional(),
          }),
        ),
        ChannelOptionsViberSchema,
      ),
    ]),
  ]),
  response: z.xor([
    z.object({ message_uuid: MessageUuidSchema.exactOptional() }).meta({ description: 'SMS' }),
    z.object({ message_uuid: MessageUuidSchema.exactOptional() }).meta({ description: 'MMS' }),
    z.object({ message_uuid: MessageUuidSchema.exactOptional() }).meta({ description: 'WhatsApp' }),
    z
      .object({ message_uuid: MessageUuidSchema.exactOptional() })
      .meta({ description: 'Messenger' }),
    z.object({ message_uuid: MessageUuidSchema.exactOptional() }).meta({ description: 'Viber' }),
  ]),
})

import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const DeliveryReceiptSchema = z.object({
  'api-key': z
    .string()
    .meta({
      description:
        'The API key that sent the SMS. This is useful when multiple accounts are sending webhooks to the same endpoint.',
      examples: ['abcd1234'],
    })
    .exactOptional(),
  'client-ref': z
    .string()
    .meta({
      description:
        'If the `client-ref` is set when the SMS is sent, it will be included in the delivery receipt',
      examples: ['my-personal-reference'],
    })
    .exactOptional(),
  'err-code': z
    .string()
    .meta({
      description:
        'The status of the request. Will be a non `0` value if there has been an error, or if the status is unknown. See the [Delivery Receipt documentation](/messaging/sms/guides/delivery-receipts#dlr-error-codes) for more details',
      examples: ['0'],
    })
    .exactOptional(),
  'message-timestamp': z
    .string()
    .meta({
      description:
        'The time when Vonage started to push this Delivery Receipt to your webhook endpoint.',
      examples: ['2020-01-01 12:00:00'],
    })
    .exactOptional(),
  messageId: z
    .string()
    .meta({ description: 'The Vonage ID for this message.', examples: ['0A0000001234567B'] })
    .exactOptional(),
  msisdn: z
    .string()
    .meta({
      description: 'The number the message was sent to. Numbers are specified in E.164 format.',
      examples: ['447700900000'],
    })
    .exactOptional(),
  'network-code': z
    .string()
    .meta({
      description:
        'The Mobile Country Code Mobile Network Code (MCCMNC) of the carrier this phone number is registered with.',
      examples: ['12345'],
    })
    .exactOptional(),
  nonce: z
    .string()
    .meta({
      description:
        'A random string to be used when calculating the signature. _Only included if you have signatures enabled_',
      examples: ['ec11dd3e-1e7f-4db5-9467-82b02cd223b9'],
    })
    .exactOptional(),
  price: z
    .string()
    .meta({ description: 'The cost of the message', examples: ['0.03330000'] })
    .exactOptional(),
  scts: z
    .string()
    .meta({
      description:
        'When the DLR was received from the carrier in the following format `YYMMDDHHMM`. For example, `2001011400` is at `2020-01-01 14:00`',
      examples: ['2001011400'],
    })
    .exactOptional(),
  sig: z
    .string()
    .meta({
      description:
        'The signature to enable verification of the source of this webhook. Please see the [developer documentation for validating signatures](/concepts/guides/signing-messages) for more information, or use one of our published SDKs. _Only included if you have signatures enabled_',
      examples: ['1A20E4E2069B609FDA6CECA9DE18D5CAFE99720DDB628BD6BE8B19942A336E1C'],
    })
    .exactOptional(),
  status: z
    .string()
    .meta({
      description: 'A code that explains where the message is in the delivery process.',
      examples: ['delivered'],
    })
    .exactOptional(),
  timestamp: z
    .string()
    .meta({
      description:
        'A timestamp in Unix (seconds since the epoch) format. _Only included if you have signatures enabled_',
      examples: ['1582650446'],
    })
    .exactOptional(),
  to: z
    .string()
    .meta({ description: 'The SenderID you set in `from` in your request.', examples: ['AcmeInc'] })
    .exactOptional(),
})

export type DeliveryReceipt = z.infer<typeof DeliveryReceiptSchema>

export const ErrorMessageSchema = z.object({
  'error-text': z
    .string()
    .meta({ description: 'The description of the error', examples: ['Missing to param'] })
    .exactOptional(),
  status: z
    .string()
    .meta({ description: 'The error status of the message', examples: ['2'] })
    .exactOptional(),
})

export type ErrorMessage = z.infer<typeof ErrorMessageSchema>

export const ErrorSchema = z
  .object({
    'message-count': z
      .string()
      .meta({ description: 'The amount of messages in the request', examples: ['1'] })
      .exactOptional(),
    messages: z.array(ErrorMessageSchema).exactOptional(),
  })
  .meta({ description: 'Error' })

export type Error = z.infer<typeof ErrorSchema>

export const ErrorXmlSchema = z
  .object({ messages: z.array(ErrorMessageSchema).exactOptional() })
  .meta({ description: 'Error' })

export type ErrorXml = z.infer<typeof ErrorXmlSchema>

export const InboundMessageSchema = z.object({
  'api-key': z
    .string()
    .meta({ description: 'The Vonage API Key of the receiving account.', examples: ['abcd1234'] }),
  concat: z
    .string()
    .meta({
      description:
        'True - if this is a concatenated message. This field does not exist if it is a single message',
      examples: ['true'],
    })
    .exactOptional(),
  'concat-part': z
    .string()
    .meta({
      description: 'The number of this part in the message. Counting starts at 1.',
      examples: ['2'],
    })
    .exactOptional(),
  'concat-ref': z
    .string()
    .meta({
      description: 'The transaction reference. All parts of this message share this value.',
      examples: ['1'],
    })
    .exactOptional(),
  'concat-total': z
    .string()
    .meta({ description: 'The number of parts in this concatenated message.', examples: ['3'] })
    .exactOptional(),
  data: z
    .file()
    .meta({ description: 'The content of this message, if type is binary.' })
    .exactOptional(),
  keyword: z
    .string()
    .meta({
      description: 'The first word in the message body. Converted to upper case.',
      examples: ['HELLO'],
    }),
  'message-timestamp': z
    .string()
    .meta({
      description:
        'The time when Vonage started to push this Delivery Receipt to your webhook endpoint.',
      examples: ['2020-01-01 12:00:00'],
    }),
  messageId: z
    .string()
    .meta({ description: 'The ID of the message', examples: ['0A0000000123ABCD1'] }),
  msisdn: z
    .string()
    .meta({
      description:
        'The phone number that this inbound message was sent from. Numbers are specified in E.164 format.',
      examples: ['447700900001'],
    }),
  nonce: z
    .string()
    .meta({
      description:
        'A random string that forms part of the signed set of parameters, it adds an extra element of unpredictability into the signature for the request. You use the nonce and timestamp parameters with your shared secret to calculate and validate the signature for inbound messages.',
      examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
    })
    .exactOptional(),
  text: z
    .string()
    .meta({ description: 'The message body for this inbound message.', examples: ['Hello world'] }),
  timestamp: z
    .string()
    .meta({
      description: 'A unix timestamp representation of message-timestamp.',
      examples: ['1578787200'],
    })
    .exactOptional(),
  to: z
    .string()
    .meta({
      description:
        'The phone number the message was sent to. **This is your virtual number**. Numbers are specified in E.164 format.',
      examples: ['447700900000'],
    }),
  type: z
    .string()
    .meta({
      description:
        'Possible values are:\n\n  - `text` - standard text.\n  - `unicode` - URLencoded   unicode  . This is valid for standard GSM, Arabic, Chinese, double-encoded characters and so on.\n  - `binary` - a binary message.\n',
      examples: ['text'],
    }),
  udh: z
    .string()
    .meta({ description: 'The hex encoded User Data Header, if type is binary' })
    .exactOptional(),
})

export type InboundMessage = z.infer<typeof InboundMessageSchema>

export const MessageSchema = z.object({
  'account-ref': z
    .string()
    .meta({
      description:
        '**Advanced**: An optional string used to identify separate accounts using the SMS endpoint for billing purposes. To use this feature, please email [support@nexmo.com](mailto:support@nexmo.com)',
      examples: ['customer1234'],
    })
    .exactOptional(),
  'client-ref': z
    .string()
    .meta({
      description:
        'If a `client-ref` was included when sending the SMS, this field will be included and hold the value that was sent.',
      examples: ['my-personal-reference'],
    })
    .exactOptional(),
  'message-id': z
    .string()
    .meta({ description: 'The ID of the message', examples: ['0A0000000123ABCD1'] })
    .exactOptional(),
  'message-price': z
    .string()
    .meta({ description: 'The estimated cost of the message', examples: ['0.03330000'] })
    .exactOptional(),
  network: z
    .string()
    .meta({ description: 'The estimated ID of the network of the recipient', examples: ['12345'] })
    .exactOptional(),
  'remaining-balance': z
    .string()
    .meta({ description: 'Your estimated remaining balance', examples: ['3.14159265'] })
    .exactOptional(),
  status: z
    .string()
    .meta({
      description:
        'The status of the message. See [Troubleshooting Failed SMS](/messaging/sms/guides/troubleshooting-sms).',
      examples: ['0'],
    })
    .exactOptional(),
  to: z
    .string()
    .meta({
      description: 'The number the message was sent to. Numbers are specified in E.164 format.',
      examples: ['447700900000'],
    })
    .exactOptional(),
})

export type Message = z.infer<typeof MessageSchema>

export const NewMessageSchema = z.object({
  'account-ref': z
    .string()
    .meta({
      description:
        '**Advanced**: An optional string used to identify separate accounts using the SMS endpoint for billing purposes. To use this feature, please email [support@nexmo.com](mailto:support@nexmo.com)',
      examples: ['customer1234'],
    })
    .exactOptional(),
  api_key: z
    .string()
    .length(8)
    .meta({ description: 'Your API key', examples: ['abcd1234'] }),
  api_secret: z
    .string()
    .min(6)
    .max(32)
    .meta({
      description: 'Your API secret. Required unless `sig` is provided',
      examples: ['abcdef0123456789'],
    })
    .exactOptional(),
  body: z
    .string()
    .meta({
      description:
        '**Advanced**: Hex encoded binary data. Depends on `type` parameter having the value `binary`.',
      examples: ['0011223344556677'],
    })
    .exactOptional(),
  callback: z
    .string()
    .meta({
      description:
        '**Advanced**: The webhook endpoint the delivery receipt for this sms is sent to. This parameter overrides the webhook endpoint you set in Dashboard. Max 100 characters.',
      examples: ['https://example.com/sms-dlr'],
    })
    .exactOptional(),
  'client-ref': z
    .string()
    .meta({
      description:
        '**Advanced**: You can optionally include your own reference of up to 100 characters.',
      examples: ['my-personal-reference'],
    })
    .exactOptional(),
  'content-id': z
    .string()
    .meta({
      description:
        '**Advanced**: A string parameter that satisfies regulatory requirements when sending an SMS to specific countries. For more information please refer to the [Country-Specific Outbound SMS Features](https://help.nexmo.com/hc/en-us/articles/115011781468)',
      examples: ['1107457532145798767'],
    })
    .exactOptional(),
  'entity-id': z
    .string()
    .meta({
      description:
        '**Advanced**: A string parameter that satisfies regulatory requirements when sending an SMS to specific countries. For more information please refer to the [Country-Specific Outbound SMS Features](https://help.nexmo.com/hc/en-us/articles/115011781468)',
      examples: ['1101456324675322134'],
    })
    .exactOptional(),
  from: z
    .string()
    .meta({
      description:
        "The name or number the message should be sent from. Alphanumeric senderID's are not supported in all countries, see [Global Messaging](/messaging/sms/guides/global-messaging#country-specific-features) for more details. If alphanumeric, spaces will be ignored. Numbers are specified in E.164 format.",
      examples: ['AcmeInc'],
    }),
  'message-class': z
    .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)])
    .meta({ description: '**Advanced**: The Data Coding Scheme value of the message' })
    .exactOptional(),
  'protocol-id': z
    .int()
    .meta({
      description:
        '**Advanced**: The value of the [protocol identifier](https://en.wikipedia.org/wiki/GSM_03.40#Protocol_Identifier) to use. Ensure that the value is aligned with `udh`.',
      examples: [127],
    })
    .exactOptional(),
  sig: z
    .string()
    .min(16)
    .max(60)
    .meta({
      description:
        'The hash of the request parameters in alphabetical order, a timestamp and the signature secret. See [Signing Requests](/concepts/guides/signing-messages) for more details.',
    })
    .exactOptional(),
  'status-report-req': z
    .boolean()
    .default(true)
    .meta({
      description:
        '**Advanced**: Boolean indicating if you like to receive a [Delivery Receipt](/messaging/sms/building-blocks/receive-a-delivery-receipt).',
      examples: [false],
    })
    .exactOptional(),
  text: z
    .string()
    .meta({
      description:
        'The body of the message being sent. If your message contains characters that can be encoded according to the GSM Standard and Extended tables then you can set the `type` to `text`. If your message contains characters outside this range, then you will need to set the `type` to `unicode`.',
      examples: ['Hello World!'],
    })
    .exactOptional(),
  to: z
    .string()
    .regex(/\d{7,15}/)
    .min(7)
    .max(15)
    .meta({
      description:
        'The number that the message should be sent to. Numbers are specified in E.164 format.',
      examples: ['447700900000'],
    }),
  ttl: z
    .int()
    .min(20000)
    .max(604800000)
    .default(259200000)
    .meta({
      description:
        '**Advanced**: The duration in milliseconds the delivery of an SMS will be attempted.§§ By default Vonage attempts delivery for 72 hours, however the maximum effective value depends on the operator and is typically 24 - 48 hours. We recommend this value should be kept at its default or at least 30 minutes.',
      examples: [900000],
    })
    .exactOptional(),
  type: z
    .enum(['text', 'binary', 'unicode'])
    .default('text')
    .meta({ description: '**Advanced**: The format of the message body', examples: ['text'] })
    .exactOptional(),
  udh: z
    .string()
    .meta({
      description:
        '**Advanced**: Your custom Hex encoded [User Data Header](https://en.wikipedia.org/wiki/User_Data_Header). Depends on `type` parameter having the value `binary`.',
      examples: ['06050415811581'],
    })
    .exactOptional(),
})

export type NewMessage = z.infer<typeof NewMessageSchema>

export const SMSSchema = z
  .object({
    'message-count': z
      .string()
      .meta({ description: 'The amount of messages in the request', examples: ['1'] })
      .exactOptional(),
    messages: z.array(MessageSchema).exactOptional(),
  })
  .meta({ description: 'Message sent' })

export type SMS = z.infer<typeof SMSSchema>

export const SMSXmlSchema = z
  .object({
    messages: z
      .object({
        count: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ description: 'Message sent' })

export type SMSXml = z.infer<typeof SMSXmlSchema>

export const postFormatHandler = defineHandler({
  param: z.object({
    format: z
      .enum(['json', 'xml'])
      .default('json')
      .meta({ examples: ['json'] }),
  }),
  form: z.object({
    'account-ref': z
      .string()
      .meta({
        description:
          '**Advanced**: An optional string used to identify separate accounts using the SMS endpoint for billing purposes. To use this feature, please email [support@nexmo.com](mailto:support@nexmo.com)',
        examples: ['customer1234'],
      })
      .exactOptional(),
    api_key: z
      .string()
      .length(8)
      .meta({ description: 'Your API key', examples: ['abcd1234'] }),
    api_secret: z
      .string()
      .min(6)
      .max(32)
      .meta({
        description: 'Your API secret. Required unless `sig` is provided',
        examples: ['abcdef0123456789'],
      })
      .exactOptional(),
    body: z
      .string()
      .meta({
        description:
          '**Advanced**: Hex encoded binary data. Depends on `type` parameter having the value `binary`.',
        examples: ['0011223344556677'],
      })
      .exactOptional(),
    callback: z
      .string()
      .meta({
        description:
          '**Advanced**: The webhook endpoint the delivery receipt for this sms is sent to. This parameter overrides the webhook endpoint you set in Dashboard. Max 100 characters.',
        examples: ['https://example.com/sms-dlr'],
      })
      .exactOptional(),
    'client-ref': z
      .string()
      .meta({
        description:
          '**Advanced**: You can optionally include your own reference of up to 100 characters.',
        examples: ['my-personal-reference'],
      })
      .exactOptional(),
    'content-id': z
      .string()
      .meta({
        description:
          '**Advanced**: A string parameter that satisfies regulatory requirements when sending an SMS to specific countries. For more information please refer to the [Country-Specific Outbound SMS Features](https://help.nexmo.com/hc/en-us/articles/115011781468)',
        examples: ['1107457532145798767'],
      })
      .exactOptional(),
    'entity-id': z
      .string()
      .meta({
        description:
          '**Advanced**: A string parameter that satisfies regulatory requirements when sending an SMS to specific countries. For more information please refer to the [Country-Specific Outbound SMS Features](https://help.nexmo.com/hc/en-us/articles/115011781468)',
        examples: ['1101456324675322134'],
      })
      .exactOptional(),
    from: z
      .string()
      .meta({
        description:
          "The name or number the message should be sent from. Alphanumeric senderID's are not supported in all countries, see [Global Messaging](/messaging/sms/guides/global-messaging#country-specific-features) for more details. If alphanumeric, spaces will be ignored. Numbers are specified in E.164 format.",
        examples: ['AcmeInc'],
      }),
    'message-class': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)]),
      )
      .meta({ description: '**Advanced**: The Data Coding Scheme value of the message' })
      .exactOptional(),
    'protocol-id': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description:
          '**Advanced**: The value of the [protocol identifier](https://en.wikipedia.org/wiki/GSM_03.40#Protocol_Identifier) to use. Ensure that the value is aligned with `udh`.',
        examples: [127],
      })
      .exactOptional(),
    sig: z
      .string()
      .min(16)
      .max(60)
      .meta({
        description:
          'The hash of the request parameters in alphabetical order, a timestamp and the signature secret. See [Signing Requests](/concepts/guides/signing-messages) for more details.',
      })
      .exactOptional(),
    'status-report-req': z
      .stringbool()
      .default(true)
      .meta({
        description:
          '**Advanced**: Boolean indicating if you like to receive a [Delivery Receipt](/messaging/sms/building-blocks/receive-a-delivery-receipt).',
        examples: [false],
      })
      .exactOptional(),
    text: z
      .string()
      .meta({
        description:
          'The body of the message being sent. If your message contains characters that can be encoded according to the GSM Standard and Extended tables then you can set the `type` to `text`. If your message contains characters outside this range, then you will need to set the `type` to `unicode`.',
        examples: ['Hello World!'],
      })
      .exactOptional(),
    to: z
      .string()
      .regex(/\d{7,15}/)
      .min(7)
      .max(15)
      .meta({
        description:
          'The number that the message should be sent to. Numbers are specified in E.164 format.',
        examples: ['447700900000'],
      }),
    ttl: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(20000).max(604800000),
      )
      .default(259200000)
      .meta({
        description:
          '**Advanced**: The duration in milliseconds the delivery of an SMS will be attempted.§§ By default Vonage attempts delivery for 72 hours, however the maximum effective value depends on the operator and is typically 24 - 48 hours. We recommend this value should be kept at its default or at least 30 minutes.',
        examples: [900000],
      })
      .exactOptional(),
    type: z
      .enum(['text', 'binary', 'unicode'])
      .default('text')
      .meta({ description: '**Advanced**: The format of the message body', examples: ['text'] })
      .exactOptional(),
    udh: z
      .string()
      .meta({
        description:
          '**Advanced**: Your custom Hex encoded [User Data Header](https://en.wikipedia.org/wiki/User_Data_Header). Depends on `type` parameter having the value `binary`.',
        examples: ['06050415811581'],
      })
      .exactOptional(),
  }),
  response: z.xor([SMSSchema, ErrorSchema]),
})

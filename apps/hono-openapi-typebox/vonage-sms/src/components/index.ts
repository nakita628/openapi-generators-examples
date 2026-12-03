import { Type, type Static } from 'typebox'

export const DeliveryReceiptSchema = Type.Object(
  {
    'api-key': Type.Optional(
      Type.String({
        description:
          'The API key that sent the SMS. This is useful when multiple accounts are sending webhooks to the same endpoint.',
        examples: ['abcd1234'],
      }),
    ),
    'client-ref': Type.Optional(
      Type.String({
        description:
          'If the `client-ref` is set when the SMS is sent, it will be included in the delivery receipt',
        examples: ['my-personal-reference'],
      }),
    ),
    'err-code': Type.Optional(
      Type.String({
        description:
          'The status of the request. Will be a non `0` value if there has been an error, or if the status is unknown. See the [Delivery Receipt documentation](/messaging/sms/guides/delivery-receipts#dlr-error-codes) for more details',
        examples: ['0'],
      }),
    ),
    'message-timestamp': Type.Optional(
      Type.String({
        description:
          'The time when Vonage started to push this Delivery Receipt to your webhook endpoint.',
        examples: ['2020-01-01 12:00:00'],
      }),
    ),
    messageId: Type.Optional(
      Type.String({
        description: 'The Vonage ID for this message.',
        examples: ['0A0000001234567B'],
      }),
    ),
    msisdn: Type.Optional(
      Type.String({
        description: 'The number the message was sent to. Numbers are specified in E.164 format.',
        examples: ['447700900000'],
      }),
    ),
    'network-code': Type.Optional(
      Type.String({
        description:
          'The Mobile Country Code Mobile Network Code (MCCMNC) of the carrier this phone number is registered with.',
        examples: ['12345'],
      }),
    ),
    nonce: Type.Optional(
      Type.String({
        description:
          'A random string to be used when calculating the signature. _Only included if you have signatures enabled_',
        examples: ['ec11dd3e-1e7f-4db5-9467-82b02cd223b9'],
      }),
    ),
    price: Type.Optional(
      Type.String({ description: 'The cost of the message', examples: ['0.03330000'] }),
    ),
    scts: Type.Optional(
      Type.String({
        description:
          'When the DLR was received from the carrier in the following format `YYMMDDHHMM`. For example, `2001011400` is at `2020-01-01 14:00`',
        examples: ['2001011400'],
      }),
    ),
    sig: Type.Optional(
      Type.String({
        description:
          'The signature to enable verification of the source of this webhook. Please see the [developer documentation for validating signatures](/concepts/guides/signing-messages) for more information, or use one of our published SDKs. _Only included if you have signatures enabled_',
        examples: ['1A20E4E2069B609FDA6CECA9DE18D5CAFE99720DDB628BD6BE8B19942A336E1C'],
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'A code that explains where the message is in the delivery process.',
        examples: ['delivered'],
      }),
    ),
    timestamp: Type.Optional(
      Type.String({
        description:
          'A timestamp in Unix (seconds since the epoch) format. _Only included if you have signatures enabled_',
        examples: ['1582650446'],
      }),
    ),
    to: Type.Optional(
      Type.String({
        description: 'The SenderID you set in `from` in your request.',
        examples: ['AcmeInc'],
      }),
    ),
  },
  { ref: 'DeliveryReceipt' },
)

export type DeliveryReceipt = Static<typeof DeliveryReceiptSchema>

export const ErrorMessageSchema = Type.Object(
  {
    'error-text': Type.Optional(
      Type.String({ description: 'The description of the error', examples: ['Missing to param'] }),
    ),
    status: Type.Optional(
      Type.String({ description: 'The error status of the message', examples: ['2'] }),
    ),
  },
  { ref: 'ErrorMessage' },
)

export type ErrorMessage = Static<typeof ErrorMessageSchema>

export const ErrorSchema = Type.Object(
  {
    'message-count': Type.Optional(
      Type.String({ description: 'The amount of messages in the request', examples: ['1'] }),
    ),
    messages: Type.Optional(Type.Array(ErrorMessageSchema)),
  },
  { ref: 'Error', description: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const ErrorXmlSchema = Type.Object(
  { messages: Type.Optional(Type.Array(ErrorMessageSchema)) },
  { ref: 'ErrorXml', description: 'Error' },
)

export type ErrorXml = Static<typeof ErrorXmlSchema>

export const InboundMessageSchema = Type.Object(
  {
    'api-key': Type.String({
      description: 'The Vonage API Key of the receiving account.',
      examples: ['abcd1234'],
    }),
    concat: Type.Optional(
      Type.String({
        description:
          'True - if this is a concatenated message. This field does not exist if it is a single message',
        examples: ['true'],
      }),
    ),
    'concat-part': Type.Optional(
      Type.String({
        description: 'The number of this part in the message. Counting starts at 1.',
        examples: ['2'],
      }),
    ),
    'concat-ref': Type.Optional(
      Type.String({
        description: 'The transaction reference. All parts of this message share this value.',
        examples: ['1'],
      }),
    ),
    'concat-total': Type.Optional(
      Type.String({
        description: 'The number of parts in this concatenated message.',
        examples: ['3'],
      }),
    ),
    data: Type.Optional(
      Type.String({ description: 'The content of this message, if type is binary.' }),
    ),
    keyword: Type.String({
      description: 'The first word in the message body. Converted to upper case.',
      examples: ['HELLO'],
    }),
    'message-timestamp': Type.String({
      description:
        'The time when Vonage started to push this Delivery Receipt to your webhook endpoint.',
      examples: ['2020-01-01 12:00:00'],
    }),
    messageId: Type.String({
      description: 'The ID of the message',
      examples: ['0A0000000123ABCD1'],
    }),
    msisdn: Type.String({
      description:
        'The phone number that this inbound message was sent from. Numbers are specified in E.164 format.',
      examples: ['447700900001'],
    }),
    nonce: Type.Optional(
      Type.String({
        description:
          'A random string that forms part of the signed set of parameters, it adds an extra element of unpredictability into the signature for the request. You use the nonce and timestamp parameters with your shared secret to calculate and validate the signature for inbound messages.',
        examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
      }),
    ),
    text: Type.String({
      description: 'The message body for this inbound message.',
      examples: ['Hello world'],
    }),
    timestamp: Type.Optional(
      Type.String({
        description: 'A unix timestamp representation of message-timestamp.',
        examples: ['1578787200'],
      }),
    ),
    to: Type.String({
      description:
        'The phone number the message was sent to. **This is your virtual number**. Numbers are specified in E.164 format.',
      examples: ['447700900000'],
    }),
    type: Type.String({
      description:
        'Possible values are:\n\n  - `text` - standard text.\n  - `unicode` - URLencoded   unicode  . This is valid for standard GSM, Arabic, Chinese, double-encoded characters and so on.\n  - `binary` - a binary message.\n',
      examples: ['text'],
    }),
    udh: Type.Optional(
      Type.String({ description: 'The hex encoded User Data Header, if type is binary' }),
    ),
  },
  { ref: 'InboundMessage' },
)

export type InboundMessage = Static<typeof InboundMessageSchema>

export const MessageSchema = Type.Object(
  {
    'account-ref': Type.Optional(
      Type.String({
        description:
          '**Advanced**: An optional string used to identify separate accounts using the SMS endpoint for billing purposes. To use this feature, please email [support@nexmo.com](mailto:support@nexmo.com)',
        examples: ['customer1234'],
      }),
    ),
    'client-ref': Type.Optional(
      Type.String({
        description:
          'If a `client-ref` was included when sending the SMS, this field will be included and hold the value that was sent.',
        examples: ['my-personal-reference'],
      }),
    ),
    'message-id': Type.Optional(
      Type.String({ description: 'The ID of the message', examples: ['0A0000000123ABCD1'] }),
    ),
    'message-price': Type.Optional(
      Type.String({ description: 'The estimated cost of the message', examples: ['0.03330000'] }),
    ),
    network: Type.Optional(
      Type.String({
        description: 'The estimated ID of the network of the recipient',
        examples: ['12345'],
      }),
    ),
    'remaining-balance': Type.Optional(
      Type.String({ description: 'Your estimated remaining balance', examples: ['3.14159265'] }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'The status of the message. See [Troubleshooting Failed SMS](/messaging/sms/guides/troubleshooting-sms).',
        examples: ['0'],
      }),
    ),
    to: Type.Optional(
      Type.String({
        description: 'The number the message was sent to. Numbers are specified in E.164 format.',
        examples: ['447700900000'],
      }),
    ),
  },
  { ref: 'Message' },
)

export type Message = Static<typeof MessageSchema>

export const NewMessageSchema = Type.Object(
  {
    'account-ref': Type.Optional(
      Type.String({
        description:
          '**Advanced**: An optional string used to identify separate accounts using the SMS endpoint for billing purposes. To use this feature, please email [support@nexmo.com](mailto:support@nexmo.com)',
        examples: ['customer1234'],
      }),
    ),
    api_key: Type.String({
      minLength: 8,
      maxLength: 8,
      description: 'Your API key',
      examples: ['abcd1234'],
    }),
    api_secret: Type.Optional(
      Type.String({
        minLength: 6,
        maxLength: 32,
        description: 'Your API secret. Required unless `sig` is provided',
        examples: ['abcdef0123456789'],
      }),
    ),
    body: Type.Optional(
      Type.String({
        description:
          '**Advanced**: Hex encoded binary data. Depends on `type` parameter having the value `binary`.',
        examples: ['0011223344556677'],
      }),
    ),
    callback: Type.Optional(
      Type.String({
        description:
          '**Advanced**: The webhook endpoint the delivery receipt for this sms is sent to. This parameter overrides the webhook endpoint you set in Dashboard. Max 100 characters.',
        examples: ['https://example.com/sms-dlr'],
      }),
    ),
    'client-ref': Type.Optional(
      Type.String({
        description:
          '**Advanced**: You can optionally include your own reference of up to 100 characters.',
        examples: ['my-personal-reference'],
      }),
    ),
    'content-id': Type.Optional(
      Type.String({
        description:
          '**Advanced**: A string parameter that satisfies regulatory requirements when sending an SMS to specific countries. For more information please refer to the [Country-Specific Outbound SMS Features](https://help.nexmo.com/hc/en-us/articles/115011781468)',
        examples: ['1107457532145798767'],
      }),
    ),
    'entity-id': Type.Optional(
      Type.String({
        description:
          '**Advanced**: A string parameter that satisfies regulatory requirements when sending an SMS to specific countries. For more information please refer to the [Country-Specific Outbound SMS Features](https://help.nexmo.com/hc/en-us/articles/115011781468)',
        examples: ['1101456324675322134'],
      }),
    ),
    from: Type.String({
      description:
        "The name or number the message should be sent from. Alphanumeric senderID's are not supported in all countries, see [Global Messaging](/messaging/sms/guides/global-messaging#country-specific-features) for more details. If alphanumeric, spaces will be ignored. Numbers are specified in E.164 format.",
      examples: ['AcmeInc'],
    }),
    'message-class': Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
        description: '**Advanced**: The Data Coding Scheme value of the message',
      }),
    ),
    'protocol-id': Type.Optional(
      Type.Integer({
        description:
          '**Advanced**: The value of the [protocol identifier](https://en.wikipedia.org/wiki/GSM_03.40#Protocol_Identifier) to use. Ensure that the value is aligned with `udh`.',
        examples: [127],
      }),
    ),
    sig: Type.Optional(
      Type.String({
        minLength: 16,
        maxLength: 60,
        description:
          'The hash of the request parameters in alphabetical order, a timestamp and the signature secret. See [Signing Requests](/concepts/guides/signing-messages) for more details.',
      }),
    ),
    'status-report-req': Type.Optional(
      Type.Boolean({
        description:
          '**Advanced**: Boolean indicating if you like to receive a [Delivery Receipt](/messaging/sms/building-blocks/receive-a-delivery-receipt).',
        examples: [false],
        default: true,
      }),
    ),
    text: Type.Optional(
      Type.String({
        description:
          'The body of the message being sent. If your message contains characters that can be encoded according to the GSM Standard and Extended tables then you can set the `type` to `text`. If your message contains characters outside this range, then you will need to set the `type` to `unicode`.',
        examples: ['Hello World!'],
      }),
    ),
    to: Type.String({
      pattern: '\\d{7,15}',
      minLength: 7,
      maxLength: 15,
      description:
        'The number that the message should be sent to. Numbers are specified in E.164 format.',
      examples: ['447700900000'],
    }),
    ttl: Type.Optional(
      Type.Integer({
        minimum: 20000,
        maximum: 604800000,
        description:
          '**Advanced**: The duration in milliseconds the delivery of an SMS will be attempted.§§ By default Vonage attempts delivery for 72 hours, however the maximum effective value depends on the operator and is typically 24 - 48 hours. We recommend this value should be kept at its default or at least 30 minutes.',
        examples: [900000],
        default: 259200000,
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('text'), Type.Literal('binary'), Type.Literal('unicode')], {
        description: '**Advanced**: The format of the message body',
        examples: ['text'],
        default: 'text',
      }),
    ),
    udh: Type.Optional(
      Type.String({
        description:
          '**Advanced**: Your custom Hex encoded [User Data Header](https://en.wikipedia.org/wiki/User_Data_Header). Depends on `type` parameter having the value `binary`.',
        examples: ['06050415811581'],
      }),
    ),
  },
  { ref: 'NewMessage' },
)

export type NewMessage = Static<typeof NewMessageSchema>

export const SMSSchema = Type.Object(
  {
    'message-count': Type.Optional(
      Type.String({ description: 'The amount of messages in the request', examples: ['1'] }),
    ),
    messages: Type.Optional(Type.Array(MessageSchema)),
  },
  { ref: 'SMS', description: 'Message sent' },
)

export type SMS = Static<typeof SMSSchema>

export const SMSXmlSchema = Type.Object(
  {
    messages: Type.Optional(Type.Object({ count: Type.Optional(Type.Integer({ examples: [1] })) })),
  },
  { ref: 'SMSXml', description: 'Message sent' },
)

export type SMSXml = Static<typeof SMSXmlSchema>

import { t } from 'elysia'

export const DeliveryReceiptSchema = t.Object({
  'api-key': t.Optional(
    t.String({
      example: 'abcd1234',
      description:
        'The API key that sent the SMS. This is useful when multiple accounts are sending webhooks to the same endpoint.',
    }),
  ),
  'client-ref': t.Optional(
    t.String({
      example: 'my-personal-reference',
      description:
        'If the `client-ref` is set when the SMS is sent, it will be included in the delivery receipt',
    }),
  ),
  'err-code': t.Optional(
    t.String({
      example: '0',
      description:
        'The status of the request. Will be a non `0` value if there has been an error, or if the status is unknown. See the [Delivery Receipt documentation](/messaging/sms/guides/delivery-receipts#dlr-error-codes) for more details',
    }),
  ),
  'message-timestamp': t.Optional(
    t.String({
      example: '2020-01-01 12:00:00',
      description:
        'The time when Vonage started to push this Delivery Receipt to your webhook endpoint.',
    }),
  ),
  messageId: t.Optional(
    t.String({ example: '0A0000001234567B', description: 'The Vonage ID for this message.' }),
  ),
  msisdn: t.Optional(
    t.String({
      example: '447700900000',
      description: 'The number the message was sent to. Numbers are specified in E.164 format.',
    }),
  ),
  'network-code': t.Optional(
    t.String({
      example: '12345',
      description:
        'The Mobile Country Code Mobile Network Code (MCCMNC) of the carrier this phone number is registered with.',
    }),
  ),
  nonce: t.Optional(
    t.String({
      example: 'ec11dd3e-1e7f-4db5-9467-82b02cd223b9',
      description:
        'A random string to be used when calculating the signature. _Only included if you have signatures enabled_',
    }),
  ),
  price: t.Optional(t.String({ example: '0.03330000', description: 'The cost of the message' })),
  scts: t.Optional(
    t.String({
      example: '2001011400',
      description:
        'When the DLR was received from the carrier in the following format `YYMMDDHHMM`. For example, `2001011400` is at `2020-01-01 14:00`',
    }),
  ),
  sig: t.Optional(
    t.String({
      example: '1A20E4E2069B609FDA6CECA9DE18D5CAFE99720DDB628BD6BE8B19942A336E1C',
      description:
        'The signature to enable verification of the source of this webhook. Please see the [developer documentation for validating signatures](/concepts/guides/signing-messages) for more information, or use one of our published SDKs. _Only included if you have signatures enabled_',
    }),
  ),
  status: t.Optional(
    t.String({
      example: 'delivered',
      description: 'A code that explains where the message is in the delivery process.',
    }),
  ),
  timestamp: t.Optional(
    t.String({
      example: '1582650446',
      description:
        'A timestamp in Unix (seconds since the epoch) format. _Only included if you have signatures enabled_',
    }),
  ),
  to: t.Optional(
    t.String({
      example: 'AcmeInc',
      description: 'The SenderID you set in `from` in your request.',
    }),
  ),
})

export const ErrorMessageSchema = t.Object({
  'error-text': t.Optional(
    t.String({ example: 'Missing to param', description: 'The description of the error' }),
  ),
  status: t.Optional(t.String({ example: '2', description: 'The error status of the message' })),
})

export const ErrorSchema = t.Object(
  {
    'message-count': t.Optional(
      t.String({ example: '1', description: 'The amount of messages in the request' }),
    ),
    messages: t.Optional(t.Array(ErrorMessageSchema)),
  },
  { description: 'Error' },
)

export const ErrorXmlSchema = t.Object(
  { messages: t.Optional(t.Array(ErrorMessageSchema)) },
  { description: 'Error' },
)

export const InboundMessageSchema = t.Object({
  'api-key': t.String({
    example: 'abcd1234',
    description: 'The Vonage API Key of the receiving account.',
  }),
  concat: t.Optional(
    t.String({
      example: 'true',
      description:
        'True - if this is a concatenated message. This field does not exist if it is a single message',
    }),
  ),
  'concat-part': t.Optional(
    t.String({
      example: '2',
      description: 'The number of this part in the message. Counting starts at 1.',
    }),
  ),
  'concat-ref': t.Optional(
    t.String({
      example: '1',
      description: 'The transaction reference. All parts of this message share this value.',
    }),
  ),
  'concat-total': t.Optional(
    t.String({ example: '3', description: 'The number of parts in this concatenated message.' }),
  ),
  data: t.Optional(t.File({ description: 'The content of this message, if type is binary.' })),
  keyword: t.String({
    example: 'HELLO',
    description: 'The first word in the message body. Converted to upper case.',
  }),
  'message-timestamp': t.String({
    example: '2020-01-01 12:00:00',
    description:
      'The time when Vonage started to push this Delivery Receipt to your webhook endpoint.',
  }),
  messageId: t.String({ example: '0A0000000123ABCD1', description: 'The ID of the message' }),
  msisdn: t.String({
    example: '447700900001',
    description:
      'The phone number that this inbound message was sent from. Numbers are specified in E.164 format.',
  }),
  nonce: t.Optional(
    t.String({
      example: 'aaaaaaaa-bbbb-cccc-dddd-0123456789ab',
      description:
        'A random string that forms part of the signed set of parameters, it adds an extra element of unpredictability into the signature for the request. You use the nonce and timestamp parameters with your shared secret to calculate and validate the signature for inbound messages.',
    }),
  ),
  text: t.String({
    example: 'Hello world',
    description: 'The message body for this inbound message.',
  }),
  timestamp: t.Optional(
    t.String({
      example: '1578787200',
      description: 'A unix timestamp representation of message-timestamp.',
    }),
  ),
  to: t.String({
    example: '447700900000',
    description:
      'The phone number the message was sent to. **This is your virtual number**. Numbers are specified in E.164 format.',
  }),
  type: t.String({
    example: 'text',
    description:
      'Possible values are:\n\n  - `text` - standard text.\n  - `unicode` - URLencoded   unicode  . This is valid for standard GSM, Arabic, Chinese, double-encoded characters and so on.\n  - `binary` - a binary message.\n',
  }),
  udh: t.Optional(t.String({ description: 'The hex encoded User Data Header, if type is binary' })),
})

export const MessageSchema = t.Object({
  'account-ref': t.Optional(
    t.String({
      example: 'customer1234',
      description:
        '**Advanced**: An optional string used to identify separate accounts using the SMS endpoint for billing purposes. To use this feature, please email [support@nexmo.com](mailto:support@nexmo.com)',
    }),
  ),
  'client-ref': t.Optional(
    t.String({
      example: 'my-personal-reference',
      description:
        'If a `client-ref` was included when sending the SMS, this field will be included and hold the value that was sent.',
    }),
  ),
  'message-id': t.Optional(
    t.String({ example: '0A0000000123ABCD1', description: 'The ID of the message' }),
  ),
  'message-price': t.Optional(
    t.String({ example: '0.03330000', description: 'The estimated cost of the message' }),
  ),
  network: t.Optional(
    t.String({ example: '12345', description: 'The estimated ID of the network of the recipient' }),
  ),
  'remaining-balance': t.Optional(
    t.String({ example: '3.14159265', description: 'Your estimated remaining balance' }),
  ),
  status: t.Optional(
    t.String({
      example: '0',
      description:
        'The status of the message. See [Troubleshooting Failed SMS](/messaging/sms/guides/troubleshooting-sms).',
    }),
  ),
  to: t.Optional(
    t.String({
      example: '447700900000',
      description: 'The number the message was sent to. Numbers are specified in E.164 format.',
    }),
  ),
})

export const NewMessageSchema = t.Object({
  'account-ref': t.Optional(
    t.String({
      example: 'customer1234',
      description:
        '**Advanced**: An optional string used to identify separate accounts using the SMS endpoint for billing purposes. To use this feature, please email [support@nexmo.com](mailto:support@nexmo.com)',
    }),
  ),
  api_key: t.String({
    minLength: 8,
    maxLength: 8,
    example: 'abcd1234',
    description: 'Your API key',
  }),
  api_secret: t.Optional(
    t.String({
      minLength: 6,
      maxLength: 32,
      example: 'abcdef0123456789',
      description: 'Your API secret. Required unless `sig` is provided',
    }),
  ),
  body: t.Optional(
    t.String({
      example: '0011223344556677',
      description:
        '**Advanced**: Hex encoded binary data. Depends on `type` parameter having the value `binary`.',
    }),
  ),
  callback: t.Optional(
    t.String({
      example: 'https://example.com/sms-dlr',
      description:
        '**Advanced**: The webhook endpoint the delivery receipt for this sms is sent to. This parameter overrides the webhook endpoint you set in Dashboard. Max 100 characters.',
    }),
  ),
  'client-ref': t.Optional(
    t.String({
      example: 'my-personal-reference',
      description:
        '**Advanced**: You can optionally include your own reference of up to 100 characters.',
    }),
  ),
  'content-id': t.Optional(
    t.String({
      example: '1107457532145798767',
      description:
        '**Advanced**: A string parameter that satisfies regulatory requirements when sending an SMS to specific countries. For more information please refer to the [Country-Specific Outbound SMS Features](https://help.nexmo.com/hc/en-us/articles/115011781468)',
    }),
  ),
  'entity-id': t.Optional(
    t.String({
      example: '1101456324675322134',
      description:
        '**Advanced**: A string parameter that satisfies regulatory requirements when sending an SMS to specific countries. For more information please refer to the [Country-Specific Outbound SMS Features](https://help.nexmo.com/hc/en-us/articles/115011781468)',
    }),
  ),
  from: t.String({
    example: 'AcmeInc',
    description:
      "The name or number the message should be sent from. Alphanumeric senderID's are not supported in all countries, see [Global Messaging](/messaging/sms/guides/global-messaging#country-specific-features) for more details. If alphanumeric, spaces will be ignored. Numbers are specified in E.164 format.",
  }),
  'message-class': t.Optional(
    t.UnionEnum([0, 1, 2, 3], {
      description: '**Advanced**: The Data Coding Scheme value of the message',
      default: undefined,
    }),
  ),
  'protocol-id': t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 127,
      description:
        '**Advanced**: The value of the [protocol identifier](https://en.wikipedia.org/wiki/GSM_03.40#Protocol_Identifier) to use. Ensure that the value is aligned with `udh`.',
    }),
  ),
  sig: t.Optional(
    t.String({
      minLength: 16,
      maxLength: 60,
      description:
        'The hash of the request parameters in alphabetical order, a timestamp and the signature secret. See [Signing Requests](/concepts/guides/signing-messages) for more details.',
    }),
  ),
  'status-report-req': t.Optional(
    t.Boolean({
      example: false,
      description:
        '**Advanced**: Boolean indicating if you like to receive a [Delivery Receipt](/messaging/sms/building-blocks/receive-a-delivery-receipt).',
      default: true,
    }),
  ),
  text: t.Optional(
    t.String({
      example: 'Hello World!',
      description:
        'The body of the message being sent. If your message contains characters that can be encoded according to the GSM Standard and Extended tables then you can set the `type` to `text`. If your message contains characters outside this range, then you will need to set the `type` to `unicode`.',
    }),
  ),
  to: t.String({
    pattern: '\\d{7,15}',
    minLength: 7,
    maxLength: 15,
    example: '447700900000',
    description:
      'The number that the message should be sent to. Numbers are specified in E.164 format.',
  }),
  ttl: t.Optional(
    t.Integer({
      minimum: 20000,
      maximum: 604800000,
      example: 900000,
      description:
        '**Advanced**: The duration in milliseconds the delivery of an SMS will be attempted.§§ By default Vonage attempts delivery for 72 hours, however the maximum effective value depends on the operator and is typically 24 - 48 hours. We recommend this value should be kept at its default or at least 30 minutes.',
      default: 259200000,
    }),
  ),
  type: t.Optional(
    t.UnionEnum(['text', 'binary', 'unicode'], {
      example: 'text',
      description: '**Advanced**: The format of the message body',
      default: 'text',
    }),
  ),
  udh: t.Optional(
    t.String({
      example: '06050415811581',
      description:
        '**Advanced**: Your custom Hex encoded [User Data Header](https://en.wikipedia.org/wiki/User_Data_Header). Depends on `type` parameter having the value `binary`.',
    }),
  ),
})

export const SMSSchema = t.Object(
  {
    'message-count': t.Optional(
      t.String({ example: '1', description: 'The amount of messages in the request' }),
    ),
    messages: t.Optional(t.Array(MessageSchema)),
  },
  { description: 'Message sent' },
)

export const SMSXmlSchema = t.Object(
  { messages: t.Optional(t.Array(MessageSchema)) },
  { description: 'Message sent' },
)

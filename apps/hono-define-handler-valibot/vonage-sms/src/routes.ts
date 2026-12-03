import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const DeliveryReceiptSchema = v.partial(
  v.object({
    'api-key': v.pipe(
      v.string(),
      v.description(
        'The API key that sent the SMS. This is useful when multiple accounts are sending webhooks to the same endpoint.',
      ),
      v.metadata({ examples: ['abcd1234'] }),
    ),
    'client-ref': v.pipe(
      v.string(),
      v.description(
        'If the `client-ref` is set when the SMS is sent, it will be included in the delivery receipt',
      ),
      v.metadata({ examples: ['my-personal-reference'] }),
    ),
    'err-code': v.pipe(
      v.string(),
      v.description(
        'The status of the request. Will be a non `0` value if there has been an error, or if the status is unknown. See the [Delivery Receipt documentation](/messaging/sms/guides/delivery-receipts#dlr-error-codes) for more details',
      ),
      v.metadata({ examples: ['0'] }),
    ),
    'message-timestamp': v.pipe(
      v.string(),
      v.description(
        'The time when Vonage started to push this Delivery Receipt to your webhook endpoint.',
      ),
      v.metadata({ examples: ['2020-01-01 12:00:00'] }),
    ),
    messageId: v.pipe(
      v.string(),
      v.description('The Vonage ID for this message.'),
      v.metadata({ examples: ['0A0000001234567B'] }),
    ),
    msisdn: v.pipe(
      v.string(),
      v.description('The number the message was sent to. Numbers are specified in E.164 format.'),
      v.metadata({ examples: ['447700900000'] }),
    ),
    'network-code': v.pipe(
      v.string(),
      v.description(
        'The Mobile Country Code Mobile Network Code (MCCMNC) of the carrier this phone number is registered with.',
      ),
      v.metadata({ examples: ['12345'] }),
    ),
    nonce: v.pipe(
      v.string(),
      v.description(
        'A random string to be used when calculating the signature. _Only included if you have signatures enabled_',
      ),
      v.metadata({ examples: ['ec11dd3e-1e7f-4db5-9467-82b02cd223b9'] }),
    ),
    price: v.pipe(
      v.string(),
      v.description('The cost of the message'),
      v.metadata({ examples: ['0.03330000'] }),
    ),
    scts: v.pipe(
      v.string(),
      v.description(
        'When the DLR was received from the carrier in the following format `YYMMDDHHMM`. For example, `2001011400` is at `2020-01-01 14:00`',
      ),
      v.metadata({ examples: ['2001011400'] }),
    ),
    sig: v.pipe(
      v.string(),
      v.description(
        'The signature to enable verification of the source of this webhook. Please see the [developer documentation for validating signatures](/concepts/guides/signing-messages) for more information, or use one of our published SDKs. _Only included if you have signatures enabled_',
      ),
      v.metadata({
        examples: ['1A20E4E2069B609FDA6CECA9DE18D5CAFE99720DDB628BD6BE8B19942A336E1C'],
      }),
    ),
    status: v.pipe(
      v.string(),
      v.description('A code that explains where the message is in the delivery process.'),
      v.metadata({ examples: ['delivered'] }),
    ),
    timestamp: v.pipe(
      v.string(),
      v.description(
        'A timestamp in Unix (seconds since the epoch) format. _Only included if you have signatures enabled_',
      ),
      v.metadata({ examples: ['1582650446'] }),
    ),
    to: v.pipe(
      v.string(),
      v.description('The SenderID you set in `from` in your request.'),
      v.metadata({ examples: ['AcmeInc'] }),
    ),
  }),
)

export type DeliveryReceipt = v.InferOutput<typeof DeliveryReceiptSchema>

export const ErrorMessageSchema = v.partial(
  v.object({
    'error-text': v.pipe(
      v.string(),
      v.description('The description of the error'),
      v.metadata({ examples: ['Missing to param'] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The error status of the message'),
      v.metadata({ examples: ['2'] }),
    ),
  }),
)

export type ErrorMessage = v.InferOutput<typeof ErrorMessageSchema>

export const ErrorSchema = v.pipe(
  v.partial(
    v.object({
      'message-count': v.pipe(
        v.string(),
        v.description('The amount of messages in the request'),
        v.metadata({ examples: ['1'] }),
      ),
      messages: v.array(ErrorMessageSchema),
    }),
  ),
  v.description('Error'),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const ErrorXmlSchema = v.pipe(
  v.partial(v.object({ messages: v.array(ErrorMessageSchema) })),
  v.description('Error'),
)

export type ErrorXml = v.InferOutput<typeof ErrorXmlSchema>

export const InboundMessageSchema = v.object({
  'api-key': v.pipe(
    v.string(),
    v.description('The Vonage API Key of the receiving account.'),
    v.metadata({ examples: ['abcd1234'] }),
  ),
  concat: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'True - if this is a concatenated message. This field does not exist if it is a single message',
      ),
      v.metadata({ examples: ['true'] }),
    ),
  ),
  'concat-part': v.optional(
    v.pipe(
      v.string(),
      v.description('The number of this part in the message. Counting starts at 1.'),
      v.metadata({ examples: ['2'] }),
    ),
  ),
  'concat-ref': v.optional(
    v.pipe(
      v.string(),
      v.description('The transaction reference. All parts of this message share this value.'),
      v.metadata({ examples: ['1'] }),
    ),
  ),
  'concat-total': v.optional(
    v.pipe(
      v.string(),
      v.description('The number of parts in this concatenated message.'),
      v.metadata({ examples: ['3'] }),
    ),
  ),
  data: v.optional(
    v.pipe(v.file(), v.description('The content of this message, if type is binary.')),
  ),
  keyword: v.pipe(
    v.string(),
    v.description('The first word in the message body. Converted to upper case.'),
    v.metadata({ examples: ['HELLO'] }),
  ),
  'message-timestamp': v.pipe(
    v.string(),
    v.description(
      'The time when Vonage started to push this Delivery Receipt to your webhook endpoint.',
    ),
    v.metadata({ examples: ['2020-01-01 12:00:00'] }),
  ),
  messageId: v.pipe(
    v.string(),
    v.description('The ID of the message'),
    v.metadata({ examples: ['0A0000000123ABCD1'] }),
  ),
  msisdn: v.pipe(
    v.string(),
    v.description(
      'The phone number that this inbound message was sent from. Numbers are specified in E.164 format.',
    ),
    v.metadata({ examples: ['447700900001'] }),
  ),
  nonce: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'A random string that forms part of the signed set of parameters, it adds an extra element of unpredictability into the signature for the request. You use the nonce and timestamp parameters with your shared secret to calculate and validate the signature for inbound messages.',
      ),
      v.metadata({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
    ),
  ),
  text: v.pipe(
    v.string(),
    v.description('The message body for this inbound message.'),
    v.metadata({ examples: ['Hello world'] }),
  ),
  timestamp: v.optional(
    v.pipe(
      v.string(),
      v.description('A unix timestamp representation of message-timestamp.'),
      v.metadata({ examples: ['1578787200'] }),
    ),
  ),
  to: v.pipe(
    v.string(),
    v.description(
      'The phone number the message was sent to. **This is your virtual number**. Numbers are specified in E.164 format.',
    ),
    v.metadata({ examples: ['447700900000'] }),
  ),
  type: v.pipe(
    v.string(),
    v.description(
      'Possible values are:\n\n  - `text` - standard text.\n  - `unicode` - URLencoded   unicode  . This is valid for standard GSM, Arabic, Chinese, double-encoded characters and so on.\n  - `binary` - a binary message.\n',
    ),
    v.metadata({ examples: ['text'] }),
  ),
  udh: v.optional(
    v.pipe(v.string(), v.description('The hex encoded User Data Header, if type is binary')),
  ),
})

export type InboundMessage = v.InferOutput<typeof InboundMessageSchema>

export const MessageSchema = v.partial(
  v.object({
    'account-ref': v.pipe(
      v.string(),
      v.description(
        '**Advanced**: An optional string used to identify separate accounts using the SMS endpoint for billing purposes. To use this feature, please email [support@nexmo.com](mailto:support@nexmo.com)',
      ),
      v.metadata({ examples: ['customer1234'] }),
    ),
    'client-ref': v.pipe(
      v.string(),
      v.description(
        'If a `client-ref` was included when sending the SMS, this field will be included and hold the value that was sent.',
      ),
      v.metadata({ examples: ['my-personal-reference'] }),
    ),
    'message-id': v.pipe(
      v.string(),
      v.description('The ID of the message'),
      v.metadata({ examples: ['0A0000000123ABCD1'] }),
    ),
    'message-price': v.pipe(
      v.string(),
      v.description('The estimated cost of the message'),
      v.metadata({ examples: ['0.03330000'] }),
    ),
    network: v.pipe(
      v.string(),
      v.description('The estimated ID of the network of the recipient'),
      v.metadata({ examples: ['12345'] }),
    ),
    'remaining-balance': v.pipe(
      v.string(),
      v.description('Your estimated remaining balance'),
      v.metadata({ examples: ['3.14159265'] }),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'The status of the message. See [Troubleshooting Failed SMS](/messaging/sms/guides/troubleshooting-sms).',
      ),
      v.metadata({ examples: ['0'] }),
    ),
    to: v.pipe(
      v.string(),
      v.description('The number the message was sent to. Numbers are specified in E.164 format.'),
      v.metadata({ examples: ['447700900000'] }),
    ),
  }),
)

export type Message = v.InferOutput<typeof MessageSchema>

export const NewMessageSchema = v.object({
  'account-ref': v.optional(
    v.pipe(
      v.string(),
      v.description(
        '**Advanced**: An optional string used to identify separate accounts using the SMS endpoint for billing purposes. To use this feature, please email [support@nexmo.com](mailto:support@nexmo.com)',
      ),
      v.metadata({ examples: ['customer1234'] }),
    ),
  ),
  api_key: v.pipe(
    v.pipe(v.string(), v.codePoints(8)),
    v.description('Your API key'),
    v.metadata({ examples: ['abcd1234'] }),
  ),
  api_secret: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(32)),
      v.description('Your API secret. Required unless `sig` is provided'),
      v.metadata({ examples: ['abcdef0123456789'] }),
    ),
  ),
  body: v.optional(
    v.pipe(
      v.string(),
      v.description(
        '**Advanced**: Hex encoded binary data. Depends on `type` parameter having the value `binary`.',
      ),
      v.metadata({ examples: ['0011223344556677'] }),
    ),
  ),
  callback: v.optional(
    v.pipe(
      v.string(),
      v.description(
        '**Advanced**: The webhook endpoint the delivery receipt for this sms is sent to. This parameter overrides the webhook endpoint you set in Dashboard. Max 100 characters.',
      ),
      v.metadata({ examples: ['https://example.com/sms-dlr'] }),
    ),
  ),
  'client-ref': v.optional(
    v.pipe(
      v.string(),
      v.description(
        '**Advanced**: You can optionally include your own reference of up to 100 characters.',
      ),
      v.metadata({ examples: ['my-personal-reference'] }),
    ),
  ),
  'content-id': v.optional(
    v.pipe(
      v.string(),
      v.description(
        '**Advanced**: A string parameter that satisfies regulatory requirements when sending an SMS to specific countries. For more information please refer to the [Country-Specific Outbound SMS Features](https://help.nexmo.com/hc/en-us/articles/115011781468)',
      ),
      v.metadata({ examples: ['1107457532145798767'] }),
    ),
  ),
  'entity-id': v.optional(
    v.pipe(
      v.string(),
      v.description(
        '**Advanced**: A string parameter that satisfies regulatory requirements when sending an SMS to specific countries. For more information please refer to the [Country-Specific Outbound SMS Features](https://help.nexmo.com/hc/en-us/articles/115011781468)',
      ),
      v.metadata({ examples: ['1101456324675322134'] }),
    ),
  ),
  from: v.pipe(
    v.string(),
    v.description(
      "The name or number the message should be sent from. Alphanumeric senderID's are not supported in all countries, see [Global Messaging](/messaging/sms/guides/global-messaging#country-specific-features) for more details. If alphanumeric, spaces will be ignored. Numbers are specified in E.164 format.",
    ),
    v.metadata({ examples: ['AcmeInc'] }),
  ),
  'message-class': v.optional(
    v.pipe(
      v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
      v.description('**Advanced**: The Data Coding Scheme value of the message'),
    ),
  ),
  'protocol-id': v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        '**Advanced**: The value of the [protocol identifier](https://en.wikipedia.org/wiki/GSM_03.40#Protocol_Identifier) to use. Ensure that the value is aligned with `udh`.',
      ),
      v.metadata({ examples: [127] }),
    ),
  ),
  sig: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(16), v.maxCodePoints(60)),
      v.description(
        'The hash of the request parameters in alphabetical order, a timestamp and the signature secret. See [Signing Requests](/concepts/guides/signing-messages) for more details.',
      ),
    ),
  ),
  'status-report-req': v.pipe(
    v.optional(v.boolean(), true),
    v.description(
      '**Advanced**: Boolean indicating if you like to receive a [Delivery Receipt](/messaging/sms/building-blocks/receive-a-delivery-receipt).',
    ),
    v.metadata({ examples: [false] }),
  ),
  text: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The body of the message being sent. If your message contains characters that can be encoded according to the GSM Standard and Extended tables then you can set the `type` to `text`. If your message contains characters outside this range, then you will need to set the `type` to `unicode`.',
      ),
      v.metadata({ examples: ['Hello World!'] }),
    ),
  ),
  to: v.pipe(
    v.pipe(v.string(), v.regex(/\d{7,15}/), v.minCodePoints(7), v.maxCodePoints(15)),
    v.description(
      'The number that the message should be sent to. Numbers are specified in E.164 format.',
    ),
    v.metadata({ examples: ['447700900000'] }),
  ),
  ttl: v.pipe(
    v.optional(
      v.pipe(v.number(), v.integer(), v.minValue(20000), v.maxValue(604800000)),
      259200000,
    ),
    v.description(
      '**Advanced**: The duration in milliseconds the delivery of an SMS will be attempted.§§ By default Vonage attempts delivery for 72 hours, however the maximum effective value depends on the operator and is typically 24 - 48 hours. We recommend this value should be kept at its default or at least 30 minutes.',
    ),
    v.metadata({ examples: [900000] }),
  ),
  type: v.pipe(
    v.optional(v.picklist(['text', 'binary', 'unicode']), 'text'),
    v.description('**Advanced**: The format of the message body'),
    v.metadata({ examples: ['text'] }),
  ),
  udh: v.optional(
    v.pipe(
      v.string(),
      v.description(
        '**Advanced**: Your custom Hex encoded [User Data Header](https://en.wikipedia.org/wiki/User_Data_Header). Depends on `type` parameter having the value `binary`.',
      ),
      v.metadata({ examples: ['06050415811581'] }),
    ),
  ),
})

export type NewMessage = v.InferOutput<typeof NewMessageSchema>

export const SMSSchema = v.pipe(
  v.partial(
    v.object({
      'message-count': v.pipe(
        v.string(),
        v.description('The amount of messages in the request'),
        v.metadata({ examples: ['1'] }),
      ),
      messages: v.array(MessageSchema),
    }),
  ),
  v.description('Message sent'),
)

export type SMS = v.InferOutput<typeof SMSSchema>

export const SMSXmlSchema = v.pipe(
  v.partial(
    v.object({
      messages: v.partial(
        v.object({ count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })) }),
      ),
    }),
  ),
  v.description('Message sent'),
)

export type SMSXml = v.InferOutput<typeof SMSXmlSchema>

export const postFormatHandler = defineHandler({
  param: v.object({
    format: v.pipe(
      v.optional(v.picklist(['json', 'xml']), 'json'),
      v.metadata({ examples: ['json'] }),
    ),
  }),
  form: v.object({
    'account-ref': v.optional(
      v.pipe(
        v.string(),
        v.description(
          '**Advanced**: An optional string used to identify separate accounts using the SMS endpoint for billing purposes. To use this feature, please email [support@nexmo.com](mailto:support@nexmo.com)',
        ),
        v.metadata({ examples: ['customer1234'] }),
      ),
    ),
    api_key: v.pipe(
      v.pipe(v.string(), v.codePoints(8)),
      v.description('Your API key'),
      v.metadata({ examples: ['abcd1234'] }),
    ),
    api_secret: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(32)),
        v.description('Your API secret. Required unless `sig` is provided'),
        v.metadata({ examples: ['abcdef0123456789'] }),
      ),
    ),
    body: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '**Advanced**: Hex encoded binary data. Depends on `type` parameter having the value `binary`.',
        ),
        v.metadata({ examples: ['0011223344556677'] }),
      ),
    ),
    callback: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '**Advanced**: The webhook endpoint the delivery receipt for this sms is sent to. This parameter overrides the webhook endpoint you set in Dashboard. Max 100 characters.',
        ),
        v.metadata({ examples: ['https://example.com/sms-dlr'] }),
      ),
    ),
    'client-ref': v.optional(
      v.pipe(
        v.string(),
        v.description(
          '**Advanced**: You can optionally include your own reference of up to 100 characters.',
        ),
        v.metadata({ examples: ['my-personal-reference'] }),
      ),
    ),
    'content-id': v.optional(
      v.pipe(
        v.string(),
        v.description(
          '**Advanced**: A string parameter that satisfies regulatory requirements when sending an SMS to specific countries. For more information please refer to the [Country-Specific Outbound SMS Features](https://help.nexmo.com/hc/en-us/articles/115011781468)',
        ),
        v.metadata({ examples: ['1107457532145798767'] }),
      ),
    ),
    'entity-id': v.optional(
      v.pipe(
        v.string(),
        v.description(
          '**Advanced**: A string parameter that satisfies regulatory requirements when sending an SMS to specific countries. For more information please refer to the [Country-Specific Outbound SMS Features](https://help.nexmo.com/hc/en-us/articles/115011781468)',
        ),
        v.metadata({ examples: ['1101456324675322134'] }),
      ),
    ),
    from: v.pipe(
      v.string(),
      v.description(
        "The name or number the message should be sent from. Alphanumeric senderID's are not supported in all countries, see [Global Messaging](/messaging/sms/guides/global-messaging#country-specific-features) for more details. If alphanumeric, spaces will be ignored. Numbers are specified in E.164 format.",
      ),
      v.metadata({ examples: ['AcmeInc'] }),
    ),
    'message-class': v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2, 3] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
        ),
        v.description('**Advanced**: The Data Coding Scheme value of the message'),
      ),
    ),
    'protocol-id': v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description(
          '**Advanced**: The value of the [protocol identifier](https://en.wikipedia.org/wiki/GSM_03.40#Protocol_Identifier) to use. Ensure that the value is aligned with `udh`.',
        ),
        v.metadata({ examples: [127] }),
      ),
    ),
    sig: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(16), v.maxCodePoints(60)),
        v.description(
          'The hash of the request parameters in alphabetical order, a timestamp and the signature secret. See [Signing Requests](/concepts/guides/signing-messages) for more details.',
        ),
      ),
    ),
    'status-report-req': v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
      v.description(
        '**Advanced**: Boolean indicating if you like to receive a [Delivery Receipt](/messaging/sms/building-blocks/receive-a-delivery-receipt).',
      ),
      v.metadata({ examples: [false] }),
    ),
    text: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The body of the message being sent. If your message contains characters that can be encoded according to the GSM Standard and Extended tables then you can set the `type` to `text`. If your message contains characters outside this range, then you will need to set the `type` to `unicode`.',
        ),
        v.metadata({ examples: ['Hello World!'] }),
      ),
    ),
    to: v.pipe(
      v.pipe(v.string(), v.regex(/\d{7,15}/), v.minCodePoints(7), v.maxCodePoints(15)),
      v.description(
        'The number that the message should be sent to. Numbers are specified in E.164 format.',
      ),
      v.metadata({ examples: ['447700900000'] }),
    ),
    ttl: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 20000, maximum: 604800000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(20000),
          v.maxValue(604800000),
        ),
        '259200000',
      ),
      v.description(
        '**Advanced**: The duration in milliseconds the delivery of an SMS will be attempted.§§ By default Vonage attempts delivery for 72 hours, however the maximum effective value depends on the operator and is typically 24 - 48 hours. We recommend this value should be kept at its default or at least 30 minutes.',
      ),
      v.metadata({ examples: [900000], default: 259200000 }),
    ),
    type: v.pipe(
      v.optional(v.picklist(['text', 'binary', 'unicode']), 'text'),
      v.description('**Advanced**: The format of the message body'),
      v.metadata({ examples: ['text'] }),
    ),
    udh: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '**Advanced**: Your custom Hex encoded [User Data Header](https://en.wikipedia.org/wiki/User_Data_Header). Depends on `type` parameter having the value `binary`.',
        ),
        v.metadata({ examples: ['06050415811581'] }),
      ),
    ),
  }),
  response: v.union([SMSSchema, ErrorSchema]),
})

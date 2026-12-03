import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const DeliveryReceiptSchema = Schema.Struct({
  'api-key': Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The API key that sent the SMS. This is useful when multiple accounts are sending webhooks to the same endpoint.',
      jsonSchemaExamples: ['abcd1234'],
    }),
  ),
  'client-ref': Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the `client-ref` is set when the SMS is sent, it will be included in the delivery receipt',
      jsonSchemaExamples: ['my-personal-reference'],
    }),
  ),
  'err-code': Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the request. Will be a non `0` value if there has been an error, or if the status is unknown. See the [Delivery Receipt documentation](/messaging/sms/guides/delivery-receipts#dlr-error-codes) for more details',
      jsonSchemaExamples: ['0'],
    }),
  ),
  'message-timestamp': Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time when Vonage started to push this Delivery Receipt to your webhook endpoint.',
      jsonSchemaExamples: ['2020-01-01 12:00:00'],
    }),
  ),
  messageId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Vonage ID for this message.',
      jsonSchemaExamples: ['0A0000001234567B'],
    }),
  ),
  msisdn: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number the message was sent to. Numbers are specified in E.164 format.',
      jsonSchemaExamples: ['447700900000'],
    }),
  ),
  'network-code': Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Mobile Country Code Mobile Network Code (MCCMNC) of the carrier this phone number is registered with.',
      jsonSchemaExamples: ['12345'],
    }),
  ),
  nonce: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A random string to be used when calculating the signature. _Only included if you have signatures enabled_',
      jsonSchemaExamples: ['ec11dd3e-1e7f-4db5-9467-82b02cd223b9'],
    }),
  ),
  price: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The cost of the message',
      jsonSchemaExamples: ['0.03330000'],
    }),
  ),
  scts: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'When the DLR was received from the carrier in the following format `YYMMDDHHMM`. For example, `2001011400` is at `2020-01-01 14:00`',
      jsonSchemaExamples: ['2001011400'],
    }),
  ),
  sig: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The signature to enable verification of the source of this webhook. Please see the [developer documentation for validating signatures](/concepts/guides/signing-messages) for more information, or use one of our published SDKs. _Only included if you have signatures enabled_',
      jsonSchemaExamples: ['1A20E4E2069B609FDA6CECA9DE18D5CAFE99720DDB628BD6BE8B19942A336E1C'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A code that explains where the message is in the delivery process.',
      jsonSchemaExamples: ['delivered'],
    }),
  ),
  timestamp: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A timestamp in Unix (seconds since the epoch) format. _Only included if you have signatures enabled_',
      jsonSchemaExamples: ['1582650446'],
    }),
  ),
  to: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The SenderID you set in `from` in your request.',
      jsonSchemaExamples: ['AcmeInc'],
    }),
  ),
})

export type DeliveryReceipt = Schema.Schema.Type<typeof DeliveryReceiptSchema>

export const ErrorMessageSchema = Schema.Struct({
  'error-text': Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description of the error',
      jsonSchemaExamples: ['Missing to param'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The error status of the message',
      jsonSchemaExamples: ['2'],
    }),
  ),
})

export type ErrorMessage = Schema.Schema.Type<typeof ErrorMessageSchema>

export const ErrorSchema = Schema.Struct({
  'message-count': Schema.optionalKey(
    Schema.String.annotate({
      description: 'The amount of messages in the request',
      jsonSchemaExamples: ['1'],
    }),
  ),
  messages: Schema.optionalKey(Schema.Array(ErrorMessageSchema)),
}).annotate({ description: 'Error' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const ErrorXmlSchema = Schema.Struct({
  messages: Schema.optionalKey(Schema.Array(ErrorMessageSchema)),
}).annotate({ description: 'Error' })

export type ErrorXml = Schema.Schema.Type<typeof ErrorXmlSchema>

export const InboundMessageSchema = Schema.Struct({
  'api-key': Schema.String.annotate({
    description: 'The Vonage API Key of the receiving account.',
    jsonSchemaExamples: ['abcd1234'],
  }),
  concat: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'True - if this is a concatenated message. This field does not exist if it is a single message',
      jsonSchemaExamples: ['true'],
    }),
  ),
  'concat-part': Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number of this part in the message. Counting starts at 1.',
      jsonSchemaExamples: ['2'],
    }),
  ),
  'concat-ref': Schema.optionalKey(
    Schema.String.annotate({
      description: 'The transaction reference. All parts of this message share this value.',
      jsonSchemaExamples: ['1'],
    }),
  ),
  'concat-total': Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number of parts in this concatenated message.',
      jsonSchemaExamples: ['3'],
    }),
  ),
  data: Schema.optionalKey(
    Schema.instanceOf(File).annotate({
      description: 'The content of this message, if type is binary.',
    }),
  ),
  keyword: Schema.String.annotate({
    description: 'The first word in the message body. Converted to upper case.',
    jsonSchemaExamples: ['HELLO'],
  }),
  'message-timestamp': Schema.String.annotate({
    description:
      'The time when Vonage started to push this Delivery Receipt to your webhook endpoint.',
    jsonSchemaExamples: ['2020-01-01 12:00:00'],
  }),
  messageId: Schema.String.annotate({
    description: 'The ID of the message',
    jsonSchemaExamples: ['0A0000000123ABCD1'],
  }),
  msisdn: Schema.String.annotate({
    description:
      'The phone number that this inbound message was sent from. Numbers are specified in E.164 format.',
    jsonSchemaExamples: ['447700900001'],
  }),
  nonce: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A random string that forms part of the signed set of parameters, it adds an extra element of unpredictability into the signature for the request. You use the nonce and timestamp parameters with your shared secret to calculate and validate the signature for inbound messages.',
      jsonSchemaExamples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
    }),
  ),
  text: Schema.String.annotate({
    description: 'The message body for this inbound message.',
    jsonSchemaExamples: ['Hello world'],
  }),
  timestamp: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unix timestamp representation of message-timestamp.',
      jsonSchemaExamples: ['1578787200'],
    }),
  ),
  to: Schema.String.annotate({
    description:
      'The phone number the message was sent to. **This is your virtual number**. Numbers are specified in E.164 format.',
    jsonSchemaExamples: ['447700900000'],
  }),
  type: Schema.String.annotate({
    description:
      'Possible values are:\n\n  - `text` - standard text.\n  - `unicode` - URLencoded   unicode  . This is valid for standard GSM, Arabic, Chinese, double-encoded characters and so on.\n  - `binary` - a binary message.\n',
    jsonSchemaExamples: ['text'],
  }),
  udh: Schema.optionalKey(
    Schema.String.annotate({ description: 'The hex encoded User Data Header, if type is binary' }),
  ),
})

export type InboundMessage = Schema.Schema.Type<typeof InboundMessageSchema>

export const MessageSchema = Schema.Struct({
  'account-ref': Schema.optionalKey(
    Schema.String.annotate({
      description:
        '**Advanced**: An optional string used to identify separate accounts using the SMS endpoint for billing purposes. To use this feature, please email [support@nexmo.com](mailto:support@nexmo.com)',
      jsonSchemaExamples: ['customer1234'],
    }),
  ),
  'client-ref': Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If a `client-ref` was included when sending the SMS, this field will be included and hold the value that was sent.',
      jsonSchemaExamples: ['my-personal-reference'],
    }),
  ),
  'message-id': Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the message',
      jsonSchemaExamples: ['0A0000000123ABCD1'],
    }),
  ),
  'message-price': Schema.optionalKey(
    Schema.String.annotate({
      description: 'The estimated cost of the message',
      jsonSchemaExamples: ['0.03330000'],
    }),
  ),
  network: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The estimated ID of the network of the recipient',
      jsonSchemaExamples: ['12345'],
    }),
  ),
  'remaining-balance': Schema.optionalKey(
    Schema.String.annotate({
      description: 'Your estimated remaining balance',
      jsonSchemaExamples: ['3.14159265'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the message. See [Troubleshooting Failed SMS](/messaging/sms/guides/troubleshooting-sms).',
      jsonSchemaExamples: ['0'],
    }),
  ),
  to: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number the message was sent to. Numbers are specified in E.164 format.',
      jsonSchemaExamples: ['447700900000'],
    }),
  ),
})

export type Message = Schema.Schema.Type<typeof MessageSchema>

export const NewMessageSchema = Schema.Struct({
  'account-ref': Schema.optionalKey(
    Schema.String.annotate({
      description:
        '**Advanced**: An optional string used to identify separate accounts using the SMS endpoint for billing purposes. To use this feature, please email [support@nexmo.com](mailto:support@nexmo.com)',
      jsonSchemaExamples: ['customer1234'],
    }),
  ),
  api_key: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 8, { expected: 'a string of 8 characters' }),
  ).annotate({ description: 'Your API key', jsonSchemaExamples: ['abcd1234'] }),
  api_secret: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 6, {
        expected: 'a string of at least 6 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 32, {
        expected: 'a string of at most 32 characters',
      }),
    ).annotate({
      description: 'Your API secret. Required unless `sig` is provided',
      jsonSchemaExamples: ['abcdef0123456789'],
    }),
  ),
  body: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '**Advanced**: Hex encoded binary data. Depends on `type` parameter having the value `binary`.',
      jsonSchemaExamples: ['0011223344556677'],
    }),
  ),
  callback: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '**Advanced**: The webhook endpoint the delivery receipt for this sms is sent to. This parameter overrides the webhook endpoint you set in Dashboard. Max 100 characters.',
      jsonSchemaExamples: ['https://example.com/sms-dlr'],
    }),
  ),
  'client-ref': Schema.optionalKey(
    Schema.String.annotate({
      description:
        '**Advanced**: You can optionally include your own reference of up to 100 characters.',
      jsonSchemaExamples: ['my-personal-reference'],
    }),
  ),
  'content-id': Schema.optionalKey(
    Schema.String.annotate({
      description:
        '**Advanced**: A string parameter that satisfies regulatory requirements when sending an SMS to specific countries. For more information please refer to the [Country-Specific Outbound SMS Features](https://help.nexmo.com/hc/en-us/articles/115011781468)',
      jsonSchemaExamples: ['1107457532145798767'],
    }),
  ),
  'entity-id': Schema.optionalKey(
    Schema.String.annotate({
      description:
        '**Advanced**: A string parameter that satisfies regulatory requirements when sending an SMS to specific countries. For more information please refer to the [Country-Specific Outbound SMS Features](https://help.nexmo.com/hc/en-us/articles/115011781468)',
      jsonSchemaExamples: ['1101456324675322134'],
    }),
  ),
  from: Schema.String.annotate({
    description:
      "The name or number the message should be sent from. Alphanumeric senderID's are not supported in all countries, see [Global Messaging](/messaging/sms/guides/global-messaging#country-specific-features) for more details. If alphanumeric, spaces will be ignored. Numbers are specified in E.164 format.",
    jsonSchemaExamples: ['AcmeInc'],
  }),
  'message-class': Schema.optionalKey(
    Schema.Literals([0, 1, 2, 3]).annotate({
      description: '**Advanced**: The Data Coding Scheme value of the message',
    }),
  ),
  'protocol-id': Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        '**Advanced**: The value of the [protocol identifier](https://en.wikipedia.org/wiki/GSM_03.40#Protocol_Identifier) to use. Ensure that the value is aligned with `udh`.',
      jsonSchemaExamples: [127],
    }),
  ),
  sig: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 16, {
        expected: 'a string of at least 16 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 60, {
        expected: 'a string of at most 60 characters',
      }),
    ).annotate({
      description:
        'The hash of the request parameters in alphabetical order, a timestamp and the signature secret. See [Signing Requests](/concepts/guides/signing-messages) for more details.',
    }),
  ),
  'status-report-req': Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description:
      '**Advanced**: Boolean indicating if you like to receive a [Delivery Receipt](/messaging/sms/building-blocks/receive-a-delivery-receipt).',
    jsonSchemaExamples: [false],
  }),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The body of the message being sent. If your message contains characters that can be encoded according to the GSM Standard and Extended tables then you can set the `type` to `text`. If your message contains characters outside this range, then you will need to set the `type` to `unicode`.',
      jsonSchemaExamples: ['Hello World!'],
    }),
  ),
  to: Schema.String.check(
    Schema.isPattern(/\d{7,15}/),
    Schema.makeFilter((input) => [...input].length >= 7, {
      expected: 'a string of at least 7 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 15, {
      expected: 'a string of at most 15 characters',
    }),
  ).annotate({
    description:
      'The number that the message should be sent to. Numbers are specified in E.164 format.',
    jsonSchemaExamples: ['447700900000'],
  }),
  ttl: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(20000),
    Schema.isLessThanOrEqualTo(604800000),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(259200000)))
    .annotate({
      description:
        '**Advanced**: The duration in milliseconds the delivery of an SMS will be attempted.§§ By default Vonage attempts delivery for 72 hours, however the maximum effective value depends on the operator and is typically 24 - 48 hours. We recommend this value should be kept at its default or at least 30 minutes.',
      jsonSchemaExamples: [900000],
    }),
  type: Schema.Literals(['text', 'binary', 'unicode'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('text')))
    .annotate({
      description: '**Advanced**: The format of the message body',
      jsonSchemaExamples: ['text'],
    }),
  udh: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '**Advanced**: Your custom Hex encoded [User Data Header](https://en.wikipedia.org/wiki/User_Data_Header). Depends on `type` parameter having the value `binary`.',
      jsonSchemaExamples: ['06050415811581'],
    }),
  ),
})

export type NewMessage = Schema.Schema.Type<typeof NewMessageSchema>

export const SMSSchema = Schema.Struct({
  'message-count': Schema.optionalKey(
    Schema.String.annotate({
      description: 'The amount of messages in the request',
      jsonSchemaExamples: ['1'],
    }),
  ),
  messages: Schema.optionalKey(Schema.Array(MessageSchema)),
}).annotate({ description: 'Message sent' })

export type SMS = Schema.Schema.Type<typeof SMSSchema>

export const SMSXmlSchema = Schema.Struct({
  messages: Schema.optionalKey(
    Schema.Struct({
      count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
      ),
    }),
  ),
}).annotate({ description: 'Message sent' })

export type SMSXml = Schema.Schema.Type<typeof SMSXmlSchema>

export const postFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['json', 'xml'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('json')))
        .annotate({ jsonSchemaExamples: ['json'] }),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      'account-ref': Schema.optionalKey(
        Schema.String.annotate({
          description:
            '**Advanced**: An optional string used to identify separate accounts using the SMS endpoint for billing purposes. To use this feature, please email [support@nexmo.com](mailto:support@nexmo.com)',
          jsonSchemaExamples: ['customer1234'],
        }),
      ),
      api_key: Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 8, {
          expected: 'a string of 8 characters',
        }),
      ).annotate({ description: 'Your API key', jsonSchemaExamples: ['abcd1234'] }),
      api_secret: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 6, {
            expected: 'a string of at least 6 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 32, {
            expected: 'a string of at most 32 characters',
          }),
        ).annotate({
          description: 'Your API secret. Required unless `sig` is provided',
          jsonSchemaExamples: ['abcdef0123456789'],
        }),
      ),
      body: Schema.optionalKey(
        Schema.String.annotate({
          description:
            '**Advanced**: Hex encoded binary data. Depends on `type` parameter having the value `binary`.',
          jsonSchemaExamples: ['0011223344556677'],
        }),
      ),
      callback: Schema.optionalKey(
        Schema.String.annotate({
          description:
            '**Advanced**: The webhook endpoint the delivery receipt for this sms is sent to. This parameter overrides the webhook endpoint you set in Dashboard. Max 100 characters.',
          jsonSchemaExamples: ['https://example.com/sms-dlr'],
        }),
      ),
      'client-ref': Schema.optionalKey(
        Schema.String.annotate({
          description:
            '**Advanced**: You can optionally include your own reference of up to 100 characters.',
          jsonSchemaExamples: ['my-personal-reference'],
        }),
      ),
      'content-id': Schema.optionalKey(
        Schema.String.annotate({
          description:
            '**Advanced**: A string parameter that satisfies regulatory requirements when sending an SMS to specific countries. For more information please refer to the [Country-Specific Outbound SMS Features](https://help.nexmo.com/hc/en-us/articles/115011781468)',
          jsonSchemaExamples: ['1107457532145798767'],
        }),
      ),
      'entity-id': Schema.optionalKey(
        Schema.String.annotate({
          description:
            '**Advanced**: A string parameter that satisfies regulatory requirements when sending an SMS to specific countries. For more information please refer to the [Country-Specific Outbound SMS Features](https://help.nexmo.com/hc/en-us/articles/115011781468)',
          jsonSchemaExamples: ['1101456324675322134'],
        }),
      ),
      from: Schema.String.annotate({
        description:
          "The name or number the message should be sent from. Alphanumeric senderID's are not supported in all countries, see [Global Messaging](/messaging/sms/guides/global-messaging#country-specific-features) for more details. If alphanumeric, spaces will be ignored. Numbers are specified in E.164 format.",
        jsonSchemaExamples: ['AcmeInc'],
      }),
      'message-class': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 3])))
          .annotate({ description: '**Advanced**: The Data Coding Scheme value of the message' }),
      ),
      'protocol-id': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description:
              '**Advanced**: The value of the [protocol identifier](https://en.wikipedia.org/wiki/GSM_03.40#Protocol_Identifier) to use. Ensure that the value is aligned with `udh`.',
            jsonSchemaExamples: [127],
          }),
      ),
      sig: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 16, {
            expected: 'a string of at least 16 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 60, {
            expected: 'a string of at most 60 characters',
          }),
        ).annotate({
          description:
            'The hash of the request parameters in alphabetical order, a timestamp and the signature secret. See [Signing Requests](/concepts/guides/signing-messages) for more details.',
        }),
      ),
      'status-report-req': Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
        .annotate({
          description:
            '**Advanced**: Boolean indicating if you like to receive a [Delivery Receipt](/messaging/sms/building-blocks/receive-a-delivery-receipt).',
          jsonSchemaExamples: [false],
        }),
      text: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The body of the message being sent. If your message contains characters that can be encoded according to the GSM Standard and Extended tables then you can set the `type` to `text`. If your message contains characters outside this range, then you will need to set the `type` to `unicode`.',
          jsonSchemaExamples: ['Hello World!'],
        }),
      ),
      to: Schema.String.check(
        Schema.isPattern(/\d{7,15}/),
        Schema.makeFilter((input) => [...input].length >= 7, {
          expected: 'a string of at least 7 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 15, {
          expected: 'a string of at most 15 characters',
        }),
      ).annotate({
        description:
          'The number that the message should be sent to. Numbers are specified in E.164 format.',
        jsonSchemaExamples: ['447700900000'],
      }),
      ttl: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(20000),
          Schema.isLessThanOrEqualTo(604800000),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(259200000)))
        .annotate({
          description:
            '**Advanced**: The duration in milliseconds the delivery of an SMS will be attempted.§§ By default Vonage attempts delivery for 72 hours, however the maximum effective value depends on the operator and is typically 24 - 48 hours. We recommend this value should be kept at its default or at least 30 minutes.',
          jsonSchemaExamples: [900000],
        }),
      type: Schema.Literals(['text', 'binary', 'unicode'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('text')))
        .annotate({
          description: '**Advanced**: The format of the message body',
          jsonSchemaExamples: ['text'],
        }),
      udh: Schema.optionalKey(
        Schema.String.annotate({
          description:
            '**Advanced**: Your custom Hex encoded [User Data Header](https://en.wikipedia.org/wiki/User_Data_Header). Depends on `type` parameter having the value `binary`.',
          jsonSchemaExamples: ['06050415811581'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Union([SMSSchema, ErrorSchema])),
})

import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const DeliveryReceiptSchema = type({
  'api-key?': type('string').describe(
    'The API key that sent the SMS. This is useful when multiple accounts are sending webhooks to the same endpoint.',
  ),
  'client-ref?': type('string').describe(
    'If the `client-ref` is set when the SMS is sent, it will be included in the delivery receipt',
  ),
  'err-code?': type('string').describe(
    'The status of the request. Will be a non `0` value if there has been an error, or if the status is unknown. See the [Delivery Receipt documentation](/messaging/sms/guides/delivery-receipts#dlr-error-codes) for more details',
  ),
  'message-timestamp?': type('string').describe(
    'The time when Vonage started to push this Delivery Receipt to your webhook endpoint.',
  ),
  'messageId?': type('string').describe('The Vonage ID for this message.'),
  'msisdn?': type('string').describe(
    'The number the message was sent to. Numbers are specified in E.164 format.',
  ),
  'network-code?': type('string').describe(
    'The Mobile Country Code Mobile Network Code (MCCMNC) of the carrier this phone number is registered with.',
  ),
  'nonce?': type('string').describe(
    'A random string to be used when calculating the signature. _Only included if you have signatures enabled_',
  ),
  'price?': type('string').describe('The cost of the message'),
  'scts?': type('string').describe(
    'When the DLR was received from the carrier in the following format `YYMMDDHHMM`. For example, `2001011400` is at `2020-01-01 14:00`',
  ),
  'sig?': type('string').describe(
    'The signature to enable verification of the source of this webhook. Please see the [developer documentation for validating signatures](/concepts/guides/signing-messages) for more information, or use one of our published SDKs. _Only included if you have signatures enabled_',
  ),
  'status?': type('string').describe(
    'A code that explains where the message is in the delivery process.',
  ),
  'timestamp?': type('string').describe(
    'A timestamp in Unix (seconds since the epoch) format. _Only included if you have signatures enabled_',
  ),
  'to?': type('string').describe('The SenderID you set in `from` in your request.'),
})

export type DeliveryReceipt = typeof DeliveryReceiptSchema.infer

export const ErrorMessageSchema = type({
  'error-text?': type('string').describe('The description of the error'),
  'status?': type('string').describe('The error status of the message'),
})

export type ErrorMessage = typeof ErrorMessageSchema.infer

export const ErrorSchema = type({
  'message-count?': type('string').describe('The amount of messages in the request'),
  'messages?': type(ErrorMessageSchema).array(),
}).describe('Error')

export type Error = typeof ErrorSchema.infer

export const ErrorXmlSchema = type({ 'messages?': type(ErrorMessageSchema).array() }).describe(
  'Error',
)

export type ErrorXml = typeof ErrorXmlSchema.infer

export const InboundMessageSchema = type({
  'api-key': type('string').describe('The Vonage API Key of the receiving account.'),
  'concat?': type('string').describe(
    'True - if this is a concatenated message. This field does not exist if it is a single message',
  ),
  'concat-part?': type('string').describe(
    'The number of this part in the message. Counting starts at 1.',
  ),
  'concat-ref?': type('string').describe(
    'The transaction reference. All parts of this message share this value.',
  ),
  'concat-total?': type('string').describe('The number of parts in this concatenated message.'),
  'data?': type('File').describe('The content of this message, if type is binary.'),
  keyword: type('string').describe('The first word in the message body. Converted to upper case.'),
  'message-timestamp': type('string').describe(
    'The time when Vonage started to push this Delivery Receipt to your webhook endpoint.',
  ),
  messageId: type('string').describe('The ID of the message'),
  msisdn: type('string').describe(
    'The phone number that this inbound message was sent from. Numbers are specified in E.164 format.',
  ),
  'nonce?': type('string').describe(
    'A random string that forms part of the signed set of parameters, it adds an extra element of unpredictability into the signature for the request. You use the nonce and timestamp parameters with your shared secret to calculate and validate the signature for inbound messages.',
  ),
  text: type('string').describe('The message body for this inbound message.'),
  'timestamp?': type('string').describe('A unix timestamp representation of message-timestamp.'),
  to: type('string').describe(
    'The phone number the message was sent to. **This is your virtual number**. Numbers are specified in E.164 format.',
  ),
  type: type('string').describe(
    'Possible values are:\n\n  - `text` - standard text.\n  - `unicode` - URLencoded   unicode  . This is valid for standard GSM, Arabic, Chinese, double-encoded characters and so on.\n  - `binary` - a binary message.\n',
  ),
  'udh?': type('string').describe('The hex encoded User Data Header, if type is binary'),
})

export type InboundMessage = typeof InboundMessageSchema.infer

export const MessageSchema = type({
  'account-ref?': type('string').describe(
    '**Advanced**: An optional string used to identify separate accounts using the SMS endpoint for billing purposes. To use this feature, please email [support@nexmo.com](mailto:support@nexmo.com)',
  ),
  'client-ref?': type('string').describe(
    'If a `client-ref` was included when sending the SMS, this field will be included and hold the value that was sent.',
  ),
  'message-id?': type('string').describe('The ID of the message'),
  'message-price?': type('string').describe('The estimated cost of the message'),
  'network?': type('string').describe('The estimated ID of the network of the recipient'),
  'remaining-balance?': type('string').describe('Your estimated remaining balance'),
  'status?': type('string').describe(
    'The status of the message. See [Troubleshooting Failed SMS](/messaging/sms/guides/troubleshooting-sms).',
  ),
  'to?': type('string').describe(
    'The number the message was sent to. Numbers are specified in E.164 format.',
  ),
})

export type Message = typeof MessageSchema.infer

export const NewMessageSchema = type({
  'account-ref?': type('string').describe(
    '**Advanced**: An optional string used to identify separate accounts using the SMS endpoint for billing purposes. To use this feature, please email [support@nexmo.com](mailto:support@nexmo.com)',
  ),
  api_key: type('string')
    .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
    .describe('Your API key'),
  'api_secret?': type('string')
    .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe('Your API secret. Required unless `sig` is provided'),
  'body?': type('string').describe(
    '**Advanced**: Hex encoded binary data. Depends on `type` parameter having the value `binary`.',
  ),
  'callback?': type('string').describe(
    '**Advanced**: The webhook endpoint the delivery receipt for this sms is sent to. This parameter overrides the webhook endpoint you set in Dashboard. Max 100 characters.',
  ),
  'client-ref?': type('string').describe(
    '**Advanced**: You can optionally include your own reference of up to 100 characters.',
  ),
  'content-id?': type('string').describe(
    '**Advanced**: A string parameter that satisfies regulatory requirements when sending an SMS to specific countries. For more information please refer to the [Country-Specific Outbound SMS Features](https://help.nexmo.com/hc/en-us/articles/115011781468)',
  ),
  'entity-id?': type('string').describe(
    '**Advanced**: A string parameter that satisfies regulatory requirements when sending an SMS to specific countries. For more information please refer to the [Country-Specific Outbound SMS Features](https://help.nexmo.com/hc/en-us/articles/115011781468)',
  ),
  from: type('string').describe(
    "The name or number the message should be sent from. Alphanumeric senderID's are not supported in all countries, see [Global Messaging](/messaging/sms/guides/global-messaging#country-specific-features) for more details. If alphanumeric, spaces will be ignored. Numbers are specified in E.164 format.",
  ),
  'message-class?': type('0 | 1 | 2 | 3').describe(
    '**Advanced**: The Data Coding Scheme value of the message',
  ),
  'protocol-id?': type('number.integer').describe(
    '**Advanced**: The value of the [protocol identifier](https://en.wikipedia.org/wiki/GSM_03.40#Protocol_Identifier) to use. Ensure that the value is aligned with `udh`.',
  ),
  'sig?': type('string')
    .narrow((data, ctx) => [...data].length >= 16 || ctx.mustBe('at least 16 characters'))
    .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
    .describe(
      'The hash of the request parameters in alphabetical order, a timestamp and the signature secret. See [Signing Requests](/concepts/guides/signing-messages) for more details.',
    ),
  'status-report-req?': type('boolean').describe(
    '**Advanced**: Boolean indicating if you like to receive a [Delivery Receipt](/messaging/sms/building-blocks/receive-a-delivery-receipt).',
  ),
  'text?': type('string').describe(
    'The body of the message being sent. If your message contains characters that can be encoded according to the GSM Standard and Extended tables then you can set the `type` to `text`. If your message contains characters outside this range, then you will need to set the `type` to `unicode`.',
  ),
  to: type('string')
    .and(/\d{7,15}/)
    .narrow((data, ctx) => [...data].length >= 7 || ctx.mustBe('at least 7 characters'))
    .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
    .describe(
      'The number that the message should be sent to. Numbers are specified in E.164 format.',
    ),
  'ttl?': type('number.integer >= 20000 & number.integer <= 604800000').describe(
    '**Advanced**: The duration in milliseconds the delivery of an SMS will be attempted.§§ By default Vonage attempts delivery for 72 hours, however the maximum effective value depends on the operator and is typically 24 - 48 hours. We recommend this value should be kept at its default or at least 30 minutes.',
  ),
  'type?': type("'text' | 'binary' | 'unicode'").describe(
    '**Advanced**: The format of the message body',
  ),
  'udh?': type('string').describe(
    '**Advanced**: Your custom Hex encoded [User Data Header](https://en.wikipedia.org/wiki/User_Data_Header). Depends on `type` parameter having the value `binary`.',
  ),
})

export type NewMessage = typeof NewMessageSchema.infer

export const SMSSchema = type({
  'message-count?': type('string').describe('The amount of messages in the request'),
  'messages?': type(MessageSchema).array(),
}).describe('Message sent')

export type SMS = typeof SMSSchema.infer

export const SMSXmlSchema = type({ 'messages?': type({ 'count?': 'number.integer' }) }).describe(
  'Message sent',
)

export type SMSXml = typeof SMSXmlSchema.infer

export const postFormatHandler = defineHandler({
  param: { '~standard': type({ format: "'json' | 'xml'" })['~standard'] },
  form: {
    '~standard': type({
      'account-ref?': type('string').describe(
        '**Advanced**: An optional string used to identify separate accounts using the SMS endpoint for billing purposes. To use this feature, please email [support@nexmo.com](mailto:support@nexmo.com)',
      ),
      api_key: type('string')
        .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
        .describe('Your API key'),
      'api_secret?': type('string')
        .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
        .describe('Your API secret. Required unless `sig` is provided'),
      'body?': type('string').describe(
        '**Advanced**: Hex encoded binary data. Depends on `type` parameter having the value `binary`.',
      ),
      'callback?': type('string').describe(
        '**Advanced**: The webhook endpoint the delivery receipt for this sms is sent to. This parameter overrides the webhook endpoint you set in Dashboard. Max 100 characters.',
      ),
      'client-ref?': type('string').describe(
        '**Advanced**: You can optionally include your own reference of up to 100 characters.',
      ),
      'content-id?': type('string').describe(
        '**Advanced**: A string parameter that satisfies regulatory requirements when sending an SMS to specific countries. For more information please refer to the [Country-Specific Outbound SMS Features](https://help.nexmo.com/hc/en-us/articles/115011781468)',
      ),
      'entity-id?': type('string').describe(
        '**Advanced**: A string parameter that satisfies regulatory requirements when sending an SMS to specific countries. For more information please refer to the [Country-Specific Outbound SMS Features](https://help.nexmo.com/hc/en-us/articles/115011781468)',
      ),
      from: type('string').describe(
        "The name or number the message should be sent from. Alphanumeric senderID's are not supported in all countries, see [Global Messaging](/messaging/sms/guides/global-messaging#country-specific-features) for more details. If alphanumeric, spaces will be ignored. Numbers are specified in E.164 format.",
      ),
      'message-class?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2 | 3')
        .describe('**Advanced**: The Data Coding Scheme value of the message'),
      'protocol-id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          '**Advanced**: The value of the [protocol identifier](https://en.wikipedia.org/wiki/GSM_03.40#Protocol_Identifier) to use. Ensure that the value is aligned with `udh`.',
        ),
      'sig?': type('string')
        .narrow((data, ctx) => [...data].length >= 16 || ctx.mustBe('at least 16 characters'))
        .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
        .describe(
          'The hash of the request parameters in alphabetical order, a timestamp and the signature secret. See [Signing Requests](/concepts/guides/signing-messages) for more details.',
        ),
      'status-report-req?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          '**Advanced**: Boolean indicating if you like to receive a [Delivery Receipt](/messaging/sms/building-blocks/receive-a-delivery-receipt).',
        ),
      'text?': type('string').describe(
        'The body of the message being sent. If your message contains characters that can be encoded according to the GSM Standard and Extended tables then you can set the `type` to `text`. If your message contains characters outside this range, then you will need to set the `type` to `unicode`.',
      ),
      to: type('string')
        .and(/\d{7,15}/)
        .narrow((data, ctx) => [...data].length >= 7 || ctx.mustBe('at least 7 characters'))
        .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
        .describe(
          'The number that the message should be sent to. Numbers are specified in E.164 format.',
        ),
      'ttl?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 20000 & number.integer <= 604800000')
        .describe(
          '**Advanced**: The duration in milliseconds the delivery of an SMS will be attempted.§§ By default Vonage attempts delivery for 72 hours, however the maximum effective value depends on the operator and is typically 24 - 48 hours. We recommend this value should be kept at its default or at least 30 minutes.',
        ),
      'type?': type("'text' | 'binary' | 'unicode'").describe(
        '**Advanced**: The format of the message body',
      ),
      'udh?': type('string').describe(
        '**Advanced**: Your custom Hex encoded [User Data Header](https://en.wikipedia.org/wiki/User_Data_Header). Depends on `type` parameter having the value `binary`.',
      ),
    })['~standard'],
  },
  response: { '~standard': type(SMSSchema).or(ErrorSchema)['~standard'] },
})

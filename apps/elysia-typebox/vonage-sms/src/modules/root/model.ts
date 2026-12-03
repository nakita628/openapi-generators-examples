import { t, type UnwrapSchema } from 'elysia'
import { ErrorSchema, SMSSchema } from '../../components/schemas'

export const RootModel = {
  sendAnSmsParams: t.Object({
    format: t.UnionEnum(['json', 'xml'], { example: 'json', default: 'json' }),
  }),
  sendAnSmsBody: t.Object({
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
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('0'), t.Literal('1'), t.Literal('2'), t.Literal('3')]),
            t.UnionEnum([0, 1, 2, 3], {
              description: '**Advanced**: The Data Coding Scheme value of the message',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 0 | 1 | 2 | 3 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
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
      t.BooleanString({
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
  }),
  sendAnSmsResponse200: t.Union([SMSSchema, ErrorSchema]),
} as const

export type RootModel = { [k in keyof typeof RootModel]: UnwrapSchema<(typeof RootModel)[k]> }

import { t } from 'elysia'

export const AccountUnauthorizedSchema = t.Object({
  'error-code': t.Optional(
    t.String({
      example: '401',
      description: 'The status code of the response. `200` indicates a successful request.',
    }),
  ),
  'error-code-label': t.Optional(
    t.String({ example: 'authentication failed', description: 'The status code description' }),
  ),
})

export const CountrySchema = t.String({
  minLength: 2,
  maxLength: 2,
  example: 'GB',
  description: 'The two character country code in ISO 3166-1 alpha-2 format',
})

export const AvailablenumberSchema = t.Object({
  cost: t.Optional(
    t.String({ example: '1.25', description: 'The monthly rental cost for this number, in Euros' }),
  ),
  country: t.Optional(CountrySchema),
  features: t.Optional(
    t.Array(t.String(), {
      example: ['VOICE', 'SMS', 'MMS'],
      description:
        'The capabilities of the number: `SMS` or `VOICE` or `SMS,VOICE` or `SMS,MMS` or `VOICE,MMS` or `SMS,MMS,VOICE`',
    }),
  ),
  msisdn: t.Optional(
    t.String({ example: '447700900000', description: 'An available inbound virtual number.' }),
  ),
  type: t.Optional(
    t.String({
      example: 'mobile-lvn',
      description: 'The type of number: `landline`, `landline-toll-free` or `mobile-lvn`',
    }),
  ),
})

export const AvailableNumbersSchema = t.Object({
  count: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1234,
      description: 'The total amount of numbers available in the pool.',
    }),
  ),
  numbers: t.Optional(
    t.Array(AvailablenumberSchema, {
      description: 'A paginated array of available numbers and their details.',
    }),
  ),
})

export const OwnednumberSchema = t.Object({
  country: t.Optional(CountrySchema),
  features: t.Optional(
    t.Array(t.String(), {
      example: ['VOICE', 'SMS', 'MMS'],
      description:
        'The capabilities of the number: `SMS` or `VOICE` or `SMS,VOICE` or `SMS,MMS` or `VOICE,MMS` or `SMS,MMS,VOICE`',
    }),
  ),
  messagesCallbackType: t.Optional(
    t.String({ example: 'app', description: 'The messages webhook type: always `app`' }),
  ),
  messagesCallbackValue: t.Optional(
    t.String({ example: 'aaaaaaaa-bbbb-cccc-dddd-0123456789ab', description: 'An Application ID' }),
  ),
  moHttpUrl: t.Optional(
    t.String({
      format: 'url',
      example: 'https://example.com/webhooks/inbound-sms',
      description: 'The URL of the webhook endpoint that handles inbound messages',
    }),
  ),
  msisdn: t.Optional(
    t.String({ example: '447700900000', description: 'An available inbound virtual number.' }),
  ),
  type: t.Optional(
    t.String({
      example: 'mobile-lvn',
      description: 'The type of number: `landline`, `landline-toll-free` or `mobile-lvn`',
    }),
  ),
  voiceCallbackType: t.Optional(
    t.String({ example: 'app', description: 'The voice webhook type: `sip`, `tel`, or `app`' }),
  ),
  voiceCallbackValue: t.Optional(
    t.String({
      example: 'aaaaaaaa-bbbb-cccc-dddd-0123456789ab',
      description: 'A SIP URI, telephone number or Application ID',
    }),
  ),
})

export const InboundNumbersSchema = t.Object({
  count: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The total amount of numbers owned by the account',
    }),
  ),
  numbers: t.Optional(
    t.Array(OwnednumberSchema, { description: 'A paginated array of numbers and their details' }),
  ),
})

export const NumberDetailsSchema = t.Object({
  country: CountrySchema,
  msisdn: t.String({
    example: '447700900000',
    description: 'An available inbound virtual number.',
  }),
  target_api_key: t.Optional(
    t.String({
      example: '1a2345b7',
      description:
        'If you’d like to perform an action on a subaccount, provide the `api_key` of that account here. If you’d like to perform an action on your own account, you do not need to provide this field.',
    }),
  ),
})

export const NumberDetailsUpdateSchema = t.Object({
  app_id: t.Optional(
    t.String({
      example: 'aaaaaaaa-bbbb-cccc-dddd-0123456789abc',
      description: 'The Application that will handle inbound traffic to this number.',
    }),
  ),
  country: CountrySchema,
  messagesCallbackType: t.Optional(
    t.Literal('app', {
      example: 'app',
      description:
        '<strong>DEPRECATED</strong> - We recommend that you use `app_id` instead.\n\nSpecifies the Messages webhook type (always `app`) associated with this\nnumber and must be used with the `messagesCallbackValue` parameter.\n',
      deprecated: true,
    }),
  ),
  messagesCallbackValue: t.Optional(
    t.String({
      example: 'aaaaaaaa-bbbb-cccc-dddd-0123456789ab',
      description:
        '<strong>DEPRECATED</strong> - We recommend that you use `app_id` instead.\n\nSpecifies the Application ID of your Messages application.\nIt must be used with the `messagesCallbackType` parameter.\n',
      deprecated: true,
    }),
  ),
  moHttpUrl: t.Optional(
    t.String({
      example: 'https://example.com/webhooks/inbound-sms',
      description:
        "An URL-encoded URI to the webhook endpoint that handles inbound messages. Your webhook endpoint must be active before you make this request. Vonage makes a `GET` request to the endpoint and checks that it returns a `200 OK` response. Set this parameter's value to an empty string to remove the webhook.",
    }),
  ),
  moSmppSysType: t.Optional(
    t.String({
      example: 'inbound',
      description: 'The associated system type for your SMPP client',
    }),
  ),
  msisdn: t.String({
    example: '447700900000',
    description: 'An available inbound virtual number.',
  }),
  voiceCallbackType: t.Optional(
    t.UnionEnum(['sip', 'tel', 'app'], {
      example: 'tel',
      description:
        'Specify whether inbound voice calls on your number are forwarded\nto a SIP or a telephone number.  This must be used with the\n`voiceCallbackValue` parameter. If set, `sip` or `tel` are\nprioritized over the Voice capability in your Application.\n\n*Note: The `app` value is deprecated and will be removed in future.*\n',
      default: undefined,
    }),
  ),
  voiceCallbackValue: t.Optional(
    t.String({
      example: '447700900000',
      description:
        'A SIP URI or telephone number. Must be used with the `voiceCallbackType` parameter.',
    }),
  ),
  voiceStatusCallback: t.Optional(
    t.String({
      example: 'https://example.com/webhooks/status',
      description: 'A webhook URI for Vonage to send a request to when a call ends',
    }),
  ),
})

export const ResponseSchema = t.Object({
  'error-code': t.Optional(
    t.String({
      example: '200',
      description: 'The status code of the response. `200` indicates a successful request.',
    }),
  ),
  'error-code-label': t.Optional(
    t.String({ example: 'success', description: 'The status code description' }),
  ),
})

export const Response420Schema = t.Object({
  'error-code': t.Optional(
    t.String({
      example: '420',
      description: 'The status code of the response. `200` indicates a successful request.',
    }),
  ),
  'error-code-label': t.Optional(
    t.String({
      example:
        'Numbers from this country can be requested from the Dashboard (https://dashboard.nexmo.com/buy-numbers) as they require a valid local address to be provided before being purchased.',
      description:
        'More detail about what happened. For example you may need to request the number via the dashboard, or you may already own this number.',
    }),
  ),
})

export const UnauthorizedSchema = t.Object({
  'error-code': t.Optional(
    t.String({
      example: '401',
      description: 'The status code of the response. `200` indicates a successful request.',
    }),
  ),
  'error-code-label': t.Optional(
    t.String({ example: 'authentication failed', description: 'The status code description' }),
  ),
})

import { t, type UnwrapSchema } from 'elysia'

export const NumberModel = {
  buyANumberBody: t.Object({
    country: t.String({
      minLength: 2,
      maxLength: 2,
      example: 'GB',
      description: 'The two character country code in ISO 3166-1 alpha-2 format',
    }),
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
  }),
  cancelANumberBody: t.Object({
    country: t.String({
      minLength: 2,
      maxLength: 2,
      example: 'GB',
      description: 'The two character country code in ISO 3166-1 alpha-2 format',
    }),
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
  }),
  getAvailableNumbersQuery: t.Object({
    country: t.String({
      minLength: 2,
      maxLength: 2,
      example: 'GB',
      description: 'The two character country code in ISO 3166-1 alpha-2 format',
    }),
    type: t.Optional(
      t.UnionEnum(['landline', 'mobile-lvn', 'landline-toll-free'], { default: undefined }),
    ),
    pattern: t.Optional(t.String()),
    search_pattern: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('0'), t.Literal('1'), t.Literal('2')]),
            t.UnionEnum([0, 1, 2], { default: 0 }),
          ]),
        )
        .Decode((v): 0 | 1 | 2 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    features: t.Optional(
      t.UnionEnum(['SMS', 'VOICE', 'SMS,VOICE', 'MMS', 'SMS,MMS', 'VOICE,MMS', 'SMS,MMS,VOICE'], {
        default: undefined,
      }),
    ),
    size: t.Optional(t.Integer({ maximum: 100, default: 10 })),
    index: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
  }),
  updateANumberBody: t.Object({
    app_id: t.Optional(
      t.String({
        example: 'aaaaaaaa-bbbb-cccc-dddd-0123456789abc',
        description: 'The Application that will handle inbound traffic to this number.',
      }),
    ),
    country: t.String({
      minLength: 2,
      maxLength: 2,
      example: 'GB',
      description: 'The two character country code in ISO 3166-1 alpha-2 format',
    }),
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
  }),
} as const

export type NumberModel = { [k in keyof typeof NumberModel]: UnwrapSchema<(typeof NumberModel)[k]> }

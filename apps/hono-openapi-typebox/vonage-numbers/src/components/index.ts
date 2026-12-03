import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AccountUnauthorizedSchema = Type.Object(
  {
    'error-code': Type.Optional(
      Type.String({
        description: 'The status code of the response. `200` indicates a successful request.',
        examples: ['401'],
      }),
    ),
    'error-code-label': Type.Optional(
      Type.String({
        description: 'The status code description',
        examples: ['authentication failed'],
      }),
    ),
  },
  { ref: 'account-unauthorized' },
)

export type AccountUnauthorized = Static<typeof AccountUnauthorizedSchema>

export const CountrySchema = Type.String({
  ref: 'country',
  minLength: 2,
  maxLength: 2,
  description: 'The two character country code in ISO 3166-1 alpha-2 format',
  examples: ['GB'],
})

export type Country = Static<typeof CountrySchema>

export const AvailablenumberSchema = Type.Object(
  {
    cost: Type.Optional(
      Type.String({
        description: 'The monthly rental cost for this number, in Euros',
        examples: ['1.25'],
      }),
    ),
    country: Type.Optional(CountrySchema),
    features: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The capabilities of the number: `SMS` or `VOICE` or `SMS,VOICE` or `SMS,MMS` or `VOICE,MMS` or `SMS,MMS,VOICE`',
        examples: [['VOICE', 'SMS', 'MMS']],
      }),
    ),
    msisdn: Type.Optional(
      Type.String({
        description: 'An available inbound virtual number.',
        examples: ['447700900000'],
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The type of number: `landline`, `landline-toll-free` or `mobile-lvn`',
        examples: ['mobile-lvn'],
      }),
    ),
  },
  { ref: 'availablenumber' },
)

export type Availablenumber = Static<typeof AvailablenumberSchema>

export const AvailableNumbersSchema = Type.Object(
  {
    count: Type.Optional(
      Type.Integer({
        description: 'The total amount of numbers available in the pool.',
        examples: [1234],
      }),
    ),
    numbers: Type.Optional(
      Type.Array(AvailablenumberSchema, {
        description: 'A paginated array of available numbers and their details.',
      }),
    ),
  },
  { ref: 'available-numbers' },
)

export type AvailableNumbers = Static<typeof AvailableNumbersSchema>

export const OwnednumberSchema = Type.Object(
  {
    country: Type.Optional(CountrySchema),
    features: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The capabilities of the number: `SMS` or `VOICE` or `SMS,VOICE` or `SMS,MMS` or `VOICE,MMS` or `SMS,MMS,VOICE`',
        examples: [['VOICE', 'SMS', 'MMS']],
      }),
    ),
    messagesCallbackType: Type.Optional(
      Type.String({ description: 'The messages webhook type: always `app`', examples: ['app'] }),
    ),
    messagesCallbackValue: Type.Optional(
      Type.String({
        description: 'An Application ID',
        examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
      }),
    ),
    moHttpUrl: Type.Optional(
      Type.String({
        description: 'The URL of the webhook endpoint that handles inbound messages',
        examples: ['https://example.com/webhooks/inbound-sms'],
      }),
    ),
    msisdn: Type.Optional(
      Type.String({
        description: 'An available inbound virtual number.',
        examples: ['447700900000'],
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The type of number: `landline`, `landline-toll-free` or `mobile-lvn`',
        examples: ['mobile-lvn'],
      }),
    ),
    voiceCallbackType: Type.Optional(
      Type.String({
        description: 'The voice webhook type: `sip`, `tel`, or `app`',
        examples: ['app'],
      }),
    ),
    voiceCallbackValue: Type.Optional(
      Type.String({
        description: 'A SIP URI, telephone number or Application ID',
        examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
      }),
    ),
  },
  { ref: 'ownednumber' },
)

export type Ownednumber = Static<typeof OwnednumberSchema>

export const InboundNumbersSchema = Type.Object(
  {
    count: Type.Optional(
      Type.Integer({
        description: 'The total amount of numbers owned by the account',
        examples: [1],
      }),
    ),
    numbers: Type.Optional(
      Type.Array(OwnednumberSchema, {
        description: 'A paginated array of numbers and their details',
      }),
    ),
  },
  { ref: 'inbound-numbers' },
)

export type InboundNumbers = Static<typeof InboundNumbersSchema>

export const NumberDetailsSchema = Type.Object(
  {
    country: CountrySchema,
    msisdn: Type.String({
      description: 'An available inbound virtual number.',
      examples: ['447700900000'],
    }),
    target_api_key: Type.Optional(
      Type.String({
        description:
          'If you’d like to perform an action on a subaccount, provide the `api_key` of that account here. If you’d like to perform an action on your own account, you do not need to provide this field.',
        examples: ['1a2345b7'],
      }),
    ),
  },
  { ref: 'number-details' },
)

export type NumberDetails = Static<typeof NumberDetailsSchema>

export const NumberDetailsUpdateSchema = Type.Object(
  {
    app_id: Type.Optional(
      Type.String({
        description: 'The Application that will handle inbound traffic to this number.',
        examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789abc'],
      }),
    ),
    country: CountrySchema,
    messagesCallbackType: Type.Optional(
      Type.Literal('app', {
        description:
          '<strong>DEPRECATED</strong> - We recommend that you use `app_id` instead.\n\nSpecifies the Messages webhook type (always `app`) associated with this\nnumber and must be used with the `messagesCallbackValue` parameter.\n',
        examples: ['app'],
        deprecated: true,
      }),
    ),
    messagesCallbackValue: Type.Optional(
      Type.String({
        description:
          '<strong>DEPRECATED</strong> - We recommend that you use `app_id` instead.\n\nSpecifies the Application ID of your Messages application.\nIt must be used with the `messagesCallbackType` parameter.\n',
        examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
        deprecated: true,
      }),
    ),
    moHttpUrl: Type.Optional(
      Type.String({
        description:
          "An URL-encoded URI to the webhook endpoint that handles inbound messages. Your webhook endpoint must be active before you make this request. Vonage makes a `GET` request to the endpoint and checks that it returns a `200 OK` response. Set this parameter's value to an empty string to remove the webhook.",
        examples: ['https://example.com/webhooks/inbound-sms'],
      }),
    ),
    moSmppSysType: Type.Optional(
      Type.String({
        description: 'The associated system type for your SMPP client',
        examples: ['inbound'],
      }),
    ),
    msisdn: Type.String({
      description: 'An available inbound virtual number.',
      examples: ['447700900000'],
    }),
    voiceCallbackType: Type.Optional(
      Type.Union([Type.Literal('sip'), Type.Literal('tel'), Type.Literal('app')], {
        description:
          'Specify whether inbound voice calls on your number are forwarded\nto a SIP or a telephone number.  This must be used with the\n`voiceCallbackValue` parameter. If set, `sip` or `tel` are\nprioritized over the Voice capability in your Application.\n\n*Note: The `app` value is deprecated and will be removed in future.*\n',
        examples: ['tel'],
      }),
    ),
    voiceCallbackValue: Type.Optional(
      Type.String({
        description:
          'A SIP URI or telephone number. Must be used with the `voiceCallbackType` parameter.',
        examples: ['447700900000'],
      }),
    ),
    voiceStatusCallback: Type.Optional(
      Type.String({
        description: 'A webhook URI for Vonage to send a request to when a call ends',
        examples: ['https://example.com/webhooks/status'],
      }),
    ),
  },
  { ref: 'number-details-update' },
)

export type NumberDetailsUpdate = Static<typeof NumberDetailsUpdateSchema>

export const ResponseSchema = Type.Object(
  {
    'error-code': Type.Optional(
      Type.String({
        description: 'The status code of the response. `200` indicates a successful request.',
        examples: ['200'],
      }),
    ),
    'error-code-label': Type.Optional(
      Type.String({ description: 'The status code description', examples: ['success'] }),
    ),
  },
  { ref: 'response' },
)

export type Response = Static<typeof ResponseSchema>

export const Response420Schema = Type.Object(
  {
    'error-code': Type.Optional(
      Type.String({
        description: 'The status code of the response. `200` indicates a successful request.',
        examples: ['420'],
      }),
    ),
    'error-code-label': Type.Optional(
      Type.String({
        description:
          'More detail about what happened. For example you may need to request the number via the dashboard, or you may already own this number.',
        examples: [
          'Numbers from this country can be requested from the Dashboard (https://dashboard.nexmo.com/buy-numbers) as they require a valid local address to be provided before being purchased.',
        ],
      }),
    ),
  },
  { ref: 'response420' },
)

export type Response420 = Static<typeof Response420Schema>

export const UnauthorizedSchema = Type.Object(
  {
    'error-code': Type.Optional(
      Type.String({
        description: 'The status code of the response. `200` indicates a successful request.',
        examples: ['401'],
      }),
    ),
    'error-code-label': Type.Optional(
      Type.String({
        description: 'The status code description',
        examples: ['authentication failed'],
      }),
    ),
  },
  { ref: 'unauthorized' },
)

export type Unauthorized = Static<typeof UnauthorizedSchema>

export const ApplicationIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CountryParamsSchema = resolver(toStandardSchemaV1(CountrySchema))
export const HasApplicationParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const IndexParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const MsisdnParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PatternParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SearchPatternParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], { default: 0 })),
  ),
)
export const SizeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
          (value) => Number(value) <= 100,
          () => 'must be <= 100',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const TypeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('landline'),
      Type.Literal('mobile-lvn'),
      Type.Literal('landline-toll-free'),
    ]),
  ),
)

export const ApiKeySecurityScheme = {
  description:
    'You can find your API key in the [developer dashboard](https://dashboard.nexmo.com)',
  in: 'query',
  name: 'api_key',
  type: 'apiKey',
}
export const ApiSecretSecurityScheme = {
  description:
    'You can find your API secret in the [developer dashboard](https://dashboard.nexmo.com)',
  in: 'query',
  name: 'api_secret',
  type: 'apiKey',
}

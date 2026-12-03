import { type } from 'arktype'

export const AccountUnauthorizedSchema = type({
  'error-code?': type('string').describe(
    'The status code of the response. `200` indicates a successful request.',
  ),
  'error-code-label?': type('string').describe('The status code description'),
})

export type AccountUnauthorizedSchema = typeof AccountUnauthorizedSchema.infer

export const CountrySchema = type('string')
  .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'))
  .describe('The two character country code in ISO 3166-1 alpha-2 format')

export type CountrySchema = typeof CountrySchema.infer

export const AvailablenumberSchema = type({
  'cost?': type('string').describe('The monthly rental cost for this number, in Euros'),
  'country?': CountrySchema,
  'features?': type('string[]').describe(
    'The capabilities of the number: `SMS` or `VOICE` or `SMS,VOICE` or `SMS,MMS` or `VOICE,MMS` or `SMS,MMS,VOICE`',
  ),
  'msisdn?': type('string').describe('An available inbound virtual number.'),
  'type?': type('string').describe(
    'The type of number: `landline`, `landline-toll-free` or `mobile-lvn`',
  ),
})

export type AvailablenumberSchema = typeof AvailablenumberSchema.infer

export const AvailableNumbersSchema = type({
  'count?': type('number.integer').describe('The total amount of numbers available in the pool.'),
  'numbers?': type(AvailablenumberSchema)
    .array()
    .describe('A paginated array of available numbers and their details.'),
})

export type AvailableNumbersSchema = typeof AvailableNumbersSchema.infer

export const OwnednumberSchema = type({
  'country?': CountrySchema,
  'features?': type('string[]').describe(
    'The capabilities of the number: `SMS` or `VOICE` or `SMS,VOICE` or `SMS,MMS` or `VOICE,MMS` or `SMS,MMS,VOICE`',
  ),
  'messagesCallbackType?': type('string').describe('The messages webhook type: always `app`'),
  'messagesCallbackValue?': type('string').describe('An Application ID'),
  'moHttpUrl?': type('string.url').describe(
    'The URL of the webhook endpoint that handles inbound messages',
  ),
  'msisdn?': type('string').describe('An available inbound virtual number.'),
  'type?': type('string').describe(
    'The type of number: `landline`, `landline-toll-free` or `mobile-lvn`',
  ),
  'voiceCallbackType?': type('string').describe('The voice webhook type: `sip`, `tel`, or `app`'),
  'voiceCallbackValue?': type('string').describe('A SIP URI, telephone number or Application ID'),
})

export type OwnednumberSchema = typeof OwnednumberSchema.infer

export const InboundNumbersSchema = type({
  'count?': type('number.integer').describe('The total amount of numbers owned by the account'),
  'numbers?': type(OwnednumberSchema)
    .array()
    .describe('A paginated array of numbers and their details'),
})

export type InboundNumbersSchema = typeof InboundNumbersSchema.infer

export const NumberDetailsSchema = type({
  country: CountrySchema,
  msisdn: type('string').describe('An available inbound virtual number.'),
  'target_api_key?': type('string').describe(
    'If you’d like to perform an action on a subaccount, provide the `api_key` of that account here. If you’d like to perform an action on your own account, you do not need to provide this field.',
  ),
})

export type NumberDetailsSchema = typeof NumberDetailsSchema.infer

export const NumberDetailsUpdateSchema = type({
  'app_id?': type('string').describe(
    'The Application that will handle inbound traffic to this number.',
  ),
  country: CountrySchema,
  'messagesCallbackType?': type("'app'").describe(
    '<strong>DEPRECATED</strong> - We recommend that you use `app_id` instead.\n\nSpecifies the Messages webhook type (always `app`) associated with this\nnumber and must be used with the `messagesCallbackValue` parameter.\n',
  ),
  'messagesCallbackValue?': type('string').describe(
    '<strong>DEPRECATED</strong> - We recommend that you use `app_id` instead.\n\nSpecifies the Application ID of your Messages application.\nIt must be used with the `messagesCallbackType` parameter.\n',
  ),
  'moHttpUrl?': type('string').describe(
    "An URL-encoded URI to the webhook endpoint that handles inbound messages. Your webhook endpoint must be active before you make this request. Vonage makes a `GET` request to the endpoint and checks that it returns a `200 OK` response. Set this parameter's value to an empty string to remove the webhook.",
  ),
  'moSmppSysType?': type('string').describe('The associated system type for your SMPP client'),
  msisdn: type('string').describe('An available inbound virtual number.'),
  'voiceCallbackType?': type("'sip' | 'tel' | 'app'").describe(
    'Specify whether inbound voice calls on your number are forwarded\nto a SIP or a telephone number.  This must be used with the\n`voiceCallbackValue` parameter. If set, `sip` or `tel` are\nprioritized over the Voice capability in your Application.\n\n*Note: The `app` value is deprecated and will be removed in future.*\n',
  ),
  'voiceCallbackValue?': type('string').describe(
    'A SIP URI or telephone number. Must be used with the `voiceCallbackType` parameter.',
  ),
  'voiceStatusCallback?': type('string').describe(
    'A webhook URI for Vonage to send a request to when a call ends',
  ),
})

export type NumberDetailsUpdateSchema = typeof NumberDetailsUpdateSchema.infer

export const ResponseSchema = type({
  'error-code?': type('string').describe(
    'The status code of the response. `200` indicates a successful request.',
  ),
  'error-code-label?': type('string').describe('The status code description'),
})

export type ResponseSchema = typeof ResponseSchema.infer

export const Response420Schema = type({
  'error-code?': type('string').describe(
    'The status code of the response. `200` indicates a successful request.',
  ),
  'error-code-label?': type('string').describe(
    'More detail about what happened. For example you may need to request the number via the dashboard, or you may already own this number.',
  ),
})

export type Response420Schema = typeof Response420Schema.infer

export const UnauthorizedSchema = type({
  'error-code?': type('string').describe(
    'The status code of the response. `200` indicates a successful request.',
  ),
  'error-code-label?': type('string').describe('The status code description'),
})

export type UnauthorizedSchema = typeof UnauthorizedSchema.infer

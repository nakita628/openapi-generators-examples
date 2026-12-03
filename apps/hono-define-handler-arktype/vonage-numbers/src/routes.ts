import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AccountUnauthorizedSchema = type({
  'error-code?': type('string').describe(
    'The status code of the response. `200` indicates a successful request.',
  ),
  'error-code-label?': type('string').describe('The status code description'),
})

export type AccountUnauthorized = typeof AccountUnauthorizedSchema.infer

export const CountrySchema = type('string')
  .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'))
  .describe('The two character country code in ISO 3166-1 alpha-2 format')

export type Country = typeof CountrySchema.infer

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

export type Availablenumber = typeof AvailablenumberSchema.infer

export const AvailableNumbersSchema = type({
  'count?': type('number.integer').describe('The total amount of numbers available in the pool.'),
  'numbers?': type(AvailablenumberSchema)
    .array()
    .describe('A paginated array of available numbers and their details.'),
})

export type AvailableNumbers = typeof AvailableNumbersSchema.infer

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

export type Ownednumber = typeof OwnednumberSchema.infer

export const InboundNumbersSchema = type({
  'count?': type('number.integer').describe('The total amount of numbers owned by the account'),
  'numbers?': type(OwnednumberSchema)
    .array()
    .describe('A paginated array of numbers and their details'),
})

export type InboundNumbers = typeof InboundNumbersSchema.infer

export const NumberDetailsSchema = type({
  country: CountrySchema,
  msisdn: type('string').describe('An available inbound virtual number.'),
  'target_api_key?': type('string').describe(
    'If you’d like to perform an action on a subaccount, provide the `api_key` of that account here. If you’d like to perform an action on your own account, you do not need to provide this field.',
  ),
})

export type NumberDetails = typeof NumberDetailsSchema.infer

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

export type NumberDetailsUpdate = typeof NumberDetailsUpdateSchema.infer

export const ResponseSchema = type({
  'error-code?': type('string').describe(
    'The status code of the response. `200` indicates a successful request.',
  ),
  'error-code-label?': type('string').describe('The status code description'),
})

export type Response = typeof ResponseSchema.infer

export const Response420Schema = type({
  'error-code?': type('string').describe(
    'The status code of the response. `200` indicates a successful request.',
  ),
  'error-code-label?': type('string').describe(
    'More detail about what happened. For example you may need to request the number via the dashboard, or you may already own this number.',
  ),
})

export type Response420 = typeof Response420Schema.infer

export const UnauthorizedSchema = type({
  'error-code?': type('string').describe(
    'The status code of the response. `200` indicates a successful request.',
  ),
  'error-code-label?': type('string').describe('The status code description'),
})

export type Unauthorized = typeof UnauthorizedSchema.infer

export const ApplicationIdParamsSchema = type('string')
export const CountryParamsSchema = CountrySchema
export const HasApplicationParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const IndexParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const MsisdnParamsSchema = type('string')
export const PatternParamsSchema = type('string')
export const SearchPatternParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('0 | 1 | 2')
export const SizeParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer <= 100')
export const TypeParamsSchema = type("'landline' | 'mobile-lvn' | 'landline-toll-free'")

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

export const getAccountNumbersHandler = defineHandler({
  query: {
    '~standard': type({
      'application_id?': 'string',
      'has_application?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'country?': CountrySchema,
      'pattern?': 'string',
      'search_pattern?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 100'),
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': InboundNumbersSchema['~standard'] },
})

export const postNumberBuyHandler = defineHandler({
  form: { '~standard': NumberDetailsSchema['~standard'] },
  response: { '~standard': ResponseSchema['~standard'] },
})

export const postNumberCancelHandler = defineHandler({
  form: { '~standard': NumberDetailsSchema['~standard'] },
  response: { '~standard': ResponseSchema['~standard'] },
})

export const getNumberSearchHandler = defineHandler({
  query: {
    '~standard': type({
      country: CountrySchema,
      'type?': "'landline' | 'mobile-lvn' | 'landline-toll-free'",
      'pattern?': 'string',
      'search_pattern?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2'),
      'features?':
        "'SMS' | 'VOICE' | 'SMS,VOICE' | 'MMS' | 'SMS,MMS' | 'VOICE,MMS' | 'SMS,MMS,VOICE'",
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 100'),
      'index?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': AvailableNumbersSchema['~standard'] },
})

export const postNumberUpdateHandler = defineHandler({
  form: { '~standard': NumberDetailsUpdateSchema['~standard'] },
  response: { '~standard': ResponseSchema['~standard'] },
})

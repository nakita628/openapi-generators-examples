import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ErrorDetailSchema = type({
  'code?': type('string').describe('The status code associated with the error detail'),
  'context?': type({ '[string]': 'string[]' }).describe('Context about the error condition'),
  'in?': type('string').describe(
    'The name of the field or parameter in which the error was found.',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error',
  ),
}).describe(
  'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
)

export type ErrorDetail = typeof ErrorDetailSchema.infer

export const ErrorSchema = type({
  category: type('string').describe('The error category'),
  'context?': type({ '[string]': 'string[]' }).describe('Context about the error condition'),
  correlationId: type('string.uuid').describe(
    'A unique identifier for the request. Include this value with any error reports or support tickets',
  ),
  'errors?': type(ErrorDetailSchema).array().describe('further information about the error'),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error',
  ),
}).describe(
  'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
)

export type Error = typeof ErrorSchema.infer

export const ForecastTypeDealSplitPropertiesSchema = type({
  dealCustomAmountProperty: type('string').describe(
    'A string representing a custom amount property for a deal.',
  ),
  dealCustomAmountPropertyInHomeCurrency: type('string').describe(
    'A string representing a custom amount property for a deal, expressed in the home currency.',
  ),
  dealCustomDateProperty: type('string').describe(
    'A string representing a custom date property for a deal.',
  ),
  dealSplitCustomAmountProperty: type('string').describe(
    'A string representing a custom amount property for a deal split.',
  ),
  dealSplitCustomAmountPropertyInHomeCurrency: type('string').describe(
    'A string representing a custom amount property for a deal split, expressed in the home currency.',
  ),
  dealSplitWeightedCustomAmountProperty: type('string').describe(
    'A string representing a weighted custom amount property for a deal split.',
  ),
  dealSplitWeightedCustomAmountPropertyInHomeCurrency: type('string').describe(
    'A string representing a weighted custom amount property for a deal split, expressed in the home currency.',
  ),
})

export type ForecastTypeDealSplitProperties = typeof ForecastTypeDealSplitPropertiesSchema.infer

export const ForecastTypeSettingPublicResponseSchema = type({
  'amountInHomeCurrencyProperty?': type('string').describe(
    'A string representing the property for the amount in the home currency.',
  ),
  amountOrDatePropertyRestrictedForUser: type('boolean').describe(
    'A boolean indicating whether the amount or date property is restricted for the user.',
  ),
  amountProperty: type('string').describe(
    'The property used to represent the amount in the forecast, specified as a string.',
  ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the forecast type was created, in ISO 8601 format.'),
  createdAtTimestamp: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'An integer representing the timestamp of creation, in milliseconds since the Unix epoch.',
    ),
  createdBy: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the ID of the user who created the forecast type.',
  ),
  dateProperty: type('string').describe(
    'The property used to represent the date in the forecast, specified as a string.',
  ),
  'dealSplitProperties?': ForecastTypeDealSplitPropertiesSchema,
  defaultType: type('boolean').describe(
    'A boolean indicating whether this forecast type is the default.',
  ),
  forecastName: type('string').describe('The name of the forecast type, represented as a string.'),
  forecastTypeId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('An integer identifier for the forecast type.'),
  id: type('string').describe('A string identifier for the forecast type setting.'),
  objectTypeId: type('string').describe(
    'A string identifier for the object type associated with the forecast.',
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the forecast type was last updated, in ISO 8601 format.'),
  updatedBy: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the ID of the user who last updated the forecast type.',
  ),
  updatedTimestamp: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'An integer representing the timestamp of the last update, in milliseconds since the Unix epoch.',
    ),
  'weightedAmountInHomeCurrencyProperty?': type('string').describe(
    'A string representing the property for the weighted amount in the home currency.',
  ),
  'weightedAmountProperty?': type('string').describe(
    'The property representing the weighted amount, specified as a string.',
  ),
})

export type ForecastTypeSettingPublicResponse = typeof ForecastTypeSettingPublicResponseSchema.infer

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: { 'crm.objects.forecasts.read': '', 'crm.schemas.forecasts.read': '' },
    },
  },
  'x-hubspot-app-availability': {
    'crm.objects.forecasts.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.schemas.forecasts.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const getForecastSettings202609ForecastTypesHandler = defineHandler({
  response: { '~standard': ForecastTypeSettingPublicResponseSchema['~standard'] },
})

export const getForecastSettings202609ForecastTypesForecastTypeIdHandler = defineHandler({
  param: {
    '~standard': type({
      forecastTypeId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': ForecastTypeSettingPublicResponseSchema['~standard'] },
})

import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const NetworkObjectSchema = type({
  'currency?': type('string').describe('The currency used for prices for this network.'),
  'mcc?': type('string').describe(
    'The [Mobile Country Code](https://en.wikipedia.org/wiki/Mobile_country_code) of the operator.',
  ),
  'mnc?': type('string').describe('The Mobile Network Code of the operator.'),
  'networkCode?': type('string').describe(
    'The Mobile Country Code and Mobile Network Code combined to give a unique reference for the operator.',
  ),
  'networkName?': type('string').describe('The company/organisational name of the operator.'),
  'price?': type('string').describe('The cost to send a message or make a call to this network'),
  'type?': type('string').describe('The type of network: mobile or landline.'),
})

export type NetworkObject = typeof NetworkObjectSchema.infer

export const CountryObjectSchema = type({
  'countryDisplayName?': type('string').describe('Readable country name.'),
  'countryName?': type('string').describe('Readable country name.'),
  'currency?': type('string').describe(
    'The currency that your account is being billed in (by default `Euros—EUR`). Can change in the Dashboard to US Dollars—USD.',
  ),
  'defaultPrice?': type('string').describe('The default price.'),
  'dialingPrefix?': type('string').describe('The dialling prefix.'),
  'networks?': type(NetworkObjectSchema).array().describe('An array of network objects'),
})

export type CountryObject = typeof CountryObjectSchema.infer

export const PricingCountriesResponseSchema = type({
  'count?': type('string').describe('The number of countries retrieved.'),
  'countries?': type(CountryObjectSchema).array().describe('A list of countries.'),
})

export type PricingCountriesResponse = typeof PricingCountriesResponseSchema.infer

export const PricingCountryResponseSchema = type({
  'countryCode?': type('string').describe('Two letter country code.'),
  'countryDisplayName?': type('string').describe('Readable country name.'),
  'countryName?': type('string').describe('Readable country name.'),
  'currency?': type('string').describe(
    'The currency that your account is being billed in (by default `Euros—EUR`). Can change in the Dashboard to US Dollars—USD.',
  ),
  'defaultPrice?': type('string').describe('The default price.'),
  'dialingPrefix?': type('string').describe('The dialling prefix.'),
  'networks?': type(NetworkObjectSchema).array().describe('An array of network objects'),
})

export type PricingCountryResponse = typeof PricingCountryResponseSchema.infer

export const ApiKeyParamsSchema = type('string')
export const ApiSecretParamsSchema = type('string')
export const TypeParamsSchema = type('string')

export const BadRequestErrorResponse = {
  content: {
    'application/json': {
      schema: type({
        error_title: 'string',
        invalid_parameters: type({ 'message?': 'string', 'parameter?': 'string' }),
        type: 'string',
      }),
    },
  },
  description: 'Bad request. You probably provided an invalid parameter.',
}
export const NotFoundErrorResponse = { description: 'The page you requested was not found' }
export const TooManyRequestsErrorResponse = {
  description: 'You made too many requests. The API is rate limited to one request per second.',
}
export const UnauthorizedErrorResponse = {
  content: {
    'application/json': {
      schema: type({ code: 'string', currency: 'string', 'error-code-label': 'string' }),
    },
  },
  description: 'You did not provide valid credentials',
}

export const getGetFullPricingOutboundTypeHandler = defineHandler({
  param: { '~standard': type({ type: 'string' })['~standard'] },
  query: { '~standard': type({ api_key: 'string', api_secret: 'string' })['~standard'] },
  response: { '~standard': PricingCountriesResponseSchema['~standard'] },
})

export const getGetPrefixPricingOutboundTypeHandler = defineHandler({
  param: { '~standard': type({ type: 'string' })['~standard'] },
  query: {
    '~standard': type({ api_key: 'string', api_secret: 'string', prefix: 'string' })['~standard'],
  },
  response: { '~standard': PricingCountriesResponseSchema['~standard'] },
})

export const getGetPricingOutboundTypeHandler = defineHandler({
  param: { '~standard': type({ type: 'string' })['~standard'] },
  query: {
    '~standard': type({ api_key: 'string', api_secret: 'string', country: 'string' })['~standard'],
  },
  response: { '~standard': PricingCountryResponseSchema['~standard'] },
})

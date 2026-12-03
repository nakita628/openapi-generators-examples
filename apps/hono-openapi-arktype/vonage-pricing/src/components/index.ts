import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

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
}).configure({ ref: 'NetworkObject' })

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
}).configure({ ref: 'CountryObject' })

export type CountryObject = typeof CountryObjectSchema.infer

export const PricingCountriesResponseSchema = type({
  'count?': type('string').describe('The number of countries retrieved.'),
  'countries?': type(CountryObjectSchema).array().describe('A list of countries.'),
}).configure({ ref: 'PricingCountriesResponse' })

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
}).configure({ ref: 'PricingCountryResponse' })

export type PricingCountryResponse = typeof PricingCountryResponseSchema.infer

export const ApiKeyParamsSchema = resolver(type('string'))
export const ApiSecretParamsSchema = resolver(type('string'))
export const TypeParamsSchema = resolver(type('string'))

export const BadRequestErrorResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          error_title: 'string',
          invalid_parameters: type({ 'message?': 'string', 'parameter?': 'string' }),
          type: 'string',
        }),
      ),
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
      schema: resolver(type({ code: 'string', currency: 'string', 'error-code-label': 'string' })),
    },
  },
  description: 'You did not provide valid credentials',
}

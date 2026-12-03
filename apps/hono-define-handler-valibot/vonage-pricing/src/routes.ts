import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const NetworkObjectSchema = v.partial(
  v.object({
    currency: v.pipe(
      v.string(),
      v.description('The currency used for prices for this network.'),
      v.metadata({ examples: ['EUR'] }),
    ),
    mcc: v.pipe(
      v.string(),
      v.description(
        'The [Mobile Country Code](https://en.wikipedia.org/wiki/Mobile_country_code) of the operator.',
      ),
      v.metadata({ examples: ['302'] }),
    ),
    mnc: v.pipe(
      v.string(),
      v.description('The Mobile Network Code of the operator.'),
      v.metadata({ examples: ['530'] }),
    ),
    networkCode: v.pipe(
      v.string(),
      v.description(
        'The Mobile Country Code and Mobile Network Code combined to give a unique reference for the operator.',
      ),
      v.metadata({ examples: ['302530'] }),
    ),
    networkName: v.pipe(
      v.string(),
      v.description('The company/organisational name of the operator.'),
      v.metadata({ examples: ['Keewaytinook Okimakanak'] }),
    ),
    price: v.pipe(
      v.string(),
      v.description('The cost to send a message or make a call to this network'),
      v.metadata({ examples: ['0.00590000'] }),
    ),
    type: v.pipe(
      v.string(),
      v.description('The type of network: mobile or landline.'),
      v.metadata({ examples: ['mobile'] }),
    ),
  }),
)

export type NetworkObject = v.InferOutput<typeof NetworkObjectSchema>

export const CountryObjectSchema = v.partial(
  v.object({
    countryDisplayName: v.pipe(
      v.string(),
      v.description('Readable country name.'),
      v.metadata({ examples: ['Canada'] }),
    ),
    countryName: v.pipe(
      v.string(),
      v.description('Readable country name.'),
      v.metadata({ examples: ['Canada'] }),
    ),
    currency: v.pipe(
      v.string(),
      v.description(
        'The currency that your account is being billed in (by default `Euros—EUR`). Can change in the Dashboard to US Dollars—USD.',
      ),
      v.metadata({ examples: ['EUR'] }),
    ),
    defaultPrice: v.pipe(
      v.string(),
      v.description('The default price.'),
      v.metadata({ examples: ['0.00620000'] }),
    ),
    dialingPrefix: v.pipe(
      v.string(),
      v.description('The dialling prefix.'),
      v.metadata({ examples: ['1'] }),
    ),
    networks: v.pipe(v.array(NetworkObjectSchema), v.description('An array of network objects')),
  }),
)

export type CountryObject = v.InferOutput<typeof CountryObjectSchema>

export const PricingCountriesResponseSchema = v.partial(
  v.object({
    count: v.pipe(
      v.string(),
      v.description('The number of countries retrieved.'),
      v.metadata({ examples: ['243'] }),
    ),
    countries: v.pipe(v.array(CountryObjectSchema), v.description('A list of countries.')),
  }),
)

export type PricingCountriesResponse = v.InferOutput<typeof PricingCountriesResponseSchema>

export const PricingCountryResponseSchema = v.partial(
  v.object({
    countryCode: v.pipe(
      v.string(),
      v.description('Two letter country code.'),
      v.metadata({ examples: ['CA'] }),
    ),
    countryDisplayName: v.pipe(
      v.string(),
      v.description('Readable country name.'),
      v.metadata({ examples: ['Canada'] }),
    ),
    countryName: v.pipe(
      v.string(),
      v.description('Readable country name.'),
      v.metadata({ examples: ['Canada'] }),
    ),
    currency: v.pipe(
      v.string(),
      v.description(
        'The currency that your account is being billed in (by default `Euros—EUR`). Can change in the Dashboard to US Dollars—USD.',
      ),
      v.metadata({ examples: ['EUR'] }),
    ),
    defaultPrice: v.pipe(
      v.string(),
      v.description('The default price.'),
      v.metadata({ examples: ['0.00620000'] }),
    ),
    dialingPrefix: v.pipe(
      v.string(),
      v.description('The dialling prefix.'),
      v.metadata({ examples: ['1'] }),
    ),
    networks: v.pipe(v.array(NetworkObjectSchema), v.description('An array of network objects')),
  }),
)

export type PricingCountryResponse = v.InferOutput<typeof PricingCountryResponseSchema>

export const ApiKeyParamsSchema = v.string()
export const ApiSecretParamsSchema = v.string()
export const TypeParamsSchema = v.string()

export const BadRequestErrorResponse = {
  content: {
    'application/json': {
      schema: v.object({
        error_title: v.pipe(v.string(), v.metadata({ examples: ['Bad Request'] })),
        invalid_parameters: v.partial(
          v.object({
            message: v.pipe(v.string(), v.metadata({ examples: ['Is required'] })),
            parameter: v.pipe(v.string(), v.metadata({ examples: ['country'] })),
          }),
        ),
        type: v.pipe(v.string(), v.metadata({ examples: ['BAD_REQUEST'] })),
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
      schema: v.object({
        code: v.pipe(v.string(), v.metadata({ examples: ['401'] })),
        currency: v.pipe(v.string(), v.metadata({ examples: ['EUR'] })),
        'error-code-label': v.pipe(v.string(), v.metadata({ examples: ['authentication failed'] })),
      }),
    },
  },
  description: 'You did not provide valid credentials',
}

export const getGetFullPricingOutboundTypeHandler = defineHandler({
  param: v.object({ type: v.string() }),
  query: v.object({ api_key: v.string(), api_secret: v.string() }),
  response: PricingCountriesResponseSchema,
})

export const getGetPrefixPricingOutboundTypeHandler = defineHandler({
  param: v.object({ type: v.string() }),
  query: v.object({ api_key: v.string(), api_secret: v.string(), prefix: v.string() }),
  response: PricingCountriesResponseSchema,
})

export const getGetPricingOutboundTypeHandler = defineHandler({
  param: v.object({ type: v.string() }),
  query: v.object({ api_key: v.string(), api_secret: v.string(), country: v.string() }),
  response: PricingCountryResponseSchema,
})

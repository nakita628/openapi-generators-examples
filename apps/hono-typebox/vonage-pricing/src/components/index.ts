import { Type, type Static } from 'typebox'

export const NetworkObjectSchema = Type.Object({
  currency: Type.Optional(
    Type.String({
      description: 'The currency used for prices for this network.',
      examples: ['EUR'],
    }),
  ),
  mcc: Type.Optional(
    Type.String({
      description:
        'The [Mobile Country Code](https://en.wikipedia.org/wiki/Mobile_country_code) of the operator.',
      examples: ['302'],
    }),
  ),
  mnc: Type.Optional(
    Type.String({ description: 'The Mobile Network Code of the operator.', examples: ['530'] }),
  ),
  networkCode: Type.Optional(
    Type.String({
      description:
        'The Mobile Country Code and Mobile Network Code combined to give a unique reference for the operator.',
      examples: ['302530'],
    }),
  ),
  networkName: Type.Optional(
    Type.String({
      description: 'The company/organisational name of the operator.',
      examples: ['Keewaytinook Okimakanak'],
    }),
  ),
  price: Type.Optional(
    Type.String({
      description: 'The cost to send a message or make a call to this network',
      examples: ['0.00590000'],
    }),
  ),
  type: Type.Optional(
    Type.String({ description: 'The type of network: mobile or landline.', examples: ['mobile'] }),
  ),
})

export type NetworkObject = Static<typeof NetworkObjectSchema>

export const CountryObjectSchema = Type.Object({
  countryDisplayName: Type.Optional(
    Type.String({ description: 'Readable country name.', examples: ['Canada'] }),
  ),
  countryName: Type.Optional(
    Type.String({ description: 'Readable country name.', examples: ['Canada'] }),
  ),
  currency: Type.Optional(
    Type.String({
      description:
        'The currency that your account is being billed in (by default `Euros—EUR`). Can change in the Dashboard to US Dollars—USD.',
      examples: ['EUR'],
    }),
  ),
  defaultPrice: Type.Optional(
    Type.String({ description: 'The default price.', examples: ['0.00620000'] }),
  ),
  dialingPrefix: Type.Optional(
    Type.String({ description: 'The dialling prefix.', examples: ['1'] }),
  ),
  networks: Type.Optional(
    Type.Array(NetworkObjectSchema, { description: 'An array of network objects' }),
  ),
})

export type CountryObject = Static<typeof CountryObjectSchema>

export const PricingCountriesResponseSchema = Type.Object({
  count: Type.Optional(
    Type.String({ description: 'The number of countries retrieved.', examples: ['243'] }),
  ),
  countries: Type.Optional(
    Type.Array(CountryObjectSchema, { description: 'A list of countries.' }),
  ),
})

export type PricingCountriesResponse = Static<typeof PricingCountriesResponseSchema>

export const PricingCountryResponseSchema = Type.Object({
  countryCode: Type.Optional(
    Type.String({ description: 'Two letter country code.', examples: ['CA'] }),
  ),
  countryDisplayName: Type.Optional(
    Type.String({ description: 'Readable country name.', examples: ['Canada'] }),
  ),
  countryName: Type.Optional(
    Type.String({ description: 'Readable country name.', examples: ['Canada'] }),
  ),
  currency: Type.Optional(
    Type.String({
      description:
        'The currency that your account is being billed in (by default `Euros—EUR`). Can change in the Dashboard to US Dollars—USD.',
      examples: ['EUR'],
    }),
  ),
  defaultPrice: Type.Optional(
    Type.String({ description: 'The default price.', examples: ['0.00620000'] }),
  ),
  dialingPrefix: Type.Optional(
    Type.String({ description: 'The dialling prefix.', examples: ['1'] }),
  ),
  networks: Type.Optional(
    Type.Array(NetworkObjectSchema, { description: 'An array of network objects' }),
  ),
})

export type PricingCountryResponse = Static<typeof PricingCountryResponseSchema>

export const ApiKeyParamsSchema = Type.String()
export const ApiSecretParamsSchema = Type.String()
export const TypeParamsSchema = Type.String()

export const BadRequestErrorResponse = {
  content: {
    'application/json': {
      schema: Type.Object({
        error_title: Type.String({ examples: ['Bad Request'] }),
        invalid_parameters: Type.Object({
          message: Type.Optional(Type.String({ examples: ['Is required'] })),
          parameter: Type.Optional(Type.String({ examples: ['country'] })),
        }),
        type: Type.String({ examples: ['BAD_REQUEST'] }),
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
      schema: Type.Object({
        code: Type.String({ examples: ['401'] }),
        currency: Type.String({ examples: ['EUR'] }),
        'error-code-label': Type.String({ examples: ['authentication failed'] }),
      }),
    },
  },
  description: 'You did not provide valid credentials',
}

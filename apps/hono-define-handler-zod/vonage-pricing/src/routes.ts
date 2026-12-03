import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const NetworkObjectSchema = z.object({
  currency: z
    .string()
    .meta({ description: 'The currency used for prices for this network.', examples: ['EUR'] })
    .exactOptional(),
  mcc: z
    .string()
    .meta({
      description:
        'The [Mobile Country Code](https://en.wikipedia.org/wiki/Mobile_country_code) of the operator.',
      examples: ['302'],
    })
    .exactOptional(),
  mnc: z
    .string()
    .meta({ description: 'The Mobile Network Code of the operator.', examples: ['530'] })
    .exactOptional(),
  networkCode: z
    .string()
    .meta({
      description:
        'The Mobile Country Code and Mobile Network Code combined to give a unique reference for the operator.',
      examples: ['302530'],
    })
    .exactOptional(),
  networkName: z
    .string()
    .meta({
      description: 'The company/organisational name of the operator.',
      examples: ['Keewaytinook Okimakanak'],
    })
    .exactOptional(),
  price: z
    .string()
    .meta({
      description: 'The cost to send a message or make a call to this network',
      examples: ['0.00590000'],
    })
    .exactOptional(),
  type: z
    .string()
    .meta({ description: 'The type of network: mobile or landline.', examples: ['mobile'] })
    .exactOptional(),
})

export type NetworkObject = z.infer<typeof NetworkObjectSchema>

export const CountryObjectSchema = z.object({
  countryDisplayName: z
    .string()
    .meta({ description: 'Readable country name.', examples: ['Canada'] })
    .exactOptional(),
  countryName: z
    .string()
    .meta({ description: 'Readable country name.', examples: ['Canada'] })
    .exactOptional(),
  currency: z
    .string()
    .meta({
      description:
        'The currency that your account is being billed in (by default `Euros—EUR`). Can change in the Dashboard to US Dollars—USD.',
      examples: ['EUR'],
    })
    .exactOptional(),
  defaultPrice: z
    .string()
    .meta({ description: 'The default price.', examples: ['0.00620000'] })
    .exactOptional(),
  dialingPrefix: z
    .string()
    .meta({ description: 'The dialling prefix.', examples: ['1'] })
    .exactOptional(),
  networks: z
    .array(NetworkObjectSchema)
    .meta({ description: 'An array of network objects' })
    .exactOptional(),
})

export type CountryObject = z.infer<typeof CountryObjectSchema>

export const PricingCountriesResponseSchema = z.object({
  count: z
    .string()
    .meta({ description: 'The number of countries retrieved.', examples: ['243'] })
    .exactOptional(),
  countries: z
    .array(CountryObjectSchema)
    .meta({ description: 'A list of countries.' })
    .exactOptional(),
})

export type PricingCountriesResponse = z.infer<typeof PricingCountriesResponseSchema>

export const PricingCountryResponseSchema = z.object({
  countryCode: z
    .string()
    .meta({ description: 'Two letter country code.', examples: ['CA'] })
    .exactOptional(),
  countryDisplayName: z
    .string()
    .meta({ description: 'Readable country name.', examples: ['Canada'] })
    .exactOptional(),
  countryName: z
    .string()
    .meta({ description: 'Readable country name.', examples: ['Canada'] })
    .exactOptional(),
  currency: z
    .string()
    .meta({
      description:
        'The currency that your account is being billed in (by default `Euros—EUR`). Can change in the Dashboard to US Dollars—USD.',
      examples: ['EUR'],
    })
    .exactOptional(),
  defaultPrice: z
    .string()
    .meta({ description: 'The default price.', examples: ['0.00620000'] })
    .exactOptional(),
  dialingPrefix: z
    .string()
    .meta({ description: 'The dialling prefix.', examples: ['1'] })
    .exactOptional(),
  networks: z
    .array(NetworkObjectSchema)
    .meta({ description: 'An array of network objects' })
    .exactOptional(),
})

export type PricingCountryResponse = z.infer<typeof PricingCountryResponseSchema>

export const ApiKeyParamsSchema = z.string()
export const ApiSecretParamsSchema = z.string()
export const TypeParamsSchema = z.string()

export const BadRequestErrorResponse = {
  content: {
    'application/json': {
      schema: z.object({
        error_title: z.string().meta({ examples: ['Bad Request'] }),
        invalid_parameters: z.object({
          message: z
            .string()
            .meta({ examples: ['Is required'] })
            .exactOptional(),
          parameter: z
            .string()
            .meta({ examples: ['country'] })
            .exactOptional(),
        }),
        type: z.string().meta({ examples: ['BAD_REQUEST'] }),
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
      schema: z.object({
        code: z.string().meta({ examples: ['401'] }),
        currency: z.string().meta({ examples: ['EUR'] }),
        'error-code-label': z.string().meta({ examples: ['authentication failed'] }),
      }),
    },
  },
  description: 'You did not provide valid credentials',
}

export const getGetFullPricingOutboundTypeHandler = defineHandler({
  param: z.object({ type: z.string() }),
  query: z.object({ api_key: z.string(), api_secret: z.string() }),
  response: PricingCountriesResponseSchema,
})

export const getGetPrefixPricingOutboundTypeHandler = defineHandler({
  param: z.object({ type: z.string() }),
  query: z.object({ api_key: z.string(), api_secret: z.string(), prefix: z.string() }),
  response: PricingCountriesResponseSchema,
})

export const getGetPricingOutboundTypeHandler = defineHandler({
  param: z.object({ type: z.string() }),
  query: z.object({ api_key: z.string(), api_secret: z.string(), country: z.string() }),
  response: PricingCountryResponseSchema,
})

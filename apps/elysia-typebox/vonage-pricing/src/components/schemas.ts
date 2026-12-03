import { t } from 'elysia'

export const NetworkObjectSchema = t.Object({
  currency: t.Optional(
    t.String({ example: 'EUR', description: 'The currency used for prices for this network.' }),
  ),
  mcc: t.Optional(
    t.String({
      example: '302',
      description:
        'The [Mobile Country Code](https://en.wikipedia.org/wiki/Mobile_country_code) of the operator.',
    }),
  ),
  mnc: t.Optional(
    t.String({ example: '530', description: 'The Mobile Network Code of the operator.' }),
  ),
  networkCode: t.Optional(
    t.String({
      example: '302530',
      description:
        'The Mobile Country Code and Mobile Network Code combined to give a unique reference for the operator.',
    }),
  ),
  networkName: t.Optional(
    t.String({
      example: 'Keewaytinook Okimakanak',
      description: 'The company/organisational name of the operator.',
    }),
  ),
  price: t.Optional(
    t.String({
      example: '0.00590000',
      description: 'The cost to send a message or make a call to this network',
    }),
  ),
  type: t.Optional(
    t.String({ example: 'mobile', description: 'The type of network: mobile or landline.' }),
  ),
})

export const CountryObjectSchema = t.Object({
  countryDisplayName: t.Optional(
    t.String({ example: 'Canada', description: 'Readable country name.' }),
  ),
  countryName: t.Optional(t.String({ example: 'Canada', description: 'Readable country name.' })),
  currency: t.Optional(
    t.String({
      example: 'EUR',
      description:
        'The currency that your account is being billed in (by default `Euros—EUR`). Can change in the Dashboard to US Dollars—USD.',
    }),
  ),
  defaultPrice: t.Optional(t.String({ example: '0.00620000', description: 'The default price.' })),
  dialingPrefix: t.Optional(t.String({ example: '1', description: 'The dialling prefix.' })),
  networks: t.Optional(
    t.Array(NetworkObjectSchema, { description: 'An array of network objects' }),
  ),
})

export const PricingCountriesResponseSchema = t.Object({
  count: t.Optional(
    t.String({ example: '243', description: 'The number of countries retrieved.' }),
  ),
  countries: t.Optional(t.Array(CountryObjectSchema, { description: 'A list of countries.' })),
})

export const PricingCountryResponseSchema = t.Object({
  countryCode: t.Optional(t.String({ example: 'CA', description: 'Two letter country code.' })),
  countryDisplayName: t.Optional(
    t.String({ example: 'Canada', description: 'Readable country name.' }),
  ),
  countryName: t.Optional(t.String({ example: 'Canada', description: 'Readable country name.' })),
  currency: t.Optional(
    t.String({
      example: 'EUR',
      description:
        'The currency that your account is being billed in (by default `Euros—EUR`). Can change in the Dashboard to US Dollars—USD.',
    }),
  ),
  defaultPrice: t.Optional(t.String({ example: '0.00620000', description: 'The default price.' })),
  dialingPrefix: t.Optional(t.String({ example: '1', description: 'The dialling prefix.' })),
  networks: t.Optional(
    t.Array(NetworkObjectSchema, { description: 'An array of network objects' }),
  ),
})

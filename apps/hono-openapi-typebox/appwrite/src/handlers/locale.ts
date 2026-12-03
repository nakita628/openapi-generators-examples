import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CountryListSchema,
  ContinentListSchema,
  LanguageListSchema,
  CurrencyListSchema,
  PhoneListSchema,
  LocaleCodeListSchema,
  LocaleSchema,
} from '../components'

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

export const localeHandler = new Hono()
  .get(
    '/locale',
    describeRoute({
      summary: 'Get user locale',
      operationId: 'localeGet',
      tags: ['locale'],
      description:
        'Get the current user location based on IP. Returns an object with user country code, country name, continent name, continent code, ip address and suggested currency. You can use the locale header to get the data in a supported language.\n\n([IP Geolocation by DB-IP](https://db-ip.com))',
      responses: {
        '200': {
          description: 'Locale',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(LocaleSchema)) } },
        },
      },
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/locale/codes',
    describeRoute({
      summary: 'List locale codes',
      operationId: 'localeListCodes',
      tags: ['locale'],
      description:
        'List of all locale codes in [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes).',
      responses: {
        '200': {
          description: 'Locale codes list',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LocaleCodeListSchema)) },
          },
        },
      },
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/locale/continents',
    describeRoute({
      summary: 'List continents',
      operationId: 'localeListContinents',
      tags: ['locale'],
      description:
        'List of all continents. You can use the locale header to get the data in a supported language.',
      responses: {
        '200': {
          description: 'Continents List',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ContinentListSchema)) },
          },
        },
      },
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/locale/countries',
    describeRoute({
      summary: 'List countries',
      operationId: 'localeListCountries',
      tags: ['locale'],
      description:
        'List of all countries. You can use the locale header to get the data in a supported language.',
      responses: {
        '200': {
          description: 'Countries List',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CountryListSchema)) },
          },
        },
      },
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/locale/countries/eu',
    describeRoute({
      summary: 'List EU countries',
      operationId: 'localeListCountriesEU',
      tags: ['locale'],
      description:
        'List of all countries that are currently members of the EU. You can use the locale header to get the data in a supported language.',
      responses: {
        '200': {
          description: 'Countries List',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CountryListSchema)) },
          },
        },
      },
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/locale/countries/phones',
    describeRoute({
      summary: 'List countries phone codes',
      operationId: 'localeListCountriesPhones',
      tags: ['locale'],
      description:
        'List of all countries phone codes. You can use the locale header to get the data in a supported language.',
      responses: {
        '200': {
          description: 'Phones List',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PhoneListSchema)) },
          },
        },
      },
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/locale/currencies',
    describeRoute({
      summary: 'List currencies',
      operationId: 'localeListCurrencies',
      tags: ['locale'],
      description:
        'List of all currencies, including currency symbol, name, plural, and decimal digits for all major and minor currencies. You can use the locale header to get the data in a supported language.',
      responses: {
        '200': {
          description: 'Currencies List',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CurrencyListSchema)) },
          },
        },
      },
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/locale/languages',
    describeRoute({
      summary: 'List languages',
      operationId: 'localeListLanguages',
      tags: ['locale'],
      description:
        'List of all languages classified by ISO 639-1 including 2-letter code, name in English, and name in the respective language.',
      responses: {
        '200': {
          description: 'Languages List',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LanguageListSchema)) },
          },
        },
      },
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )

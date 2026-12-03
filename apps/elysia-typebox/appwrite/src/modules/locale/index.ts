import { Elysia } from 'elysia'
import {
  ContinentSchema,
  ContinentListSchema,
  CountrySchema,
  CountryListSchema,
  CurrencySchema,
  CurrencyListSchema,
  LanguageSchema,
  LanguageListSchema,
  LocaleSchema,
  LocaleCodeSchema,
  LocaleCodeListSchema,
  PhoneSchema,
  PhoneListSchema,
} from '../../components/schemas'
import { LocaleModel } from './model'

export const locale = new Elysia()
  .model({
    Continent: ContinentSchema,
    ContinentList: ContinentListSchema,
    Country: CountrySchema,
    CountryList: CountryListSchema,
    Currency: CurrencySchema,
    CurrencyList: CurrencyListSchema,
    Language: LanguageSchema,
    LanguageList: LanguageListSchema,
    Locale: LocaleSchema,
    LocaleCode: LocaleCodeSchema,
    LocaleCodeList: LocaleCodeListSchema,
    Phone: PhoneSchema,
    PhoneList: PhoneListSchema,
  })
  .get('/locale', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Locale' },
    detail: {
      tags: ['locale'],
      summary: 'Get user locale',
      description:
        'Get the current user location based on IP. Returns an object with user country code, country name, continent name, continent code, ip address and suggested currency. You can use the locale header to get the data in a supported language.\n\n([IP Geolocation by DB-IP](https://db-ip.com))',
      operationId: 'localeGet',
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    },
  })
  .get('/locale/codes', () => { throw new Error('Not implemented') }, {
    response: { 200: 'LocaleCodeList' },
    detail: {
      tags: ['locale'],
      summary: 'List locale codes',
      description:
        'List of all locale codes in [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes).',
      operationId: 'localeListCodes',
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    },
  })
  .get('/locale/continents', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ContinentList' },
    detail: {
      tags: ['locale'],
      summary: 'List continents',
      description:
        'List of all continents. You can use the locale header to get the data in a supported language.',
      operationId: 'localeListContinents',
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    },
  })
  .get('/locale/countries', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CountryList' },
    detail: {
      tags: ['locale'],
      summary: 'List countries',
      description:
        'List of all countries. You can use the locale header to get the data in a supported language.',
      operationId: 'localeListCountries',
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    },
  })
  .get('/locale/countries/eu', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CountryList' },
    detail: {
      tags: ['locale'],
      summary: 'List EU countries',
      description:
        'List of all countries that are currently members of the EU. You can use the locale header to get the data in a supported language.',
      operationId: 'localeListCountriesEU',
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    },
  })
  .get('/locale/countries/phones', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PhoneList' },
    detail: {
      tags: ['locale'],
      summary: 'List countries phone codes',
      description:
        'List of all countries phone codes. You can use the locale header to get the data in a supported language.',
      operationId: 'localeListCountriesPhones',
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    },
  })
  .get('/locale/currencies', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CurrencyList' },
    detail: {
      tags: ['locale'],
      summary: 'List currencies',
      description:
        'List of all currencies, including currency symbol, name, plural, and decimal digits for all major and minor currencies. You can use the locale header to get the data in a supported language.',
      operationId: 'localeListCurrencies',
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    },
  })
  .get('/locale/languages', () => { throw new Error('Not implemented') }, {
    response: { 200: 'LanguageList' },
    detail: {
      tags: ['locale'],
      summary: 'List languages',
      description:
        'List of all languages classified by ISO 639-1 including 2-letter code, name in English, and name in the respective language.',
      operationId: 'localeListLanguages',
      security: [{ Project: [], Session: [], Key: [], JWT: [] }],
    },
  })

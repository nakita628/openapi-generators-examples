import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const StateSchema = type({
  'label?': type('string').describe('The localized name of the state, province, or territory'),
  'stateKey?': type('string').describe('The state code'),
})

export type State = typeof StateSchema.infer

export const CountrySchema = type({
  'callingCode?': type('string').describe(
    'The calling code prefix used for phone numbers in this country',
  ),
  'countryKey?': type('string').describe('The ISO country-code'),
  'label?': type('string').describe('The localized name of the country'),
  'states?': type(StateSchema).array().describe('List of states/provinces in this country'),
})

export type Country = typeof CountrySchema.infer

export const ArrayOfCountrySchema = type(CountrySchema).array()

export type ArrayOfCountry = typeof ArrayOfCountrySchema.infer

export const CountrySummarySchema = type({
  'callingCode?': type('string').describe(
    'The calling code prefix used for phone numbers in this country',
  ),
  'countryKey?': type('string').describe('The ISO country-code'),
  'label?': type('string').describe('The localized name of the country'),
})

export type CountrySummary = typeof CountrySummarySchema.infer

export const ArrayOfCountrySummarySchema = type(CountrySummarySchema).array()

export type ArrayOfCountrySummary = typeof ArrayOfCountrySummarySchema.infer

export const ErrorFieldSchema = type({
  code: type('string').describe(
    'Short identifier for the error, suitable for indicating the specific error within client code',
  ),
  'message?': type('string').describe(
    'Human-readable, English description of the problem with the contents of the field',
  ),
  path: type('string').describe(
    'JSONPath referring to the field within the submitted data containing an error',
  ),
})

export type ErrorField = typeof ErrorFieldSchema.infer

export const ErrorSchema = type({
  code: type('string').describe(
    'Short identifier for the error, suitable for indicating the specific error within client code',
  ),
  'fields?': type(ErrorFieldSchema)
    .array()
    .describe('List of the specific fields, and the errors found with their contents'),
  'message?': type('string').describe('Human-readable, English description of the error'),
  'stack?': type('string[]').describe(
    'Stack trace indicating where the error occurred.<br/>\nNOTE: This attribute <strong>MAY</strong> be included for Development and Test environments.\nHowever, it <strong>MUST NOT</strong> be exposed from OTE nor Production systems',
  ),
})

export type Error = typeof ErrorSchema.infer

export const ErrorLimitSchema = type({
  code: type('string').describe(
    'Short identifier for the error, suitable for indicating the specific error within client code',
  ),
  'fields?': type(ErrorFieldSchema)
    .array()
    .describe('List of the specific fields, and the errors found with their contents'),
  'message?': type('string').describe('Human-readable, English description of the error'),
  retryAfterSec: type('number.integer').describe(
    'Number of seconds to wait before attempting a similar request',
  ),
  'stack?': type('string[]').describe(
    'Stack trace indicating where the error occurred.<br/>\nNOTE: This attribute <strong>MAY</strong> be included for Development and Test environments.\nHowever, it <strong>MUST NOT</strong> be exposed from OTE nor Production systems',
  ),
})

export type ErrorLimit = typeof ErrorLimitSchema.infer

export const getV1CountriesHandler = defineHandler({
  query: {
    '~standard': type({
      marketId: 'string',
      'regionTypeId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'regionName?': 'string',
      'sort?': "'key' | 'label'",
      'order?': "'ascending' | 'descending'",
    })['~standard'],
  },
  response: { '~standard': ArrayOfCountrySummarySchema['~standard'] },
})

export const getV1CountriesCountryKeyHandler = defineHandler({
  param: { '~standard': type({ countryKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      marketId: 'string',
      'sort?': "'key' | 'label'",
      'order?': "'ascending' | 'descending'",
    })['~standard'],
  },
  response: { '~standard': ArrayOfCountrySchema['~standard'] },
})

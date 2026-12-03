import { Schema } from 'effect'

export const StateSchema = Schema.Struct({
  label: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The localized name of the state, province, or territory',
    }),
  ),
  stateKey: Schema.optionalKey(Schema.String.annotate({ description: 'The state code' })),
}).annotate({ identifier: 'State' })

export type State = Schema.Schema.Type<typeof StateSchema>

export const CountrySchema = Schema.Struct({
  callingCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The calling code prefix used for phone numbers in this country',
    }),
  ),
  countryKey: Schema.optionalKey(Schema.String.annotate({ description: 'The ISO country-code' })),
  label: Schema.optionalKey(
    Schema.String.annotate({ description: 'The localized name of the country' }),
  ),
  states: Schema.optionalKey(
    Schema.Array(StateSchema).annotate({ description: 'List of states/provinces in this country' }),
  ),
}).annotate({ identifier: 'Country' })

export type Country = Schema.Schema.Type<typeof CountrySchema>

export const ArrayOfCountrySchema = Schema.Array(CountrySchema).annotate({
  identifier: 'ArrayOfCountry',
})

export type ArrayOfCountry = Schema.Schema.Type<typeof ArrayOfCountrySchema>

export const CountrySummarySchema = Schema.Struct({
  callingCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The calling code prefix used for phone numbers in this country',
    }),
  ),
  countryKey: Schema.optionalKey(Schema.String.annotate({ description: 'The ISO country-code' })),
  label: Schema.optionalKey(
    Schema.String.annotate({ description: 'The localized name of the country' }),
  ),
}).annotate({ identifier: 'CountrySummary' })

export type CountrySummary = Schema.Schema.Type<typeof CountrySummarySchema>

export const ArrayOfCountrySummarySchema = Schema.Array(CountrySummarySchema).annotate({
  identifier: 'ArrayOfCountrySummary',
})

export type ArrayOfCountrySummary = Schema.Schema.Type<typeof ArrayOfCountrySummarySchema>

export const ErrorFieldSchema = Schema.Struct({
  code: Schema.String.annotate({
    description:
      'Short identifier for the error, suitable for indicating the specific error within client code',
  }),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Human-readable, English description of the problem with the contents of the field',
    }),
  ),
  path: Schema.String.annotate({
    description: 'JSONPath referring to the field within the submitted data containing an error',
  }),
}).annotate({ identifier: 'ErrorField' })

export type ErrorField = Schema.Schema.Type<typeof ErrorFieldSchema>

export const ErrorSchema = Schema.Struct({
  code: Schema.String.annotate({
    description:
      'Short identifier for the error, suitable for indicating the specific error within client code',
  }),
  fields: Schema.optionalKey(
    Schema.Array(ErrorFieldSchema).annotate({
      description: 'List of the specific fields, and the errors found with their contents',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human-readable, English description of the error' }),
  ),
  stack: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Stack trace indicating where the error occurred.<br/>\nNOTE: This attribute <strong>MAY</strong> be included for Development and Test environments.\nHowever, it <strong>MUST NOT</strong> be exposed from OTE nor Production systems',
    }),
  ),
}).annotate({ identifier: 'Error' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const ErrorLimitSchema = Schema.Struct({
  code: Schema.String.annotate({
    description:
      'Short identifier for the error, suitable for indicating the specific error within client code',
  }),
  fields: Schema.optionalKey(
    Schema.Array(ErrorFieldSchema).annotate({
      description: 'List of the specific fields, and the errors found with their contents',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human-readable, English description of the error' }),
  ),
  retryAfterSec: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of seconds to wait before attempting a similar request',
  }),
  stack: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Stack trace indicating where the error occurred.<br/>\nNOTE: This attribute <strong>MAY</strong> be included for Development and Test environments.\nHowever, it <strong>MUST NOT</strong> be exposed from OTE nor Production systems',
    }),
  ),
}).annotate({ identifier: 'ErrorLimit' })

export type ErrorLimit = Schema.Schema.Type<typeof ErrorLimitSchema>

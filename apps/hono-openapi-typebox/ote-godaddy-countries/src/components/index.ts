import { Type, type Static } from 'typebox'

export const StateSchema = Type.Object(
  {
    label: Type.Optional(
      Type.String({ description: 'The localized name of the state, province, or territory' }),
    ),
    stateKey: Type.Optional(Type.String({ description: 'The state code' })),
  },
  { ref: 'State' },
)

export type State = Static<typeof StateSchema>

export const CountrySchema = Type.Object(
  {
    callingCode: Type.Optional(
      Type.String({
        description: 'The calling code prefix used for phone numbers in this country',
      }),
    ),
    countryKey: Type.Optional(Type.String({ description: 'The ISO country-code' })),
    label: Type.Optional(Type.String({ description: 'The localized name of the country' })),
    states: Type.Optional(
      Type.Array(StateSchema, { description: 'List of states/provinces in this country' }),
    ),
  },
  { ref: 'Country' },
)

export type Country = Static<typeof CountrySchema>

export const ArrayOfCountrySchema = Type.Array(CountrySchema, { ref: 'ArrayOfCountry' })

export type ArrayOfCountry = Static<typeof ArrayOfCountrySchema>

export const CountrySummarySchema = Type.Object(
  {
    callingCode: Type.Optional(
      Type.String({
        description: 'The calling code prefix used for phone numbers in this country',
      }),
    ),
    countryKey: Type.Optional(Type.String({ description: 'The ISO country-code' })),
    label: Type.Optional(Type.String({ description: 'The localized name of the country' })),
  },
  { ref: 'CountrySummary' },
)

export type CountrySummary = Static<typeof CountrySummarySchema>

export const ArrayOfCountrySummarySchema = Type.Array(CountrySummarySchema, {
  ref: 'ArrayOfCountrySummary',
})

export type ArrayOfCountrySummary = Static<typeof ArrayOfCountrySummarySchema>

export const ErrorFieldSchema = Type.Object(
  {
    code: Type.String({
      description:
        'Short identifier for the error, suitable for indicating the specific error within client code',
    }),
    message: Type.Optional(
      Type.String({
        description:
          'Human-readable, English description of the problem with the contents of the field',
      }),
    ),
    path: Type.String({
      description: 'JSONPath referring to the field within the submitted data containing an error',
    }),
  },
  { ref: 'ErrorField' },
)

export type ErrorField = Static<typeof ErrorFieldSchema>

export const ErrorSchema = Type.Object(
  {
    code: Type.String({
      description:
        'Short identifier for the error, suitable for indicating the specific error within client code',
    }),
    fields: Type.Optional(
      Type.Array(ErrorFieldSchema, {
        description: 'List of the specific fields, and the errors found with their contents',
      }),
    ),
    message: Type.Optional(
      Type.String({ description: 'Human-readable, English description of the error' }),
    ),
    stack: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Stack trace indicating where the error occurred.<br/>\nNOTE: This attribute <strong>MAY</strong> be included for Development and Test environments.\nHowever, it <strong>MUST NOT</strong> be exposed from OTE nor Production systems',
      }),
    ),
  },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const ErrorLimitSchema = Type.Object(
  {
    code: Type.String({
      description:
        'Short identifier for the error, suitable for indicating the specific error within client code',
    }),
    fields: Type.Optional(
      Type.Array(ErrorFieldSchema, {
        description: 'List of the specific fields, and the errors found with their contents',
      }),
    ),
    message: Type.Optional(
      Type.String({ description: 'Human-readable, English description of the error' }),
    ),
    retryAfterSec: Type.Integer({
      description: 'Number of seconds to wait before attempting a similar request',
    }),
    stack: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Stack trace indicating where the error occurred.<br/>\nNOTE: This attribute <strong>MAY</strong> be included for Development and Test environments.\nHowever, it <strong>MUST NOT</strong> be exposed from OTE nor Production systems',
      }),
    ),
  },
  { ref: 'ErrorLimit' },
)

export type ErrorLimit = Static<typeof ErrorLimitSchema>

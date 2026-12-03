import { t } from 'elysia'

export const StateSchema = t.Object({
  label: t.Optional(
    t.String({ description: 'The localized name of the state, province, or territory' }),
  ),
  stateKey: t.Optional(t.String({ description: 'The state code' })),
})

export const CountrySchema = t.Object({
  callingCode: t.Optional(
    t.String({ description: 'The calling code prefix used for phone numbers in this country' }),
  ),
  countryKey: t.Optional(t.String({ description: 'The ISO country-code' })),
  label: t.Optional(t.String({ description: 'The localized name of the country' })),
  states: t.Optional(
    t.Array(StateSchema, { description: 'List of states/provinces in this country' }),
  ),
})

export const ArrayOfCountrySchema = t.Array(CountrySchema)

export const CountrySummarySchema = t.Object({
  callingCode: t.Optional(
    t.String({ description: 'The calling code prefix used for phone numbers in this country' }),
  ),
  countryKey: t.Optional(t.String({ description: 'The ISO country-code' })),
  label: t.Optional(t.String({ description: 'The localized name of the country' })),
})

export const ArrayOfCountrySummarySchema = t.Array(CountrySummarySchema)

export const ErrorFieldSchema = t.Object({
  code: t.String({
    description:
      'Short identifier for the error, suitable for indicating the specific error within client code',
  }),
  message: t.Optional(
    t.String({
      description:
        'Human-readable, English description of the problem with the contents of the field',
    }),
  ),
  path: t.String({
    description: 'JSONPath referring to the field within the submitted data containing an error',
  }),
})

export const ErrorSchema = t.Object({
  code: t.String({
    description:
      'Short identifier for the error, suitable for indicating the specific error within client code',
  }),
  fields: t.Optional(
    t.Array(ErrorFieldSchema, {
      description: 'List of the specific fields, and the errors found with their contents',
    }),
  ),
  message: t.Optional(
    t.String({ description: 'Human-readable, English description of the error' }),
  ),
  stack: t.Optional(
    t.Array(t.String(), {
      description:
        'Stack trace indicating where the error occurred.<br/>\nNOTE: This attribute <strong>MAY</strong> be included for Development and Test environments.\nHowever, it <strong>MUST NOT</strong> be exposed from OTE nor Production systems',
    }),
  ),
})

export const ErrorLimitSchema = t.Object({
  code: t.String({
    description:
      'Short identifier for the error, suitable for indicating the specific error within client code',
  }),
  fields: t.Optional(
    t.Array(ErrorFieldSchema, {
      description: 'List of the specific fields, and the errors found with their contents',
    }),
  ),
  message: t.Optional(
    t.String({ description: 'Human-readable, English description of the error' }),
  ),
  retryAfterSec: t.Integer({
    format: 'integer-positive',
    maximum: 9007199254740991,
    description: 'Number of seconds to wait before attempting a similar request',
  }),
  stack: t.Optional(
    t.Array(t.String(), {
      description:
        'Stack trace indicating where the error occurred.<br/>\nNOTE: This attribute <strong>MAY</strong> be included for Development and Test environments.\nHowever, it <strong>MUST NOT</strong> be exposed from OTE nor Production systems',
    }),
  ),
})

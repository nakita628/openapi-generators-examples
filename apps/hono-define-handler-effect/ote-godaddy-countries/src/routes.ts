import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const StateSchema = Schema.Struct({
  label: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The localized name of the state, province, or territory',
    }),
  ),
  stateKey: Schema.optionalKey(Schema.String.annotate({ description: 'The state code' })),
})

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
})

export type Country = Schema.Schema.Type<typeof CountrySchema>

export const ArrayOfCountrySchema = Schema.Array(CountrySchema)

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
})

export type CountrySummary = Schema.Schema.Type<typeof CountrySummarySchema>

export const ArrayOfCountrySummarySchema = Schema.Array(CountrySummarySchema)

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
})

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
})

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
})

export type ErrorLimit = Schema.Schema.Type<typeof ErrorLimitSchema>

export const getV1CountriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      marketId: Schema.String,
      regionTypeId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      regionName: Schema.optionalKey(Schema.String),
      sort: Schema.Literals(['key', 'label']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('key')),
      ),
      order: Schema.Literals(['ascending', 'descending']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('ascending')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ArrayOfCountrySummarySchema),
})

export const getV1CountriesCountryKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ countryKey: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      marketId: Schema.String,
      sort: Schema.Literals(['key', 'label']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('key')),
      ),
      order: Schema.Literals(['ascending', 'descending']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('ascending')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ArrayOfCountrySchema),
})

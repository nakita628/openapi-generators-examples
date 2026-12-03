import * as v from 'valibot'

export const StateSchema = v.pipe(
  v.partial(
    v.object({
      label: v.pipe(
        v.string(),
        v.description('The localized name of the state, province, or territory'),
      ),
      stateKey: v.pipe(v.string(), v.description('The state code')),
    }),
  ),
  v.metadata({ ref: 'State' }),
)

export type State = v.InferOutput<typeof StateSchema>

export const CountrySchema = v.pipe(
  v.partial(
    v.object({
      callingCode: v.pipe(
        v.string(),
        v.description('The calling code prefix used for phone numbers in this country'),
      ),
      countryKey: v.pipe(v.string(), v.description('The ISO country-code')),
      label: v.pipe(v.string(), v.description('The localized name of the country')),
      states: v.pipe(
        v.array(StateSchema),
        v.description('List of states/provinces in this country'),
      ),
    }),
  ),
  v.metadata({ ref: 'Country' }),
)

export type Country = v.InferOutput<typeof CountrySchema>

export const ArrayOfCountrySchema = v.pipe(
  v.array(CountrySchema),
  v.metadata({ ref: 'ArrayOfCountry' }),
)

export type ArrayOfCountry = v.InferOutput<typeof ArrayOfCountrySchema>

export const CountrySummarySchema = v.pipe(
  v.partial(
    v.object({
      callingCode: v.pipe(
        v.string(),
        v.description('The calling code prefix used for phone numbers in this country'),
      ),
      countryKey: v.pipe(v.string(), v.description('The ISO country-code')),
      label: v.pipe(v.string(), v.description('The localized name of the country')),
    }),
  ),
  v.metadata({ ref: 'CountrySummary' }),
)

export type CountrySummary = v.InferOutput<typeof CountrySummarySchema>

export const ArrayOfCountrySummarySchema = v.pipe(
  v.array(CountrySummarySchema),
  v.metadata({ ref: 'ArrayOfCountrySummary' }),
)

export type ArrayOfCountrySummary = v.InferOutput<typeof ArrayOfCountrySummarySchema>

export const ErrorFieldSchema = v.pipe(
  v.object({
    code: v.pipe(
      v.string(),
      v.description(
        'Short identifier for the error, suitable for indicating the specific error within client code',
      ),
    ),
    message: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Human-readable, English description of the problem with the contents of the field',
        ),
      ),
    ),
    path: v.pipe(
      v.string(),
      v.description(
        'JSONPath referring to the field within the submitted data containing an error',
      ),
    ),
  }),
  v.metadata({ ref: 'ErrorField' }),
)

export type ErrorField = v.InferOutput<typeof ErrorFieldSchema>

export const ErrorSchema = v.pipe(
  v.object({
    code: v.pipe(
      v.string(),
      v.description(
        'Short identifier for the error, suitable for indicating the specific error within client code',
      ),
    ),
    fields: v.optional(
      v.pipe(
        v.array(ErrorFieldSchema),
        v.description('List of the specific fields, and the errors found with their contents'),
      ),
    ),
    message: v.optional(
      v.pipe(v.string(), v.description('Human-readable, English description of the error')),
    ),
    stack: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Stack trace indicating where the error occurred.<br/>\nNOTE: This attribute <strong>MAY</strong> be included for Development and Test environments.\nHowever, it <strong>MUST NOT</strong> be exposed from OTE nor Production systems',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const ErrorLimitSchema = v.pipe(
  v.object({
    code: v.pipe(
      v.string(),
      v.description(
        'Short identifier for the error, suitable for indicating the specific error within client code',
      ),
    ),
    fields: v.optional(
      v.pipe(
        v.array(ErrorFieldSchema),
        v.description('List of the specific fields, and the errors found with their contents'),
      ),
    ),
    message: v.optional(
      v.pipe(v.string(), v.description('Human-readable, English description of the error')),
    ),
    retryAfterSec: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of seconds to wait before attempting a similar request'),
    ),
    stack: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Stack trace indicating where the error occurred.<br/>\nNOTE: This attribute <strong>MAY</strong> be included for Development and Test environments.\nHowever, it <strong>MUST NOT</strong> be exposed from OTE nor Production systems',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'ErrorLimit' }),
)

export type ErrorLimit = v.InferOutput<typeof ErrorLimitSchema>

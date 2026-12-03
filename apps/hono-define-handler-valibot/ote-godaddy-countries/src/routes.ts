import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const StateSchema = v.partial(
  v.object({
    label: v.pipe(
      v.string(),
      v.description('The localized name of the state, province, or territory'),
    ),
    stateKey: v.pipe(v.string(), v.description('The state code')),
  }),
)

export type State = v.InferOutput<typeof StateSchema>

export const CountrySchema = v.partial(
  v.object({
    callingCode: v.pipe(
      v.string(),
      v.description('The calling code prefix used for phone numbers in this country'),
    ),
    countryKey: v.pipe(v.string(), v.description('The ISO country-code')),
    label: v.pipe(v.string(), v.description('The localized name of the country')),
    states: v.pipe(v.array(StateSchema), v.description('List of states/provinces in this country')),
  }),
)

export type Country = v.InferOutput<typeof CountrySchema>

export const ArrayOfCountrySchema = v.array(CountrySchema)

export type ArrayOfCountry = v.InferOutput<typeof ArrayOfCountrySchema>

export const CountrySummarySchema = v.partial(
  v.object({
    callingCode: v.pipe(
      v.string(),
      v.description('The calling code prefix used for phone numbers in this country'),
    ),
    countryKey: v.pipe(v.string(), v.description('The ISO country-code')),
    label: v.pipe(v.string(), v.description('The localized name of the country')),
  }),
)

export type CountrySummary = v.InferOutput<typeof CountrySummarySchema>

export const ArrayOfCountrySummarySchema = v.array(CountrySummarySchema)

export type ArrayOfCountrySummary = v.InferOutput<typeof ArrayOfCountrySummarySchema>

export const ErrorFieldSchema = v.object({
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
    v.description('JSONPath referring to the field within the submitted data containing an error'),
  ),
})

export type ErrorField = v.InferOutput<typeof ErrorFieldSchema>

export const ErrorSchema = v.object({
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
})

export type Error = v.InferOutput<typeof ErrorSchema>

export const ErrorLimitSchema = v.object({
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
})

export type ErrorLimit = v.InferOutput<typeof ErrorLimitSchema>

export const getV1CountriesHandler = defineHandler({
  query: v.object({
    marketId: v.string(),
    regionTypeId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    regionName: v.optional(v.string()),
    sort: v.optional(v.picklist(['key', 'label']), 'key'),
    order: v.optional(v.picklist(['ascending', 'descending']), 'ascending'),
  }),
  response: ArrayOfCountrySummarySchema,
})

export const getV1CountriesCountryKeyHandler = defineHandler({
  param: v.object({ countryKey: v.string() }),
  query: v.object({
    marketId: v.string(),
    sort: v.optional(v.picklist(['key', 'label']), 'key'),
    order: v.optional(v.picklist(['ascending', 'descending']), 'ascending'),
  }),
  response: ArrayOfCountrySchema,
})

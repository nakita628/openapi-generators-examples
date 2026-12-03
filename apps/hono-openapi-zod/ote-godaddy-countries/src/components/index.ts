import * as z from 'zod'

export const StateSchema = z
  .object({
    label: z
      .string()
      .meta({ description: 'The localized name of the state, province, or territory' })
      .exactOptional(),
    stateKey: z.string().meta({ description: 'The state code' }).exactOptional(),
  })
  .meta({ ref: 'State' })

export type State = z.infer<typeof StateSchema>

export const CountrySchema = z
  .object({
    callingCode: z
      .string()
      .meta({ description: 'The calling code prefix used for phone numbers in this country' })
      .exactOptional(),
    countryKey: z.string().meta({ description: 'The ISO country-code' }).exactOptional(),
    label: z.string().meta({ description: 'The localized name of the country' }).exactOptional(),
    states: z
      .array(StateSchema)
      .meta({ description: 'List of states/provinces in this country' })
      .exactOptional(),
  })
  .meta({ ref: 'Country' })

export type Country = z.infer<typeof CountrySchema>

export const ArrayOfCountrySchema = z.array(CountrySchema).meta({ ref: 'ArrayOfCountry' })

export type ArrayOfCountry = z.infer<typeof ArrayOfCountrySchema>

export const CountrySummarySchema = z
  .object({
    callingCode: z
      .string()
      .meta({ description: 'The calling code prefix used for phone numbers in this country' })
      .exactOptional(),
    countryKey: z.string().meta({ description: 'The ISO country-code' }).exactOptional(),
    label: z.string().meta({ description: 'The localized name of the country' }).exactOptional(),
  })
  .meta({ ref: 'CountrySummary' })

export type CountrySummary = z.infer<typeof CountrySummarySchema>

export const ArrayOfCountrySummarySchema = z
  .array(CountrySummarySchema)
  .meta({ ref: 'ArrayOfCountrySummary' })

export type ArrayOfCountrySummary = z.infer<typeof ArrayOfCountrySummarySchema>

export const ErrorFieldSchema = z
  .object({
    code: z
      .string()
      .meta({
        description:
          'Short identifier for the error, suitable for indicating the specific error within client code',
      }),
    message: z
      .string()
      .meta({
        description:
          'Human-readable, English description of the problem with the contents of the field',
      })
      .exactOptional(),
    path: z
      .string()
      .meta({
        description:
          'JSONPath referring to the field within the submitted data containing an error',
      }),
  })
  .meta({ ref: 'ErrorField' })

export type ErrorField = z.infer<typeof ErrorFieldSchema>

export const ErrorSchema = z
  .object({
    code: z
      .string()
      .meta({
        description:
          'Short identifier for the error, suitable for indicating the specific error within client code',
      }),
    fields: z
      .array(ErrorFieldSchema)
      .meta({
        description: 'List of the specific fields, and the errors found with their contents',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({ description: 'Human-readable, English description of the error' })
      .exactOptional(),
    stack: z
      .array(z.string())
      .meta({
        description:
          'Stack trace indicating where the error occurred.<br/>\nNOTE: This attribute <strong>MAY</strong> be included for Development and Test environments.\nHowever, it <strong>MUST NOT</strong> be exposed from OTE nor Production systems',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Error' })

export type Error = z.infer<typeof ErrorSchema>

export const ErrorLimitSchema = z
  .object({
    code: z
      .string()
      .meta({
        description:
          'Short identifier for the error, suitable for indicating the specific error within client code',
      }),
    fields: z
      .array(ErrorFieldSchema)
      .meta({
        description: 'List of the specific fields, and the errors found with their contents',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({ description: 'Human-readable, English description of the error' })
      .exactOptional(),
    retryAfterSec: z
      .int()
      .meta({ description: 'Number of seconds to wait before attempting a similar request' }),
    stack: z
      .array(z.string())
      .meta({
        description:
          'Stack trace indicating where the error occurred.<br/>\nNOTE: This attribute <strong>MAY</strong> be included for Development and Test environments.\nHowever, it <strong>MUST NOT</strong> be exposed from OTE nor Production systems',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ErrorLimit' })

export type ErrorLimit = z.infer<typeof ErrorLimitSchema>

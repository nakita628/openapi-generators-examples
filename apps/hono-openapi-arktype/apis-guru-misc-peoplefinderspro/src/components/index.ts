import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AddressAutoCompleteSchema = type('unknown').configure({ ref: 'Address_AutoComplete' })

export type AddressAutoComplete = typeof AddressAutoCompleteSchema.infer

export const CallerIDSchema = type('unknown').configure({ ref: 'Caller_ID' })

export type CallerID = typeof CallerIDSchema.infer

export const ContactEnrichmentSchema = type('unknown').configure({ ref: 'Contact_Enrichment' })

export type ContactEnrichment = typeof ContactEnrichmentSchema.infer

export const EmailIDSchema = type('unknown').configure({ ref: 'Email_ID' })

export type EmailID = typeof EmailIDSchema.infer

export const IDVerificationSchema = type('unknown').configure({ ref: 'ID_Verification' })

export type IDVerification = typeof IDVerificationSchema.infer

export const SearchBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'Address?': type({ 'addressLine1?': 'string', 'addressLine2?': 'string' }),
          'Age?': 'number',
          'Dob?': 'string',
          'Email?': 'string',
          'FirstName?': 'string',
          'LastName?': 'string',
          'MiddleName?': 'string',
          'PhoneNumber?': 'string',
        }),
      ),
    },
  },
}

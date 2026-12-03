import { resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const AddressAutoCompleteSchema = Schema.Unknown.annotate({
  identifier: 'Address_AutoComplete',
})

export type AddressAutoComplete = Schema.Schema.Type<typeof AddressAutoCompleteSchema>

export const CallerIDSchema = Schema.Unknown.annotate({ identifier: 'Caller_ID' })

export type CallerID = Schema.Schema.Type<typeof CallerIDSchema>

export const ContactEnrichmentSchema = Schema.Unknown.annotate({ identifier: 'Contact_Enrichment' })

export type ContactEnrichment = Schema.Schema.Type<typeof ContactEnrichmentSchema>

export const EmailIDSchema = Schema.Unknown.annotate({ identifier: 'Email_ID' })

export type EmailID = Schema.Schema.Type<typeof EmailIDSchema>

export const IDVerificationSchema = Schema.Unknown.annotate({ identifier: 'ID_Verification' })

export type IDVerification = Schema.Schema.Type<typeof IDVerificationSchema>

export const SearchBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            Address: Schema.optionalKey(
              Schema.Struct({
                addressLine1: Schema.optionalKey(Schema.String),
                addressLine2: Schema.optionalKey(Schema.String),
              }),
            ),
            Age: Schema.optionalKey(Schema.Number),
            Dob: Schema.optionalKey(Schema.String),
            Email: Schema.optionalKey(Schema.String),
            FirstName: Schema.optionalKey(Schema.String),
            LastName: Schema.optionalKey(Schema.String),
            MiddleName: Schema.optionalKey(Schema.String),
            PhoneNumber: Schema.optionalKey(Schema.String),
          }).annotate({
            jsonSchemaExamples: [
              {
                Address: { addressLine1: '', addressLine2: '' },
                Age: 0,
                Dob: '',
                Email: '',
                FirstName: '',
                LastName: '',
                MiddleName: '',
                PhoneNumber: '',
              },
            ],
          }),
        ),
      ),
    },
  },
}

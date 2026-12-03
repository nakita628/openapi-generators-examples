import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AddressAutoCompleteSchema = z.any().meta({ ref: 'Address_AutoComplete' })

export type AddressAutoComplete = z.infer<typeof AddressAutoCompleteSchema>

export const CallerIDSchema = z.any().meta({ ref: 'Caller_ID' })

export type CallerID = z.infer<typeof CallerIDSchema>

export const ContactEnrichmentSchema = z.any().meta({ ref: 'Contact_Enrichment' })

export type ContactEnrichment = z.infer<typeof ContactEnrichmentSchema>

export const EmailIDSchema = z.any().meta({ ref: 'Email_ID' })

export type EmailID = z.infer<typeof EmailIDSchema>

export const IDVerificationSchema = z.any().meta({ ref: 'ID_Verification' })

export type IDVerification = z.infer<typeof IDVerificationSchema>

export const SearchBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        z
          .object({
            Address: z
              .object({
                addressLine1: z.string().exactOptional(),
                addressLine2: z.string().exactOptional(),
              })
              .exactOptional(),
            Age: z.number().exactOptional(),
            Dob: z.string().exactOptional(),
            Email: z.string().exactOptional(),
            FirstName: z.string().exactOptional(),
            LastName: z.string().exactOptional(),
            MiddleName: z.string().exactOptional(),
            PhoneNumber: z.string().exactOptional(),
          })
          .meta({
            examples: [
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
    },
  },
}

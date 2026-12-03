import * as z from 'zod'

export const AddressAutoCompleteSchema = z.any()

export type AddressAutoComplete = z.infer<typeof AddressAutoCompleteSchema>

export const CallerIDSchema = z.any()

export type CallerID = z.infer<typeof CallerIDSchema>

export const ContactEnrichmentSchema = z.any()

export type ContactEnrichment = z.infer<typeof ContactEnrichmentSchema>

export const EmailIDSchema = z.any()

export type EmailID = z.infer<typeof EmailIDSchema>

export const IDVerificationSchema = z.any()

export type IDVerification = z.infer<typeof IDVerificationSchema>

export const SearchBodyRequestBody = {
  content: {
    'application/json': {
      schema: z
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
    },
  },
}

import { defineHandler } from 'hono/factory'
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

export const postAddressAutocompleteHandler = defineHandler({
  header: z.object({
    'galaxy-ap-name': z.string().exactOptional(),
    'galaxy-ap-password': z.string().exactOptional(),
    'galaxy-search-type': z.string().exactOptional(),
  }),
  json: z.object({ Input: z.string().exactOptional() }).meta({ examples: [{ Input: '1821 Q' }] }),
})

export const postContactEnrichHandler = defineHandler({
  header: z.object({
    'galaxy-ap-name': z.string().exactOptional(),
    'galaxy-ap-password': z.string().exactOptional(),
    'galaxy-search-type': z.string().exactOptional(),
  }),
  json: z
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
})

export const postEmailEnrichHandler = defineHandler({
  header: z.object({
    'galaxy-ap-name': z.string().exactOptional(),
    'galaxy-ap-password': z.string().exactOptional(),
    'galaxy-search-type': z.string().exactOptional(),
  }),
  json: z.object({ Email: z.string().exactOptional() }).meta({ examples: [{ Email: '' }] }),
})

export const postIdentityVerifyIdHandler = defineHandler({
  header: z.object({
    'galaxy-ap-name': z.string().exactOptional(),
    'galaxy-ap-password': z.string().exactOptional(),
    'galaxy-search-type': z.string().exactOptional(),
  }),
  json: z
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
})

export const postPhoneEnrichHandler = defineHandler({
  header: z.object({
    'galaxy-ap-name': z.string().exactOptional(),
    'galaxy-ap-password': z.string().exactOptional(),
    'galaxy-search-type': z.string().exactOptional(),
  }),
  json: z.object({ Phone: z.string().exactOptional() }).meta({ examples: [{ Phone: '' }] }),
})

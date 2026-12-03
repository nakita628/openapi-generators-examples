import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AddressAutoCompleteSchema = v.any()

export type AddressAutoComplete = v.InferOutput<typeof AddressAutoCompleteSchema>

export const CallerIDSchema = v.any()

export type CallerID = v.InferOutput<typeof CallerIDSchema>

export const ContactEnrichmentSchema = v.any()

export type ContactEnrichment = v.InferOutput<typeof ContactEnrichmentSchema>

export const EmailIDSchema = v.any()

export type EmailID = v.InferOutput<typeof EmailIDSchema>

export const IDVerificationSchema = v.any()

export type IDVerification = v.InferOutput<typeof IDVerificationSchema>

export const SearchBodyRequestBody = {
  content: {
    'application/json': {
      schema: v.pipe(
        v.partial(
          v.object({
            Address: v.partial(v.object({ addressLine1: v.string(), addressLine2: v.string() })),
            Age: v.number(),
            Dob: v.string(),
            Email: v.string(),
            FirstName: v.string(),
            LastName: v.string(),
            MiddleName: v.string(),
            PhoneNumber: v.string(),
          }),
        ),
        v.metadata({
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

export const postAddressAutocompleteHandler = defineHandler({
  header: v.partial(
    v.object({
      'galaxy-ap-name': v.string(),
      'galaxy-ap-password': v.string(),
      'galaxy-search-type': v.string(),
    }),
  ),
  json: v.pipe(
    v.partial(v.object({ Input: v.string() })),
    v.metadata({ examples: [{ Input: '1821 Q' }] }),
  ),
})

export const postContactEnrichHandler = defineHandler({
  header: v.partial(
    v.object({
      'galaxy-ap-name': v.string(),
      'galaxy-ap-password': v.string(),
      'galaxy-search-type': v.string(),
    }),
  ),
  json: v.pipe(
    v.partial(
      v.object({
        Address: v.partial(v.object({ addressLine1: v.string(), addressLine2: v.string() })),
        Age: v.number(),
        Dob: v.string(),
        Email: v.string(),
        FirstName: v.string(),
        LastName: v.string(),
        MiddleName: v.string(),
        PhoneNumber: v.string(),
      }),
    ),
    v.metadata({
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
})

export const postEmailEnrichHandler = defineHandler({
  header: v.partial(
    v.object({
      'galaxy-ap-name': v.string(),
      'galaxy-ap-password': v.string(),
      'galaxy-search-type': v.string(),
    }),
  ),
  json: v.pipe(
    v.partial(v.object({ Email: v.string() })),
    v.metadata({ examples: [{ Email: '' }] }),
  ),
})

export const postIdentityVerifyIdHandler = defineHandler({
  header: v.partial(
    v.object({
      'galaxy-ap-name': v.string(),
      'galaxy-ap-password': v.string(),
      'galaxy-search-type': v.string(),
    }),
  ),
  json: v.pipe(
    v.partial(
      v.object({
        Address: v.partial(v.object({ addressLine1: v.string(), addressLine2: v.string() })),
        Age: v.number(),
        Dob: v.string(),
        Email: v.string(),
        FirstName: v.string(),
        LastName: v.string(),
        MiddleName: v.string(),
        PhoneNumber: v.string(),
      }),
    ),
    v.metadata({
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
})

export const postPhoneEnrichHandler = defineHandler({
  header: v.partial(
    v.object({
      'galaxy-ap-name': v.string(),
      'galaxy-ap-password': v.string(),
      'galaxy-search-type': v.string(),
    }),
  ),
  json: v.pipe(
    v.partial(v.object({ Phone: v.string() })),
    v.metadata({ examples: [{ Phone: '' }] }),
  ),
})

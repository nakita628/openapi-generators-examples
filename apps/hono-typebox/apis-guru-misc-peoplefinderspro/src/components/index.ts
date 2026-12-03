import { Type, type Static } from 'typebox'

export const AddressAutoCompleteSchema = Type.Any()

export type AddressAutoComplete = Static<typeof AddressAutoCompleteSchema>

export const CallerIDSchema = Type.Any()

export type CallerID = Static<typeof CallerIDSchema>

export const ContactEnrichmentSchema = Type.Any()

export type ContactEnrichment = Static<typeof ContactEnrichmentSchema>

export const EmailIDSchema = Type.Any()

export type EmailID = Static<typeof EmailIDSchema>

export const IDVerificationSchema = Type.Any()

export type IDVerification = Static<typeof IDVerificationSchema>

export const SearchBodyRequestBody = {
  content: {
    'application/json': {
      schema: Type.Object(
        {
          Address: Type.Optional(
            Type.Object({
              addressLine1: Type.Optional(Type.String()),
              addressLine2: Type.Optional(Type.String()),
            }),
          ),
          Age: Type.Optional(Type.Number()),
          Dob: Type.Optional(Type.String()),
          Email: Type.Optional(Type.String()),
          FirstName: Type.Optional(Type.String()),
          LastName: Type.Optional(Type.String()),
          MiddleName: Type.Optional(Type.String()),
          PhoneNumber: Type.Optional(Type.String()),
        },
        {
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
        },
      ),
    },
  },
}

import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AddressAutoCompleteSchema = Type.Any({ ref: 'Address_AutoComplete' })

export type AddressAutoComplete = Static<typeof AddressAutoCompleteSchema>

export const CallerIDSchema = Type.Any({ ref: 'Caller_ID' })

export type CallerID = Static<typeof CallerIDSchema>

export const ContactEnrichmentSchema = Type.Any({ ref: 'Contact_Enrichment' })

export type ContactEnrichment = Static<typeof ContactEnrichmentSchema>

export const EmailIDSchema = Type.Any({ ref: 'Email_ID' })

export type EmailID = Static<typeof EmailIDSchema>

export const IDVerificationSchema = Type.Any({ ref: 'ID_Verification' })

export type IDVerification = Static<typeof IDVerificationSchema>

export const SearchBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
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
        ),
      ),
    },
  },
}

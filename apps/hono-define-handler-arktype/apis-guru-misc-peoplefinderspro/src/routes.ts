import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AddressAutoCompleteSchema = type('unknown')

export type AddressAutoComplete = typeof AddressAutoCompleteSchema.infer

export const CallerIDSchema = type('unknown')

export type CallerID = typeof CallerIDSchema.infer

export const ContactEnrichmentSchema = type('unknown')

export type ContactEnrichment = typeof ContactEnrichmentSchema.infer

export const EmailIDSchema = type('unknown')

export type EmailID = typeof EmailIDSchema.infer

export const IDVerificationSchema = type('unknown')

export type IDVerification = typeof IDVerificationSchema.infer

export const SearchBodyRequestBody = {
  content: {
    'application/json': {
      schema: type({
        'Address?': type({ 'addressLine1?': 'string', 'addressLine2?': 'string' }),
        'Age?': 'number',
        'Dob?': 'string',
        'Email?': 'string',
        'FirstName?': 'string',
        'LastName?': 'string',
        'MiddleName?': 'string',
        'PhoneNumber?': 'string',
      }),
    },
  },
}

export const postAddressAutocompleteHandler = defineHandler({
  header: {
    '~standard': type({
      'galaxy-ap-name?': 'string',
      'galaxy-ap-password?': 'string',
      'galaxy-search-type?': 'string',
    })['~standard'],
  },
  json: { '~standard': type({ 'Input?': 'string' })['~standard'] },
})

export const postContactEnrichHandler = defineHandler({
  header: {
    '~standard': type({
      'galaxy-ap-name?': 'string',
      'galaxy-ap-password?': 'string',
      'galaxy-search-type?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'Address?': type({ 'addressLine1?': 'string', 'addressLine2?': 'string' }),
      'Age?': 'number',
      'Dob?': 'string',
      'Email?': 'string',
      'FirstName?': 'string',
      'LastName?': 'string',
      'MiddleName?': 'string',
      'PhoneNumber?': 'string',
    })['~standard'],
  },
})

export const postEmailEnrichHandler = defineHandler({
  header: {
    '~standard': type({
      'galaxy-ap-name?': 'string',
      'galaxy-ap-password?': 'string',
      'galaxy-search-type?': 'string',
    })['~standard'],
  },
  json: { '~standard': type({ 'Email?': 'string' })['~standard'] },
})

export const postIdentityVerifyIdHandler = defineHandler({
  header: {
    '~standard': type({
      'galaxy-ap-name?': 'string',
      'galaxy-ap-password?': 'string',
      'galaxy-search-type?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'Address?': type({ 'addressLine1?': 'string', 'addressLine2?': 'string' }),
      'Age?': 'number',
      'Dob?': 'string',
      'Email?': 'string',
      'FirstName?': 'string',
      'LastName?': 'string',
      'MiddleName?': 'string',
      'PhoneNumber?': 'string',
    })['~standard'],
  },
})

export const postPhoneEnrichHandler = defineHandler({
  header: {
    '~standard': type({
      'galaxy-ap-name?': 'string',
      'galaxy-ap-password?': 'string',
      'galaxy-search-type?': 'string',
    })['~standard'],
  },
  json: { '~standard': type({ 'Phone?': 'string' })['~standard'] },
})

import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const APIErrorSchema = type({
  'errors?': type(
    type({ 'code?': 'string', 'detail?': 'string', 'status?': 'string', 'title?': 'string' }),
  ).array(),
})
  .describe('API invocation or processing error')
  .configure({ ref: 'APIError' })

export type APIError = typeof APIErrorSchema.infer

export const AuthorizationErrorSchema = type({ 'message?': 'string' })
  .describe('API Platform authorization (API token) error')
  .configure({ ref: 'AuthorizationError' })

export type AuthorizationError = typeof AuthorizationErrorSchema.infer

export const VeteranStatusConfirmationSchema = type({
  'veteran_status?': type("'confirmed' | 'not confirmed'").describe(
    'Whether the system could confirm the Veteran status of an individual based on traits\n',
  ),
})
  .describe('Veteran status confirmation for an individual')
  .configure({ ref: 'VeteranStatusConfirmation' })

export type VeteranStatusConfirmation = typeof VeteranStatusConfirmationSchema.infer

export const VeteranStatusRequestSchema = type({
  birth_date: type('string').describe(
    'Birth date for the person of interest in any valid ISO8601 format',
  ),
  first_name: type('string').describe('First name for the person of interest'),
  'gender?': type("'M' | 'F'").describe('Optional gender of M or F for the person of interest'),
  last_name: type('string').describe('Last name for the person of interest'),
  'middle_name?': type('string').describe('Optional middle name for the person of interest'),
  ssn: type('string').describe(
    'Social Security Number for the person of interest with or without dashes',
  ),
})
  .describe("Attributes required to retrieve a Veteran's status")
  .configure({ ref: 'VeteranStatusRequest' })

export type VeteranStatusRequest = typeof VeteranStatusRequestSchema.infer

export const ApikeySecurityScheme = { in: 'header', name: 'apikey', type: 'apiKey' }

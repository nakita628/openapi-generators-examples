import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AftermarketListingActionSchema = type({
  listingActionId: type('number.integer').describe('Action Id'),
}).configure({ ref: 'AftermarketListingAction' })

export type AftermarketListingAction = typeof AftermarketListingActionSchema.infer

export const AftermarketListingExpiryCreateSchema = type({
  domain: type('string').describe('Domain name'),
  expiresAt: type('string').describe('Date when the domain expires'),
  losingRegistrarId: type('number.integer >= 1').describe('Losing registrar id for the domain'),
  'pageViewsMonthly?': type('number.integer').describe('Monthly traffic page view for the domain'),
  'revenueMonthly?': type('number.integer').describe(
    'Monthly parking revenue (in USD micro unit) for the domain',
  ),
}).configure({ ref: 'AftermarketListingExpiryCreate' })

export type AftermarketListingExpiryCreate = typeof AftermarketListingExpiryCreateSchema.infer

export const ErrorFieldSchema = type({
  code: type('string').describe(
    'Short identifier for the error, suitable for indicating the specific error within client code',
  ),
  'message?': type('string').describe(
    'Human-readable, English description of the problem with the contents of the field',
  ),
  path: type('string').describe(
    "<ul>\n<li style='margin-left: 12px;'>JSONPath referring to a field containing an error</li>\n<strong style='margin-left: 12px;'>OR</strong>\n<li style='margin-left: 12px;'>JSONPath referring to a field that refers to an object containing an error, with more detail in `pathRelated`</li>\n</ul>",
  ),
  'pathRelated?': type('string').describe(
    'JSONPath referring to a field containing an error, which is referenced by `path`',
  ),
}).configure({ ref: 'ErrorField' })

export type ErrorField = typeof ErrorFieldSchema.infer

export const ErrorSchema = type({
  code: type('string').describe(
    'Short identifier for the error, suitable for indicating the specific error within client code',
  ),
  'fields?': type(ErrorFieldSchema)
    .array()
    .describe('List of the specific fields, and the errors found with their contents'),
  'message?': type('string').describe('Human-readable, English description of the error'),
}).configure({ ref: 'Error' })

export type Error = typeof ErrorSchema.infer

export const ErrorLimitSchema = type({
  code: type('string').describe(
    'Short identifier for the error, suitable for indicating the specific error within client code',
  ),
  'fields?': type(ErrorFieldSchema)
    .array()
    .describe('List of the specific fields, and the errors found with their contents'),
  'message?': type('string').describe('Human-readable, English description of the error'),
  retryAfterSec: type('number.integer').describe(
    'Number of seconds to wait before attempting a similar request',
  ),
}).configure({ ref: 'ErrorLimit' })

export type ErrorLimit = typeof ErrorLimitSchema.infer

export const ExpirySchema = type({ 'id?': 'number' }).configure({ ref: 'expiry' })

export type Expiry = typeof ExpirySchema.infer

import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AftermarketListingActionSchema = type({
  listingActionId: type('number.integer').describe('Action Id'),
})

export type AftermarketListingAction = typeof AftermarketListingActionSchema.infer

export const AftermarketListingExpiryCreateSchema = type({
  domain: type('string').describe('Domain name'),
  expiresAt: type('string').describe('Date when the domain expires'),
  losingRegistrarId: type('number.integer >= 1').describe('Losing registrar id for the domain'),
  'pageViewsMonthly?': type('number.integer').describe('Monthly traffic page view for the domain'),
  'revenueMonthly?': type('number.integer').describe(
    'Monthly parking revenue (in USD micro unit) for the domain',
  ),
})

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
})

export type ErrorField = typeof ErrorFieldSchema.infer

export const ErrorSchema = type({
  code: type('string').describe(
    'Short identifier for the error, suitable for indicating the specific error within client code',
  ),
  'fields?': type(ErrorFieldSchema)
    .array()
    .describe('List of the specific fields, and the errors found with their contents'),
  'message?': type('string').describe('Human-readable, English description of the error'),
})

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
})

export type ErrorLimit = typeof ErrorLimitSchema.infer

export const ExpirySchema = type({ 'id?': 'number' })

export type Expiry = typeof ExpirySchema.infer

export const deleteV1AftermarketListingsHandler = defineHandler({
  query: {
    '~standard': type({
      domains: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': AftermarketListingActionSchema['~standard'] },
})

export const postV1AftermarketListingsExpiryHandler = defineHandler({
  json: { '~standard': type(AftermarketListingExpiryCreateSchema).array()['~standard'] },
  response: { '~standard': AftermarketListingActionSchema['~standard'] },
})

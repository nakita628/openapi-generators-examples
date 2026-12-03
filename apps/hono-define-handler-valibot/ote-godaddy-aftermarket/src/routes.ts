import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AftermarketListingActionSchema = v.object({
  listingActionId: v.pipe(v.pipe(v.number(), v.integer()), v.description('Action Id')),
})

export type AftermarketListingAction = v.InferOutput<typeof AftermarketListingActionSchema>

export const AftermarketListingExpiryCreateSchema = v.object({
  domain: v.pipe(v.string(), v.description('Domain name')),
  expiresAt: v.pipe(v.string(), v.description('Date when the domain expires')),
  losingRegistrarId: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
    v.description('Losing registrar id for the domain'),
  ),
  pageViewsMonthly: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Monthly traffic page view for the domain'),
    ),
  ),
  revenueMonthly: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Monthly parking revenue (in USD micro unit) for the domain'),
    ),
  ),
})

export type AftermarketListingExpiryCreate = v.InferOutput<
  typeof AftermarketListingExpiryCreateSchema
>

export const ErrorFieldSchema = v.object({
  code: v.pipe(
    v.string(),
    v.description(
      'Short identifier for the error, suitable for indicating the specific error within client code',
    ),
  ),
  message: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Human-readable, English description of the problem with the contents of the field',
      ),
    ),
  ),
  path: v.pipe(
    v.string(),
    v.description(
      "<ul>\n<li style='margin-left: 12px;'>JSONPath referring to a field containing an error</li>\n<strong style='margin-left: 12px;'>OR</strong>\n<li style='margin-left: 12px;'>JSONPath referring to a field that refers to an object containing an error, with more detail in `pathRelated`</li>\n</ul>",
    ),
  ),
  pathRelated: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'JSONPath referring to a field containing an error, which is referenced by `path`',
      ),
    ),
  ),
})

export type ErrorField = v.InferOutput<typeof ErrorFieldSchema>

export const ErrorSchema = v.object({
  code: v.pipe(
    v.string(),
    v.description(
      'Short identifier for the error, suitable for indicating the specific error within client code',
    ),
  ),
  fields: v.optional(
    v.pipe(
      v.array(ErrorFieldSchema),
      v.description('List of the specific fields, and the errors found with their contents'),
    ),
  ),
  message: v.optional(
    v.pipe(v.string(), v.description('Human-readable, English description of the error')),
  ),
})

export type Error = v.InferOutput<typeof ErrorSchema>

export const ErrorLimitSchema = v.object({
  code: v.pipe(
    v.string(),
    v.description(
      'Short identifier for the error, suitable for indicating the specific error within client code',
    ),
  ),
  fields: v.optional(
    v.pipe(
      v.array(ErrorFieldSchema),
      v.description('List of the specific fields, and the errors found with their contents'),
    ),
  ),
  message: v.optional(
    v.pipe(v.string(), v.description('Human-readable, English description of the error')),
  ),
  retryAfterSec: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of seconds to wait before attempting a similar request'),
  ),
})

export type ErrorLimit = v.InferOutput<typeof ErrorLimitSchema>

export const ExpirySchema = v.partial(v.object({ id: v.number() }))

export type Expiry = v.InferOutput<typeof ExpirySchema>

export const deleteV1AftermarketListingsHandler = defineHandler({
  query: v.object({
    domains: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  response: AftermarketListingActionSchema,
})

export const postV1AftermarketListingsExpiryHandler = defineHandler({
  json: v.array(AftermarketListingExpiryCreateSchema),
  response: AftermarketListingActionSchema,
})

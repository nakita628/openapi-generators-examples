import * as v from 'valibot'

export const AftermarketListingActionSchema = v.pipe(
  v.object({
    listingActionId: v.pipe(v.pipe(v.number(), v.integer()), v.description('Action Id')),
  }),
  v.metadata({ ref: 'AftermarketListingAction' }),
)

export type AftermarketListingAction = v.InferOutput<typeof AftermarketListingActionSchema>

export const AftermarketListingExpiryCreateSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AftermarketListingExpiryCreate' }),
)

export type AftermarketListingExpiryCreate = v.InferOutput<
  typeof AftermarketListingExpiryCreateSchema
>

export const ErrorFieldSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ErrorField' }),
)

export type ErrorField = v.InferOutput<typeof ErrorFieldSchema>

export const ErrorSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const ErrorLimitSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ErrorLimit' }),
)

export type ErrorLimit = v.InferOutput<typeof ErrorLimitSchema>

export const ExpirySchema = v.pipe(
  v.partial(v.object({ id: v.number() })),
  v.metadata({ ref: 'expiry' }),
)

export type Expiry = v.InferOutput<typeof ExpirySchema>

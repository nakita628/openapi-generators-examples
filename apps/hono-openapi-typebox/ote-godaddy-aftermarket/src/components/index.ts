import { Type, type Static } from 'typebox'

export const AftermarketListingActionSchema = Type.Object(
  { listingActionId: Type.Integer({ description: 'Action Id' }) },
  { ref: 'AftermarketListingAction' },
)

export type AftermarketListingAction = Static<typeof AftermarketListingActionSchema>

export const AftermarketListingExpiryCreateSchema = Type.Object(
  {
    domain: Type.String({ description: 'Domain name' }),
    expiresAt: Type.String({ description: 'Date when the domain expires' }),
    losingRegistrarId: Type.Optional(
      Type.Integer({ minimum: 1, description: 'Losing registrar id for the domain', default: 1 }),
    ),
    pageViewsMonthly: Type.Optional(
      Type.Integer({ description: 'Monthly traffic page view for the domain' }),
    ),
    revenueMonthly: Type.Optional(
      Type.Integer({ description: 'Monthly parking revenue (in USD micro unit) for the domain' }),
    ),
  },
  { ref: 'AftermarketListingExpiryCreate' },
)

export type AftermarketListingExpiryCreate = Static<typeof AftermarketListingExpiryCreateSchema>

export const ErrorFieldSchema = Type.Object(
  {
    code: Type.String({
      description:
        'Short identifier for the error, suitable for indicating the specific error within client code',
    }),
    message: Type.Optional(
      Type.String({
        description:
          'Human-readable, English description of the problem with the contents of the field',
      }),
    ),
    path: Type.String({
      description:
        "<ul>\n<li style='margin-left: 12px;'>JSONPath referring to a field containing an error</li>\n<strong style='margin-left: 12px;'>OR</strong>\n<li style='margin-left: 12px;'>JSONPath referring to a field that refers to an object containing an error, with more detail in `pathRelated`</li>\n</ul>",
    }),
    pathRelated: Type.Optional(
      Type.String({
        description:
          'JSONPath referring to a field containing an error, which is referenced by `path`',
      }),
    ),
  },
  { ref: 'ErrorField' },
)

export type ErrorField = Static<typeof ErrorFieldSchema>

export const ErrorSchema = Type.Object(
  {
    code: Type.String({
      description:
        'Short identifier for the error, suitable for indicating the specific error within client code',
    }),
    fields: Type.Optional(
      Type.Array(ErrorFieldSchema, {
        description: 'List of the specific fields, and the errors found with their contents',
      }),
    ),
    message: Type.Optional(
      Type.String({ description: 'Human-readable, English description of the error' }),
    ),
  },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const ErrorLimitSchema = Type.Object(
  {
    code: Type.String({
      description:
        'Short identifier for the error, suitable for indicating the specific error within client code',
    }),
    fields: Type.Optional(
      Type.Array(ErrorFieldSchema, {
        description: 'List of the specific fields, and the errors found with their contents',
      }),
    ),
    message: Type.Optional(
      Type.String({ description: 'Human-readable, English description of the error' }),
    ),
    retryAfterSec: Type.Integer({
      description: 'Number of seconds to wait before attempting a similar request',
    }),
  },
  { ref: 'ErrorLimit' },
)

export type ErrorLimit = Static<typeof ErrorLimitSchema>

export const ExpirySchema = Type.Object({ id: Type.Optional(Type.Number()) }, { ref: 'expiry' })

export type Expiry = Static<typeof ExpirySchema>

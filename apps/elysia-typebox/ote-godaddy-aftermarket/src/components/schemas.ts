import { t } from 'elysia'

export const AftermarketListingActionSchema = t.Object({
  listingActionId: t.Integer({ maximum: 9007199254740991, description: 'Action Id' }),
})

export const AftermarketListingExpiryCreateSchema = t.Object({
  domain: t.String({ description: 'Domain name' }),
  expiresAt: t.String({ description: 'Date when the domain expires' }),
  losingRegistrarId: t.Integer({
    minimum: 1,
    maximum: 9007199254740991,
    description: 'Losing registrar id for the domain',
    default: 1,
  }),
  pageViewsMonthly: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Monthly traffic page view for the domain',
    }),
  ),
  revenueMonthly: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Monthly parking revenue (in USD micro unit) for the domain',
    }),
  ),
})

export const ErrorFieldSchema = t.Object({
  code: t.String({
    description:
      'Short identifier for the error, suitable for indicating the specific error within client code',
  }),
  message: t.Optional(
    t.String({
      description:
        'Human-readable, English description of the problem with the contents of the field',
    }),
  ),
  path: t.String({
    description:
      "<ul>\n<li style='margin-left: 12px;'>JSONPath referring to a field containing an error</li>\n<strong style='margin-left: 12px;'>OR</strong>\n<li style='margin-left: 12px;'>JSONPath referring to a field that refers to an object containing an error, with more detail in `pathRelated`</li>\n</ul>",
  }),
  pathRelated: t.Optional(
    t.String({
      description:
        'JSONPath referring to a field containing an error, which is referenced by `path`',
    }),
  ),
})

export const ErrorSchema = t.Object({
  code: t.String({
    description:
      'Short identifier for the error, suitable for indicating the specific error within client code',
  }),
  fields: t.Optional(
    t.Array(ErrorFieldSchema, {
      description: 'List of the specific fields, and the errors found with their contents',
    }),
  ),
  message: t.Optional(
    t.String({ description: 'Human-readable, English description of the error' }),
  ),
})

export const ErrorLimitSchema = t.Object({
  code: t.String({
    description:
      'Short identifier for the error, suitable for indicating the specific error within client code',
  }),
  fields: t.Optional(
    t.Array(ErrorFieldSchema, {
      description: 'List of the specific fields, and the errors found with their contents',
    }),
  ),
  message: t.Optional(
    t.String({ description: 'Human-readable, English description of the error' }),
  ),
  retryAfterSec: t.Integer({
    format: 'integer-positive',
    maximum: 9007199254740991,
    description: 'Number of seconds to wait before attempting a similar request',
  }),
})

export const ExpirySchema = t.Object({ id: t.Optional(t.Number({ format: 'double' })) })

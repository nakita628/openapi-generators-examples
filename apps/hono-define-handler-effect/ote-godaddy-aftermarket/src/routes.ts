import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AftermarketListingActionSchema = Schema.Struct({
  listingActionId: Schema.Number.check(Schema.isInt()).annotate({ description: 'Action Id' }),
})

export type AftermarketListingAction = Schema.Schema.Type<typeof AftermarketListingActionSchema>

export const AftermarketListingExpiryCreateSchema = Schema.Struct({
  domain: Schema.String.annotate({ description: 'Domain name' }),
  expiresAt: Schema.String.annotate({ description: 'Date when the domain expires' }),
  losingRegistrarId: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({ description: 'Losing registrar id for the domain' }),
  pageViewsMonthly: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Monthly traffic page view for the domain',
    }),
  ),
  revenueMonthly: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Monthly parking revenue (in USD micro unit) for the domain',
    }),
  ),
})

export type AftermarketListingExpiryCreate = Schema.Schema.Type<
  typeof AftermarketListingExpiryCreateSchema
>

export const ErrorFieldSchema = Schema.Struct({
  code: Schema.String.annotate({
    description:
      'Short identifier for the error, suitable for indicating the specific error within client code',
  }),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Human-readable, English description of the problem with the contents of the field',
    }),
  ),
  path: Schema.String.annotate({
    description:
      "<ul>\n<li style='margin-left: 12px;'>JSONPath referring to a field containing an error</li>\n<strong style='margin-left: 12px;'>OR</strong>\n<li style='margin-left: 12px;'>JSONPath referring to a field that refers to an object containing an error, with more detail in `pathRelated`</li>\n</ul>",
  }),
  pathRelated: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'JSONPath referring to a field containing an error, which is referenced by `path`',
    }),
  ),
})

export type ErrorField = Schema.Schema.Type<typeof ErrorFieldSchema>

export const ErrorSchema = Schema.Struct({
  code: Schema.String.annotate({
    description:
      'Short identifier for the error, suitable for indicating the specific error within client code',
  }),
  fields: Schema.optionalKey(
    Schema.Array(ErrorFieldSchema).annotate({
      description: 'List of the specific fields, and the errors found with their contents',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human-readable, English description of the error' }),
  ),
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const ErrorLimitSchema = Schema.Struct({
  code: Schema.String.annotate({
    description:
      'Short identifier for the error, suitable for indicating the specific error within client code',
  }),
  fields: Schema.optionalKey(
    Schema.Array(ErrorFieldSchema).annotate({
      description: 'List of the specific fields, and the errors found with their contents',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human-readable, English description of the error' }),
  ),
  retryAfterSec: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of seconds to wait before attempting a similar request',
  }),
})

export type ErrorLimit = Schema.Schema.Type<typeof ErrorLimitSchema>

export const ExpirySchema = Schema.Struct({ id: Schema.optionalKey(Schema.Number) })

export type Expiry = Schema.Schema.Type<typeof ExpirySchema>

export const deleteV1AftermarketListingsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      domains: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AftermarketListingActionSchema),
})

export const postV1AftermarketListingsExpiryHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Array(AftermarketListingExpiryCreateSchema)),
  response: Schema.toStandardSchemaV1(AftermarketListingActionSchema),
})

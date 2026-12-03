import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AftermarketListingActionSchema = z.object({
  listingActionId: z.int().meta({ description: 'Action Id' }),
})

export type AftermarketListingAction = z.infer<typeof AftermarketListingActionSchema>

export const AftermarketListingExpiryCreateSchema = z.object({
  domain: z.string().meta({ description: 'Domain name' }),
  expiresAt: z.string().meta({ description: 'Date when the domain expires' }),
  losingRegistrarId: z
    .int()
    .min(1)
    .default(1)
    .meta({ description: 'Losing registrar id for the domain' }),
  pageViewsMonthly: z
    .int()
    .meta({ description: 'Monthly traffic page view for the domain' })
    .exactOptional(),
  revenueMonthly: z
    .int()
    .meta({ description: 'Monthly parking revenue (in USD micro unit) for the domain' })
    .exactOptional(),
})

export type AftermarketListingExpiryCreate = z.infer<typeof AftermarketListingExpiryCreateSchema>

export const ErrorFieldSchema = z.object({
  code: z
    .string()
    .meta({
      description:
        'Short identifier for the error, suitable for indicating the specific error within client code',
    }),
  message: z
    .string()
    .meta({
      description:
        'Human-readable, English description of the problem with the contents of the field',
    })
    .exactOptional(),
  path: z
    .string()
    .meta({
      description:
        "<ul>\n<li style='margin-left: 12px;'>JSONPath referring to a field containing an error</li>\n<strong style='margin-left: 12px;'>OR</strong>\n<li style='margin-left: 12px;'>JSONPath referring to a field that refers to an object containing an error, with more detail in `pathRelated`</li>\n</ul>",
    }),
  pathRelated: z
    .string()
    .meta({
      description:
        'JSONPath referring to a field containing an error, which is referenced by `path`',
    })
    .exactOptional(),
})

export type ErrorField = z.infer<typeof ErrorFieldSchema>

export const ErrorSchema = z.object({
  code: z
    .string()
    .meta({
      description:
        'Short identifier for the error, suitable for indicating the specific error within client code',
    }),
  fields: z
    .array(ErrorFieldSchema)
    .meta({ description: 'List of the specific fields, and the errors found with their contents' })
    .exactOptional(),
  message: z
    .string()
    .meta({ description: 'Human-readable, English description of the error' })
    .exactOptional(),
})

export type Error = z.infer<typeof ErrorSchema>

export const ErrorLimitSchema = z.object({
  code: z
    .string()
    .meta({
      description:
        'Short identifier for the error, suitable for indicating the specific error within client code',
    }),
  fields: z
    .array(ErrorFieldSchema)
    .meta({ description: 'List of the specific fields, and the errors found with their contents' })
    .exactOptional(),
  message: z
    .string()
    .meta({ description: 'Human-readable, English description of the error' })
    .exactOptional(),
  retryAfterSec: z
    .int()
    .meta({ description: 'Number of seconds to wait before attempting a similar request' }),
})

export type ErrorLimit = z.infer<typeof ErrorLimitSchema>

export const ExpirySchema = z.object({ id: z.number().exactOptional() })

export type Expiry = z.infer<typeof ExpirySchema>

export const deleteV1AftermarketListingsHandler = defineHandler({
  query: z.object({
    domains: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  response: AftermarketListingActionSchema,
})

export const postV1AftermarketListingsExpiryHandler = defineHandler({
  json: z.array(AftermarketListingExpiryCreateSchema),
  response: AftermarketListingActionSchema,
})

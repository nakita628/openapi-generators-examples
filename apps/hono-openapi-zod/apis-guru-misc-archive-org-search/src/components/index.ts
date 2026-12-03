import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const CursorSchema = z
  .string()
  .meta({ description: 'A scroll handle' })
  .meta({ ref: 'Cursor' })

export type Cursor = z.infer<typeof CursorSchema>

export const ErrorSchema = z
  .object({ code: z.int32().exactOptional(), message: z.string().exactOptional() })
  .meta({ ref: 'Error' })

export type Error = z.infer<typeof ErrorSchema>

export const FieldSchema = z
  .string()
  .meta({ description: 'The name of a field' })
  .meta({ ref: 'Field' })

export type Field = z.infer<typeof FieldSchema>

export const HitSchema = z
  .object({})
  .meta({ description: 'One item returned (object of fields and values)' })
  .meta({ ref: 'Hit' })

export type Hit = z.infer<typeof HitSchema>

export const OrganicResultSchema = z
  .object({
    count: z
      .int()
      .min(0)
      .max(10000)
      .meta({ description: 'Number of results returned' })
      .exactOptional(),
    items: z.array(HitSchema).exactOptional(),
    total: z
      .int()
      .min(0)
      .meta({ description: 'Approximate number of results meeting query' })
      .exactOptional(),
  })
  .meta({ description: 'The result of a organic search request' })
  .meta({ ref: 'OrganicResult' })

export type OrganicResult = z.infer<typeof OrganicResultSchema>

export const ScrapeResultSchema = z
  .object({
    count: z
      .int()
      .min(0)
      .max(10000)
      .meta({ description: 'Number of results returned' })
      .exactOptional(),
    cursor: CursorSchema.exactOptional(),
    items: z.array(HitSchema).exactOptional(),
    previous: CursorSchema.exactOptional(),
    total: z
      .int()
      .min(0)
      .meta({ description: 'Total number of results from this cursor point' })
      .exactOptional(),
  })
  .meta({ description: 'The result of a scrape request' })
  .meta({ ref: 'ScrapeResult' })

export type ScrapeResult = z.infer<typeof ScrapeResultSchema>

export const CallbackParamsSchema = resolver(z.string())
export const CursorParamsSchema = resolver(z.string())
export const FieldParamsSchema = resolver(z.string().min(1).max(250).default('identifier'))
export const QueryParamsSchema = resolver(z.string())
export const SizeParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(10).max(10000),
    )
    .default(1000),
)
export const SortParamsSchema = resolver(z.string().min(5).max(250))
export const TotalOnlyParamsSchema = resolver(z.stringbool().default(false))

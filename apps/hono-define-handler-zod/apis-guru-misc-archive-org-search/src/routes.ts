import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CursorSchema = z.string().meta({ description: 'A scroll handle' })

export type Cursor = z.infer<typeof CursorSchema>

export const ErrorSchema = z.object({
  code: z.int32().exactOptional(),
  message: z.string().exactOptional(),
})

export type Error = z.infer<typeof ErrorSchema>

export const FieldSchema = z.string().meta({ description: 'The name of a field' })

export type Field = z.infer<typeof FieldSchema>

export const HitSchema = z
  .object({})
  .meta({ description: 'One item returned (object of fields and values)' })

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

export type ScrapeResult = z.infer<typeof ScrapeResultSchema>

export const CallbackParamsSchema = z.string()
export const CursorParamsSchema = z.string()
export const FieldParamsSchema = z.string().min(1).max(250).default('identifier')
export const QueryParamsSchema = z.string()
export const SizeParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(10).max(10000),
  )
  .default(1000)
export const SortParamsSchema = z.string().min(5).max(250)
export const TotalOnlyParamsSchema = z.stringbool().default(false)

export const getSearchV1FieldsHandler = defineHandler({
  query: z.object({ callback: z.string().exactOptional() }),
  response: z.array(FieldSchema),
})

export const getSearchV1OrganicHandler = defineHandler({
  query: z.object({
    q: z.string().exactOptional(),
    field: z.string().min(1).max(250).default('identifier').exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(10).max(10000),
      )
      .default(1000)
      .exactOptional(),
    total_only: z.stringbool().default(false).exactOptional(),
    callback: z.string().exactOptional(),
  }),
  response: OrganicResultSchema,
})

export const getSearchV1ScrapeHandler = defineHandler({
  query: z.object({
    q: z.string().exactOptional(),
    field: z.string().min(1).max(250).default('identifier').exactOptional(),
    sort: z.string().min(5).max(250).exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(10).max(10000),
      )
      .default(1000)
      .exactOptional(),
    cursor: z.string().exactOptional(),
    total_only: z.stringbool().default(false).exactOptional(),
    callback: z.string().exactOptional(),
  }),
  response: ScrapeResultSchema,
})

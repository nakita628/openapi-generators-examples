import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const CursorSchema = v.pipe(v.string(), v.description('A scroll handle'))

export type Cursor = v.InferOutput<typeof CursorSchema>

export const ErrorSchema = v.partial(
  v.object({
    code: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    message: v.string(),
  }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const FieldSchema = v.pipe(v.string(), v.description('The name of a field'))

export type Field = v.InferOutput<typeof FieldSchema>

export const HitSchema = v.pipe(
  v.object({}),
  v.description('One item returned (object of fields and values)'),
)

export type Hit = v.InferOutput<typeof HitSchema>

export const OrganicResultSchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10000)),
        v.description('Number of results returned'),
      ),
      items: v.array(HitSchema),
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('Approximate number of results meeting query'),
      ),
    }),
  ),
  v.description('The result of a organic search request'),
)

export type OrganicResult = v.InferOutput<typeof OrganicResultSchema>

export const ScrapeResultSchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10000)),
        v.description('Number of results returned'),
      ),
      cursor: CursorSchema,
      items: v.array(HitSchema),
      previous: CursorSchema,
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('Total number of results from this cursor point'),
      ),
    }),
  ),
  v.description('The result of a scrape request'),
)

export type ScrapeResult = v.InferOutput<typeof ScrapeResultSchema>

export const CallbackParamsSchema = v.string()
export const CursorParamsSchema = v.string()
export const FieldParamsSchema = v.optional(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
  'identifier',
)
export const QueryParamsSchema = v.string()
export const SizeParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 10, maximum: 10000 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(10),
      v.maxValue(10000),
    ),
    '1000',
  ),
  v.metadata({ default: 1000 }),
)
export const SortParamsSchema = v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(250))
export const TotalOnlyParamsSchema = v.optional(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
  'false',
)

export const getSearchV1FieldsHandler = defineHandler({
  query: v.partial(v.object({ callback: v.string() })),
  response: v.array(FieldSchema),
})

export const getSearchV1OrganicHandler = defineHandler({
  query: v.object({
    q: v.optional(v.string()),
    field: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)), 'identifier'),
    size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 10, maximum: 10000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(10),
          v.maxValue(10000),
        ),
        '1000',
      ),
      v.metadata({ default: 1000 }),
    ),
    total_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    callback: v.optional(v.string()),
  }),
  response: OrganicResultSchema,
})

export const getSearchV1ScrapeHandler = defineHandler({
  query: v.object({
    q: v.optional(v.string()),
    field: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)), 'identifier'),
    sort: v.optional(v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(250))),
    size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 10, maximum: 10000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(10),
          v.maxValue(10000),
        ),
        '1000',
      ),
      v.metadata({ default: 1000 }),
    ),
    cursor: v.optional(v.string()),
    total_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    callback: v.optional(v.string()),
  }),
  response: ScrapeResultSchema,
})

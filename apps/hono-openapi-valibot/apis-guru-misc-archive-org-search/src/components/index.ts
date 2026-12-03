import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const CursorSchema = v.pipe(
  v.pipe(v.string(), v.description('A scroll handle')),
  v.metadata({ ref: 'Cursor' }),
)

export type Cursor = v.InferOutput<typeof CursorSchema>

export const ErrorSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      message: v.string(),
    }),
  ),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const FieldSchema = v.pipe(
  v.pipe(v.string(), v.description('The name of a field')),
  v.metadata({ ref: 'Field' }),
)

export type Field = v.InferOutput<typeof FieldSchema>

export const HitSchema = v.pipe(
  v.pipe(v.object({}), v.description('One item returned (object of fields and values)')),
  v.metadata({ ref: 'Hit' }),
)

export type Hit = v.InferOutput<typeof HitSchema>

export const OrganicResultSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'OrganicResult' }),
)

export type OrganicResult = v.InferOutput<typeof OrganicResultSchema>

export const ScrapeResultSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ScrapeResult' }),
)

export type ScrapeResult = v.InferOutput<typeof ScrapeResultSchema>

export const CallbackParamsSchema = resolver(v.string())
export const CursorParamsSchema = resolver(v.string())
export const FieldParamsSchema = resolver(
  v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)), 'identifier'),
)
export const QueryParamsSchema = resolver(v.string())
export const SizeParamsSchema = resolver(
  v.pipe(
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
)
export const SortParamsSchema = resolver(
  v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(250)),
)
export const TotalOnlyParamsSchema = resolver(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    'false',
  ),
)

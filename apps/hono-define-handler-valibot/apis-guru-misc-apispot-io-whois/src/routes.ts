import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const BatchSchema = v.partial(
  v.object({
    completed: v.boolean(),
    count: v.pipe(v.number(), v.integer()),
    created_at: v.string(),
    id: v.string(),
    operation: v.string(),
    results: v.array(v.any()),
    status: v.string(),
  }),
)

export type Batch = v.InferOutput<typeof BatchSchema>

export const ArrayOfBatchSchema = v.partial(v.object({ batches: v.array(BatchSchema) }))

export type ArrayOfBatch = v.InferOutput<typeof ArrayOfBatchSchema>

export const ApiKeyAuthSecurityScheme = {
  description: "API Key can be found on your 'Account' page upon login.",
  in: 'header',
  name: 'X-API-KEY',
  type: 'apiKey',
}

export const getBatchHandler = defineHandler({ response: ArrayOfBatchSchema })

export const postBatchHandler = defineHandler({
  json: v.object({
    domains: v.pipe(
      v.array(v.string()),
      v.metadata({ examples: [['foo.com', 'foo.net', 'foo.io']] }),
    ),
    operation: v.picklist(['whois', 'check']),
    options: v.optional(v.partial(v.object({ format: v.picklist(['raw', 'formatted', 'json']) }))),
  }),
  response: BatchSchema,
})

export const getBatchIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: BatchSchema,
})

export const deleteBatchIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const getDbHandler = defineHandler({
  query: v.object({ query: v.string() }),
  response: v.object({}),
})

export const getDomainsDomainCheckHandler = defineHandler({
  param: v.object({ domain: v.string() }),
  response: v.partial(v.object({ isAvailable: v.boolean() })),
})

export const getDomainsDomainRankHandler = defineHandler({
  param: v.object({ domain: v.string() }),
  response: v.partial(v.object({ rank: v.number() })),
})

export const getDomainsDomainWhoisHandler = defineHandler({
  param: v.object({ domain: v.string() }),
  query: v.partial(v.object({ format: v.picklist(['raw', 'formatted', 'json']) })),
})

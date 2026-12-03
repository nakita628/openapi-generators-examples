import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const BatchSchema = z.object({
  completed: z.boolean().exactOptional(),
  count: z.int().exactOptional(),
  created_at: z.string().exactOptional(),
  id: z.string().exactOptional(),
  operation: z.string().exactOptional(),
  results: z.array(z.any()).exactOptional(),
  status: z.string().exactOptional(),
})

export type Batch = z.infer<typeof BatchSchema>

export const ArrayOfBatchSchema = z.object({ batches: z.array(BatchSchema).exactOptional() })

export type ArrayOfBatch = z.infer<typeof ArrayOfBatchSchema>

export const ApiKeyAuthSecurityScheme = {
  description: "API Key can be found on your 'Account' page upon login.",
  in: 'header',
  name: 'X-API-KEY',
  type: 'apiKey',
}

export const getBatchHandler = defineHandler({ response: ArrayOfBatchSchema })

export const postBatchHandler = defineHandler({
  json: z.object({
    domains: z.array(z.string()).meta({ examples: [['foo.com', 'foo.net', 'foo.io']] }),
    operation: z.enum(['whois', 'check']),
    options: z
      .object({ format: z.enum(['raw', 'formatted', 'json']).exactOptional() })
      .exactOptional(),
  }),
  response: BatchSchema,
})

export const getBatchIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: BatchSchema,
})

export const deleteBatchIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const getDbHandler = defineHandler({
  query: z.object({ query: z.string() }),
  response: z.object({}),
})

export const getDomainsDomainCheckHandler = defineHandler({
  param: z.object({ domain: z.string() }),
  response: z.object({ isAvailable: z.boolean().exactOptional() }),
})

export const getDomainsDomainRankHandler = defineHandler({
  param: z.object({ domain: z.string() }),
  response: z.object({ rank: z.number().exactOptional() }),
})

export const getDomainsDomainWhoisHandler = defineHandler({
  param: z.object({ domain: z.string() }),
  query: z.object({ format: z.enum(['raw', 'formatted', 'json']).exactOptional() }),
})

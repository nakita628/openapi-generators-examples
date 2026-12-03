import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const BatchSchema = type({
  'completed?': 'boolean',
  'count?': 'number.integer',
  'created_at?': 'string',
  'id?': 'string',
  'operation?': 'string',
  'results?': 'unknown[]',
  'status?': 'string',
})

export type Batch = typeof BatchSchema.infer

export const ArrayOfBatchSchema = type({ 'batches?': type(BatchSchema).array() })

export type ArrayOfBatch = typeof ArrayOfBatchSchema.infer

export const ApiKeyAuthSecurityScheme = {
  description: "API Key can be found on your 'Account' page upon login.",
  in: 'header',
  name: 'X-API-KEY',
  type: 'apiKey',
}

export const getBatchHandler = defineHandler({
  response: { '~standard': ArrayOfBatchSchema['~standard'] },
})

export const postBatchHandler = defineHandler({
  json: {
    '~standard': type({
      domains: 'string[]',
      operation: "'whois' | 'check'",
      'options?': type({ 'format?': "'raw' | 'formatted' | 'json'" }),
    })['~standard'],
  },
  response: { '~standard': BatchSchema['~standard'] },
})

export const getBatchIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': BatchSchema['~standard'] },
})

export const deleteBatchIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getDbHandler = defineHandler({
  query: { '~standard': type({ query: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getDomainsDomainCheckHandler = defineHandler({
  param: { '~standard': type({ domain: 'string' })['~standard'] },
  response: { '~standard': type({ 'isAvailable?': 'boolean' })['~standard'] },
})

export const getDomainsDomainRankHandler = defineHandler({
  param: { '~standard': type({ domain: 'string' })['~standard'] },
  response: { '~standard': type({ 'rank?': 'number' })['~standard'] },
})

export const getDomainsDomainWhoisHandler = defineHandler({
  param: { '~standard': type({ domain: 'string' })['~standard'] },
  query: { '~standard': type({ 'format?': "'raw' | 'formatted' | 'json'" })['~standard'] },
})

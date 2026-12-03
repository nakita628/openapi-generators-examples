import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getApiV1CloudPluginHandler = defineHandler({
  query: { '~standard': type({ input: 'string' })['~standard'] },
})

export const getApiV1LlmApiHandler = defineHandler({
  query: { '~standard': type({ input: 'string' })['~standard'] },
})

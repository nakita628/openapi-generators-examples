import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getApiV1SuggestHandler = defineHandler({
  query: { '~standard': type({ term: 'string' })['~standard'] },
  response: { '~standard': type({ '?': 'string[]' })['~standard'] },
})

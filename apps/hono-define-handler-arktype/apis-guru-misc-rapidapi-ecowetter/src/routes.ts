import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getPublicHistoryHandler = defineHandler({
  query: { '~standard': type({ 'q?': 'string', 'from?': 'string', 'to?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

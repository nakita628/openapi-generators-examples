import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getAiNewsHandler = defineHandler({
  query: { '~standard': type({ 'query?': 'string' })['~standard'] },
})

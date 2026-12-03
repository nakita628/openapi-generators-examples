import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getApiGetProfileHandler = defineHandler({
  query: { '~standard': type({ 'id?': 'string', 'service?': 'string' })['~standard'] },
})

export const getApiRequestTokenHandler = defineHandler({
  query: { '~standard': type({ 'id?': 'string', 'service?': 'string' })['~standard'] },
})

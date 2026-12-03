import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const postMakePdfHandler = defineHandler({
  json: { '~standard': type({ 'html?': 'string', key: 'string', 'url?': 'string' })['~standard'] },
})

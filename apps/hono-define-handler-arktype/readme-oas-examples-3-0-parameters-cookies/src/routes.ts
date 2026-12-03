import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const postPostHandler = defineHandler({
  cookie: { '~standard': type({ 'foo?': 'string', 'bar?': 'string' })['~standard'] },
})

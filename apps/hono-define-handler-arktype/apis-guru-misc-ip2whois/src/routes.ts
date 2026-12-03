import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getHandler = defineHandler({
  query: {
    '~standard': type({ domain: 'string', key: 'string', 'format?': 'string' })['~standard'],
  },
})

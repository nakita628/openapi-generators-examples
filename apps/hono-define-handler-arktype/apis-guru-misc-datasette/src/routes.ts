import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getContentJsonHandler = defineHandler({
  query: { '~standard': type({ sql: 'string', _shape: "'array'" })['~standard'] },
  response: { '~standard': type(type({})).array()['~standard'] },
})

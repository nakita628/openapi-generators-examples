import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getHelloHandler = defineHandler({
  query: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': type('string')['~standard'] },
})

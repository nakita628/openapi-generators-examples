import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getNamesHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

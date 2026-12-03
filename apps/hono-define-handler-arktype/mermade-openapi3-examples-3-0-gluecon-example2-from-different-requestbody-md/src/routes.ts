import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const postOpinionsHandler = defineHandler({
  json: { '~standard': type('string')['~standard'] },
})

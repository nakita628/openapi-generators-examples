import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const postSubscribeHandler = defineHandler({
  json: { '~standard': type({ 'url?': 'string.url' })['~standard'] },
})

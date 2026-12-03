import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const postHooksHandler = defineHandler({})

export const deleteHooksIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

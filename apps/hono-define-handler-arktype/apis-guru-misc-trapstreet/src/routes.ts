import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getAddressHandler = defineHandler({
  param: { '~standard': type({ address: 'string' })['~standard'] },
  response: { '~standard': type({ 'description?': 'string', 'trap?': 'boolean' })['~standard'] },
})

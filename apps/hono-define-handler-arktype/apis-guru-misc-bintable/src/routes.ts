import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ResponseItemSchema = type({
  data: type({}),
  message: 'string',
  result: 'number.integer',
})

export type ResponseItem = typeof ResponseItemSchema.infer

export const getBalanceHandler = defineHandler({
  query: { '~standard': type({ api_key: 'string' })['~standard'] },
})

export const getBinHandler = defineHandler({
  param: { '~standard': type({ bin: 'string' })['~standard'] },
  query: { '~standard': type({ api_key: 'string' })['~standard'] },
  response: { '~standard': type(ResponseItemSchema).array()['~standard'] },
})

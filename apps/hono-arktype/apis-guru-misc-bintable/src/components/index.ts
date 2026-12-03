import { type } from 'arktype'

export const ResponseItemSchema = type({
  data: type({}),
  message: 'string',
  result: 'number.integer',
})

export type ResponseItem = typeof ResponseItemSchema.infer

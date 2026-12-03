import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const postHandler = defineHandler({
  json: {
    '~standard': type({
      'id?': 'string',
      'propWithReadOnly?': 'string',
      'propWithWriteOnly?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'id?': 'string',
      'propWithReadOnly?': 'string',
      'propWithWriteOnly?': 'string',
    })['~standard'],
  },
})

import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getHandler = defineHandler({
  query: {
    '~standard': type({
      'package?': 'string',
      ip: 'string',
      'format?': "'json' | 'xml'",
      key: 'string',
    })['~standard'],
  },
})

import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getGlobalpageloadHandler = defineHandler({
  query: { '~standard': type({ license: 'string', origin: 'string', url: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'Code?': 'string',
      'Contents?': 'string',
      'Credits?': 'string',
      'Origin?': 'string',
      'PageResponseStatus?': 'string',
      'Seconds?': 'string',
    })['~standard'],
  },
})

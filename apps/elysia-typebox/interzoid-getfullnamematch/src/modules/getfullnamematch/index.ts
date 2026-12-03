import { Elysia, t } from 'elysia'
import { GetfullnamematchModel } from './model'

export const getfullnamematch = new Elysia().get('/getfullnamematch', ({ query }) => { throw new Error('Not implemented') }, {
  query: GetfullnamematchModel.getfullnamematchQuery,
  response: {
    200: GetfullnamematchModel.getfullnamematchResponse200,
    400: t.Void(),
    402: t.Void(),
    403: t.Void(),
    405: t.Void(),
    500: t.Void(),
  },
  detail: {
    tags: ['Full Name Match Similarity Key'],
    summary: 'Gets a similarity key for matching purposes for full name data',
    description:
      'Gets a similarity key for matching purposes for full name data, where first and last name are part of the same field.',
    operationId: 'getfullnamematch',
  },
})

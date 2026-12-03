import { Elysia, t } from 'elysia'
import { GetcompanymatchModel } from './model'

export const getcompanymatch = new Elysia().get('/getcompanymatch', ({ query }) => { throw new Error('Not implemented') }, {
  query: GetcompanymatchModel.getcompanymatchQuery,
  response: {
    200: GetcompanymatchModel.getcompanymatchResponse200,
    400: t.Void(),
    402: t.Void(),
    403: t.Void(),
    405: t.Void(),
    500: t.Void(),
  },
  detail: {
    tags: ['Company Name Similarity Key'],
    summary: 'Gets a similarity key for matching purposes for company name data',
    description: 'Gets a similarity key for matching purposes for company name data',
    operationId: 'getcompanymatch',
  },
})

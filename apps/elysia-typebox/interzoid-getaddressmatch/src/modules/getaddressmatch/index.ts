import { Elysia, t } from 'elysia'
import { GetaddressmatchModel } from './model'

export const getaddressmatch = new Elysia().get('/getaddressmatch', ({ query }) => { throw new Error('Not implemented') }, {
  query: GetaddressmatchModel.getaddressmatchQuery,
  response: {
    200: GetaddressmatchModel.getaddressmatchResponse200,
    400: t.Void(),
    402: t.Void(),
    403: t.Void(),
    405: t.Void(),
    500: t.Void(),
  },
  detail: {
    tags: ['Street Address Similarity Key'],
    summary: 'Gets a similarity key for matching purposes for address data',
    description: 'Gets a similarity key for matching purposes for street address data\n',
    operationId: 'getaddressmatch',
  },
})

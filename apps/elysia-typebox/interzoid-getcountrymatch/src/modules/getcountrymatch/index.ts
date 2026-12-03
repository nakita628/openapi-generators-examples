import { Elysia, t } from 'elysia'
import { GetcountrymatchModel } from './model'

export const getcountrymatch = new Elysia().get('/getcountrymatch', ({ query }) => { throw new Error('Not implemented') }, {
  query: GetcountrymatchModel.getcountrymatchQuery,
  response: {
    200: GetcountrymatchModel.getcountrymatchResponse200,
    400: t.Void(),
    402: t.Void(),
    403: t.Void(),
    405: t.Void(),
    500: t.Void(),
  },
  detail: {
    tags: ['Country Match Similarity Key'],
    summary: 'Gets a similarity key for matching purposes for country name data',
    description: 'Gets a similarity key to use for matching purposes for country name data',
    operationId: 'getcountrymatch',
  },
})

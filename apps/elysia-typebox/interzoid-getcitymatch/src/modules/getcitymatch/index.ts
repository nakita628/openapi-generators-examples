import { Elysia, t } from 'elysia'
import { GetcitymatchModel } from './model'

export const getcitymatch = new Elysia().get('/getcitymatch', ({ query }) => { throw new Error('Not implemented') }, {
  query: GetcitymatchModel.getcitymatchQuery,
  response: {
    200: GetcitymatchModel.getcitymatchResponse200,
    400: t.Void(),
    402: t.Void(),
    403: t.Void(),
    405: t.Void(),
    500: t.Void(),
  },
  detail: {
    tags: ['City Name Similarity Key'],
    summary: 'Gets a similarity key for matching purposes for city name data',
    description: 'Gets a similarity key for matching purposes for city name data.',
    operationId: 'getcitymatch',
  },
})

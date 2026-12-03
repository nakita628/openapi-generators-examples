import { Elysia, t } from 'elysia'
import { BenchmarksModel } from './model'

export const benchmarks = new Elysia().get('/benchmarks', ({ query }) => { throw new Error('Not implemented') }, {
  query: BenchmarksModel.get_benchmarksQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['benchmarks'],
    summary: 'GET /benchmarks',
    description: 'Benchmarks of average stat values for a hero',
    operationId: 'get_benchmarks',
  },
})

import { Elysia, t } from 'elysia'
import { DistributionsModel } from './model'

export const distributions = new Elysia().get('/distributions', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['distributions'],
    summary: 'GET /distributions',
    description: 'Distributions of MMR data by bracket and country',
    operationId: 'get_distributions',
  },
})

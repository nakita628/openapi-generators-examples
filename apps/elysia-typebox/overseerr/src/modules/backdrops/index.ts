import { Elysia } from 'elysia'
import { BackdropsModel } from './model'

export const backdrops = new Elysia().get('/backdrops', () => { throw new Error('Not implemented') }, {
  response: { 200: BackdropsModel.getBackdropsResponse200 },
  detail: {
    tags: ['tmdb'],
    summary: 'Get backdrops of trending items',
    description: 'Returns a list of backdrop image paths in a JSON array.',
    operationId: 'getBackdrops',
  },
})

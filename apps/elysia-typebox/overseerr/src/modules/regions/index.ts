import { Elysia } from 'elysia'
import { RegionsModel } from './model'

export const regions = new Elysia().get('/regions', () => { throw new Error('Not implemented') }, {
  response: { 200: RegionsModel.getRegionsResponse200 },
  detail: {
    tags: ['tmdb'],
    summary: 'Regions supported by TMDB',
    description: 'Returns a list of regions in a JSON object.',
    operationId: 'getRegions',
  },
})

import { Elysia, t } from 'elysia'
import { AreasModel } from './model'

export const areas = new Elysia().get('/areas', ({ query }) => { throw new Error('Not implemented') }, {
  query: AreasModel.getAreasQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['resources'],
    summary: 'Lists the geographical areas (e.g. districts) that can be used to filter events.',
    operationId: 'getAreas',
  },
})

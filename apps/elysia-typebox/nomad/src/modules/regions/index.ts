import { Elysia, t } from 'elysia'
import { RegionsModel } from './model'

export const regions = new Elysia().get('/regions', () => { throw new Error('Not implemented') }, {
  response: {
    200: RegionsModel.GetRegionsResponse200,
    400: t.Void(),
    403: t.Void(),
    405: t.Void(),
    500: t.Void(),
  },
  detail: { tags: ['Regions'], operationId: 'GetRegions' },
})

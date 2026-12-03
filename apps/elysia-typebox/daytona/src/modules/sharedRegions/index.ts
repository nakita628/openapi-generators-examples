import { Elysia } from 'elysia'
import { RegionSchema, RegionTypeSchema } from '../../components/schemas'
import { SharedRegionsModel } from './model'

export const sharedRegions = new Elysia()
  .model({ Region: RegionSchema, RegionType: RegionTypeSchema })
  .get('/shared-regions', () => { throw new Error('Not implemented') }, {
    response: { 200: SharedRegionsModel.listSharedRegionsResponse200 },
    detail: {
      tags: ['regions'],
      summary: 'List all shared regions',
      operationId: 'listSharedRegions',
    },
  })

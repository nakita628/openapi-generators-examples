import { Elysia } from 'elysia'
import { ErrorSchema, RegionSchema, RegionIDSchema } from '../../components/schemas'
import { RegionsModel } from './model'

export const regions = new Elysia()
  .model({ Error: ErrorSchema, Region: RegionSchema, RegionID: RegionIDSchema })
  .get('/regions', () => { throw new Error('Not implemented') }, {
    response: { 200: RegionsModel.getRegionsResponse200, default: 'Error' },
    detail: {
      tags: ['Job Feed'],
      summary: 'Regions',
      description:
        "The Regions endpoint returns details of all of the\nregions defined in WorkBC's Job Board. The response includes the\nid and caption.\n",
      operationId: 'getRegions',
    },
  })

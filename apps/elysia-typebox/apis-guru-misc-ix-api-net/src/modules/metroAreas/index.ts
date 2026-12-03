import { Elysia } from 'elysia'
import {
  MetroAreaSchema,
  MetroAreaPartialSchema,
  ProblemResponseSchema,
  ProblemResponsePartialSchema,
} from '../../components/schemas'
import { MetroAreasModel } from './model'

export const metroAreas = new Elysia()
  .model({
    MetroArea: MetroAreaSchema,
    MetroAreaPartial: MetroAreaPartialSchema,
    ProblemResponse: ProblemResponseSchema,
    ProblemResponsePartial: ProblemResponsePartialSchema,
  })
  .get('/metro-areas', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetroAreasModel.metro_areas_listQuery,
    response: {
      200: MetroAreasModel.metro_areas_listResponse200,
      400: MetroAreasModel.metro_areas_listResponse400,
      401: MetroAreasModel.metro_areas_listResponse401,
      403: MetroAreasModel.metro_areas_listResponse403,
    },
    detail: {
      tags: ['metro-areas'],
      description: 'List all MetroAreas',
      operationId: 'metro_areas_list',
    },
  })
  .get('/metro-areas/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MetroAreasModel.metro_areas_readParams,
    response: {
      200: MetroAreasModel.metro_areas_readResponse200,
      401: MetroAreasModel.metro_areas_readResponse401,
      403: MetroAreasModel.metro_areas_readResponse403,
      404: MetroAreasModel.metro_areas_readResponse404,
    },
    detail: {
      tags: ['metro-areas'],
      description: 'Get a single MetroArea',
      operationId: 'metro_areas_read',
    },
  })

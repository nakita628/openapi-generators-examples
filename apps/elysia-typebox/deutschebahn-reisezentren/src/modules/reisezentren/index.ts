import { Elysia, t } from 'elysia'
import {
  ErrorSchema,
  OpeningTimeSchema,
  TravelCenterSchema,
  TravelCenterListSchema,
} from '../../components/schemas'
import { ReisezentrenModel } from './model'

export const reisezentren = new Elysia()
  .model({
    Error: ErrorSchema,
    OpeningTime: OpeningTimeSchema,
    TravelCenter: TravelCenterSchema,
    TravelCenterList: TravelCenterListSchema,
  })
  .get('/reisezentren', ({ query }) => { throw new Error('Not implemented') }, {
    query: ReisezentrenModel.getReisezentrenQuery,
    response: { 200: 'TravelCenterList', 404: 'Error', 416: 'Error' },
    detail: {
      tags: [],
      summary: 'Get all station infos',
      description: 'Get all station infos',
      operationId: 'getReisezentren',
    },
  })
  .get('/reisezentren/loc/:lat/:lon', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReisezentrenModel.getReisezentrenLocByLatByLonParams,
    response: { 200: 'TravelCenter' },
    detail: {
      tags: [],
      summary: 'Get information about a station near a location',
      description: 'Get information about a station near a location',
      operationId: 'getReisezentrenLocByLatByLon',
    },
  })
  .get('/reisezentren/loc/:lat/:lon/:dist', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReisezentrenModel.getReisezentrenLocByLatByLonByDistParams,
    response: { 200: 'TravelCenter' },
    detail: {
      tags: [],
      summary: 'Get stations in a given radius',
      description: 'Get stations in a given radius',
      operationId: 'getReisezentrenLocByLatByLonByDist',
    },
  })
  .get('/reisezentren/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReisezentrenModel.getReisezentrenByIdParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: [],
      summary: 'Get information about a specific station',
      description: 'Get information about a specific station',
      operationId: 'getReisezentrenById',
    },
  })

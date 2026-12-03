import { Elysia } from 'elysia'
import {
  TflApiPresentationEntitiesBaySchema,
  TflApiPresentationEntitiesBikePointOccupancySchema,
  TflApiPresentationEntitiesCarParkOccupancySchema,
  TflApiPresentationEntitiesChargeConnectorOccupancySchema,
} from '../../components/schemas'
import { OccupancyModel } from './model'

export const occupancy = new Elysia()
  .model({
    TflApiPresentationEntitiesBay: TflApiPresentationEntitiesBaySchema,
    TflApiPresentationEntitiesBikePointOccupancy:
      TflApiPresentationEntitiesBikePointOccupancySchema,
    TflApiPresentationEntitiesCarParkOccupancy: TflApiPresentationEntitiesCarParkOccupancySchema,
    TflApiPresentationEntitiesChargeConnectorOccupancy:
      TflApiPresentationEntitiesChargeConnectorOccupancySchema,
  })
  .get('/Occupancy/BikePoints/:ids', ({ params }) => { throw new Error('Not implemented') }, {
    params: OccupancyModel.Occupancy_GetBikePointsOccupanciesParams,
    response: { 200: OccupancyModel.Occupancy_GetBikePointsOccupanciesResponse200 },
    detail: {
      tags: ['Occupancy'],
      summary: 'Get the occupancy for bike points.',
      operationId: 'Occupancy_GetBikePointsOccupancies',
    },
  })
  .get('/Occupancy/CarPark', () => { throw new Error('Not implemented') }, {
    response: { 200: OccupancyModel.getOccupancyCarParkResponse200 },
    detail: {
      tags: ['Occupancy'],
      summary: 'Gets the occupancy for all car parks that have occupancy data',
      operationId: 'getOccupancyCarPark',
    },
  })
  .get('/Occupancy/CarPark/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OccupancyModel.Occupancy_GetParams,
    response: { 200: 'TflApiPresentationEntitiesCarParkOccupancy' },
    detail: {
      tags: ['Occupancy'],
      summary: 'Gets the occupancy for a car park with a given id',
      operationId: 'Occupancy_Get',
    },
  })
  .get('/Occupancy/ChargeConnector', () => { throw new Error('Not implemented') }, {
    response: { 200: OccupancyModel.Occupancy_GetAllChargeConnectorStatusResponse200 },
    detail: {
      tags: ['Occupancy'],
      summary: 'Gets the occupancy for all charge connectors',
      operationId: 'Occupancy_GetAllChargeConnectorStatus',
    },
  })
  .get('/Occupancy/ChargeConnector/:ids', ({ params }) => { throw new Error('Not implemented') }, {
    params: OccupancyModel.Occupancy_GetChargeConnectorStatusParams,
    response: { 200: OccupancyModel.Occupancy_GetChargeConnectorStatusResponse200 },
    detail: {
      tags: ['Occupancy'],
      summary: 'Gets the occupancy for a charge connectors with a given id (sourceSystemPlaceId)',
      operationId: 'Occupancy_GetChargeConnectorStatus',
    },
  })

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  TflApiPresentationEntitiesBikePointOccupancySchema,
  TflApiPresentationEntitiesCarParkOccupancySchema,
  TflApiPresentationEntitiesChargeConnectorOccupancySchema,
} from '../components'

export const occupancyHandler = new Hono()
  .get(
    '/Occupancy/BikePoints/:ids',
    describeRoute({
      deprecated: false,
      operationId: 'Occupancy_GetBikePointsOccupancies',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(TflApiPresentationEntitiesBikePointOccupancySchema).array()),
            },
            'application/xml': {
              schema: resolver(type(TflApiPresentationEntitiesBikePointOccupancySchema).array()),
            },
            'text/json': {
              schema: resolver(type(TflApiPresentationEntitiesBikePointOccupancySchema).array()),
            },
            'text/xml': {
              schema: resolver(type(TflApiPresentationEntitiesBikePointOccupancySchema).array()),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get the occupancy for bike points.',
      tags: ['Occupancy'],
    }),
    validator(
      'param',
      type({
        ids: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Occupancy/CarPark',
    describeRoute({
      deprecated: false,
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(TflApiPresentationEntitiesCarParkOccupancySchema).array()),
            },
            'application/xml': {
              schema: resolver(type(TflApiPresentationEntitiesCarParkOccupancySchema).array()),
            },
            'text/json': {
              schema: resolver(type(TflApiPresentationEntitiesCarParkOccupancySchema).array()),
            },
            'text/xml': {
              schema: resolver(type(TflApiPresentationEntitiesCarParkOccupancySchema).array()),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the occupancy for all car parks that have occupancy data',
      tags: ['Occupancy'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Occupancy/CarPark/:id',
    describeRoute({
      deprecated: false,
      operationId: 'Occupancy_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(TflApiPresentationEntitiesCarParkOccupancySchema),
            },
            'application/xml': {
              schema: resolver(TflApiPresentationEntitiesCarParkOccupancySchema),
            },
            'text/json': { schema: resolver(TflApiPresentationEntitiesCarParkOccupancySchema) },
            'text/xml': { schema: resolver(TflApiPresentationEntitiesCarParkOccupancySchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the occupancy for a car park with a given id',
      tags: ['Occupancy'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Occupancy/ChargeConnector',
    describeRoute({
      deprecated: false,
      operationId: 'Occupancy_GetAllChargeConnectorStatus',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(TflApiPresentationEntitiesChargeConnectorOccupancySchema).array(),
              ),
            },
            'application/xml': {
              schema: resolver(
                type(TflApiPresentationEntitiesChargeConnectorOccupancySchema).array(),
              ),
            },
            'text/json': {
              schema: resolver(
                type(TflApiPresentationEntitiesChargeConnectorOccupancySchema).array(),
              ),
            },
            'text/xml': {
              schema: resolver(
                type(TflApiPresentationEntitiesChargeConnectorOccupancySchema).array(),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the occupancy for all charge connectors',
      tags: ['Occupancy'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Occupancy/ChargeConnector/:ids',
    describeRoute({
      deprecated: false,
      operationId: 'Occupancy_GetChargeConnectorStatus',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(TflApiPresentationEntitiesChargeConnectorOccupancySchema).array(),
              ),
            },
            'application/xml': {
              schema: resolver(
                type(TflApiPresentationEntitiesChargeConnectorOccupancySchema).array(),
              ),
            },
            'text/json': {
              schema: resolver(
                type(TflApiPresentationEntitiesChargeConnectorOccupancySchema).array(),
              ),
            },
            'text/xml': {
              schema: resolver(
                type(TflApiPresentationEntitiesChargeConnectorOccupancySchema).array(),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the occupancy for a charge connectors with a given id (sourceSystemPlaceId)',
      tags: ['Occupancy'],
    }),
    validator(
      'param',
      type({
        ids: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

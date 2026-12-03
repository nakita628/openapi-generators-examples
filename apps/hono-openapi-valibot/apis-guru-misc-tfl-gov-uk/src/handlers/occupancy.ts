import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              schema: resolver(v.array(TflApiPresentationEntitiesBikePointOccupancySchema)),
            },
            'application/xml': {
              schema: resolver(v.array(TflApiPresentationEntitiesBikePointOccupancySchema)),
            },
            'text/json': {
              schema: resolver(v.array(TflApiPresentationEntitiesBikePointOccupancySchema)),
            },
            'text/xml': {
              schema: resolver(v.array(TflApiPresentationEntitiesBikePointOccupancySchema)),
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
      v.object({
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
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
              schema: resolver(v.array(TflApiPresentationEntitiesCarParkOccupancySchema)),
            },
            'application/xml': {
              schema: resolver(v.array(TflApiPresentationEntitiesCarParkOccupancySchema)),
            },
            'text/json': {
              schema: resolver(v.array(TflApiPresentationEntitiesCarParkOccupancySchema)),
            },
            'text/xml': {
              schema: resolver(v.array(TflApiPresentationEntitiesCarParkOccupancySchema)),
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
    validator('param', v.object({ id: v.string() })),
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
              schema: resolver(v.array(TflApiPresentationEntitiesChargeConnectorOccupancySchema)),
            },
            'application/xml': {
              schema: resolver(v.array(TflApiPresentationEntitiesChargeConnectorOccupancySchema)),
            },
            'text/json': {
              schema: resolver(v.array(TflApiPresentationEntitiesChargeConnectorOccupancySchema)),
            },
            'text/xml': {
              schema: resolver(v.array(TflApiPresentationEntitiesChargeConnectorOccupancySchema)),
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
              schema: resolver(v.array(TflApiPresentationEntitiesChargeConnectorOccupancySchema)),
            },
            'application/xml': {
              schema: resolver(v.array(TflApiPresentationEntitiesChargeConnectorOccupancySchema)),
            },
            'text/json': {
              schema: resolver(v.array(TflApiPresentationEntitiesChargeConnectorOccupancySchema)),
            },
            'text/xml': {
              schema: resolver(v.array(TflApiPresentationEntitiesChargeConnectorOccupancySchema)),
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
      v.object({
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              schema: resolver(z.array(TflApiPresentationEntitiesBikePointOccupancySchema)),
            },
            'application/xml': {
              schema: resolver(z.array(TflApiPresentationEntitiesBikePointOccupancySchema)),
            },
            'text/json': {
              schema: resolver(z.array(TflApiPresentationEntitiesBikePointOccupancySchema)),
            },
            'text/xml': {
              schema: resolver(z.array(TflApiPresentationEntitiesBikePointOccupancySchema)),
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
      z.object({
        ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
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
              schema: resolver(z.array(TflApiPresentationEntitiesCarParkOccupancySchema)),
            },
            'application/xml': {
              schema: resolver(z.array(TflApiPresentationEntitiesCarParkOccupancySchema)),
            },
            'text/json': {
              schema: resolver(z.array(TflApiPresentationEntitiesCarParkOccupancySchema)),
            },
            'text/xml': {
              schema: resolver(z.array(TflApiPresentationEntitiesCarParkOccupancySchema)),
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
    validator('param', z.object({ id: z.string() })),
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
              schema: resolver(z.array(TflApiPresentationEntitiesChargeConnectorOccupancySchema)),
            },
            'application/xml': {
              schema: resolver(z.array(TflApiPresentationEntitiesChargeConnectorOccupancySchema)),
            },
            'text/json': {
              schema: resolver(z.array(TflApiPresentationEntitiesChargeConnectorOccupancySchema)),
            },
            'text/xml': {
              schema: resolver(z.array(TflApiPresentationEntitiesChargeConnectorOccupancySchema)),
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
              schema: resolver(z.array(TflApiPresentationEntitiesChargeConnectorOccupancySchema)),
            },
            'application/xml': {
              schema: resolver(z.array(TflApiPresentationEntitiesChargeConnectorOccupancySchema)),
            },
            'text/json': {
              schema: resolver(z.array(TflApiPresentationEntitiesChargeConnectorOccupancySchema)),
            },
            'text/xml': {
              schema: resolver(z.array(TflApiPresentationEntitiesChargeConnectorOccupancySchema)),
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
      z.object({
        ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TflApiPresentationEntitiesBikePointOccupancySchema,
  TflApiPresentationEntitiesCarParkOccupancySchema,
  TflApiPresentationEntitiesChargeConnectorOccupancySchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesBikePointOccupancySchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesBikePointOccupancySchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesBikePointOccupancySchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesBikePointOccupancySchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get the occupancy for bike points.',
      tags: ['Occupancy'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ids: Type.Array(Type.String()) }))),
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
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesCarParkOccupancySchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesCarParkOccupancySchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesCarParkOccupancySchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesCarParkOccupancySchema)),
              ),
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
              schema: resolver(
                toStandardSchemaV1(TflApiPresentationEntitiesCarParkOccupancySchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(TflApiPresentationEntitiesCarParkOccupancySchema),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(TflApiPresentationEntitiesCarParkOccupancySchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(TflApiPresentationEntitiesCarParkOccupancySchema),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the occupancy for a car park with a given id',
      tags: ['Occupancy'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Array(TflApiPresentationEntitiesChargeConnectorOccupancySchema),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(TflApiPresentationEntitiesChargeConnectorOccupancySchema),
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(TflApiPresentationEntitiesChargeConnectorOccupancySchema),
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(TflApiPresentationEntitiesChargeConnectorOccupancySchema),
                ),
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
                toStandardSchemaV1(
                  Type.Array(TflApiPresentationEntitiesChargeConnectorOccupancySchema),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(TflApiPresentationEntitiesChargeConnectorOccupancySchema),
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(TflApiPresentationEntitiesChargeConnectorOccupancySchema),
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(TflApiPresentationEntitiesChargeConnectorOccupancySchema),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the occupancy for a charge connectors with a given id (sourceSystemPlaceId)',
      tags: ['Occupancy'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ids: Type.Array(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )

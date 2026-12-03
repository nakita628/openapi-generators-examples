import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(TflApiPresentationEntitiesBikePointOccupancySchema),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(TflApiPresentationEntitiesBikePointOccupancySchema),
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(TflApiPresentationEntitiesBikePointOccupancySchema),
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(TflApiPresentationEntitiesBikePointOccupancySchema),
                ),
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(TflApiPresentationEntitiesCarParkOccupancySchema),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(TflApiPresentationEntitiesCarParkOccupancySchema),
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(TflApiPresentationEntitiesCarParkOccupancySchema),
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(TflApiPresentationEntitiesCarParkOccupancySchema),
                ),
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
                Schema.toStandardSchemaV1(TflApiPresentationEntitiesCarParkOccupancySchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(TflApiPresentationEntitiesCarParkOccupancySchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(TflApiPresentationEntitiesCarParkOccupancySchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(TflApiPresentationEntitiesCarParkOccupancySchema),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the occupancy for a car park with a given id',
      tags: ['Occupancy'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(TflApiPresentationEntitiesChargeConnectorOccupancySchema),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(TflApiPresentationEntitiesChargeConnectorOccupancySchema),
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(TflApiPresentationEntitiesChargeConnectorOccupancySchema),
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(TflApiPresentationEntitiesChargeConnectorOccupancySchema),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(TflApiPresentationEntitiesChargeConnectorOccupancySchema),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(TflApiPresentationEntitiesChargeConnectorOccupancySchema),
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(TflApiPresentationEntitiesChargeConnectorOccupancySchema),
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(TflApiPresentationEntitiesChargeConnectorOccupancySchema),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

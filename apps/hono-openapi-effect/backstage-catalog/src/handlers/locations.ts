import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  JsonObjectSchema,
  EntitySchema,
  LocationSchema,
  LocationsQueryResponseSchema,
  LocationInputSchema,
  ErrorResponseResponse,
} from '../components'

export const locationsHandler = new Hono()
  .get(
    '/locations',
    describeRoute({
      operationId: 'GetLocations',
      tags: ['Locations'],
      description: 'Get all locations',
      responses: {
        '200': {
          description: 'Ok',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({ data: LocationSchema }))),
              ),
            },
          },
        },
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/locations',
    describeRoute({
      operationId: 'CreateLocation',
      tags: ['Locations'],
      description: 'Create a location for a given target.',
      responses: {
        '201': {
          description: 'Created',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    exists: Schema.optionalKey(Schema.Boolean),
                    entities: Schema.Array(EntitySchema),
                    location: LocationSchema,
                  }),
                ),
              ),
            },
          },
        },
        '400': ErrorResponseResponse,
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dryRun: Schema.optionalKey(Schema.String),
          onConflict: Schema.optionalKey(Schema.Literals(['refresh', 'reject'])),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ target: Schema.String, type: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/locations/by-query',
    describeRoute({
      operationId: 'GetLocationsByQuery',
      tags: ['Locations'],
      description: 'Query for locations',
      responses: {
        '200': {
          description: 'Ok',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LocationsQueryResponseSchema)),
            },
          },
        },
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number),
          query: Schema.optionalKey(JsonObjectSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/locations/:id',
    describeRoute({
      operationId: 'GetLocation',
      tags: ['Locations'],
      description: 'Get a location by id.',
      responses: {
        '200': {
          description: 'Ok',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LocationSchema)) },
          },
        },
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/locations/:id',
    describeRoute({
      operationId: 'UpdateLocation',
      tags: ['Locations'],
      description: 'Update the type and target of an existing location by id.',
      responses: {
        '200': {
          description: 'Ok',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LocationSchema)) },
          },
        },
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(LocationInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/locations/:id',
    describeRoute({
      operationId: 'DeleteLocation',
      tags: ['Locations'],
      description: 'Delete a location by id.',
      responses: {
        '204': { description: 'No content' },
        '400': ErrorResponseResponse,
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/locations/by-entity/:kind/:namespace/:name',
    describeRoute({
      operationId: 'getLocationByEntity',
      tags: ['Locations'],
      description: 'Get a location for entity.',
      responses: {
        '200': {
          description: 'Ok',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LocationSchema)) },
          },
        },
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ kind: Schema.String, namespace: Schema.String, name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

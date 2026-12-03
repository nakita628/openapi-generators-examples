import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
            'application/json': { schema: resolver(type(type({ data: LocationSchema })).array()) },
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
                type({
                  'exists?': 'boolean',
                  entities: type(EntitySchema).array(),
                  location: LocationSchema,
                }),
              ),
            },
          },
        },
        '400': ErrorResponseResponse,
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator('query', type({ 'dryRun?': 'string', 'onConflict?': "'refresh' | 'reject'" })),
    validator('json', type({ target: 'string', type: 'string' })),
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
          content: { 'application/json': { schema: resolver(LocationsQueryResponseSchema) } },
        },
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator(
      'json',
      type({ 'cursor?': 'string', 'limit?': 'number', 'query?': JsonObjectSchema }),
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
          content: { 'application/json': { schema: resolver(LocationSchema) } },
        },
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator('param', type({ id: 'string' })),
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
          content: { 'application/json': { schema: resolver(LocationSchema) } },
        },
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', LocationInputSchema),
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
    validator('param', type({ id: 'string' })),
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
          content: { 'application/json': { schema: resolver(LocationSchema) } },
        },
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator('param', type({ kind: 'string', namespace: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )

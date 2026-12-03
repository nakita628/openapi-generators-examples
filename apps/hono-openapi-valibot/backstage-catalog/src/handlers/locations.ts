import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            'application/json': { schema: resolver(v.array(v.object({ data: LocationSchema }))) },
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
                v.object({
                  exists: v.optional(v.boolean()),
                  entities: v.array(EntitySchema),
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
    validator(
      'query',
      v.partial(v.object({ dryRun: v.string(), onConflict: v.picklist(['refresh', 'reject']) })),
    ),
    validator('json', v.object({ target: v.string(), type: v.string() })),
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
      v.partial(v.object({ cursor: v.string(), limit: v.number(), query: JsonObjectSchema })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ kind: v.string(), namespace: v.string(), name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )

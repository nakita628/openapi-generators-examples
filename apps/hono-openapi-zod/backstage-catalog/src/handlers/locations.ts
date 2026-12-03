import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
            'application/json': { schema: resolver(z.array(z.object({ data: LocationSchema }))) },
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
                z.object({
                  exists: z.boolean().exactOptional(),
                  entities: z.array(EntitySchema),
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
      z.object({
        dryRun: z.string().exactOptional(),
        onConflict: z.enum(['refresh', 'reject']).exactOptional(),
      }),
    ),
    validator('json', z.object({ target: z.string(), type: z.string() })),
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
      z.object({
        cursor: z.string().exactOptional(),
        limit: z.number().exactOptional(),
        query: JsonObjectSchema.exactOptional(),
      }),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ kind: z.string(), namespace: z.string(), name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )

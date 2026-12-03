import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  JsonObjectSchema,
  EntitySchema,
  LocationSchema,
  LocationsQueryResponseSchema,
  LocationInputSchema,
  ErrorResponseResponse,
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
                toStandardSchemaV1(Type.Array(Type.Object({ data: LocationSchema }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    exists: Type.Optional(Type.Boolean()),
                    entities: Type.Array(EntitySchema),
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
      toStandardSchemaV1(
        Type.Object({
          dryRun: Type.Optional(Type.String()),
          onConflict: Type.Optional(Type.Union([Type.Literal('refresh'), Type.Literal('reject')])),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ target: Type.String(), type: Type.String() })),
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
              schema: resolver(toStandardSchemaV1(LocationsQueryResponseSchema)),
            },
          },
        },
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(Type.String()),
          limit: Type.Optional(Type.Number()),
          query: Type.Optional(JsonObjectSchema),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(LocationSchema)) } },
        },
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(LocationSchema)) } },
        },
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(LocationInputSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(LocationSchema)) } },
        },
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ kind: Type.String(), namespace: Type.String(), name: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

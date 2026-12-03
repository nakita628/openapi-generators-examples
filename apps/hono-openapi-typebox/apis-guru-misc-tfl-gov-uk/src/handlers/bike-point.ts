import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { TflApiPresentationEntitiesPlaceSchema } from '../components'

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

export const bikePointHandler = new Hono()
  .get(
    '/BikePoint',
    describeRoute({
      deprecated: false,
      operationId: 'BikePoint_GetAll',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesPlaceSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesPlaceSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesPlaceSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesPlaceSchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary:
        'Gets all bike point locations. The Place object has an addtionalProperties array which contains the nbBikes, nbDocks and nbSpaces\r\n            numbers which give the status of the BikePoint. A mismatch in these numbers i.e. nbDocks - (nbBikes + nbSpaces) != 0 indicates broken docks.',
      tags: ['BikePoint'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/BikePoint/Search',
    describeRoute({
      deprecated: false,
      operationId: 'BikePoint_Search',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesPlaceSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesPlaceSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesPlaceSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesPlaceSchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary:
        "Search for bike stations by their name, a bike point's name often contains information about the name of the street\r\n            or nearby landmarks, for example. Note that the search result does not contain the PlaceProperties i.e. the status\r\n            or occupancy of the BikePoint, to get that information you should retrieve the BikePoint by its id on /BikePoint/id.",
      tags: ['BikePoint'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ query: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/BikePoint/:id',
    describeRoute({
      deprecated: false,
      operationId: 'BikePoint_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TflApiPresentationEntitiesPlaceSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(TflApiPresentationEntitiesPlaceSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(TflApiPresentationEntitiesPlaceSchema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(TflApiPresentationEntitiesPlaceSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the bike point with the given id.',
      tags: ['BikePoint'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )

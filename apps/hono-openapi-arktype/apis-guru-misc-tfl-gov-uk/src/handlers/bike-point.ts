import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { TflApiPresentationEntitiesPlaceSchema } from '../components'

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
              schema: resolver(type(TflApiPresentationEntitiesPlaceSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(TflApiPresentationEntitiesPlaceSchema).array()),
            },
            'text/json': { schema: resolver(type(TflApiPresentationEntitiesPlaceSchema).array()) },
            'text/xml': { schema: resolver(type(TflApiPresentationEntitiesPlaceSchema).array()) },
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
              schema: resolver(type(TflApiPresentationEntitiesPlaceSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(TflApiPresentationEntitiesPlaceSchema).array()),
            },
            'text/json': { schema: resolver(type(TflApiPresentationEntitiesPlaceSchema).array()) },
            'text/xml': { schema: resolver(type(TflApiPresentationEntitiesPlaceSchema).array()) },
          },
          description: 'OK',
        },
      },
      summary:
        "Search for bike stations by their name, a bike point's name often contains information about the name of the street\r\n            or nearby landmarks, for example. Note that the search result does not contain the PlaceProperties i.e. the status\r\n            or occupancy of the BikePoint, to get that information you should retrieve the BikePoint by its id on /BikePoint/id.",
      tags: ['BikePoint'],
    }),
    validator('query', type({ query: 'string' })),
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
            'application/json': { schema: resolver(TflApiPresentationEntitiesPlaceSchema) },
            'application/xml': { schema: resolver(TflApiPresentationEntitiesPlaceSchema) },
            'text/json': { schema: resolver(TflApiPresentationEntitiesPlaceSchema) },
            'text/xml': { schema: resolver(TflApiPresentationEntitiesPlaceSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the bike point with the given id.',
      tags: ['BikePoint'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )

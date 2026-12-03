import { Elysia } from 'elysia'
import {
  TflApiPresentationEntitiesAdditionalPropertiesSchema,
  TflApiPresentationEntitiesPlaceSchema,
} from '../../components/schemas'
import { BikepointModel } from './model'

export const bikepoint = new Elysia()
  .model({
    TflApiPresentationEntitiesAdditionalProperties:
      TflApiPresentationEntitiesAdditionalPropertiesSchema,
    TflApiPresentationEntitiesPlace: TflApiPresentationEntitiesPlaceSchema,
  })
  .get('/BikePoint', () => { throw new Error('Not implemented') }, {
    response: { 200: BikepointModel.BikePoint_GetAllResponse200 },
    detail: {
      tags: ['BikePoint'],
      summary:
        'Gets all bike point locations. The Place object has an addtionalProperties array which contains the nbBikes, nbDocks and nbSpaces\r\n            numbers which give the status of the BikePoint. A mismatch in these numbers i.e. nbDocks - (nbBikes + nbSpaces) != 0 indicates broken docks.',
      operationId: 'BikePoint_GetAll',
    },
  })
  .get('/BikePoint/Search', ({ query }) => { throw new Error('Not implemented') }, {
    query: BikepointModel.BikePoint_SearchQuery,
    response: { 200: BikepointModel.BikePoint_SearchResponse200 },
    detail: {
      tags: ['BikePoint'],
      summary:
        "Search for bike stations by their name, a bike point's name often contains information about the name of the street\r\n            or nearby landmarks, for example. Note that the search result does not contain the PlaceProperties i.e. the status\r\n            or occupancy of the BikePoint, to get that information you should retrieve the BikePoint by its id on /BikePoint/id.",
      operationId: 'BikePoint_Search',
    },
  })
  .get('/BikePoint/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BikepointModel.BikePoint_GetParams,
    response: { 200: 'TflApiPresentationEntitiesPlace' },
    detail: {
      tags: ['BikePoint'],
      summary: 'Gets the bike point with the given id.',
      operationId: 'BikePoint_Get',
    },
  })

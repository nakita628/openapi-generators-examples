import { Elysia, t } from 'elysia'
import { LocationsModel } from './model'

export const locations = new Elysia()
  .get('/locations', ({ query }) => { throw new Error('Not implemented') }, {
    query: LocationsModel.mirrorLocationsListQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['locations'],
      description: 'Retrieves a list of locations for the user.',
      operationId: 'mirror.locations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/glass.location'],
          Oauth2c: ['https://www.googleapis.com/auth/glass.location'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/glass.timeline'],
          Oauth2c: ['https://www.googleapis.com/auth/glass.timeline'],
        },
      ],
    },
  })
  .get('/locations/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LocationsModel.mirrorLocationsGetParams,
    query: LocationsModel.mirrorLocationsGetQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['locations'],
      description: 'Gets a single location by ID.',
      operationId: 'mirror.locations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/glass.location'],
          Oauth2c: ['https://www.googleapis.com/auth/glass.location'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/glass.timeline'],
          Oauth2c: ['https://www.googleapis.com/auth/glass.timeline'],
        },
      ],
    },
  })

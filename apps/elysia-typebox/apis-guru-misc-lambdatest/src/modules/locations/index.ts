import { Elysia } from 'elysia'
import { AccessDeniedSchema, LocationsSchema } from '../../components/schemas'
import { LocationsModel } from './model'

export const locations = new Elysia()
  .model({ AccessDenied: AccessDeniedSchema, Locations: LocationsSchema })
  .get('/locations', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Locations', 401: 'AccessDenied' },
    detail: {
      tags: ['Get Locations'],
      summary: 'Fetch Locations',
      description: 'Fetch list of available Geolocations',
      operationId: 'Locations',
      security: [{ basicAuth: [] }],
    },
  })

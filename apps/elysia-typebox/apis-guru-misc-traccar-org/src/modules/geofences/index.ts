import { Elysia, t } from 'elysia'
import { GeofenceSchema } from '../../components/schemas'
import { GeofencesModel } from './model'

export const geofences = new Elysia()
  .model({ Geofence: GeofenceSchema })
  .get('/geofences', ({ query }) => { throw new Error('Not implemented') }, {
    query: GeofencesModel.getGeofencesQuery,
    response: { 200: GeofencesModel.getGeofencesResponse200 },
    detail: {
      tags: ['Geofences'],
      summary: 'Fetch a list of Geofences',
      description: 'Without params, it returns a list of Geofences the user has access to',
      operationId: 'getGeofences',
    },
  })
  .post('/geofences', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Geofence',
    response: { 200: 'Geofence' },
    detail: { tags: ['Geofences'], summary: 'Create a Geofence', operationId: 'postGeofences' },
  })
  .put('/geofences/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GeofencesModel.putGeofencesByIdParams,
    body: 'Geofence',
    response: { 200: 'Geofence' },
    detail: { tags: ['Geofences'], summary: 'Update a Geofence', operationId: 'putGeofencesById' },
  })
  .delete('/geofences/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: GeofencesModel.deleteGeofencesByIdParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Geofences'],
      summary: 'Delete a Geofence',
      operationId: 'deleteGeofencesById',
    },
  })

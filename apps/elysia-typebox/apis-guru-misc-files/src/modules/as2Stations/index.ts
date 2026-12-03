import { Elysia, t } from 'elysia'
import { As2StationEntitySchema } from '../../components/schemas'
import { As2StationsModel } from './model'

export const as2Stations = new Elysia()
  .model({ As2StationEntity: As2StationEntitySchema })
  .get('/as2_stations', ({ query }) => { throw new Error('Not implemented') }, {
    query: As2StationsModel.GetAs2StationsQuery,
    response: {
      200: As2StationsModel.GetAs2StationsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['as2_stations'],
      summary: 'List As2 Stations',
      description: 'List As2 Stations',
      operationId: 'GetAs2Stations',
    },
  })
  .post('/as2_stations', ({ body }) => { throw new Error('Not implemented') }, {
    body: As2StationsModel.PostAs2StationsBody,
    response: {
      201: 'As2StationEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['as2_stations'],
      summary: 'Create As2 Station',
      description: 'Create As2 Station',
      operationId: 'PostAs2Stations',
    },
  })
  .get('/as2_stations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: As2StationsModel.GetAs2StationsIdParams,
    response: {
      200: 'As2StationEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['as2_stations'],
      summary: 'Show As2 Station',
      description: 'Show As2 Station',
      operationId: 'GetAs2StationsId',
    },
  })
  .delete('/as2_stations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: As2StationsModel.DeleteAs2StationsIdParams,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['as2_stations'],
      summary: 'Delete As2 Station',
      description: 'Delete As2 Station',
      operationId: 'DeleteAs2StationsId',
    },
  })
  .patch('/as2_stations/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: As2StationsModel.PatchAs2StationsIdParams,
    body: As2StationsModel.PatchAs2StationsIdBody,
    response: {
      200: 'As2StationEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['as2_stations'],
      summary: 'Update As2 Station',
      description: 'Update As2 Station',
      operationId: 'PatchAs2StationsId',
    },
  })

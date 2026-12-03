import { Elysia, t } from 'elysia'
import { LocationsModel } from './model'

export const locations = new Elysia()
  .get('/locations/v4', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: LocationsModel.getLocationsV4Query,
    headers: LocationsModel.getLocationsV4Headers,
    response: {
      200: LocationsModel.getLocationsV4Response200,
      400: LocationsModel.getLocationsV4Response400,
      401: LocationsModel.getLocationsV4Response401,
      403: LocationsModel.getLocationsV4Response403,
    },
    detail: {
      tags: ['Locations'],
      summary: 'Gets all locations',
      description: 'Gets all locations of the project.\n',
      operationId: 'getLocationsV4',
      security: [{ Bearer: [] }],
    },
  })
  .post('/locations/v4', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: LocationsModel.postLocationsV4Query,
    headers: LocationsModel.postLocationsV4Headers,
    body: LocationsModel.postLocationsV4Body,
    response: {
      201: LocationsModel.postLocationsV4Response201,
      400: LocationsModel.postLocationsV4Response400,
      401: LocationsModel.postLocationsV4Response401,
      403: LocationsModel.postLocationsV4Response403,
    },
    detail: {
      tags: ['Locations'],
      summary: 'Creates a location',
      description:
        'Creates a new location.\nA location consists of latitude/longitude coordinate pair and/or geofenceId.\nA name, description, and address of the location may be provided.\n',
      operationId: 'postLocationsV4',
      security: [{ Bearer: [] }],
    },
  })
  .delete('/locations/v4', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: LocationsModel.deleteLocationsV4Query,
    headers: LocationsModel.deleteLocationsV4Headers,
    response: {
      204: t.Void(),
      400: LocationsModel.deleteLocationsV4Response400,
      401: LocationsModel.deleteLocationsV4Response401,
      403: LocationsModel.deleteLocationsV4Response403,
    },
    detail: {
      tags: ['Locations'],
      summary: 'Deletes all locations',
      description:
        'Deletes all locations of the project.\n\nNote that one needs to supply an HTTP header `x-confirm` with the value `true` to force the deletion.\nIf the header is not provided, the request will fail.\n',
      operationId: 'deleteLocationsV4',
      security: [{ Bearer: [] }],
    },
  })
  .get('/locations/v4/health', () => { throw new Error('Not implemented') }, {
    response: { 200: LocationsModel.getLocationsV4HealthResponse200, 500: t.Void() },
    detail: {
      tags: ['Locations'],
      summary: 'Gets service health',
      operationId: 'getLocationsV4Health',
    },
  })
  .get('/locations/v4/version', () => { throw new Error('Not implemented') }, {
    response: { 200: LocationsModel.getLocationsV4VersionResponse200, 500: t.Void() },
    detail: {
      tags: ['Locations'],
      summary: 'Gets service version',
      operationId: 'getLocationsV4Version',
    },
  })
  .get('/locations/v4/:locationId', ({ params }) => { throw new Error('Not implemented') }, {
    params: LocationsModel.getLocationsV4ByLocationIdParams,
    response: {
      200: LocationsModel.getLocationsV4ByLocationIdResponse200,
      400: LocationsModel.getLocationsV4ByLocationIdResponse400,
      401: LocationsModel.getLocationsV4ByLocationIdResponse401,
      403: LocationsModel.getLocationsV4ByLocationIdResponse403,
      404: LocationsModel.getLocationsV4ByLocationIdResponse404,
    },
    detail: {
      tags: ['Locations'],
      summary: 'Gets a location details',
      description: 'Gets details of the location `locationId`.\n',
      operationId: 'getLocationsV4ByLocationId',
      security: [{ Bearer: [] }],
    },
  })
  .put('/locations/v4/:locationId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LocationsModel.putLocationsV4ByLocationIdParams,
    body: LocationsModel.putLocationsV4ByLocationIdBody,
    response: {
      200: LocationsModel.putLocationsV4ByLocationIdResponse200,
      400: LocationsModel.putLocationsV4ByLocationIdResponse400,
      401: LocationsModel.putLocationsV4ByLocationIdResponse401,
      403: LocationsModel.putLocationsV4ByLocationIdResponse403,
      404: LocationsModel.putLocationsV4ByLocationIdResponse404,
    },
    detail: {
      tags: ['Locations'],
      summary: 'Updates a location details',
      description:
        'Updates the location `locationId` details. A location consists of latitude/longitude coordinate pair and/or geofenceId.\nA name, description, and address of the location may be provided.\nThe old location definition will be replaced, meaning that\nfull location body should be provided. After a successful update, the response provides\nthe updated location details.\n',
      operationId: 'putLocationsV4ByLocationId',
      security: [{ Bearer: [] }],
    },
  })
  .delete('/locations/v4/:locationId', ({ params }) => { throw new Error('Not implemented') }, {
    params: LocationsModel.deleteLocationsV4ByLocationIdParams,
    response: {
      204: t.Void(),
      400: LocationsModel.deleteLocationsV4ByLocationIdResponse400,
      401: LocationsModel.deleteLocationsV4ByLocationIdResponse401,
      403: LocationsModel.deleteLocationsV4ByLocationIdResponse403,
      404: LocationsModel.deleteLocationsV4ByLocationIdResponse404,
    },
    detail: {
      tags: ['Locations'],
      summary: 'Deletes a location',
      description:
        'Deletes the location `locationId`.\n\n***NOTE***: A location can not be deleted if the location is referred by any shipment or\nshipment plan.\n',
      operationId: 'deleteLocationsV4ByLocationId',
      security: [{ Bearer: [] }],
    },
  })

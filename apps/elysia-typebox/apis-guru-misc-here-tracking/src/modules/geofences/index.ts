import { Elysia, t } from 'elysia'
import { GeofencesModel } from './model'

export const geofences = new Elysia()
  .get('/geofences/v2', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: GeofencesModel.getGeofencesV2Query,
    headers: GeofencesModel.getGeofencesV2Headers,
    response: {
      200: GeofencesModel.getGeofencesV2Response200,
      400: GeofencesModel.getGeofencesV2Response400,
      401: GeofencesModel.getGeofencesV2Response401,
      403: GeofencesModel.getGeofencesV2Response403,
    },
    detail: {
      tags: ['Geofences'],
      summary: 'Gets all geofences',
      description:
        'Gets all geofences of a project. \nResults can be filtered by using the query parameters.\nIndoor geofences with the `floor` properties\nmay be filtered by `floor[id]`, which specifies the ID of the venue associated with the geofence.\n',
      operationId: 'getGeofencesV2',
      security: [{ Bearer: [] }],
    },
  })
  .post('/geofences/v2', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: GeofencesModel.postGeofencesV2Query,
    headers: GeofencesModel.postGeofencesV2Headers,
    body: GeofencesModel.postGeofencesV2Body,
    response: {
      201: GeofencesModel.postGeofencesV2Response201,
      400: GeofencesModel.postGeofencesV2Response400,
      401: GeofencesModel.postGeofencesV2Response401,
      403: GeofencesModel.postGeofencesV2Response403,
    },
    detail: {
      tags: ['Geofences'],
      summary: 'Creates a geofence',
      description:
        'One can specify a geofence as a circle, as a polygon or as POI (Point of Interest). One can also\nassign a name and a description to each geofence to help identify them.\n\nCircle\n---\n\nSpecify coordinates of the center point of the circle and a radius in\nmeters.\n\n```json\n    {\n      "name": "Home",\n      "type": "circle",\n      "definition": {\n        "center": {\n          "lat": 52.5308398,\n          "lng": 13.38490035\n        },\n        "radius": 100\n      },\n      "description": "Small area around my house."\n    }\n```\n\nPolygon\n---\n\nSpecify an array of points. A minimum of three points is required.\n\n*NOTE: If the array of points does not describe a closed polygon, the polygon is\nautomatically closed between the last and first points.*\n\n```json\n    {\n      "name": "Work",\n      "type": "polygon",\n      "definition": {\n        "points": [{\n          "lat": 52.5308398,\n          "lng": 13.38490035\n        }, {\n          "lat": 52.530443,\n          "lng": 13.38482003\n        }, {\n          "lat": 52.5308298,\n          "lng": 13.38492235\n        }]\n      },\n      "description": "The area around work."\n    }\n```\n\nIndoor geofence\n---\n\nCircular and polygonal geofences can be both outdoors and indoors.\nTo create a `circular` `indoor` geofence, add the `floor` property to the request body.\n\n```json\n    {\n      "name": "Office indoor",\n      "type": "circle",\n      "definition": {\n        "center": {\n          "lat": 52.5308398,\n          "lng": 13.38490035\n        },\n        "radius": 20,\n        "floor": {\n          "level": 2,\n          "id": "DM_1234",\n          "name": "Office floor 2"\n        }\n      },\n      "description": "Floor 2 of the office."\n    }\n\n```\n\nPOI geofence\n---\n\nSpecify location details of a POI geofence for its initial creation.\n\nAfter the POI geofence has been created, it will need to be trained.\nThe POI geofence boundary is defined using radio measurements.\nThe POI geofence is trained using a telemetry \nthat a device has ingested while being at this desired point of interest.\n\nFor a trained POI geofence, an associated device is considered to be inside the \ngeofence when the radio measurements of the device-ingested telemetry and \nthe training data match.\n\n```json\n    {\n      "name": "POI room in the office",\n      "type": "poi",\n      "definition": {\n        "location": {\n          "room": ROOM_201,\n          "address": Invalidenstrasse 116,\n          "country": Germany,\n          "position": {\n            "lat": 52.5308398,\n            "lng": 13.38490035\n          }\n        },\n        "floor": {\n          "level": 2,\n          "id": "DM_1234",\n          "name": "Office floor 2"\n        }\n      },\n      "description": "A room where goods should be delivered."\n    }\n```\n\nSuccessful requests have the HTTP status 201 and the response body provides\nthe ID of the created geofence.\n',
      operationId: 'postGeofencesV2',
      security: [{ Bearer: [] }],
    },
  })
  .delete('/geofences/v2', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: GeofencesModel.deleteGeofencesV2Query,
    headers: GeofencesModel.deleteGeofencesV2Headers,
    response: {
      204: t.Void(),
      400: GeofencesModel.deleteGeofencesV2Response400,
      401: GeofencesModel.deleteGeofencesV2Response401,
      403: GeofencesModel.deleteGeofencesV2Response403,
    },
    detail: {
      tags: ['Geofences'],
      summary: 'Deletes all geofences',
      description:
        'Deletes all geofences of a project.\n\nIf a geofence is associated with a stock rule, the rule will also be deleted.\n\nNote that one needs to supply an HTTP header `x-confirm` with the value `true` to force the deletion. \nIf the header is not provided, the request will fail.\n',
      operationId: 'deleteGeofencesV2',
      security: [{ Bearer: [] }],
    },
  })
  .get('/geofences/v2/health', () => { throw new Error('Not implemented') }, {
    response: { 200: GeofencesModel.getGeofencesV2HealthResponse200, 500: t.Void() },
    detail: {
      tags: ['Geofences'],
      summary: 'Gets service health',
      operationId: 'getGeofencesV2Health',
    },
  })
  .post('/geofences/v2/trainingTest', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GeofencesModel.postGeofencesV2TrainingTestHeaders,
    body: GeofencesModel.postGeofencesV2TrainingTestBody,
    response: {
      200: GeofencesModel.postGeofencesV2TrainingTestResponse200,
      400: GeofencesModel.postGeofencesV2TrainingTestResponse400,
      401: GeofencesModel.postGeofencesV2TrainingTestResponse401,
      403: GeofencesModel.postGeofencesV2TrainingTestResponse403,
      404: GeofencesModel.postGeofencesV2TrainingTestResponse404,
      422: GeofencesModel.postGeofencesV2TrainingTestResponse422,
    },
    detail: {
      tags: ['Geofences'],
      summary: 'Checks if a POI geofence training is possible with the given parameters',
      description:
        'Checks if a POI geofence training is possible with the given request parameters.\n\nThe request body contains a training data sample in form of either a device tracking ID \nalong with a specific time range for the ingested device telemetry or a WLAN scan.\n',
      operationId: 'postGeofencesV2TrainingTest',
      security: [{ Bearer: [] }],
    },
  })
  .get('/geofences/v2/version', () => { throw new Error('Not implemented') }, {
    response: { 200: GeofencesModel.getGeofencesV2VersionResponse200, 500: t.Void() },
    detail: {
      tags: ['Geofences'],
      summary: 'Gets service version',
      operationId: 'getGeofencesV2Version',
    },
  })
  .get('/geofences/v2/:geofenceId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: GeofencesModel.getGeofencesV2ByGeofenceIdParams,
    query: GeofencesModel.getGeofencesV2ByGeofenceIdQuery,
    headers: GeofencesModel.getGeofencesV2ByGeofenceIdHeaders,
    response: {
      200: GeofencesModel.getGeofencesV2ByGeofenceIdResponse200,
      400: GeofencesModel.getGeofencesV2ByGeofenceIdResponse400,
      401: GeofencesModel.getGeofencesV2ByGeofenceIdResponse401,
      403: GeofencesModel.getGeofencesV2ByGeofenceIdResponse403,
      404: GeofencesModel.getGeofencesV2ByGeofenceIdResponse404,
    },
    detail: {
      tags: ['Geofences'],
      summary: 'Gets a single geofence',
      description: 'Gets details of a single geofence identified by the `geofenceId`.\n',
      operationId: 'getGeofencesV2ByGeofenceId',
      security: [{ Bearer: [] }],
    },
  })
  .put('/geofences/v2/:geofenceId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: GeofencesModel.putGeofencesV2ByGeofenceIdParams,
    headers: GeofencesModel.putGeofencesV2ByGeofenceIdHeaders,
    body: GeofencesModel.putGeofencesV2ByGeofenceIdBody,
    response: {
      200: GeofencesModel.putGeofencesV2ByGeofenceIdResponse200,
      400: GeofencesModel.putGeofencesV2ByGeofenceIdResponse400,
      401: GeofencesModel.putGeofencesV2ByGeofenceIdResponse401,
      403: GeofencesModel.putGeofencesV2ByGeofenceIdResponse403,
      404: GeofencesModel.putGeofencesV2ByGeofenceIdResponse404,
    },
    detail: {
      tags: ['Geofences'],
      summary: 'Updates a single geofence',
      description:
        'Updates the geofence `type`, `name`, `description` or `definition` property. \nThe old geofence will be replaced by the new one, and hence the full set of the \ngeofence properties must be provided in the request body. \n`POI` geofence type cannot be changed to `circle` or `polygon` and vice versa.\n\nIf the update was successful, the response will contain the updated geofence details.\n',
      operationId: 'putGeofencesV2ByGeofenceId',
      security: [{ Bearer: [] }],
    },
  })
  .delete('/geofences/v2/:geofenceId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: GeofencesModel.deleteGeofencesV2ByGeofenceIdParams,
    headers: GeofencesModel.deleteGeofencesV2ByGeofenceIdHeaders,
    response: {
      204: t.Void(),
      400: GeofencesModel.deleteGeofencesV2ByGeofenceIdResponse400,
      401: GeofencesModel.deleteGeofencesV2ByGeofenceIdResponse401,
      403: GeofencesModel.deleteGeofencesV2ByGeofenceIdResponse403,
      404: GeofencesModel.deleteGeofencesV2ByGeofenceIdResponse404,
      409: GeofencesModel.deleteGeofencesV2ByGeofenceIdResponse409,
    },
    detail: {
      tags: ['Geofences'],
      summary: 'Deletes a geofence',
      description: 'Deletes a single geofence identified by the `geofenceId`.\n',
      operationId: 'deleteGeofencesV2ByGeofenceId',
      security: [{ Bearer: [] }],
    },
  })
  .post('/geofences/v2/:geofenceId/poiTraining', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: GeofencesModel.postGeofencesV2ByGeofenceIdPoiTrainingParams,
    headers: GeofencesModel.postGeofencesV2ByGeofenceIdPoiTrainingHeaders,
    body: GeofencesModel.postGeofencesV2ByGeofenceIdPoiTrainingBody,
    response: {
      200: GeofencesModel.postGeofencesV2ByGeofenceIdPoiTrainingResponse200,
      400: GeofencesModel.postGeofencesV2ByGeofenceIdPoiTrainingResponse400,
      401: GeofencesModel.postGeofencesV2ByGeofenceIdPoiTrainingResponse401,
      403: GeofencesModel.postGeofencesV2ByGeofenceIdPoiTrainingResponse403,
      404: GeofencesModel.postGeofencesV2ByGeofenceIdPoiTrainingResponse404,
      422: GeofencesModel.postGeofencesV2ByGeofenceIdPoiTrainingResponse422,
    },
    detail: {
      tags: ['Geofences'],
      summary: 'Trains a POI geofence',
      description:
        'Trains the POI geofence `geofenceId` using a device telemetry.\nThe POI geofence boundary is defined using radio measurements.\nThe geofence is trained using a telemetry that the device with `trackingId` has ingested \nduring the specified time range, while being at this point of interest.\nOnly telemetries that have been ingested during the last 24 hours can be used in the training.\n\nOptionally, a WLAN scan be used for the training.\n',
      operationId: 'postGeofencesV2ByGeofenceIdPoiTraining',
      security: [{ Bearer: [] }],
    },
  })

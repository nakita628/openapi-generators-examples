import { Elysia, t } from 'elysia'
import { ShipmentsModel } from './model'

export const shipments = new Elysia()
  .get('/shipments/v4', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ShipmentsModel.getShipmentsV4Query,
    headers: ShipmentsModel.getShipmentsV4Headers,
    response: {
      200: ShipmentsModel.getShipmentsV4Response200,
      400: ShipmentsModel.getShipmentsV4Response400,
      401: ShipmentsModel.getShipmentsV4Response401,
      403: ShipmentsModel.getShipmentsV4Response403,
    },
    detail: {
      tags: ['Shipments'],
      summary: 'Gets all shipments',
      description: 'Gets all shipments of the project.\n',
      operationId: 'getShipmentsV4',
      security: [{ Bearer: [] }],
    },
  })
  .post('/shipments/v4', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ShipmentsModel.postShipmentsV4Query,
    headers: ShipmentsModel.postShipmentsV4Headers,
    body: ShipmentsModel.postShipmentsV4Body,
    response: {
      201: ShipmentsModel.postShipmentsV4Response201,
      400: ShipmentsModel.postShipmentsV4Response400,
      401: ShipmentsModel.postShipmentsV4Response401,
      403: ShipmentsModel.postShipmentsV4Response403,
      404: ShipmentsModel.postShipmentsV4Response404,
    },
    detail: {
      tags: ['Shipments'],
      summary: 'Creates a shipment',
      description:
        'Creates a new shipment. A shipment consists of segments each representing a part of the\nlogistics journey. A segment spans from a location to another and each segment may be\nassigned a different tracking device.\n\nThe segments of the shipment must form a continuous chain of locations, that is the origin of a\nsegment must match the destination of a previous segment.\n',
      operationId: 'postShipmentsV4',
      security: [{ Bearer: [] }],
    },
  })
  .delete('/shipments/v4', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ShipmentsModel.deleteShipmentsV4Query,
    headers: ShipmentsModel.deleteShipmentsV4Headers,
    response: {
      204: t.Void(),
      400: ShipmentsModel.deleteShipmentsV4Response400,
      401: ShipmentsModel.deleteShipmentsV4Response401,
      403: ShipmentsModel.deleteShipmentsV4Response403,
    },
    detail: {
      tags: ['Shipments'],
      summary: 'Deletes all shipments',
      description:
        'Deletes all the shipments of the project.\n\nNote that one needs to supply an HTTP header `x-confirm` with the value `true` to force the deletion.\nIf the header is not provided, the request will fail.\n',
      operationId: 'deleteShipmentsV4',
      security: [{ Bearer: [] }],
    },
  })
  .get('/shipments/v4/health', () => { throw new Error('Not implemented') }, {
    response: { 200: ShipmentsModel.getShipmentsV4HealthResponse200, 500: t.Void() },
    detail: {
      tags: ['Shipments'],
      summary: 'Gets service health',
      operationId: 'getShipmentsV4Health',
    },
  })
  .get('/shipments/v4/plans', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ShipmentsModel.getShipmentsV4PlansQuery,
    headers: ShipmentsModel.getShipmentsV4PlansHeaders,
    response: {
      200: ShipmentsModel.getShipmentsV4PlansResponse200,
      400: ShipmentsModel.getShipmentsV4PlansResponse400,
      401: ShipmentsModel.getShipmentsV4PlansResponse401,
      403: ShipmentsModel.getShipmentsV4PlansResponse403,
    },
    detail: {
      tags: ['Shipments'],
      summary: 'Lists all shipment plans',
      description: 'Gets all shipment plans of the project.\n',
      operationId: 'getShipmentsV4Plans',
      security: [{ Bearer: [] }],
    },
  })
  .post('/shipments/v4/plans', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ShipmentsModel.postShipmentsV4PlansQuery,
    headers: ShipmentsModel.postShipmentsV4PlansHeaders,
    body: ShipmentsModel.postShipmentsV4PlansBody,
    response: {
      201: ShipmentsModel.postShipmentsV4PlansResponse201,
      400: ShipmentsModel.postShipmentsV4PlansResponse400,
      401: ShipmentsModel.postShipmentsV4PlansResponse401,
      403: ShipmentsModel.postShipmentsV4PlansResponse403,
      404: ShipmentsModel.postShipmentsV4PlansResponse404,
    },
    detail: {
      tags: ['Shipments'],
      summary: 'Creates a shipment plan',
      description:
        'Creates a new shipment plan. A shipment plan is a structure that holds information about a\nrecurring shipment. Like a shipment, a shipment plan also consists of segments each\nrepresenting a part of the logistics journey. A segment spans from a location to another and\neach segment may be assigned a different tracking device. The segments of the shipment must form a\ncontinuous chain of locations, that is the origin of a segment must match the destination of a\nprevious segment.\n\nIn addition to shipments, a predefined duration can be assigned to each segment in the plan.\nThis information will be used to calculate the Estimated Time of Departure (ETD) and\nEstimated Time of Arrival (ETA) when instantiating a shipment from a shipment plan.\n',
      operationId: 'postShipmentsV4Plans',
      security: [{ Bearer: [] }],
    },
  })
  .delete('/shipments/v4/plans', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ShipmentsModel.deleteShipmentsV4PlansQuery,
    headers: ShipmentsModel.deleteShipmentsV4PlansHeaders,
    response: {
      204: t.Void(),
      400: ShipmentsModel.deleteShipmentsV4PlansResponse400,
      401: ShipmentsModel.deleteShipmentsV4PlansResponse401,
      403: ShipmentsModel.deleteShipmentsV4PlansResponse403,
    },
    detail: {
      tags: ['Shipments'],
      summary: 'Deletes all shipment plans',
      description:
        'Deletes all shipment plans of the project. Any shipments instantiated from the plans will\npersist, but the references to the parent plans will be removed.\n\nNote that one needs to supply an HTTP header `x-confirm` with the value `true` to force the deletion.\nIf the header is not provided, the request will fail.\n',
      operationId: 'deleteShipmentsV4Plans',
      security: [{ Bearer: [] }],
    },
  })
  .get('/shipments/v4/plans/:shipmentPlanId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ShipmentsModel.getShipmentsV4PlansByShipmentPlanIdParams,
    response: {
      200: ShipmentsModel.getShipmentsV4PlansByShipmentPlanIdResponse200,
      400: ShipmentsModel.getShipmentsV4PlansByShipmentPlanIdResponse400,
      401: ShipmentsModel.getShipmentsV4PlansByShipmentPlanIdResponse401,
      403: ShipmentsModel.getShipmentsV4PlansByShipmentPlanIdResponse403,
      404: ShipmentsModel.getShipmentsV4PlansByShipmentPlanIdResponse404,
    },
    detail: {
      tags: ['Shipments'],
      summary: 'Gets a shipment plan details',
      description: 'Gets details of a shipment plan identified by the `shipmentPlanId`.\n',
      operationId: 'getShipmentsV4PlansByShipmentPlanId',
      security: [{ Bearer: [] }],
    },
  })
  .delete('/shipments/v4/plans/:shipmentPlanId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ShipmentsModel.deleteShipmentsV4PlansByShipmentPlanIdParams,
    response: {
      204: t.Void(),
      400: ShipmentsModel.deleteShipmentsV4PlansByShipmentPlanIdResponse400,
      401: ShipmentsModel.deleteShipmentsV4PlansByShipmentPlanIdResponse401,
      403: ShipmentsModel.deleteShipmentsV4PlansByShipmentPlanIdResponse403,
      404: ShipmentsModel.deleteShipmentsV4PlansByShipmentPlanIdResponse404,
    },
    detail: {
      tags: ['Shipments'],
      summary: 'Deletes a shipment plan',
      description:
        'Deletes a shipment plan identified by the `shipmentPlanId`.\n\nAny shipment instantiated from the plan will persist, but the\nreference to the parent plan will be removed.\n',
      operationId: 'deleteShipmentsV4PlansByShipmentPlanId',
      security: [{ Bearer: [] }],
    },
  })
  .patch('/shipments/v4/plans/:shipmentPlanId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ShipmentsModel.patchShipmentsV4PlansByShipmentPlanIdParams,
    body: ShipmentsModel.patchShipmentsV4PlansByShipmentPlanIdBody,
    response: {
      204: t.Void(),
      400: ShipmentsModel.patchShipmentsV4PlansByShipmentPlanIdResponse400,
      401: ShipmentsModel.patchShipmentsV4PlansByShipmentPlanIdResponse401,
      403: ShipmentsModel.patchShipmentsV4PlansByShipmentPlanIdResponse403,
      404: ShipmentsModel.patchShipmentsV4PlansByShipmentPlanIdResponse404,
    },
    detail: {
      tags: ['Shipments'],
      summary: 'Updates a shipment plan details',
      description:
        'Updates details of a shipment plan identified by the `shipmentPlanId`.\nThis is a partial update, meaning that only the provided\nfields will be updated. If `ruleIds` field is specified, it will replace\nthe existing rules currently associated with the shipment plan.\n\n***Note***:\n`segments` cannot be edited through this API. Changing the order of the segments in a plan\nwould cause shipments created from earlier versions of the plan diverge from a shipment\ninstantiated from the new plan with different segment structure. Individual segments can\nstill be updated via the `shipments/v4/plans/{shipmentPlanId}/{segmentPlanId}` endpoint.\n',
      operationId: 'patchShipmentsV4PlansByShipmentPlanId',
      security: [{ Bearer: [] }],
    },
  })
  .get('/shipments/v4/plans/:shipmentPlanId/:segmentPlanId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ShipmentsModel.getShipmentsV4PlansByShipmentPlanIdBySegmentPlanIdParams,
    response: {
      200: ShipmentsModel.getShipmentsV4PlansByShipmentPlanIdBySegmentPlanIdResponse200,
      400: ShipmentsModel.getShipmentsV4PlansByShipmentPlanIdBySegmentPlanIdResponse400,
      401: ShipmentsModel.getShipmentsV4PlansByShipmentPlanIdBySegmentPlanIdResponse401,
      403: ShipmentsModel.getShipmentsV4PlansByShipmentPlanIdBySegmentPlanIdResponse403,
      404: ShipmentsModel.getShipmentsV4PlansByShipmentPlanIdBySegmentPlanIdResponse404,
    },
    detail: {
      tags: ['Shipments'],
      summary: 'Gets a segment plan details',
      description: 'Gets details of a segment plan identified by the `segmentPlanId`.\n',
      operationId: 'getShipmentsV4PlansByShipmentPlanIdBySegmentPlanId',
      security: [{ Bearer: [] }],
    },
  })
  .patch('/shipments/v4/plans/:shipmentPlanId/:segmentPlanId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ShipmentsModel.patchShipmentsV4PlansByShipmentPlanIdBySegmentPlanIdParams,
    body: ShipmentsModel.patchShipmentsV4PlansByShipmentPlanIdBySegmentPlanIdBody,
    response: {
      204: t.Void(),
      400: ShipmentsModel.patchShipmentsV4PlansByShipmentPlanIdBySegmentPlanIdResponse400,
      401: ShipmentsModel.patchShipmentsV4PlansByShipmentPlanIdBySegmentPlanIdResponse401,
      403: ShipmentsModel.patchShipmentsV4PlansByShipmentPlanIdBySegmentPlanIdResponse403,
      404: ShipmentsModel.patchShipmentsV4PlansByShipmentPlanIdBySegmentPlanIdResponse404,
    },
    detail: {
      tags: ['Shipments'],
      summary: 'Updates a segment plan details',
      description:
        'Updates details of a segment plan identified by the `segmentPlanId`.\n\nThis is a partial update, meaning that only the provided\nfields will be updated.\n\n***Note***: Updating `origin` and `destination` is prohibited to prevent breaking the chain\nof locations.\n',
      operationId: 'patchShipmentsV4PlansByShipmentPlanIdBySegmentPlanId',
      security: [{ Bearer: [] }],
    },
  })
  .get('/shipments/v4/version', () => { throw new Error('Not implemented') }, {
    response: { 200: ShipmentsModel.getShipmentsV4VersionResponse200, 500: t.Void() },
    detail: {
      tags: ['Shipments'],
      summary: 'Gets service version',
      operationId: 'getShipmentsV4Version',
    },
  })
  .get('/shipments/v4/:shipmentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ShipmentsModel.getShipmentsV4ByShipmentIdParams,
    response: {
      200: ShipmentsModel.getShipmentsV4ByShipmentIdResponse200,
      400: ShipmentsModel.getShipmentsV4ByShipmentIdResponse400,
      401: ShipmentsModel.getShipmentsV4ByShipmentIdResponse401,
      403: ShipmentsModel.getShipmentsV4ByShipmentIdResponse403,
      404: ShipmentsModel.getShipmentsV4ByShipmentIdResponse404,
    },
    detail: {
      tags: ['Shipments'],
      summary: 'Gets a shipment details',
      description: 'Gets details of a specific shipment identified by the `shipmentId`.\n',
      operationId: 'getShipmentsV4ByShipmentId',
      security: [{ Bearer: [] }],
    },
  })
  .delete('/shipments/v4/:shipmentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ShipmentsModel.deleteShipmentsV4ByShipmentIdParams,
    response: {
      204: t.Void(),
      400: ShipmentsModel.deleteShipmentsV4ByShipmentIdResponse400,
      401: ShipmentsModel.deleteShipmentsV4ByShipmentIdResponse401,
      403: ShipmentsModel.deleteShipmentsV4ByShipmentIdResponse403,
      404: ShipmentsModel.deleteShipmentsV4ByShipmentIdResponse404,
    },
    detail: {
      tags: ['Shipments'],
      summary: 'Deletes a shipment',
      description:
        'Deletes a shipment identified by the `shipmentId`.\nAll the data related to the shipment (such as events, associations) will be removed.\n',
      operationId: 'deleteShipmentsV4ByShipmentId',
      security: [{ Bearer: [] }],
    },
  })
  .patch('/shipments/v4/:shipmentId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ShipmentsModel.patchShipmentsV4ByShipmentIdParams,
    body: ShipmentsModel.patchShipmentsV4ByShipmentIdBody,
    response: {
      204: t.Void(),
      400: ShipmentsModel.patchShipmentsV4ByShipmentIdResponse400,
      401: ShipmentsModel.patchShipmentsV4ByShipmentIdResponse401,
      403: ShipmentsModel.patchShipmentsV4ByShipmentIdResponse403,
      404: ShipmentsModel.patchShipmentsV4ByShipmentIdResponse404,
    },
    detail: {
      tags: ['Shipments'],
      summary: 'Updates a shipment details',
      description:
        'Updates details of a shipment identified by the `shipmentId`.\nThis is a partial update, meaning that only the provided fields will be updated,\nexcept when updating segments, the whole segments will be replaced fully.\n\nChanging the status of the shipment affects the statuses of the segments. The following\nstatus changes are allowed:\n* `pending` → `ongoing`\n  * changes the status of the first segment to `ongoing`\n* `pending` → `cancelled`\n  * changes the status of all segments to `cancelled`\n* `ongoing` → `cancelled`\n  * cancels the current `ongoing` segment and all the succeeding segments\n* `ongoing` → `completed`\n  * completes the current `ongoing` segment and cancels all the succeeding segments\n\n***Note***:\n`segments` and `autoStart` can be updated via this API call only if the shipment is in\n`pending` state.\n',
      operationId: 'patchShipmentsV4ByShipmentId',
      security: [{ Bearer: [] }],
    },
  })
  .get('/shipments/v4/:shipmentId/:segmentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ShipmentsModel.getShipmentsV4ByShipmentIdBySegmentIdParams,
    response: {
      200: ShipmentsModel.getShipmentsV4ByShipmentIdBySegmentIdResponse200,
      400: ShipmentsModel.getShipmentsV4ByShipmentIdBySegmentIdResponse400,
      401: ShipmentsModel.getShipmentsV4ByShipmentIdBySegmentIdResponse401,
      403: ShipmentsModel.getShipmentsV4ByShipmentIdBySegmentIdResponse403,
      404: ShipmentsModel.getShipmentsV4ByShipmentIdBySegmentIdResponse404,
    },
    detail: {
      tags: ['Shipments'],
      summary: 'Gets a segment details',
      description: 'Gets details of a segment identified by the `segmentId`.\n',
      operationId: 'getShipmentsV4ByShipmentIdBySegmentId',
      security: [{ Bearer: [] }],
    },
  })
  .patch('/shipments/v4/:shipmentId/:segmentId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ShipmentsModel.patchShipmentsV4ByShipmentIdBySegmentIdParams,
    body: ShipmentsModel.patchShipmentsV4ByShipmentIdBySegmentIdBody,
    response: {
      204: t.Void(),
      400: ShipmentsModel.patchShipmentsV4ByShipmentIdBySegmentIdResponse400,
      401: ShipmentsModel.patchShipmentsV4ByShipmentIdBySegmentIdResponse401,
      403: ShipmentsModel.patchShipmentsV4ByShipmentIdBySegmentIdResponse403,
      404: ShipmentsModel.patchShipmentsV4ByShipmentIdBySegmentIdResponse404,
    },
    detail: {
      tags: ['Shipments'],
      summary: 'Updates a segment details',
      description:
        'Updates details of a segment identified by the `segmentId`.\n\nThis is a partial update, meaning that only the provided fields\nwill be updated.\n\nChanging the status of a segment affects the statuses of other segments in the shipment. The\nfollowing status changes are allowed:\n* `pending` → `ongoing`\n  * changes previous `pending` segments to `cancelled`\n  * changes previous `ongoing` segment to `completed` (only for the immediate predecessor of\n    this segment)\n  * changes previous `ongoing` segment to `cancelled` (for segments that are not immediate\n    predecessors of this segment)\n  * previous segments in `cancelled` or `completed` states are not affected\n* `pending` || `ongoing` → `cancelled`\n  * no changes for other segments\n* `ongoing` → `completed`\n  * next segment with status `pending` is changed to `ongoing`\n\n***Note***:\n`trackingId` can be updated through this API call only if the segment is in `pending` state.\n',
      operationId: 'patchShipmentsV4ByShipmentIdBySegmentId',
      security: [{ Bearer: [] }],
    },
  })
  .get('/shipments/v4/:shipmentId/segments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ShipmentsModel.getShipmentsV4ByShipmentIdSegmentsParams,
    query: ShipmentsModel.getShipmentsV4ByShipmentIdSegmentsQuery,
    response: {
      200: ShipmentsModel.getShipmentsV4ByShipmentIdSegmentsResponse200,
      400: ShipmentsModel.getShipmentsV4ByShipmentIdSegmentsResponse400,
      401: ShipmentsModel.getShipmentsV4ByShipmentIdSegmentsResponse401,
      403: ShipmentsModel.getShipmentsV4ByShipmentIdSegmentsResponse403,
    },
    detail: {
      tags: ['Shipments'],
      summary: 'Gets segments assigned to a device',
      description:
        'Gets all segments that are assigned to the device with `trackingId` or `shipmentId`.\n',
      operationId: 'getShipmentsV4ByShipmentIdSegments',
      security: [{ Bearer: [] }],
    },
  })

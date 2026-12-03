import { Elysia, t } from 'elysia'
import { ShipmentReportsModel } from './model'

export const shipmentReports = new Elysia()
  .post('/shipment-reports/v4', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ShipmentReportsModel.postShipmentReportsV4Query,
    headers: ShipmentReportsModel.postShipmentReportsV4Headers,
    body: ShipmentReportsModel.postShipmentReportsV4Body,
    response: {
      202: ShipmentReportsModel.postShipmentReportsV4Response202,
      400: ShipmentReportsModel.postShipmentReportsV4Response400,
      401: ShipmentReportsModel.postShipmentReportsV4Response401,
      403: ShipmentReportsModel.postShipmentReportsV4Response403,
      404: ShipmentReportsModel.postShipmentReportsV4Response404,
      429: ShipmentReportsModel.postShipmentReportsV4Response429,
    },
    detail: {
      tags: ['Shipment Reports'],
      summary: 'Starts shipment report generation',
      description:
        'This endpoint starts the shipment report generation. One can specify which shipments to include\nin the shipments report by using the filters in the request body. The response contains the generated\nshipment report ID `shipmentReportId`.\n\nAfter the shipment report generation has been requested, the status of the shipment report generation\ncan be checked by using the `/shipment-reports/v4/{shipmentReportId}/status` endpoint.\n',
      operationId: 'postShipmentReportsV4',
      security: [{ Bearer: [] }],
    },
  })
  .get('/shipment-reports/v4/health', () => { throw new Error('Not implemented') }, {
    response: { 200: ShipmentReportsModel.getShipmentReportsV4HealthResponse200, 500: t.Void() },
    detail: {
      tags: ['Shipment Reports'],
      summary: 'Gets service health',
      operationId: 'getShipmentReportsV4Health',
    },
  })
  .get('/shipment-reports/v4/version', () => { throw new Error('Not implemented') }, {
    response: { 200: ShipmentReportsModel.getShipmentReportsV4VersionResponse200, 500: t.Void() },
    detail: {
      tags: ['Shipment Reports'],
      summary: 'Gets service version',
      operationId: 'getShipmentReportsV4Version',
    },
  })
  .get('/shipment-reports/v4/:shipmentReportId/status', ({ params }) => { throw new Error('Not implemented') }, {
    params: ShipmentReportsModel.getShipmentReportsV4ByShipmentReportIdStatusParams,
    response: {
      200: ShipmentReportsModel.getShipmentReportsV4ByShipmentReportIdStatusResponse200,
      400: ShipmentReportsModel.getShipmentReportsV4ByShipmentReportIdStatusResponse400,
      401: ShipmentReportsModel.getShipmentReportsV4ByShipmentReportIdStatusResponse401,
      403: ShipmentReportsModel.getShipmentReportsV4ByShipmentReportIdStatusResponse403,
      404: ShipmentReportsModel.getShipmentReportsV4ByShipmentReportIdStatusResponse404,
      429: ShipmentReportsModel.getShipmentReportsV4ByShipmentReportIdStatusResponse429,
    },
    detail: {
      tags: ['Shipment Reports'],
      summary: 'Gets status of generation of the shipment report',
      description:
        'Use the `shipmentReportId` as a path parameter for fetching the status of the generation of the\nshipment report.\n',
      operationId: 'getShipmentReportsV4ByShipmentReportIdStatus',
      security: [{ Bearer: [] }],
    },
  })
  .get('/shipment-reports/v4/:shipmentReportId/summary', ({ params }) => { throw new Error('Not implemented') }, {
    params: ShipmentReportsModel.getShipmentReportsV4ByShipmentReportIdSummaryParams,
    response: {
      200: ShipmentReportsModel.getShipmentReportsV4ByShipmentReportIdSummaryResponse200,
      400: ShipmentReportsModel.getShipmentReportsV4ByShipmentReportIdSummaryResponse400,
      401: ShipmentReportsModel.getShipmentReportsV4ByShipmentReportIdSummaryResponse401,
      403: ShipmentReportsModel.getShipmentReportsV4ByShipmentReportIdSummaryResponse403,
      404: ShipmentReportsModel.getShipmentReportsV4ByShipmentReportIdSummaryResponse404,
      429: ShipmentReportsModel.getShipmentReportsV4ByShipmentReportIdSummaryResponse429,
    },
    detail: {
      tags: ['Shipment Reports'],
      summary: 'Gets summary of the shipment report',
      description:
        'After the shipment report generation is completed, use the\n`shipmentReportId` as a path parameter for fetching\nthe summary of the shipment report.\n\nThe summary contains general information about the locations, shipments, shipment plans,\nsegments, and segment plans which were used in the generation of the shipment report. It also includes the time\nwhen the shipment report generation started, and when it ended.\n',
      operationId: 'getShipmentReportsV4ByShipmentReportIdSummary',
      security: [{ Bearer: [] }],
    },
  })
  .get('/shipment-reports/v4/:shipmentReportId/:metric', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ShipmentReportsModel.getShipmentReportsV4ByShipmentReportIdByMetricParams,
    query: ShipmentReportsModel.getShipmentReportsV4ByShipmentReportIdByMetricQuery,
    response: {
      200: ShipmentReportsModel.getShipmentReportsV4ByShipmentReportIdByMetricResponse200,
      400: ShipmentReportsModel.getShipmentReportsV4ByShipmentReportIdByMetricResponse400,
      401: ShipmentReportsModel.getShipmentReportsV4ByShipmentReportIdByMetricResponse401,
      403: ShipmentReportsModel.getShipmentReportsV4ByShipmentReportIdByMetricResponse403,
      404: ShipmentReportsModel.getShipmentReportsV4ByShipmentReportIdByMetricResponse404,
      429: ShipmentReportsModel.getShipmentReportsV4ByShipmentReportIdByMetricResponse429,
    },
    detail: {
      tags: ['Shipment Reports'],
      summary: 'Gets metrics of the shipment report',
      description:
        'Get the shipment report metric by using the `shipmentReportId` and a `metric` parameters.\n\nShipment report metrics can be requested only after the shipment\nreport generation has been completed.\n',
      operationId: 'getShipmentReportsV4ByShipmentReportIdByMetric',
      security: [{ Bearer: [] }],
    },
  })

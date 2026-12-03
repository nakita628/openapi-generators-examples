import { Hono } from 'hono'
import {
  postShipmentReportsV4Handler,
  getShipmentReportsV4HealthHandler,
  getShipmentReportsV4VersionHandler,
  getShipmentReportsV4ShipmentReportIdStatusHandler,
  getShipmentReportsV4ShipmentReportIdSummaryHandler,
  getShipmentReportsV4ShipmentReportIdMetricHandler,
} from '../routes'

export const shipmentReportsHandler = new Hono()
  .post(
    '/shipment-reports/v4',
    postShipmentReportsV4Handler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shipment-reports/v4/health',
    getShipmentReportsV4HealthHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shipment-reports/v4/version',
    getShipmentReportsV4VersionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shipment-reports/v4/:shipmentReportId/status',
    getShipmentReportsV4ShipmentReportIdStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shipment-reports/v4/:shipmentReportId/summary',
    getShipmentReportsV4ShipmentReportIdSummaryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shipment-reports/v4/:shipmentReportId/:metric',
    getShipmentReportsV4ShipmentReportIdMetricHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )

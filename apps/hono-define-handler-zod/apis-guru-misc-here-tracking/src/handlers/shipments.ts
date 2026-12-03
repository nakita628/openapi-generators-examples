import { Hono } from 'hono'
import {
  getShipmentsV4Handler,
  postShipmentsV4Handler,
  deleteShipmentsV4Handler,
  getShipmentsV4HealthHandler,
  getShipmentsV4PlansHandler,
  postShipmentsV4PlansHandler,
  deleteShipmentsV4PlansHandler,
  getShipmentsV4PlansShipmentPlanIdHandler,
  deleteShipmentsV4PlansShipmentPlanIdHandler,
  patchShipmentsV4PlansShipmentPlanIdHandler,
  getShipmentsV4PlansShipmentPlanIdSegmentPlanIdHandler,
  patchShipmentsV4PlansShipmentPlanIdSegmentPlanIdHandler,
  getShipmentsV4VersionHandler,
  getShipmentsV4ShipmentIdHandler,
  deleteShipmentsV4ShipmentIdHandler,
  patchShipmentsV4ShipmentIdHandler,
  getShipmentsV4ShipmentIdSegmentIdHandler,
  patchShipmentsV4ShipmentIdSegmentIdHandler,
  getShipmentsV4TrackingIdSegmentsHandler,
} from '../routes'

export const shipmentsHandler = new Hono()
  .get(
    '/shipments/v4',
    getShipmentsV4Handler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/shipments/v4',
    postShipmentsV4Handler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/shipments/v4',
    deleteShipmentsV4Handler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shipments/v4/health',
    getShipmentsV4HealthHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shipments/v4/plans',
    getShipmentsV4PlansHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/shipments/v4/plans',
    postShipmentsV4PlansHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/shipments/v4/plans',
    deleteShipmentsV4PlansHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shipments/v4/plans/:shipmentPlanId',
    getShipmentsV4PlansShipmentPlanIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/shipments/v4/plans/:shipmentPlanId',
    deleteShipmentsV4PlansShipmentPlanIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/shipments/v4/plans/:shipmentPlanId',
    patchShipmentsV4PlansShipmentPlanIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shipments/v4/plans/:shipmentPlanId/:segmentPlanId',
    getShipmentsV4PlansShipmentPlanIdSegmentPlanIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/shipments/v4/plans/:shipmentPlanId/:segmentPlanId',
    patchShipmentsV4PlansShipmentPlanIdSegmentPlanIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shipments/v4/version',
    getShipmentsV4VersionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shipments/v4/:shipmentId',
    getShipmentsV4ShipmentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/shipments/v4/:shipmentId',
    deleteShipmentsV4ShipmentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/shipments/v4/:shipmentId',
    patchShipmentsV4ShipmentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shipments/v4/:shipmentId/:segmentId',
    getShipmentsV4ShipmentIdSegmentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/shipments/v4/:shipmentId/:segmentId',
    patchShipmentsV4ShipmentIdSegmentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shipments/v4/:trackingId/segments',
    getShipmentsV4TrackingIdSegmentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )

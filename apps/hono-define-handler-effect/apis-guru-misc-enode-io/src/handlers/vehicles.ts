import { Hono } from 'hono'
import {
  getVehiclesHandler,
  getVehiclesVehicleIdHandler,
  getVehiclesVehicleIdChargeStateHandler,
  postVehiclesVehicleIdChargingHandler,
  getVehiclesVehicleIdInformationHandler,
  getVehiclesVehicleIdLocationHandler,
  getVehiclesVehicleIdOdometerHandler,
  getVehiclesVehicleIdSmartChargingPolicyHandler,
  putVehiclesVehicleIdSmartChargingPolicyHandler,
  postVehiclesVehicleIdWatchHandler,
} from '../routes'

export const vehiclesHandler = new Hono()
  .get(
    '/vehicles',
    getVehiclesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/vehicles/:vehicleId',
    getVehiclesVehicleIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/vehicles/:vehicleId/charge-state',
    getVehiclesVehicleIdChargeStateHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/vehicles/:vehicleId/charging',
    postVehiclesVehicleIdChargingHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/vehicles/:vehicleId/information',
    getVehiclesVehicleIdInformationHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/vehicles/:vehicleId/location',
    getVehiclesVehicleIdLocationHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/vehicles/:vehicleId/odometer',
    getVehiclesVehicleIdOdometerHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/vehicles/:vehicleId/smart-charging-policy',
    getVehiclesVehicleIdSmartChargingPolicyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/vehicles/:vehicleId/smart-charging-policy',
    putVehiclesVehicleIdSmartChargingPolicyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/vehicles/:vehicleId/watch',
    postVehiclesVehicleIdWatchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )

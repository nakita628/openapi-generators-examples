import { Hono } from 'hono'
import {
  getMerchantsMerchantAccountConnectedDevicesHandler,
  postMerchantsMerchantAccountDevicesDeviceIdAsyncHandler,
  getMerchantsMerchantAccountDevicesDeviceIdStatusHandler,
  postMerchantsMerchantAccountDevicesDeviceIdSyncHandler,
} from '../routes'

export const merchantsHandler = new Hono()
  .get(
    '/merchants/:merchantAccount/connectedDevices',
    getMerchantsMerchantAccountConnectedDevicesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/merchants/:merchantAccount/devices/:deviceId/async',
    postMerchantsMerchantAccountDevicesDeviceIdAsyncHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/merchants/:merchantAccount/devices/:deviceId/status',
    getMerchantsMerchantAccountDevicesDeviceIdStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/merchants/:merchantAccount/devices/:deviceId/sync',
    postMerchantsMerchantAccountDevicesDeviceIdSyncHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )

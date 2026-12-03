import { Hono } from 'hono'
import {
  postHardwareActionsDeviceIdCollectNowHandler,
  postHardwareActionsDeviceIdRediscoverHandler,
  postHardwareActionsDeviceIdReinitializeHandler,
  postHardwareActionsDeviceIdRemoveHandler,
  postHardwareActionsDeviceIdResetErrorCountHandler,
  getHardwareApplicationsHandler,
  getHardwareApplicationsApplicationIdHandler,
  getHardwareDeviceMonitorsDeviceIdHandler,
  getHardwareDevicesHandler,
  getHardwareDevicesSummaryHandler,
  getHardwareDevicesDeviceIdHandler,
  getHardwareDevicesDeviceIdAgentHandler,
  getHardwareDevicesDeviceIdAgentDevicesHandler,
  getHardwareDevicesDeviceIdParameterHistoryHandler,
  getHardwareEnergyUsageDeviceIdHandler,
  getHardwareGroupsHandler,
  getHardwareGroupsGroupIdHandler,
  putHardwareGroupsGroupIdHandler,
  getHardwareHeatingMarginDevicesHandler,
  getHardwareHistoryHandler,
  getHardwareSearchDevicesHandler,
  getHardwareServicesHandler,
  getHardwareServicesServiceIdHandler,
} from '../routes'

export const hardwareHandler = new Hono()
  .post(
    '/hardware/actions/:deviceId/collect-now',
    postHardwareActionsDeviceIdCollectNowHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/hardware/actions/:deviceId/rediscover',
    postHardwareActionsDeviceIdRediscoverHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/hardware/actions/:deviceId/reinitialize',
    postHardwareActionsDeviceIdReinitializeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/hardware/actions/:deviceId/remove',
    postHardwareActionsDeviceIdRemoveHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/hardware/actions/:deviceId/reset-error-count',
    postHardwareActionsDeviceIdResetErrorCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/hardware/applications',
    getHardwareApplicationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/hardware/applications/:applicationId',
    getHardwareApplicationsApplicationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/hardware/device-monitors/:deviceId',
    getHardwareDeviceMonitorsDeviceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/hardware/devices',
    getHardwareDevicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/hardware/devices-summary',
    getHardwareDevicesSummaryHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/hardware/devices/:deviceId',
    getHardwareDevicesDeviceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/hardware/devices/:deviceId/agent',
    getHardwareDevicesDeviceIdAgentHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/hardware/devices/:deviceId/agent-devices',
    getHardwareDevicesDeviceIdAgentDevicesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/hardware/devices/:deviceId/parameter-history',
    getHardwareDevicesDeviceIdParameterHistoryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/hardware/energy-usage/:deviceId',
    getHardwareEnergyUsageDeviceIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/hardware/groups',
    getHardwareGroupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/hardware/groups/:groupId',
    getHardwareGroupsGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/hardware/groups/:groupId',
    putHardwareGroupsGroupIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/hardware/heating-margin-devices',
    getHardwareHeatingMarginDevicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/hardware/history',
    getHardwareHistoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/hardware/search-devices',
    getHardwareSearchDevicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/hardware/services',
    getHardwareServicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/hardware/services/:serviceId',
    getHardwareServicesServiceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )

import { Hono } from 'hono'
import {
  getDevicesSerialCameraAnalyticsLiveHandler,
  getDevicesSerialCameraAnalyticsOverviewHandler,
  getDevicesSerialCameraAnalyticsRecentHandler,
  getDevicesSerialCameraAnalyticsZonesHandler,
  getDevicesSerialCameraAnalyticsZonesZoneIdHistoryHandler,
  getDevicesSerialCameraQualityAndRetentionSettingsHandler,
  putDevicesSerialCameraQualityAndRetentionSettingsHandler,
  getDevicesSerialCameraVideoSettingsHandler,
  putDevicesSerialCameraVideoSettingsHandler,
  getDevicesSerialCellularGatewaySettingsHandler,
  putDevicesSerialCellularGatewaySettingsHandler,
  getDevicesSerialCellularGatewaySettingsPortForwardingRulesHandler,
  putDevicesSerialCellularGatewaySettingsPortForwardingRulesHandler,
  getDevicesSerialClientsHandler,
  postDevicesSerialSwitchPortsCycleHandler,
  getDevicesSerialSwitchPortStatusesHandler,
  getDevicesSerialSwitchPortStatusesPacketsHandler,
  putDevicesSerialWirelessBluetoothSettingsHandler,
} from '../routes'

export const devicesHandler = new Hono()
  .get(
    '/devices/:serial/camera/analytics/live',
    getDevicesSerialCameraAnalyticsLiveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/camera/analytics/overview',
    getDevicesSerialCameraAnalyticsOverviewHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/camera/analytics/recent',
    getDevicesSerialCameraAnalyticsRecentHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/camera/analytics/zones',
    getDevicesSerialCameraAnalyticsZonesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/camera/analytics/zones/:zoneId/history',
    getDevicesSerialCameraAnalyticsZonesZoneIdHistoryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/camera/qualityAndRetentionSettings',
    getDevicesSerialCameraQualityAndRetentionSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/devices/:serial/camera/qualityAndRetentionSettings',
    putDevicesSerialCameraQualityAndRetentionSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/camera/video/settings',
    getDevicesSerialCameraVideoSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/devices/:serial/camera/video/settings',
    putDevicesSerialCameraVideoSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/cellularGateway/settings',
    getDevicesSerialCellularGatewaySettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/devices/:serial/cellularGateway/settings',
    putDevicesSerialCellularGatewaySettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/cellularGateway/settings/portForwardingRules',
    getDevicesSerialCellularGatewaySettingsPortForwardingRulesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/devices/:serial/cellularGateway/settings/portForwardingRules',
    putDevicesSerialCellularGatewaySettingsPortForwardingRulesHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/devices/:serial/clients',
    getDevicesSerialClientsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/devices/:serial/switch/ports/cycle',
    postDevicesSerialSwitchPortsCycleHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/switchPortStatuses',
    getDevicesSerialSwitchPortStatusesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/devices/:serial/switchPortStatuses/packets',
    getDevicesSerialSwitchPortStatusesPacketsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/devices/:serial/wireless/bluetooth/settings',
    putDevicesSerialWirelessBluetoothSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )

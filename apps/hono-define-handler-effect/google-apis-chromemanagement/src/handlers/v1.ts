import { Hono } from 'hono'
import {
  getV1CustomerAppsCountChromeAppRequestsHandler,
  getV1CustomerReportsCountChromeBrowsersNeedingAttentionHandler,
  getV1CustomerReportsCountChromeDevicesReachingAutoExpirationDateHandler,
  getV1CustomerReportsCountChromeDevicesThatNeedAttentionHandler,
  getV1CustomerReportsCountChromeHardwareFleetDevicesHandler,
  getV1CustomerReportsCountChromeVersionsHandler,
  getV1CustomerReportsCountInstalledAppsHandler,
  getV1CustomerReportsFindInstalledAppDevicesHandler,
  getV1NameHandler,
  getV1ParentTelemetryDevicesHandler,
  getV1ParentTelemetryEventsHandler,
  getV1ParentTelemetryUsersHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/:customer/apps:countChromeAppRequests',
    getV1CustomerAppsCountChromeAppRequestsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:customer/reports:countChromeBrowsersNeedingAttention',
    getV1CustomerReportsCountChromeBrowsersNeedingAttentionHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/:customer/reports:countChromeDevicesReachingAutoExpirationDate',
    getV1CustomerReportsCountChromeDevicesReachingAutoExpirationDateHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/:customer/reports:countChromeDevicesThatNeedAttention',
    getV1CustomerReportsCountChromeDevicesThatNeedAttentionHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/:customer/reports:countChromeHardwareFleetDevices',
    getV1CustomerReportsCountChromeHardwareFleetDevicesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:customer/reports:countChromeVersions',
    getV1CustomerReportsCountChromeVersionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:customer/reports:countInstalledApps',
    getV1CustomerReportsCountInstalledAppsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:customer/reports:findInstalledAppDevices',
    getV1CustomerReportsFindInstalledAppDevicesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name',
    getV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/telemetry/devices',
    getV1ParentTelemetryDevicesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/telemetry/events',
    getV1ParentTelemetryEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/telemetry/users',
    getV1ParentTelemetryUsersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )

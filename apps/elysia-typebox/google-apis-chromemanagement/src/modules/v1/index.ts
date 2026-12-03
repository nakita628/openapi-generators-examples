import { Elysia } from 'elysia'
import {
  GoogleChromeManagementV1AudioStatusReportSchema,
  GoogleChromeManagementV1BatteryInfoSchema,
  GoogleChromeManagementV1BatterySampleReportSchema,
  GoogleChromeManagementV1BatteryStatusReportSchema,
  GoogleChromeManagementV1BootPerformanceReportSchema,
  GoogleChromeManagementV1BrowserVersionSchema,
  GoogleChromeManagementV1ChromeAppRequestSchema,
  GoogleChromeManagementV1CountChromeAppRequestsResponseSchema,
  GoogleChromeManagementV1CountChromeBrowsersNeedingAttentionResponseSchema,
  GoogleChromeManagementV1CountChromeDevicesReachingAutoExpirationDateResponseSchema,
  GoogleChromeManagementV1CountChromeDevicesThatNeedAttentionResponseSchema,
  GoogleChromeManagementV1CountChromeHardwareFleetDevicesResponseSchema,
  GoogleChromeManagementV1CountChromeVersionsResponseSchema,
  GoogleChromeManagementV1CountInstalledAppsResponseSchema,
  GoogleChromeManagementV1CpuInfoSchema,
  GoogleChromeManagementV1CpuStatusReportSchema,
  GoogleChromeManagementV1CpuTemperatureInfoSchema,
  GoogleChromeManagementV1DeviceSchema,
  GoogleChromeManagementV1DeviceAueCountReportSchema,
  GoogleChromeManagementV1DeviceHardwareCountReportSchema,
  GoogleChromeManagementV1DiskInfoSchema,
  GoogleChromeManagementV1DisplayDeviceSchema,
  GoogleChromeManagementV1DisplayInfoSchema,
  GoogleChromeManagementV1FindInstalledAppDevicesResponseSchema,
  GoogleChromeManagementV1GraphicsAdapterInfoSchema,
  GoogleChromeManagementV1GraphicsInfoSchema,
  GoogleChromeManagementV1GraphicsStatusReportSchema,
  GoogleChromeManagementV1HttpsLatencyRoutineDataSchema,
  GoogleChromeManagementV1InstalledAppSchema,
  GoogleChromeManagementV1ListTelemetryDevicesResponseSchema,
  GoogleChromeManagementV1ListTelemetryEventsResponseSchema,
  GoogleChromeManagementV1ListTelemetryUsersResponseSchema,
  GoogleChromeManagementV1MemoryInfoSchema,
  GoogleChromeManagementV1MemoryStatusReportSchema,
  GoogleChromeManagementV1NetworkDeviceSchema,
  GoogleChromeManagementV1NetworkDiagnosticsReportSchema,
  GoogleChromeManagementV1NetworkInfoSchema,
  GoogleChromeManagementV1NetworkStatusReportSchema,
  GoogleChromeManagementV1OsUpdateStatusSchema,
  GoogleChromeManagementV1PeripheralsReportSchema,
  GoogleChromeManagementV1StorageInfoSchema,
  GoogleChromeManagementV1StorageInfoDiskVolumeSchema,
  GoogleChromeManagementV1StorageStatusReportSchema,
  GoogleChromeManagementV1TelemetryAudioSevereUnderrunEventSchema,
  GoogleChromeManagementV1TelemetryDeviceSchema,
  GoogleChromeManagementV1TelemetryDeviceInfoSchema,
  GoogleChromeManagementV1TelemetryEventSchema,
  GoogleChromeManagementV1TelemetryHttpsLatencyChangeEventSchema,
  GoogleChromeManagementV1TelemetryUsbPeripheralsEventSchema,
  GoogleChromeManagementV1TelemetryUserSchema,
  GoogleChromeManagementV1TelemetryUserDeviceSchema,
  GoogleChromeManagementV1TelemetryUserInfoSchema,
  GoogleChromeManagementV1ThunderboltInfoSchema,
  GoogleChromeManagementV1TotalMemoryEncryptionInfoSchema,
  GoogleChromeManagementV1TouchScreenDeviceSchema,
  GoogleChromeManagementV1TouchScreenInfoSchema,
  GoogleChromeManagementV1UsbPeripheralReportSchema,
  GoogleTypeDateSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    GoogleChromeManagementV1AudioStatusReport: GoogleChromeManagementV1AudioStatusReportSchema,
    GoogleChromeManagementV1BatteryInfo: GoogleChromeManagementV1BatteryInfoSchema,
    GoogleChromeManagementV1BatterySampleReport: GoogleChromeManagementV1BatterySampleReportSchema,
    GoogleChromeManagementV1BatteryStatusReport: GoogleChromeManagementV1BatteryStatusReportSchema,
    GoogleChromeManagementV1BootPerformanceReport:
      GoogleChromeManagementV1BootPerformanceReportSchema,
    GoogleChromeManagementV1BrowserVersion: GoogleChromeManagementV1BrowserVersionSchema,
    GoogleChromeManagementV1ChromeAppRequest: GoogleChromeManagementV1ChromeAppRequestSchema,
    GoogleChromeManagementV1CountChromeAppRequestsResponse:
      GoogleChromeManagementV1CountChromeAppRequestsResponseSchema,
    GoogleChromeManagementV1CountChromeBrowsersNeedingAttentionResponse:
      GoogleChromeManagementV1CountChromeBrowsersNeedingAttentionResponseSchema,
    GoogleChromeManagementV1CountChromeDevicesReachingAutoExpirationDateResponse:
      GoogleChromeManagementV1CountChromeDevicesReachingAutoExpirationDateResponseSchema,
    GoogleChromeManagementV1CountChromeDevicesThatNeedAttentionResponse:
      GoogleChromeManagementV1CountChromeDevicesThatNeedAttentionResponseSchema,
    GoogleChromeManagementV1CountChromeHardwareFleetDevicesResponse:
      GoogleChromeManagementV1CountChromeHardwareFleetDevicesResponseSchema,
    GoogleChromeManagementV1CountChromeVersionsResponse:
      GoogleChromeManagementV1CountChromeVersionsResponseSchema,
    GoogleChromeManagementV1CountInstalledAppsResponse:
      GoogleChromeManagementV1CountInstalledAppsResponseSchema,
    GoogleChromeManagementV1CpuInfo: GoogleChromeManagementV1CpuInfoSchema,
    GoogleChromeManagementV1CpuStatusReport: GoogleChromeManagementV1CpuStatusReportSchema,
    GoogleChromeManagementV1CpuTemperatureInfo: GoogleChromeManagementV1CpuTemperatureInfoSchema,
    GoogleChromeManagementV1Device: GoogleChromeManagementV1DeviceSchema,
    GoogleChromeManagementV1DeviceAueCountReport:
      GoogleChromeManagementV1DeviceAueCountReportSchema,
    GoogleChromeManagementV1DeviceHardwareCountReport:
      GoogleChromeManagementV1DeviceHardwareCountReportSchema,
    GoogleChromeManagementV1DiskInfo: GoogleChromeManagementV1DiskInfoSchema,
    GoogleChromeManagementV1DisplayDevice: GoogleChromeManagementV1DisplayDeviceSchema,
    GoogleChromeManagementV1DisplayInfo: GoogleChromeManagementV1DisplayInfoSchema,
    GoogleChromeManagementV1FindInstalledAppDevicesResponse:
      GoogleChromeManagementV1FindInstalledAppDevicesResponseSchema,
    GoogleChromeManagementV1GraphicsAdapterInfo: GoogleChromeManagementV1GraphicsAdapterInfoSchema,
    GoogleChromeManagementV1GraphicsInfo: GoogleChromeManagementV1GraphicsInfoSchema,
    GoogleChromeManagementV1GraphicsStatusReport:
      GoogleChromeManagementV1GraphicsStatusReportSchema,
    GoogleChromeManagementV1HttpsLatencyRoutineData:
      GoogleChromeManagementV1HttpsLatencyRoutineDataSchema,
    GoogleChromeManagementV1InstalledApp: GoogleChromeManagementV1InstalledAppSchema,
    GoogleChromeManagementV1ListTelemetryDevicesResponse:
      GoogleChromeManagementV1ListTelemetryDevicesResponseSchema,
    GoogleChromeManagementV1ListTelemetryEventsResponse:
      GoogleChromeManagementV1ListTelemetryEventsResponseSchema,
    GoogleChromeManagementV1ListTelemetryUsersResponse:
      GoogleChromeManagementV1ListTelemetryUsersResponseSchema,
    GoogleChromeManagementV1MemoryInfo: GoogleChromeManagementV1MemoryInfoSchema,
    GoogleChromeManagementV1MemoryStatusReport: GoogleChromeManagementV1MemoryStatusReportSchema,
    GoogleChromeManagementV1NetworkDevice: GoogleChromeManagementV1NetworkDeviceSchema,
    GoogleChromeManagementV1NetworkDiagnosticsReport:
      GoogleChromeManagementV1NetworkDiagnosticsReportSchema,
    GoogleChromeManagementV1NetworkInfo: GoogleChromeManagementV1NetworkInfoSchema,
    GoogleChromeManagementV1NetworkStatusReport: GoogleChromeManagementV1NetworkStatusReportSchema,
    GoogleChromeManagementV1OsUpdateStatus: GoogleChromeManagementV1OsUpdateStatusSchema,
    GoogleChromeManagementV1PeripheralsReport: GoogleChromeManagementV1PeripheralsReportSchema,
    GoogleChromeManagementV1StorageInfo: GoogleChromeManagementV1StorageInfoSchema,
    GoogleChromeManagementV1StorageInfoDiskVolume:
      GoogleChromeManagementV1StorageInfoDiskVolumeSchema,
    GoogleChromeManagementV1StorageStatusReport: GoogleChromeManagementV1StorageStatusReportSchema,
    GoogleChromeManagementV1TelemetryAudioSevereUnderrunEvent:
      GoogleChromeManagementV1TelemetryAudioSevereUnderrunEventSchema,
    GoogleChromeManagementV1TelemetryDevice: GoogleChromeManagementV1TelemetryDeviceSchema,
    GoogleChromeManagementV1TelemetryDeviceInfo: GoogleChromeManagementV1TelemetryDeviceInfoSchema,
    GoogleChromeManagementV1TelemetryEvent: GoogleChromeManagementV1TelemetryEventSchema,
    GoogleChromeManagementV1TelemetryHttpsLatencyChangeEvent:
      GoogleChromeManagementV1TelemetryHttpsLatencyChangeEventSchema,
    GoogleChromeManagementV1TelemetryUsbPeripheralsEvent:
      GoogleChromeManagementV1TelemetryUsbPeripheralsEventSchema,
    GoogleChromeManagementV1TelemetryUser: GoogleChromeManagementV1TelemetryUserSchema,
    GoogleChromeManagementV1TelemetryUserDevice: GoogleChromeManagementV1TelemetryUserDeviceSchema,
    GoogleChromeManagementV1TelemetryUserInfo: GoogleChromeManagementV1TelemetryUserInfoSchema,
    GoogleChromeManagementV1ThunderboltInfo: GoogleChromeManagementV1ThunderboltInfoSchema,
    GoogleChromeManagementV1TotalMemoryEncryptionInfo:
      GoogleChromeManagementV1TotalMemoryEncryptionInfoSchema,
    GoogleChromeManagementV1TouchScreenDevice: GoogleChromeManagementV1TouchScreenDeviceSchema,
    GoogleChromeManagementV1TouchScreenInfo: GoogleChromeManagementV1TouchScreenInfoSchema,
    GoogleChromeManagementV1UsbPeripheralReport: GoogleChromeManagementV1UsbPeripheralReportSchema,
    GoogleTypeDate: GoogleTypeDateSchema,
  })
  .get('/v1/:customer/apps:countChromeAppRequests', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.chromemanagementCustomersAppsCountChromeAppRequestsParams,
    query: V1Model.chromemanagementCustomersAppsCountChromeAppRequestsQuery,
    response: { 200: 'GoogleChromeManagementV1CountChromeAppRequestsResponse' },
    detail: {
      tags: ['customers'],
      description: 'Generate summary of app installation requests.',
      operationId: 'chromemanagement.customers.apps.countChromeAppRequests',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chrome.management.appdetails.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/chrome.management.appdetails.readonly'],
        },
      ],
    },
  })
  .get('/v1/:customer/reports:countChromeBrowsersNeedingAttention', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.chromemanagementCustomersReportsCountChromeBrowsersNeedingAttentionParams,
    query: V1Model.chromemanagementCustomersReportsCountChromeBrowsersNeedingAttentionQuery,
    response: { 200: 'GoogleChromeManagementV1CountChromeBrowsersNeedingAttentionResponse' },
    detail: {
      tags: ['customers'],
      description:
        'Count of Chrome Browsers that have been recently enrolled, have new policy to be synced, or have no recent activity.',
      operationId: 'chromemanagement.customers.reports.countChromeBrowsersNeedingAttention',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chrome.management.reports.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/chrome.management.reports.readonly'],
        },
      ],
    },
  })
  .get(
    '/v1/:customer/reports:countChromeDevicesReachingAutoExpirationDate',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        V1Model.chromemanagementCustomersReportsCountChromeDevicesReachingAutoExpirationDateParams,
      query:
        V1Model.chromemanagementCustomersReportsCountChromeDevicesReachingAutoExpirationDateQuery,
      response: {
        200: 'GoogleChromeManagementV1CountChromeDevicesReachingAutoExpirationDateResponse',
      },
      detail: {
        tags: ['customers'],
        description:
          'Generate report of the number of devices expiring in each month of the selected time frame. Devices are grouped by auto update expiration date and model. Further information can be found [here](https://support.google.com/chrome/a/answer/10564947).',
        operationId:
          'chromemanagement.customers.reports.countChromeDevicesReachingAutoExpirationDate',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/chrome.management.reports.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/chrome.management.reports.readonly'],
          },
        ],
      },
    },
  )
  .get('/v1/:customer/reports:countChromeDevicesThatNeedAttention', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.chromemanagementCustomersReportsCountChromeDevicesThatNeedAttentionParams,
    query: V1Model.chromemanagementCustomersReportsCountChromeDevicesThatNeedAttentionQuery,
    response: { 200: 'GoogleChromeManagementV1CountChromeDevicesThatNeedAttentionResponse' },
    detail: {
      tags: ['customers'],
      description:
        'Counts of ChromeOS devices that have not synced policies or have lacked user activity in the past 28 days, are out of date, or are not complaint. Further information can be found here https://support.google.com/chrome/a/answer/10564947',
      operationId: 'chromemanagement.customers.reports.countChromeDevicesThatNeedAttention',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chrome.management.reports.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/chrome.management.reports.readonly'],
        },
      ],
    },
  })
  .get('/v1/:customer/reports:countChromeHardwareFleetDevices', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.chromemanagementCustomersReportsCountChromeHardwareFleetDevicesParams,
    query: V1Model.chromemanagementCustomersReportsCountChromeHardwareFleetDevicesQuery,
    response: { 200: 'GoogleChromeManagementV1CountChromeHardwareFleetDevicesResponse' },
    detail: {
      tags: ['customers'],
      description:
        'Counts of devices with a specific hardware specification from the requested hardware type (for example model name, processor type). Further information can be found here https://support.google.com/chrome/a/answer/10564947',
      operationId: 'chromemanagement.customers.reports.countChromeHardwareFleetDevices',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chrome.management.reports.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/chrome.management.reports.readonly'],
        },
      ],
    },
  })
  .get('/v1/:customer/reports:countChromeVersions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.chromemanagementCustomersReportsCountChromeVersionsParams,
    query: V1Model.chromemanagementCustomersReportsCountChromeVersionsQuery,
    response: { 200: 'GoogleChromeManagementV1CountChromeVersionsResponse' },
    detail: {
      tags: ['customers'],
      description: 'Generate report of installed Chrome versions.',
      operationId: 'chromemanagement.customers.reports.countChromeVersions',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chrome.management.reports.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/chrome.management.reports.readonly'],
        },
      ],
    },
  })
  .get('/v1/:customer/reports:countInstalledApps', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.chromemanagementCustomersReportsCountInstalledAppsParams,
    query: V1Model.chromemanagementCustomersReportsCountInstalledAppsQuery,
    response: { 200: 'GoogleChromeManagementV1CountInstalledAppsResponse' },
    detail: {
      tags: ['customers'],
      description: 'Generate report of app installations.',
      operationId: 'chromemanagement.customers.reports.countInstalledApps',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chrome.management.reports.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/chrome.management.reports.readonly'],
        },
      ],
    },
  })
  .get('/v1/:customer/reports:findInstalledAppDevices', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.chromemanagementCustomersReportsFindInstalledAppDevicesParams,
    query: V1Model.chromemanagementCustomersReportsFindInstalledAppDevicesQuery,
    response: { 200: 'GoogleChromeManagementV1FindInstalledAppDevicesResponse' },
    detail: {
      tags: ['customers'],
      description:
        'Generate report of managed Chrome browser devices that have a specified app installed.',
      operationId: 'chromemanagement.customers.reports.findInstalledAppDevices',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chrome.management.reports.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/chrome.management.reports.readonly'],
        },
      ],
    },
  })
  .get('/v1/:customer', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.chromemanagementCustomersTelemetryUsersGetParams,
    query: V1Model.chromemanagementCustomersTelemetryUsersGetQuery,
    response: { 200: 'GoogleChromeManagementV1TelemetryUser' },
    detail: {
      tags: ['customers'],
      description: 'Get telemetry user.',
      operationId: 'chromemanagement.customers.telemetry.users.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chrome.management.telemetry.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/chrome.management.telemetry.readonly'],
        },
      ],
    },
  })
  .get('/v1/:customer/telemetry/devices', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.chromemanagementCustomersTelemetryDevicesListParams,
    query: V1Model.chromemanagementCustomersTelemetryDevicesListQuery,
    response: { 200: 'GoogleChromeManagementV1ListTelemetryDevicesResponse' },
    detail: {
      tags: ['customers'],
      description: 'List all telemetry devices.',
      operationId: 'chromemanagement.customers.telemetry.devices.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chrome.management.telemetry.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/chrome.management.telemetry.readonly'],
        },
      ],
    },
  })
  .get('/v1/:customer/telemetry/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.chromemanagementCustomersTelemetryEventsListParams,
    query: V1Model.chromemanagementCustomersTelemetryEventsListQuery,
    response: { 200: 'GoogleChromeManagementV1ListTelemetryEventsResponse' },
    detail: {
      tags: ['customers'],
      description: 'List telemetry events.',
      operationId: 'chromemanagement.customers.telemetry.events.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chrome.management.telemetry.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/chrome.management.telemetry.readonly'],
        },
      ],
    },
  })
  .get('/v1/:customer/telemetry/users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.chromemanagementCustomersTelemetryUsersListParams,
    query: V1Model.chromemanagementCustomersTelemetryUsersListQuery,
    response: { 200: 'GoogleChromeManagementV1ListTelemetryUsersResponse' },
    detail: {
      tags: ['customers'],
      description: 'List all telemetry users.',
      operationId: 'chromemanagement.customers.telemetry.users.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chrome.management.telemetry.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/chrome.management.telemetry.readonly'],
        },
      ],
    },
  })

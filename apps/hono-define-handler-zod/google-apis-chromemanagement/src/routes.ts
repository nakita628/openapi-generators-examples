import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const GoogleChromeManagementV1AndroidAppPermissionSchema = z
  .object({
    type: z
      .string()
      .meta({ description: 'Output only. The type of the permission.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Permission requested by an Android app.' })

export type GoogleChromeManagementV1AndroidAppPermission = z.infer<
  typeof GoogleChromeManagementV1AndroidAppPermissionSchema
>

export const GoogleChromeManagementV1AndroidAppInfoSchema = z
  .object({
    permissions: z
      .array(GoogleChromeManagementV1AndroidAppPermissionSchema)
      .meta({
        description: 'Output only. Permissions requested by an Android app.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Android app information.' })

export type GoogleChromeManagementV1AndroidAppInfo = z.infer<
  typeof GoogleChromeManagementV1AndroidAppInfoSchema
>

export const GoogleChromeManagementV1ChromeAppPermissionSchema = z
  .object({
    accessUserData: z
      .boolean()
      .meta({
        description:
          'Output only. If available, whether this permissions grants the app/extension access to user data.',
        readOnly: true,
      })
      .exactOptional(),
    documentationUri: z
      .string()
      .meta({
        description:
          'Output only. If available, a URI to a page that has documentation for the current permission.',
        readOnly: true,
      })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'Output only. The type of the permission.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Permission requested by a Chrome app or extension.' })

export type GoogleChromeManagementV1ChromeAppPermission = z.infer<
  typeof GoogleChromeManagementV1ChromeAppPermissionSchema
>

export const GoogleChromeManagementV1ChromeAppSiteAccessSchema = z
  .object({
    hostMatch: z
      .string()
      .meta({
        description:
          'Output only. This can contain very specific hosts, or patterns like "*.com" for instance.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Represent one host permission.' })

export type GoogleChromeManagementV1ChromeAppSiteAccess = z.infer<
  typeof GoogleChromeManagementV1ChromeAppSiteAccessSchema
>

export const GoogleChromeManagementV1ChromeAppInfoSchema = z
  .object({
    googleOwned: z
      .boolean()
      .meta({
        description:
          'Output only. Whether the app or extension is built and maintained by Google. Version-specific field that will only be set when the requested app version is found.',
        readOnly: true,
      })
      .exactOptional(),
    isCwsHosted: z
      .boolean()
      .meta({
        description:
          'Output only. Whether the app or extension is in a published state in the Chrome Web Store.',
        readOnly: true,
      })
      .exactOptional(),
    isExtensionPolicySupported: z
      .boolean()
      .meta({
        description: 'Output only. Whether an app supports policy for extensions.',
        readOnly: true,
      })
      .exactOptional(),
    isKioskOnly: z
      .boolean()
      .meta({
        description: 'Output only. Whether the app is only for Kiosk mode on ChromeOS devices',
        readOnly: true,
      })
      .exactOptional(),
    isTheme: z
      .boolean()
      .meta({
        description: 'Output only. Whether the app or extension is a theme.',
        readOnly: true,
      })
      .exactOptional(),
    kioskEnabled: z
      .boolean()
      .meta({
        description: 'Output only. Whether this app is enabled for Kiosk mode on ChromeOS devices',
        readOnly: true,
      })
      .exactOptional(),
    minUserCount: z
      .int32()
      .meta({
        description: 'Output only. The minimum number of users using this app.',
        readOnly: true,
      })
      .exactOptional(),
    permissions: z
      .array(GoogleChromeManagementV1ChromeAppPermissionSchema)
      .meta({
        description:
          'Output only. Every custom permission requested by the app. Version-specific field that will only be set when the requested app version is found.',
        readOnly: true,
      })
      .exactOptional(),
    siteAccess: z
      .array(GoogleChromeManagementV1ChromeAppSiteAccessSchema)
      .meta({
        description:
          'Output only. Every permission giving access to domains or broad host patterns. ( e.g. www.google.com). This includes the matches from content scripts as well as hosts in the permissions node of the manifest. Version-specific field that will only be set when the requested app version is found.',
        readOnly: true,
      })
      .exactOptional(),
    supportEnabled: z
      .boolean()
      .meta({
        description:
          'Output only. The app developer has enabled support for their app. Version-specific field that will only be set when the requested app version is found.',
        readOnly: true,
      })
      .exactOptional(),
    type: z
      .enum(['ITEM_TYPE_UNSPECIFIED', 'EXTENSION', 'OTHERS'])
      .meta({
        description: 'Output only. Types of an item in the Chrome Web Store',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Chrome Web Store app information.' })

export type GoogleChromeManagementV1ChromeAppInfo = z.infer<
  typeof GoogleChromeManagementV1ChromeAppInfoSchema
>

export const GoogleRpcStatusSchema = z
  .object({
    code: z
      .int32()
      .meta({ description: 'The status code, which should be an enum value of google.rpc.Code.' })
      .exactOptional(),
    details: z
      .array(
        z.record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        ),
      )
      .meta({
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })

export type GoogleRpcStatus = z.infer<typeof GoogleRpcStatusSchema>

export const GoogleChromeManagementV1AppDetailsSchema = z
  .object({
    androidAppInfo: GoogleChromeManagementV1AndroidAppInfoSchema.meta({
      description: 'Output only. Android app information.',
      readOnly: true,
    }).exactOptional(),
    appId: z
      .string()
      .meta({
        description:
          'Output only. Unique store identifier for the item. Examples: "gmbmikajjgmnabiglmofipeabaddhgne" for the Save to Google Drive Chrome extension, "com.google.android.apps.docs" for the Google Drive Android app.',
        readOnly: true,
      })
      .exactOptional(),
    chromeAppInfo: GoogleChromeManagementV1ChromeAppInfoSchema.meta({
      description: 'Output only. Chrome Web Store app information.',
      readOnly: true,
    }).exactOptional(),
    description: z
      .string()
      .meta({ description: "Output only. App's description.", readOnly: true })
      .exactOptional(),
    detailUri: z
      .string()
      .meta({
        description: 'Output only. The uri for the detail page of the item.',
        readOnly: true,
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: "Output only. App's display name.", readOnly: true })
      .exactOptional(),
    firstPublishTime: z
      .string()
      .meta({ description: 'Output only. First published time.', readOnly: true })
      .exactOptional(),
    homepageUri: z
      .string()
      .meta({ description: 'Output only. Home page or Website uri.', readOnly: true })
      .exactOptional(),
    iconUri: z
      .string()
      .meta({
        description: 'Output only. A link to an image that can be used as an icon for the product.',
        readOnly: true,
      })
      .exactOptional(),
    isPaidApp: z
      .boolean()
      .meta({
        description: 'Output only. Indicates if the app has to be paid for OR has paid content.',
        readOnly: true,
      })
      .exactOptional(),
    latestPublishTime: z
      .string()
      .meta({ description: 'Output only. Latest published time.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. Format: name=customers/{customer_id}/apps/{chrome|android|web}/{app_id}@{version}',
        readOnly: true,
      })
      .exactOptional(),
    privacyPolicyUri: z
      .string()
      .meta({
        description:
          'Output only. The URI pointing to the privacy policy of the app, if it was provided by the developer. Version-specific field that will only be set when the requested app version is found.',
        readOnly: true,
      })
      .exactOptional(),
    publisher: z
      .string()
      .meta({ description: 'Output only. The publisher of the item.', readOnly: true })
      .exactOptional(),
    reviewNumber: z
      .string()
      .meta({
        description:
          'Output only. Number of reviews received. Chrome Web Store review information will always be for the latest version of an app.',
        readOnly: true,
      })
      .exactOptional(),
    reviewRating: z
      .float32()
      .meta({
        description:
          'Output only. The rating of the app (on 5 stars). Chrome Web Store review information will always be for the latest version of an app.',
        readOnly: true,
      })
      .exactOptional(),
    revisionId: z
      .string()
      .meta({
        description:
          'Output only. App version. A new revision is committed whenever a new version of the app is published.',
        readOnly: true,
      })
      .exactOptional(),
    serviceError: GoogleRpcStatusSchema.meta({
      description: 'Output only. Information about a partial service error if applicable.',
      readOnly: true,
    }).exactOptional(),
    type: z
      .enum(['APP_ITEM_TYPE_UNSPECIFIED', 'CHROME', 'ANDROID', 'WEB'])
      .meta({ description: 'Output only. App type.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Resource representing app details.' })

export type GoogleChromeManagementV1AppDetails = z.infer<
  typeof GoogleChromeManagementV1AppDetailsSchema
>

export const GoogleChromeManagementV1AudioStatusReportSchema = z
  .object({
    inputDevice: z
      .string()
      .meta({ description: "Output only. Active input device's name.", readOnly: true })
      .exactOptional(),
    inputGain: z
      .int32()
      .meta({ description: "Output only. Active input device's gain in [0, 100].", readOnly: true })
      .exactOptional(),
    inputMute: z
      .boolean()
      .meta({ description: 'Output only. Is active input device mute or not.', readOnly: true })
      .exactOptional(),
    outputDevice: z
      .string()
      .meta({ description: "Output only. Active output device's name.", readOnly: true })
      .exactOptional(),
    outputMute: z
      .boolean()
      .meta({ description: 'Output only. Is active output device mute or not.', readOnly: true })
      .exactOptional(),
    outputVolume: z
      .int32()
      .meta({
        description: "Output only. Active output device's volume in [0, 100].",
        readOnly: true,
      })
      .exactOptional(),
    reportTime: z
      .string()
      .meta({
        description: 'Output only. Timestamp of when the sample was collected on device.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Status data for storage. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDeviceAudioStatus](https://chromeenterprise.google/policies/#ReportDeviceAudioStatus) * Data Collection Frequency: 10 minutes * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
  })

export type GoogleChromeManagementV1AudioStatusReport = z.infer<
  typeof GoogleChromeManagementV1AudioStatusReportSchema
>

export const GoogleTypeDateSchema = z
  .object({
    day: z
      .int32()
      .meta({
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      })
      .exactOptional(),
    month: z
      .int32()
      .meta({
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      })
      .exactOptional(),
    year: z
      .int32()
      .meta({
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  })

export type GoogleTypeDate = z.infer<typeof GoogleTypeDateSchema>

export const GoogleChromeManagementV1BatteryInfoSchema = z
  .object({
    designCapacity: z
      .string()
      .meta({ description: 'Output only. Design capacity (mAmpere-hours).', readOnly: true })
      .exactOptional(),
    designMinVoltage: z
      .int32()
      .meta({ description: 'Output only. Designed minimum output voltage (mV)', readOnly: true })
      .exactOptional(),
    manufactureDate: GoogleTypeDateSchema.meta({
      description: 'Output only. The date the battery was manufactured.',
      readOnly: true,
    }).exactOptional(),
    manufacturer: z
      .string()
      .meta({ description: 'Output only. Battery manufacturer.', readOnly: true })
      .exactOptional(),
    serialNumber: z
      .string()
      .meta({ description: 'Output only. Battery serial number.', readOnly: true })
      .exactOptional(),
    technology: z
      .string()
      .meta({
        description: 'Output only. Technology of the battery. Example: Li-ion',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Information about the battery. * This field provides device information, which is static and will not change over time. * Data for this field is controlled via policy: [ReportDevicePowerStatus](https://chromeenterprise.google/policies/#ReportDevicePowerStatus) * Data Collection Frequency: Only at Upload * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
  })

export type GoogleChromeManagementV1BatteryInfo = z.infer<
  typeof GoogleChromeManagementV1BatteryInfoSchema
>

export const GoogleChromeManagementV1BatterySampleReportSchema = z
  .object({
    chargeRate: z
      .int32()
      .meta({ description: 'Output only. Battery charge percentage.', readOnly: true })
      .exactOptional(),
    current: z
      .string()
      .meta({ description: 'Output only. Battery current (mA).', readOnly: true })
      .exactOptional(),
    dischargeRate: z
      .int32()
      .meta({
        description:
          "Output only. The battery discharge rate measured in mW. Positive if the battery is being discharged, negative if it's being charged.",
        readOnly: true,
      })
      .exactOptional(),
    remainingCapacity: z
      .string()
      .meta({
        description: 'Output only. Battery remaining capacity (mAmpere-hours).',
        readOnly: true,
      })
      .exactOptional(),
    reportTime: z
      .string()
      .meta({
        description: 'Output only. Timestamp of when the sample was collected on device',
        readOnly: true,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description: 'Output only. Battery status read from sysfs. Example: Discharging',
        readOnly: true,
      })
      .exactOptional(),
    temperature: z
      .int32()
      .meta({ description: 'Output only. Temperature in Celsius degrees.', readOnly: true })
      .exactOptional(),
    voltage: z
      .string()
      .meta({ description: 'Output only. Battery voltage (millivolt).', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'Sampling data for battery. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDevicePowerStatus](https://chromeenterprise.google/policies/#ReportDevicePowerStatus) * Data Collection Frequency: Only at Upload * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
  })

export type GoogleChromeManagementV1BatterySampleReport = z.infer<
  typeof GoogleChromeManagementV1BatterySampleReportSchema
>

export const GoogleChromeManagementV1BatteryStatusReportSchema = z
  .object({
    batteryHealth: z
      .enum([
        'BATTERY_HEALTH_UNSPECIFIED',
        'BATTERY_HEALTH_NORMAL',
        'BATTERY_REPLACE_SOON',
        'BATTERY_REPLACE_NOW',
      ])
      .meta({ description: 'Output only. Battery health.', readOnly: true })
      .exactOptional(),
    cycleCount: z
      .int32()
      .meta({ description: 'Output only. Cycle count.', readOnly: true })
      .exactOptional(),
    fullChargeCapacity: z
      .string()
      .meta({ description: 'Output only. Full charge capacity (mAmpere-hours).', readOnly: true })
      .exactOptional(),
    reportTime: z
      .string()
      .meta({
        description: 'Output only. Timestamp of when the sample was collected on device',
        readOnly: true,
      })
      .exactOptional(),
    sample: z
      .array(GoogleChromeManagementV1BatterySampleReportSchema)
      .meta({
        description:
          'Output only. Sampling data for the battery sorted in a decreasing order of report_time.',
        readOnly: true,
      })
      .exactOptional(),
    serialNumber: z
      .string()
      .meta({ description: 'Output only. Battery serial number.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'Status data for battery. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDevicePowerStatus](https://chromeenterprise.google/policies/#ReportDevicePowerStatus) * Data Collection Frequency: Only at Upload * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
  })

export type GoogleChromeManagementV1BatteryStatusReport = z.infer<
  typeof GoogleChromeManagementV1BatteryStatusReportSchema
>

export const GoogleChromeManagementV1BootPerformanceReportSchema = z
  .object({
    bootUpDuration: z.string().meta({ description: 'Total time to boot up.' }).exactOptional(),
    bootUpTime: z
      .string()
      .meta({ description: 'The timestamp when power came on.' })
      .exactOptional(),
    reportTime: z
      .string()
      .meta({ description: 'Timestamp when the report was collected.' })
      .exactOptional(),
    shutdownDuration: z
      .string()
      .meta({ description: 'Total time since shutdown start to power off.' })
      .exactOptional(),
    shutdownReason: z
      .enum([
        'SHUTDOWN_REASON_UNSPECIFIED',
        'USER_REQUEST',
        'SYSTEM_UPDATE',
        'LOW_BATTERY',
        'OTHER',
      ])
      .meta({ description: 'The shutdown reason.' })
      .exactOptional(),
    shutdownTime: z.string().meta({ description: 'The timestamp when shutdown.' }).exactOptional(),
  })
  .meta({
    description:
      'Boot performance report of a device. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDeviceBootMode](https://chromeenterprise.google/policies/#ReportDeviceBootMode) * Data Collection Frequency: On every boot up event * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: Yes * Reported for affiliated users only: N/A',
  })

export type GoogleChromeManagementV1BootPerformanceReport = z.infer<
  typeof GoogleChromeManagementV1BootPerformanceReportSchema
>

export const GoogleChromeManagementV1BrowserVersionSchema = z
  .object({
    channel: z
      .enum(['RELEASE_CHANNEL_UNSPECIFIED', 'CANARY', 'DEV', 'BETA', 'STABLE'])
      .meta({
        description: 'Output only. The release channel of the installed browser.',
        readOnly: true,
      })
      .exactOptional(),
    count: z
      .string()
      .meta({
        description: 'Output only. Count grouped by device_system and major version',
        readOnly: true,
      })
      .exactOptional(),
    deviceOsVersion: z
      .string()
      .meta({
        description: 'Output only. Version of the system-specified operating system.',
        readOnly: true,
      })
      .exactOptional(),
    system: z
      .enum([
        'DEVICE_SYSTEM_UNSPECIFIED',
        'SYSTEM_OTHER',
        'SYSTEM_ANDROID',
        'SYSTEM_IOS',
        'SYSTEM_CROS',
        'SYSTEM_WINDOWS',
        'SYSTEM_MAC',
        'SYSTEM_LINUX',
      ])
      .meta({ description: 'Output only. The device operating system.', readOnly: true })
      .exactOptional(),
    version: z
      .string()
      .meta({
        description: 'Output only. The full version of the installed browser.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Describes a browser version and its install count.' })

export type GoogleChromeManagementV1BrowserVersion = z.infer<
  typeof GoogleChromeManagementV1BrowserVersionSchema
>

export const GoogleChromeManagementV1ChromeAppRequestSchema = z
  .object({
    appDetails: z
      .string()
      .meta({
        description:
          'Output only. Format: app_details=customers/{customer_id}/apps/chrome/{app_id}',
        readOnly: true,
      })
      .exactOptional(),
    appId: z
      .string()
      .meta({
        description:
          'Output only. Unique store identifier for the app. Example: "gmbmikajjgmnabiglmofipeabaddhgne" for the Save to Google Drive Chrome extension.',
        readOnly: true,
      })
      .exactOptional(),
    detailUri: z
      .string()
      .meta({
        description: 'Output only. The uri for the detail page of the item.',
        readOnly: true,
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: "Output only. App's display name.", readOnly: true })
      .exactOptional(),
    iconUri: z
      .string()
      .meta({
        description: 'Output only. A link to an image that can be used as an icon for the product.',
        readOnly: true,
      })
      .exactOptional(),
    latestRequestTime: z
      .string()
      .meta({
        description: 'Output only. The timestamp of the most recently made request for this app.',
        readOnly: true,
      })
      .exactOptional(),
    requestCount: z
      .string()
      .meta({ description: 'Output only. Total count of requests for this app.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Details of an app installation request.' })

export type GoogleChromeManagementV1ChromeAppRequest = z.infer<
  typeof GoogleChromeManagementV1ChromeAppRequestSchema
>

export const GoogleChromeManagementV1CountChromeAppRequestsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'Token to specify the next page in the list.' })
      .exactOptional(),
    requestedApps: z
      .array(GoogleChromeManagementV1ChromeAppRequestSchema)
      .meta({ description: 'Count of requested apps matching request.' })
      .exactOptional(),
    totalSize: z
      .int32()
      .meta({ description: 'Total number of matching app requests.' })
      .exactOptional(),
  })
  .meta({ description: 'Response containing summary of requested app installations.' })

export type GoogleChromeManagementV1CountChromeAppRequestsResponse = z.infer<
  typeof GoogleChromeManagementV1CountChromeAppRequestsResponseSchema
>

export const GoogleChromeManagementV1CountChromeBrowsersNeedingAttentionResponseSchema = z
  .object({
    noRecentActivityCount: z
      .string()
      .meta({ description: 'Number of browsers that haven’t had any recent activity' })
      .exactOptional(),
    pendingBrowserUpdateCount: z
      .string()
      .meta({ description: 'Number of browsers that are pending an OS update' })
      .exactOptional(),
    recentlyEnrolledCount: z
      .string()
      .meta({ description: 'Number of browsers that have been recently enrolled' })
      .exactOptional(),
  })
  .meta({ description: 'Response containing counts for browsers that need attention.' })

export type GoogleChromeManagementV1CountChromeBrowsersNeedingAttentionResponse = z.infer<
  typeof GoogleChromeManagementV1CountChromeBrowsersNeedingAttentionResponseSchema
>

export const GoogleChromeManagementV1DeviceAueCountReportSchema = z
  .object({
    aueMonth: z
      .enum([
        'MONTH_UNSPECIFIED',
        'JANUARY',
        'FEBRUARY',
        'MARCH',
        'APRIL',
        'MAY',
        'JUNE',
        'JULY',
        'AUGUST',
        'SEPTEMBER',
        'OCTOBER',
        'NOVEMBER',
        'DECEMBER',
      ])
      .meta({
        description:
          'Enum value of month corresponding to the auto update expiration date in UTC time zone. If the device is already expired, this field is empty.',
      })
      .exactOptional(),
    aueYear: z
      .string()
      .meta({
        description:
          'Int value of year corresponding to the Auto Update Expiration date in UTC time zone. If the device is already expired, this field is empty.',
      })
      .exactOptional(),
    count: z.string().meta({ description: 'Count of devices of this model.' }).exactOptional(),
    expired: z
      .boolean()
      .meta({ description: 'Boolean value for whether or not the device has already expired.' })
      .exactOptional(),
    model: z.string().meta({ description: 'Public model name of the devices.' }).exactOptional(),
  })
  .meta({
    description:
      'Report for CountChromeDevicesPerAueDateResponse, contains the count of devices of a specific model and auto update expiration range.',
  })

export type GoogleChromeManagementV1DeviceAueCountReport = z.infer<
  typeof GoogleChromeManagementV1DeviceAueCountReportSchema
>

export const GoogleChromeManagementV1CountChromeDevicesReachingAutoExpirationDateResponseSchema = z
  .object({
    deviceAueCountReports: z
      .array(GoogleChromeManagementV1DeviceAueCountReportSchema)
      .meta({
        description:
          'The list of reports sorted by auto update expiration date in ascending order.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Response containing a list of devices expiring in each month of a selected time frame. Counts are grouped by model and Auto Update Expiration date.',
  })

export type GoogleChromeManagementV1CountChromeDevicesReachingAutoExpirationDateResponse = z.infer<
  typeof GoogleChromeManagementV1CountChromeDevicesReachingAutoExpirationDateResponseSchema
>

export const GoogleChromeManagementV1CountChromeDevicesThatNeedAttentionResponseSchema = z
  .object({
    noRecentPolicySyncCount: z
      .string()
      .meta({
        description: 'Number of ChromeOS devices have not synced policies in the past 28 days.',
      })
      .exactOptional(),
    noRecentUserActivityCount: z
      .string()
      .meta({
        description:
          'Number of ChromeOS devices that have not seen any user activity in the past 28 days.',
      })
      .exactOptional(),
    osVersionNotCompliantCount: z
      .string()
      .meta({ description: 'Number of devices whose OS version is not compliant.' })
      .exactOptional(),
    pendingUpdate: z
      .string()
      .meta({ description: 'Number of devices that are pending an OS update.' })
      .exactOptional(),
    unsupportedPolicyCount: z
      .string()
      .meta({
        description:
          'Number of devices that are unable to apply a policy due to an OS version mismatch.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response containing counts for devices that need attention.' })

export type GoogleChromeManagementV1CountChromeDevicesThatNeedAttentionResponse = z.infer<
  typeof GoogleChromeManagementV1CountChromeDevicesThatNeedAttentionResponseSchema
>

export const GoogleChromeManagementV1DeviceHardwareCountReportSchema = z
  .object({
    bucket: z
      .string()
      .meta({ description: 'Public name of the hardware specification.' })
      .exactOptional(),
    count: z
      .string()
      .meta({ description: 'Count of devices with a unique hardware specification.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Report for CountChromeDevicesPerHardwareSpecResponse, contains the count of devices with a unique hardware specification.',
  })

export type GoogleChromeManagementV1DeviceHardwareCountReport = z.infer<
  typeof GoogleChromeManagementV1DeviceHardwareCountReportSchema
>

export const GoogleChromeManagementV1CountChromeHardwareFleetDevicesResponseSchema = z
  .object({
    cpuReports: z
      .array(GoogleChromeManagementV1DeviceHardwareCountReportSchema)
      .meta({
        description:
          'The DeviceHardwareCountReport for device cpu type (for example Intel(R) Core(TM) i7-10610U CPU @ 1.80GHz).',
      })
      .exactOptional(),
    memoryReports: z
      .array(GoogleChromeManagementV1DeviceHardwareCountReportSchema)
      .meta({
        description:
          'The DeviceHardwareCountReport for device memory amount in gigabytes (for example 16).',
      })
      .exactOptional(),
    modelReports: z
      .array(GoogleChromeManagementV1DeviceHardwareCountReportSchema)
      .meta({
        description:
          'The DeviceHardwareCountReport for device model type (for example Acer C7 Chromebook).',
      })
      .exactOptional(),
    storageReports: z
      .array(GoogleChromeManagementV1DeviceHardwareCountReportSchema)
      .meta({
        description:
          'The DeviceHardwareCountReport for device storage amount in gigabytes (for example 128).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Response containing a list of devices with a specific type of hardware specification from the requested hardware type.',
  })

export type GoogleChromeManagementV1CountChromeHardwareFleetDevicesResponse = z.infer<
  typeof GoogleChromeManagementV1CountChromeHardwareFleetDevicesResponseSchema
>

export const GoogleChromeManagementV1CountChromeVersionsResponseSchema = z
  .object({
    browserVersions: z
      .array(GoogleChromeManagementV1BrowserVersionSchema)
      .meta({ description: 'List of all browser versions and their install counts.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Token to specify the next page of the request.' })
      .exactOptional(),
    totalSize: z
      .int32()
      .meta({ description: 'Total number browser versions matching request.' })
      .exactOptional(),
  })
  .meta({ description: 'Response containing requested browser versions details and counts.' })

export type GoogleChromeManagementV1CountChromeVersionsResponse = z.infer<
  typeof GoogleChromeManagementV1CountChromeVersionsResponseSchema
>

export const GoogleChromeManagementV1InstalledAppSchema = z
  .object({
    appId: z
      .string()
      .meta({
        description:
          'Output only. Unique identifier of the app. For Chrome apps and extensions, the 32-character id (e.g. ehoadneljpdggcbbknedodolkkjodefl). For Android apps, the package name (e.g. com.evernote).',
        readOnly: true,
      })
      .exactOptional(),
    appInstallType: z
      .enum([
        'APP_INSTALL_TYPE_UNSPECIFIED',
        'MULTIPLE',
        'NORMAL',
        'ADMIN',
        'DEVELOPMENT',
        'SIDELOAD',
        'OTHER',
      ])
      .meta({ description: 'Output only. How the app was installed.', readOnly: true })
      .exactOptional(),
    appSource: z
      .enum(['APP_SOURCE_UNSPECIFIED', 'CHROME_WEBSTORE', 'PLAY_STORE'])
      .meta({ description: 'Output only. Source of the installed app.', readOnly: true })
      .exactOptional(),
    appType: z
      .enum(['APP_TYPE_UNSPECIFIED', 'EXTENSION', 'APP', 'THEME', 'HOSTED_APP', 'ANDROID_APP'])
      .meta({ description: 'Output only. Type of the app.', readOnly: true })
      .exactOptional(),
    browserDeviceCount: z
      .string()
      .meta({
        description: 'Output only. Count of browser devices with this app installed.',
        readOnly: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Output only. Description of the installed app.', readOnly: true })
      .exactOptional(),
    disabled: z
      .boolean()
      .meta({ description: 'Output only. Whether the app is disabled.', readOnly: true })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Output only. Name of the installed app.', readOnly: true })
      .exactOptional(),
    homepageUri: z
      .string()
      .meta({ description: 'Output only. Homepage uri of the installed app.', readOnly: true })
      .exactOptional(),
    osUserCount: z
      .string()
      .meta({
        description: 'Output only. Count of ChromeOS users with this app installed.',
        readOnly: true,
      })
      .exactOptional(),
    permissions: z
      .array(z.string())
      .meta({ description: 'Output only. Permissions of the installed app.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Describes an installed app.' })

export type GoogleChromeManagementV1InstalledApp = z.infer<
  typeof GoogleChromeManagementV1InstalledAppSchema
>

export const GoogleChromeManagementV1CountInstalledAppsResponseSchema = z
  .object({
    installedApps: z
      .array(GoogleChromeManagementV1InstalledAppSchema)
      .meta({ description: 'List of installed apps matching request.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Token to specify the next page of the request.' })
      .exactOptional(),
    totalSize: z
      .int32()
      .meta({ description: 'Total number of installed apps matching request.' })
      .exactOptional(),
  })
  .meta({ description: 'Response containing details of queried installed apps.' })

export type GoogleChromeManagementV1CountInstalledAppsResponse = z.infer<
  typeof GoogleChromeManagementV1CountInstalledAppsResponseSchema
>

export const GoogleChromeManagementV1CpuInfoSchema = z
  .object({
    architecture: z
      .enum(['ARCHITECTURE_UNSPECIFIED', 'X64'])
      .meta({
        description:
          'Output only. Architecture type for the CPU. * This field provides device information, which is static and will not change over time. * Data for this field is controlled via policy: [ReportDeviceCpuInfo](https://chromeenterprise.google/policies/#ReportDeviceCpuInfo) * Data Collection Frequency: Only at Upload * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
        readOnly: true,
      })
      .exactOptional(),
    keylockerConfigured: z
      .boolean()
      .meta({
        description:
          'Output only. Whether keylocker is configured.`TRUE` = Enabled; `FALSE` = disabled. Only reported if keylockerSupported = `TRUE`.',
        readOnly: true,
      })
      .exactOptional(),
    keylockerSupported: z
      .boolean()
      .meta({ description: 'Output only. Whether keylocker is supported.', readOnly: true })
      .exactOptional(),
    maxClockSpeed: z
      .int32()
      .meta({ description: 'Output only. The max CPU clock speed in kHz.', readOnly: true })
      .exactOptional(),
    model: z
      .string()
      .meta({
        description:
          'Output only. The CPU model name. Example: Intel(R) Core(TM) i5-8250U CPU @ 1.60GHz',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'CPU specifications for the device * This field provides device information, which is static and will not change over time. * Data for this field is controlled via policy: [ReportDeviceCpuInfo](https://chromeenterprise.google/policies/#ReportDeviceCpuInfo) * Data Collection Frequency: Only at Upload * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
  })

export type GoogleChromeManagementV1CpuInfo = z.infer<typeof GoogleChromeManagementV1CpuInfoSchema>

export const GoogleChromeManagementV1CpuTemperatureInfoSchema = z
  .object({
    label: z
      .string()
      .meta({ description: 'Output only. CPU label. Example: Core 0', readOnly: true })
      .exactOptional(),
    temperatureCelsius: z
      .int32()
      .meta({ description: 'Output only. CPU temperature in Celsius.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'CPU temperature of a device. Sampled per CPU core in Celsius. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDeviceCpuInfo](https://chromeenterprise.google/policies/#ReportDeviceCpuInfo) * Data Collection Frequency: Every 10 minutes * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
  })

export type GoogleChromeManagementV1CpuTemperatureInfo = z.infer<
  typeof GoogleChromeManagementV1CpuTemperatureInfoSchema
>

export const GoogleChromeManagementV1CpuStatusReportSchema = z
  .object({
    cpuTemperatureInfo: z
      .array(GoogleChromeManagementV1CpuTemperatureInfoSchema)
      .meta({
        description: 'Output only. CPU temperature sample info per CPU core in Celsius',
        readOnly: true,
      })
      .exactOptional(),
    cpuUtilizationPct: z
      .int32()
      .meta({
        description: 'Output only. Sample of CPU utilization (0-100 percent).',
        readOnly: true,
      })
      .exactOptional(),
    reportTime: z
      .string()
      .meta({
        description:
          'Output only. The timestamp in milliseconds representing time at which this report was sampled.',
        readOnly: true,
      })
      .exactOptional(),
    sampleFrequency: z
      .string()
      .meta({ description: 'Output only. Frequency the report is sampled.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about the status of the CPU. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDeviceCpuInfo](https://chromeenterprise.google/policies/#ReportDeviceCpuInfo) * Data Collection Frequency: Every 10 minutes * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
  })

export type GoogleChromeManagementV1CpuStatusReport = z.infer<
  typeof GoogleChromeManagementV1CpuStatusReportSchema
>

export const GoogleChromeManagementV1DeviceSchema = z
  .object({
    deviceId: z
      .string()
      .meta({
        description:
          'Output only. The ID of the device that reported this Chrome browser information.',
        readOnly: true,
      })
      .exactOptional(),
    machine: z
      .string()
      .meta({
        description: 'Output only. The name of the machine within its local network.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Describes a device reporting Chrome browser information.' })

export type GoogleChromeManagementV1Device = z.infer<typeof GoogleChromeManagementV1DeviceSchema>

export const GoogleChromeManagementV1DiskInfoSchema = z
  .object({
    bytesReadThisSession: z
      .string()
      .meta({ description: 'Output only. Number of bytes read since last boot.', readOnly: true })
      .exactOptional(),
    bytesWrittenThisSession: z
      .string()
      .meta({
        description: 'Output only. Number of bytes written since last boot.',
        readOnly: true,
      })
      .exactOptional(),
    discardTimeThisSession: z
      .string()
      .meta({
        description:
          'Output only. Time spent discarding since last boot. Discarding is writing to clear blocks which are no longer in use. Supported on kernels 4.18+.',
        readOnly: true,
      })
      .exactOptional(),
    health: z
      .string()
      .meta({ description: 'Output only. Disk health.', readOnly: true })
      .exactOptional(),
    ioTimeThisSession: z
      .string()
      .meta({
        description:
          'Output only. Counts the time the disk and queue were busy, so unlike the fields above, parallel requests are not counted multiple times.',
        readOnly: true,
      })
      .exactOptional(),
    manufacturer: z
      .string()
      .meta({ description: 'Output only. Disk manufacturer.', readOnly: true })
      .exactOptional(),
    model: z
      .string()
      .meta({ description: 'Output only. Disk model.', readOnly: true })
      .exactOptional(),
    readTimeThisSession: z
      .string()
      .meta({
        description: 'Output only. Time spent reading from disk since last boot.',
        readOnly: true,
      })
      .exactOptional(),
    serialNumber: z
      .string()
      .meta({ description: 'Output only. Disk serial number.', readOnly: true })
      .exactOptional(),
    sizeBytes: z
      .string()
      .meta({ description: 'Output only. Disk size.', readOnly: true })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'Output only. Disk type: eMMC / NVMe / ATA / SCSI.', readOnly: true })
      .exactOptional(),
    volumeIds: z
      .array(z.string())
      .meta({ description: 'Output only. Disk volumes.', readOnly: true })
      .exactOptional(),
    writeTimeThisSession: z
      .string()
      .meta({
        description: 'Output only. Time spent writing to disk since last boot.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Status of the single storage device.' })

export type GoogleChromeManagementV1DiskInfo = z.infer<
  typeof GoogleChromeManagementV1DiskInfoSchema
>

export const GoogleChromeManagementV1DisplayDeviceSchema = z
  .object({
    displayHeightMm: z
      .int32()
      .meta({ description: 'Output only. Display height in millimeters.', readOnly: true })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Output only. Display device name.', readOnly: true })
      .exactOptional(),
    displayWidthMm: z
      .int32()
      .meta({ description: 'Output only. Display width in millimeters.', readOnly: true })
      .exactOptional(),
    internal: z
      .boolean()
      .meta({ description: 'Output only. Is display internal or not.', readOnly: true })
      .exactOptional(),
    manufactureYear: z
      .int32()
      .meta({ description: 'Output only. Year of manufacture.', readOnly: true })
      .exactOptional(),
    manufacturerId: z
      .string()
      .meta({ description: 'Output only. Three letter manufacturer ID.', readOnly: true })
      .exactOptional(),
    modelId: z
      .int32()
      .meta({ description: 'Output only. Manufacturer product code.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Information of a display device.' })

export type GoogleChromeManagementV1DisplayDevice = z.infer<
  typeof GoogleChromeManagementV1DisplayDeviceSchema
>

export const GoogleChromeManagementV1DisplayInfoSchema = z
  .object({
    deviceId: z
      .string()
      .meta({ description: 'Output only. Represents the graphics card device id.', readOnly: true })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'Output only. Display device name.', readOnly: true })
      .exactOptional(),
    isInternal: z
      .boolean()
      .meta({
        description: 'Output only. Indicates if display is internal or not.',
        readOnly: true,
      })
      .exactOptional(),
    refreshRate: z
      .int32()
      .meta({ description: 'Output only. Refresh rate in Hz.', readOnly: true })
      .exactOptional(),
    resolutionHeight: z
      .int32()
      .meta({ description: 'Output only. Resolution height in pixels.', readOnly: true })
      .exactOptional(),
    resolutionWidth: z
      .int32()
      .meta({ description: 'Output only. Resolution width in pixels.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Information for a display.' })

export type GoogleChromeManagementV1DisplayInfo = z.infer<
  typeof GoogleChromeManagementV1DisplayInfoSchema
>

export const GoogleChromeManagementV1FindInstalledAppDevicesResponseSchema = z
  .object({
    devices: z
      .array(GoogleChromeManagementV1DeviceSchema)
      .meta({
        description:
          'A list of devices which have the app installed. Sorted in ascending alphabetical order on the Device.machine field.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Token to specify the next page of the request.' })
      .exactOptional(),
    totalSize: z
      .int32()
      .meta({ description: 'Total number of devices matching request.' })
      .exactOptional(),
  })
  .meta({ description: 'Response containing a list of devices with queried app installed.' })

export type GoogleChromeManagementV1FindInstalledAppDevicesResponse = z.infer<
  typeof GoogleChromeManagementV1FindInstalledAppDevicesResponseSchema
>

export const GoogleChromeManagementV1GraphicsAdapterInfoSchema = z
  .object({
    adapter: z
      .string()
      .meta({
        description:
          'Output only. Adapter name. Example: Mesa DRI Intel(R) UHD Graphics 620 (Kabylake GT2).',
        readOnly: true,
      })
      .exactOptional(),
    deviceId: z
      .string()
      .meta({ description: 'Output only. Represents the graphics card device id.', readOnly: true })
      .exactOptional(),
    driverVersion: z
      .string()
      .meta({ description: 'Output only. Version of the GPU driver.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Information of a graphics adapter (GPU).' })

export type GoogleChromeManagementV1GraphicsAdapterInfo = z.infer<
  typeof GoogleChromeManagementV1GraphicsAdapterInfoSchema
>

export const GoogleChromeManagementV1TouchScreenDeviceSchema = z
  .object({
    displayName: z
      .string()
      .meta({ description: 'Output only. Touch screen device display name.', readOnly: true })
      .exactOptional(),
    stylusCapable: z
      .boolean()
      .meta({
        description: 'Output only. Touch screen device is stylus capable or not.',
        readOnly: true,
      })
      .exactOptional(),
    touchPointCount: z
      .int32()
      .meta({
        description: 'Output only. Number of touch points supported on the device.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Information of an internal touch screen device.' })

export type GoogleChromeManagementV1TouchScreenDevice = z.infer<
  typeof GoogleChromeManagementV1TouchScreenDeviceSchema
>

export const GoogleChromeManagementV1TouchScreenInfoSchema = z
  .object({
    devices: z
      .array(GoogleChromeManagementV1TouchScreenDeviceSchema)
      .meta({
        description: 'Output only. List of the internal touch screen devices.',
        readOnly: true,
      })
      .exactOptional(),
    touchpadLibrary: z
      .string()
      .meta({
        description: 'Output only. Touchpad library name used by the input stack.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Information on the device touch screen.' })

export type GoogleChromeManagementV1TouchScreenInfo = z.infer<
  typeof GoogleChromeManagementV1TouchScreenInfoSchema
>

export const GoogleChromeManagementV1GraphicsInfoSchema = z
  .object({
    adapterInfo: GoogleChromeManagementV1GraphicsAdapterInfoSchema.meta({
      description: 'Output only. Information about the graphics adapter (GPU).',
      readOnly: true,
    }).exactOptional(),
    displayDevices: z
      .array(GoogleChromeManagementV1DisplayDeviceSchema)
      .meta({
        description: 'Output only. Information about the display(s) of the device.',
        readOnly: true,
      })
      .exactOptional(),
    eprivacySupported: z
      .boolean()
      .meta({ description: 'Output only. Is ePrivacy screen supported or not.', readOnly: true })
      .exactOptional(),
    touchScreenInfo: GoogleChromeManagementV1TouchScreenInfoSchema.meta({
      description: 'Output only. Information about the internal touch screen(s) of the device.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({
    description:
      'Information of the graphics subsystem. * This field provides device information, which is static and will not change over time. * Data for this field is controlled via policy: [ReportDeviceGraphicsStatus](https://chromeenterprise.google/policies/#ReportDeviceGraphicsStatus) * Data Collection Frequency: Only at Upload * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
  })

export type GoogleChromeManagementV1GraphicsInfo = z.infer<
  typeof GoogleChromeManagementV1GraphicsInfoSchema
>

export const GoogleChromeManagementV1GraphicsStatusReportSchema = z
  .object({
    displays: z
      .array(GoogleChromeManagementV1DisplayInfoSchema)
      .meta({
        description: 'Output only. Information about the displays for the device.',
        readOnly: true,
      })
      .exactOptional(),
    reportTime: z
      .string()
      .meta({
        description: 'Output only. Time at which the graphics data was reported.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Information of the graphics subsystem. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDeviceGraphicsInfo](https://chromeenterprise.google/policies/#ReportDeviceGraphicsInfo) * Data Collection Frequency: 3 hours. * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
  })

export type GoogleChromeManagementV1GraphicsStatusReport = z.infer<
  typeof GoogleChromeManagementV1GraphicsStatusReportSchema
>

export const GoogleChromeManagementV1HttpsLatencyRoutineDataSchema = z
  .object({
    latency: z
      .string()
      .meta({
        description:
          'Output only. HTTPS latency if routine succeeded or failed because of HIGH_LATENCY or VERY_HIGH_LATENCY.',
        readOnly: true,
      })
      .exactOptional(),
    problem: z
      .enum([
        'HTTPS_LATENCY_PROBLEM_UNSPECIFIED',
        'FAILED_DNS_RESOLUTIONS',
        'FAILED_HTTPS_REQUESTS',
        'HIGH_LATENCY',
        'VERY_HIGH_LATENCY',
      ])
      .meta({
        description: 'Output only. HTTPS latency routine problem if a problem occurred.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Data that describes the result of the HTTPS latency diagnostics routine, with the HTTPS requests issued to Google websites.',
  })

export type GoogleChromeManagementV1HttpsLatencyRoutineData = z.infer<
  typeof GoogleChromeManagementV1HttpsLatencyRoutineDataSchema
>

export const GoogleChromeManagementV1TotalMemoryEncryptionInfoSchema = z
  .object({
    encryptionAlgorithm: z
      .enum([
        'MEMORY_ENCRYPTION_ALGORITHM_UNSPECIFIED',
        'MEMORY_ENCRYPTION_ALGORITHM_UNKNOWN',
        'MEMORY_ENCRYPTION_ALGORITHM_AES_XTS_128',
        'MEMORY_ENCRYPTION_ALGORITHM_AES_XTS_256',
      ])
      .meta({ description: 'Memory encryption algorithm.' })
      .exactOptional(),
    encryptionState: z
      .enum([
        'MEMORY_ENCRYPTION_STATE_UNSPECIFIED',
        'MEMORY_ENCRYPTION_STATE_UNKNOWN',
        'MEMORY_ENCRYPTION_STATE_DISABLED',
        'MEMORY_ENCRYPTION_STATE_TME',
        'MEMORY_ENCRYPTION_STATE_MKTME',
      ])
      .meta({ description: 'The state of memory encryption on the device.' })
      .exactOptional(),
    keyLength: z
      .string()
      .meta({ description: 'The length of the encryption keys.' })
      .exactOptional(),
    maxKeys: z
      .string()
      .meta({ description: 'The maximum number of keys that can be used for encryption.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Memory encryption information of a device. * This field provides device information, which is static and will not change over time. * Data for this field is controlled via policy: [ReportDeviceMemoryInfo](https://chromeenterprise.google/policies/#ReportDeviceMemoryInfo) * Data Collection Frequency: At device startup * Default Data Reporting Frequency: At device startup - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: Yes * Reported for affiliated users only: N/A',
  })

export type GoogleChromeManagementV1TotalMemoryEncryptionInfo = z.infer<
  typeof GoogleChromeManagementV1TotalMemoryEncryptionInfoSchema
>

export const GoogleChromeManagementV1MemoryInfoSchema = z
  .object({
    availableRamBytes: z
      .string()
      .meta({ description: 'Output only. Amount of available RAM in bytes.', readOnly: true })
      .exactOptional(),
    totalMemoryEncryption: GoogleChromeManagementV1TotalMemoryEncryptionInfoSchema.meta({
      description: 'Output only. Total memory encryption info for the device.',
      readOnly: true,
    }).exactOptional(),
    totalRamBytes: z
      .string()
      .meta({ description: 'Output only. Total RAM in bytes.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'Memory information of a device. * This field has both telemetry and device information: - `totalRamBytes` - Device information - `availableRamBytes` - Telemetry information - `totalMemoryEncryption` - Device information * Data for this field is controlled via policy: [ReportDeviceMemoryInfo](https://chromeenterprise.google/policies/#ReportDeviceMemoryInfo) * Data Collection Frequency: - `totalRamBytes` - Only at upload - `availableRamBytes` - Every 10 minutes - `totalMemoryEncryption` - at device startup * Default Data Reporting Frequency: - `totalRamBytes` - 3 hours - `availableRamBytes` - 3 hours - `totalMemoryEncryption` - at device startup - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: only for `totalMemoryEncryption` * Reported for affiliated users only: N/A',
  })

export type GoogleChromeManagementV1MemoryInfo = z.infer<
  typeof GoogleChromeManagementV1MemoryInfoSchema
>

export const GoogleChromeManagementV1MemoryStatusReportSchema = z
  .object({
    pageFaults: z
      .int32()
      .meta({
        description: 'Output only. Number of page faults during this collection',
        readOnly: true,
      })
      .exactOptional(),
    reportTime: z
      .string()
      .meta({
        description:
          'Output only. The timestamp in milliseconds representing time at which this report was sampled.',
        readOnly: true,
      })
      .exactOptional(),
    sampleFrequency: z
      .string()
      .meta({ description: 'Output only. Frequency the report is sampled.', readOnly: true })
      .exactOptional(),
    systemRamFreeBytes: z
      .string()
      .meta({
        description:
          'Output only. Amount of free RAM in bytes (unreliable due to Garbage Collection).',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Contains samples of memory status reports. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDeviceMemoryInfo](https://chromeenterprise.google/policies/#ReportDeviceMemoryInfo) * Data Collection Frequency: Only at upload, SystemRamFreeByes is collected every 10 minutes * Default Data Reporting Frequency: Every 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
  })

export type GoogleChromeManagementV1MemoryStatusReport = z.infer<
  typeof GoogleChromeManagementV1MemoryStatusReportSchema
>

export const GoogleChromeManagementV1NetworkDiagnosticsReportSchema = z
  .object({
    httpsLatencyData: GoogleChromeManagementV1HttpsLatencyRoutineDataSchema.meta({
      description: 'Output only. HTTPS latency test data.',
      readOnly: true,
    }).exactOptional(),
    reportTime: z
      .string()
      .meta({
        description: 'Output only. Timestamp of when the diagnostics were collected.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Network testing results to determine the health of the device's network connection, for example whether the HTTPS latency is high or normal.",
  })

export type GoogleChromeManagementV1NetworkDiagnosticsReport = z.infer<
  typeof GoogleChromeManagementV1NetworkDiagnosticsReportSchema
>

export const GoogleChromeManagementV1NetworkDeviceSchema = z
  .object({
    iccid: z
      .string()
      .meta({
        description:
          "Output only. The integrated circuit card ID associated with the device's sim card.",
        readOnly: true,
      })
      .exactOptional(),
    imei: z
      .string()
      .meta({
        description: 'Output only. IMEI (if applicable) of the corresponding network device.',
        readOnly: true,
      })
      .exactOptional(),
    macAddress: z
      .string()
      .meta({
        description:
          'Output only. MAC address (if applicable) of the corresponding network device.',
        readOnly: true,
      })
      .exactOptional(),
    mdn: z
      .string()
      .meta({
        description:
          "Output only. The mobile directory number associated with the device's sim card.",
        readOnly: true,
      })
      .exactOptional(),
    meid: z
      .string()
      .meta({
        description: 'Output only. MEID (if applicable) of the corresponding network device.',
        readOnly: true,
      })
      .exactOptional(),
    type: z
      .enum([
        'NETWORK_DEVICE_TYPE_UNSPECIFIED',
        'CELLULAR_DEVICE',
        'ETHERNET_DEVICE',
        'WIFI_DEVICE',
      ])
      .meta({ description: 'Output only. Network device type.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'Details about the network device. * This field provides device information, which is static and will not change over time. * Data for this field is controlled via policy: [ReportNetworkDeviceConfiguration](https://chromeenterprise.google/policies/#ReportNetworkDeviceConfiguration) * Data Collection Frequency: At device startup * Default Data Reporting Frequency: At device startup - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: Yes * Reported for affiliated users only: N/A',
  })

export type GoogleChromeManagementV1NetworkDevice = z.infer<
  typeof GoogleChromeManagementV1NetworkDeviceSchema
>

export const GoogleChromeManagementV1NetworkInfoSchema = z
  .object({
    networkDevices: z
      .array(GoogleChromeManagementV1NetworkDeviceSchema)
      .meta({ description: 'Output only. List of network devices.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'Network device information. * This field provides device information, which is static and will not change over time. * Data for this field is controlled via policy: [ReportNetworkDeviceConfiguration](https://chromeenterprise.google/policies/#ReportNetworkDeviceConfiguration) * Data Collection Frequency: At device startup * Default Data Reporting Frequency: At device startup - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: Yes * Reported for affiliated users only: N/A',
  })

export type GoogleChromeManagementV1NetworkInfo = z.infer<
  typeof GoogleChromeManagementV1NetworkInfoSchema
>

export const GoogleChromeManagementV1NetworkStatusReportSchema = z
  .object({
    connectionState: z
      .enum([
        'NETWORK_CONNECTION_STATE_UNSPECIFIED',
        'ONLINE',
        'CONNECTED',
        'PORTAL',
        'CONNECTING',
        'NOT_CONNECTED',
      ])
      .meta({
        description: 'Output only. Current connection state of the network.',
        readOnly: true,
      })
      .exactOptional(),
    connectionType: z
      .enum(['NETWORK_TYPE_UNSPECIFIED', 'CELLULAR', 'ETHERNET', 'TETHER', 'VPN', 'WIFI'])
      .meta({ description: 'Output only. Network connection type.', readOnly: true })
      .exactOptional(),
    encryptionOn: z
      .boolean()
      .meta({
        description: 'Output only. Whether the wifi encryption key is turned off.',
        readOnly: true,
      })
      .exactOptional(),
    gatewayIpAddress: z
      .string()
      .meta({ description: 'Output only. Gateway IP address.', readOnly: true })
      .exactOptional(),
    guid: z
      .string()
      .meta({ description: 'Output only. Network connection guid.', readOnly: true })
      .exactOptional(),
    lanIpAddress: z
      .string()
      .meta({ description: 'Output only. LAN IP address.', readOnly: true })
      .exactOptional(),
    receivingBitRateMbps: z
      .string()
      .meta({
        description: 'Output only. Receiving bit rate measured in Megabits per second.',
        readOnly: true,
      })
      .exactOptional(),
    reportTime: z
      .string()
      .meta({
        description: 'Output only. Time at which the network state was reported.',
        readOnly: true,
      })
      .exactOptional(),
    sampleFrequency: z
      .string()
      .meta({ description: 'Output only. Frequency the report is sampled.', readOnly: true })
      .exactOptional(),
    signalStrengthDbm: z
      .int32()
      .meta({
        description: 'Output only. Signal strength for wireless networks measured in decibels.',
        readOnly: true,
      })
      .exactOptional(),
    transmissionBitRateMbps: z
      .string()
      .meta({
        description: 'Output only. Transmission bit rate measured in Megabits per second.',
        readOnly: true,
      })
      .exactOptional(),
    transmissionPowerDbm: z
      .int32()
      .meta({
        description: 'Output only. Transmission power measured in decibels.',
        readOnly: true,
      })
      .exactOptional(),
    wifiLinkQuality: z
      .string()
      .meta({
        description:
          'Output only. Wifi link quality. Value ranges from [0, 70]. 0 indicates no signal and 70 indicates a strong signal.',
        readOnly: true,
      })
      .exactOptional(),
    wifiPowerManagementEnabled: z
      .boolean()
      .meta({ description: 'Output only. Wifi power management enabled', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'State of visible/configured networks. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportNetworkStatus](https://chromeenterprise.google/policies/#ReportNetworkStatus) * Data Collection Frequency: 60 minutes * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: Yes * Reported for affiliated users only: Yes',
  })

export type GoogleChromeManagementV1NetworkStatusReport = z.infer<
  typeof GoogleChromeManagementV1NetworkStatusReportSchema
>

export const GoogleChromeManagementV1OsUpdateStatusSchema = z
  .object({
    lastRebootTime: z
      .string()
      .meta({ description: 'Output only. Timestamp of the last reboot.', readOnly: true })
      .exactOptional(),
    lastUpdateCheckTime: z
      .string()
      .meta({ description: 'Output only. Timestamp of the last update check.', readOnly: true })
      .exactOptional(),
    lastUpdateTime: z
      .string()
      .meta({
        description: 'Output only. Timestamp of the last successful update.',
        readOnly: true,
      })
      .exactOptional(),
    newPlatformVersion: z
      .string()
      .meta({
        description:
          'Output only. New platform version of the os image being downloaded and applied. It is only set when update status is OS_IMAGE_DOWNLOAD_IN_PROGRESS or OS_UPDATE_NEED_REBOOT. Note this could be a dummy "0.0.0.0" for OS_UPDATE_NEED_REBOOT status for some edge cases, e.g. update engine is restarted without a reboot.',
        readOnly: true,
      })
      .exactOptional(),
    newRequestedPlatformVersion: z
      .string()
      .meta({
        description:
          'Output only. New requested platform version from the pending updated kiosk app.',
        readOnly: true,
      })
      .exactOptional(),
    updateState: z
      .enum([
        'UPDATE_STATE_UNSPECIFIED',
        'OS_IMAGE_DOWNLOAD_NOT_STARTED',
        'OS_IMAGE_DOWNLOAD_IN_PROGRESS',
        'OS_UPDATE_NEED_REBOOT',
      ])
      .meta({ description: 'Output only. Current state of the os update.', readOnly: true })
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information regarding the current OS update status. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDeviceOsUpdateStatus](https://chromeenterprise.google/policies/#ReportDeviceOsUpdateStatus) * Data Collection Frequency: Only at Upload * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
  })

export type GoogleChromeManagementV1OsUpdateStatus = z.infer<
  typeof GoogleChromeManagementV1OsUpdateStatusSchema
>

export const GoogleChromeManagementV1UsbPeripheralReportSchema = z
  .object({
    categories: z
      .array(z.string())
      .meta({
        description:
          'Output only. Categories the device belongs to https://www.usb.org/defined-class-codes',
        readOnly: true,
      })
      .exactOptional(),
    classId: z
      .int32()
      .meta({
        description: 'Output only. Class ID https://www.usb.org/defined-class-codes',
        readOnly: true,
      })
      .exactOptional(),
    firmwareVersion: z
      .string()
      .meta({ description: 'Output only. Firmware version', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Output only. Device name, model name, or product name',
        readOnly: true,
      })
      .exactOptional(),
    pid: z.int32().meta({ description: 'Output only. Product ID', readOnly: true }).exactOptional(),
    subclassId: z
      .int32()
      .meta({
        description: 'Output only. Subclass ID https://www.usb.org/defined-class-codes',
        readOnly: true,
      })
      .exactOptional(),
    vendor: z
      .string()
      .meta({ description: 'Output only. Vendor name', readOnly: true })
      .exactOptional(),
    vid: z.int32().meta({ description: 'Output only. Vendor ID', readOnly: true }).exactOptional(),
  })
  .meta({ description: 'USB connected peripheral report.' })

export type GoogleChromeManagementV1UsbPeripheralReport = z.infer<
  typeof GoogleChromeManagementV1UsbPeripheralReportSchema
>

export const GoogleChromeManagementV1PeripheralsReportSchema = z
  .object({
    reportTime: z
      .string()
      .meta({
        description: 'Output only. Timestamp of when the report was collected.',
        readOnly: true,
      })
      .exactOptional(),
    usbPeripheralReport: z
      .array(GoogleChromeManagementV1UsbPeripheralReportSchema)
      .meta({ description: 'Reports of all usb connected devices.' })
      .exactOptional(),
  })
  .meta({ description: 'Peripherals report.' })

export type GoogleChromeManagementV1PeripheralsReport = z.infer<
  typeof GoogleChromeManagementV1PeripheralsReportSchema
>

export const GoogleChromeManagementV1StorageInfoDiskVolumeSchema = z
  .object({
    storageFreeBytes: z
      .string()
      .meta({ description: 'Free storage space in bytes.' })
      .exactOptional(),
    storageTotalBytes: z
      .string()
      .meta({ description: 'Total storage space in bytes.' })
      .exactOptional(),
    volumeId: z.string().meta({ description: 'Disk volume id.' }).exactOptional(),
  })
  .meta({ description: 'Information for disk volumes' })

export type GoogleChromeManagementV1StorageInfoDiskVolume = z.infer<
  typeof GoogleChromeManagementV1StorageInfoDiskVolumeSchema
>

export const GoogleChromeManagementV1StorageInfoSchema = z
  .object({
    availableDiskBytes: z
      .string()
      .meta({ description: 'The available space for user data storage in the device in bytes.' })
      .exactOptional(),
    totalDiskBytes: z
      .string()
      .meta({ description: 'The total space for user data storage in the device in bytes.' })
      .exactOptional(),
    volume: z
      .array(GoogleChromeManagementV1StorageInfoDiskVolumeSchema)
      .meta({ description: 'Information for disk volumes' })
      .exactOptional(),
  })
  .meta({
    description:
      'Status data for storage. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDeviceStorageStatus](https://chromeenterprise.google/policies/#ReportDeviceStorageStatus) * Data Collection Frequency: Only at Upload * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
  })

export type GoogleChromeManagementV1StorageInfo = z.infer<
  typeof GoogleChromeManagementV1StorageInfoSchema
>

export const GoogleChromeManagementV1StorageStatusReportSchema = z
  .object({
    disk: z
      .array(GoogleChromeManagementV1DiskInfoSchema)
      .meta({ description: 'Output only. Reports on disk.', readOnly: true })
      .exactOptional(),
    reportTime: z
      .string()
      .meta({
        description: 'Output only. Timestamp of when the sample was collected on device',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Status data for storage. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDeviceStorageStatus](https://chromeenterprise.google/policies/#ReportDeviceStorageStatus) * Data Collection Frequency: Only at Upload * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
  })

export type GoogleChromeManagementV1StorageStatusReport = z.infer<
  typeof GoogleChromeManagementV1StorageStatusReportSchema
>

export const GoogleChromeManagementV1ThunderboltInfoSchema = z
  .object({
    securityLevel: z
      .enum([
        'THUNDERBOLT_SECURITY_LEVEL_UNSPECIFIED',
        'THUNDERBOLT_SECURITY_NONE_LEVEL',
        'THUNDERBOLT_SECURITY_USER_LEVEL',
        'THUNDERBOLT_SECURITY_SECURE_LEVEL',
        'THUNDERBOLT_SECURITY_DP_ONLY_LEVEL',
        'THUNDERBOLT_SECURITY_USB_ONLY_LEVEL',
        'THUNDERBOLT_SECURITY_NO_PCIE_LEVEL',
      ])
      .meta({ description: 'Security level of the Thunderbolt bus.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Thunderbolt bus info. * This field provides device information, which is static and will not change over time. * Data for this field is controlled via policy: [ReportDeviceSecurityStatus](https://chromeenterprise.google/policies/#ReportDeviceSecurityStatus) * Data Collection Frequency: At device startup * Default Data Reporting Frequency: At device startup - Policy Controlled: No * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: Yes * Reported for affiliated users only: N/A',
  })

export type GoogleChromeManagementV1ThunderboltInfo = z.infer<
  typeof GoogleChromeManagementV1ThunderboltInfoSchema
>

export const GoogleChromeManagementV1TelemetryDeviceSchema = z
  .object({
    audioStatusReport: z
      .array(GoogleChromeManagementV1AudioStatusReportSchema)
      .meta({
        description:
          'Output only. Audio reports collected periodically sorted in a decreasing order of report_time.',
        readOnly: true,
      })
      .exactOptional(),
    batteryInfo: z
      .array(GoogleChromeManagementV1BatteryInfoSchema)
      .meta({
        description: 'Output only. Information on battery specs for the device.',
        readOnly: true,
      })
      .exactOptional(),
    batteryStatusReport: z
      .array(GoogleChromeManagementV1BatteryStatusReportSchema)
      .meta({ description: 'Output only. Battery reports collected periodically.', readOnly: true })
      .exactOptional(),
    bootPerformanceReport: z
      .array(GoogleChromeManagementV1BootPerformanceReportSchema)
      .meta({ description: 'Output only. Boot performance reports of the device.', readOnly: true })
      .exactOptional(),
    cpuInfo: z
      .array(GoogleChromeManagementV1CpuInfoSchema)
      .meta({
        description: 'Output only. Information regarding CPU specs for the device.',
        readOnly: true,
      })
      .exactOptional(),
    cpuStatusReport: z
      .array(GoogleChromeManagementV1CpuStatusReportSchema)
      .meta({
        description:
          'Output only. CPU status reports collected periodically sorted in a decreasing order of report_time.',
        readOnly: true,
      })
      .exactOptional(),
    customer: z
      .string()
      .meta({
        description: 'Output only. Google Workspace Customer whose enterprise enrolled the device.',
        readOnly: true,
      })
      .exactOptional(),
    deviceId: z
      .string()
      .meta({
        description:
          "Output only. The unique Directory API ID of the device. This value is the same as the Admin Console's Directory API ID in the ChromeOS Devices tab",
        readOnly: true,
      })
      .exactOptional(),
    graphicsInfo: GoogleChromeManagementV1GraphicsInfoSchema.meta({
      description:
        'Output only. Contains information regarding Graphic peripherals for the device.',
      readOnly: true,
    }).exactOptional(),
    graphicsStatusReport: z
      .array(GoogleChromeManagementV1GraphicsStatusReportSchema)
      .meta({
        description: 'Output only. Graphics reports collected periodically.',
        readOnly: true,
      })
      .exactOptional(),
    memoryInfo: GoogleChromeManagementV1MemoryInfoSchema.meta({
      description: 'Output only. Information regarding memory specs for the device.',
      readOnly: true,
    }).exactOptional(),
    memoryStatusReport: z
      .array(GoogleChromeManagementV1MemoryStatusReportSchema)
      .meta({
        description:
          'Output only. Memory status reports collected periodically sorted decreasing by report_time.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. Resource name of the device.', readOnly: true })
      .exactOptional(),
    networkDiagnosticsReport: z
      .array(GoogleChromeManagementV1NetworkDiagnosticsReportSchema)
      .meta({
        description: 'Output only. Network diagnostics collected periodically.',
        readOnly: true,
      })
      .exactOptional(),
    networkInfo: GoogleChromeManagementV1NetworkInfoSchema.meta({
      description: 'Output only. Network devices information.',
      readOnly: true,
    }).exactOptional(),
    networkStatusReport: z
      .array(GoogleChromeManagementV1NetworkStatusReportSchema)
      .meta({ description: 'Output only. Network specs collected periodically.', readOnly: true })
      .exactOptional(),
    orgUnitId: z
      .string()
      .meta({ description: 'Output only. Organization unit ID of the device.', readOnly: true })
      .exactOptional(),
    osUpdateStatus: z
      .array(GoogleChromeManagementV1OsUpdateStatusSchema)
      .meta({
        description: 'Output only. Contains relevant information regarding ChromeOS update status.',
        readOnly: true,
      })
      .exactOptional(),
    peripheralsReport: z
      .array(GoogleChromeManagementV1PeripheralsReportSchema)
      .meta({
        description:
          'Output only. Peripherals reports collected periodically sorted in a decreasing order of report_time.',
        readOnly: true,
      })
      .exactOptional(),
    serialNumber: z
      .string()
      .meta({
        description:
          "Output only. Device serial number. This value is the same as the Admin Console's Serial Number in the ChromeOS Devices tab.",
        readOnly: true,
      })
      .exactOptional(),
    storageInfo: GoogleChromeManagementV1StorageInfoSchema.meta({
      description: 'Output only. Information of storage specs for the device.',
      readOnly: true,
    }).exactOptional(),
    storageStatusReport: z
      .array(GoogleChromeManagementV1StorageStatusReportSchema)
      .meta({ description: 'Output only. Storage reports collected periodically.', readOnly: true })
      .exactOptional(),
    thunderboltInfo: z
      .array(GoogleChromeManagementV1ThunderboltInfoSchema)
      .meta({ description: 'Output only. Information on Thunderbolt bus.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Telemetry data collected from a managed device.' })

export type GoogleChromeManagementV1TelemetryDevice = z.infer<
  typeof GoogleChromeManagementV1TelemetryDeviceSchema
>

export const GoogleChromeManagementV1ListTelemetryDevicesResponseSchema = z.object({
  devices: z
    .array(GoogleChromeManagementV1TelemetryDeviceSchema)
    .meta({ description: 'Telemetry devices returned in the response.' })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({ description: 'Token to specify next page in the list.' })
    .exactOptional(),
})

export type GoogleChromeManagementV1ListTelemetryDevicesResponse = z.infer<
  typeof GoogleChromeManagementV1ListTelemetryDevicesResponseSchema
>

export const GoogleChromeManagementV1TelemetryAudioSevereUnderrunEventSchema = z
  .object({})
  .meta({
    description:
      '`TelemetryAudioSevereUnderrunEvent` is triggered when a audio devices run out of buffer data for more than 5 seconds.',
  })

export type GoogleChromeManagementV1TelemetryAudioSevereUnderrunEvent = z.infer<
  typeof GoogleChromeManagementV1TelemetryAudioSevereUnderrunEventSchema
>

export const GoogleChromeManagementV1TelemetryDeviceInfoSchema = z
  .object({
    deviceId: z
      .string()
      .meta({
        description:
          "Output only. The unique Directory API ID of the device. This value is the same as the Admin Console's Directory API ID in the ChromeOS Devices tab.",
        readOnly: true,
      })
      .exactOptional(),
    orgUnitId: z
      .string()
      .meta({ description: 'Output only. Organization unit ID of the device.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Information about a device associated with telemetry data.' })

export type GoogleChromeManagementV1TelemetryDeviceInfo = z.infer<
  typeof GoogleChromeManagementV1TelemetryDeviceInfoSchema
>

export const GoogleChromeManagementV1TelemetryHttpsLatencyChangeEventSchema = z
  .object({
    httpsLatencyRoutineData: GoogleChromeManagementV1HttpsLatencyRoutineDataSchema.meta({
      description: 'HTTPS latency routine data that triggered the event.',
    }).exactOptional(),
    httpsLatencyState: z
      .enum(['HTTPS_LATENCY_STATE_UNSPECIFIED', 'RECOVERY', 'PROBLEM'])
      .meta({ description: 'Current HTTPS latency state.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Https latency routine is run periodically and `TelemetryHttpsLatencyChangeEvent` is triggered if a latency problem was detected or if the device has recovered from a latency problem..',
  })

export type GoogleChromeManagementV1TelemetryHttpsLatencyChangeEvent = z.infer<
  typeof GoogleChromeManagementV1TelemetryHttpsLatencyChangeEventSchema
>

export const GoogleChromeManagementV1TelemetryUsbPeripheralsEventSchema = z
  .object({
    usbPeripheralReport: z
      .array(GoogleChromeManagementV1UsbPeripheralReportSchema)
      .meta({ description: 'List of usb devices that were either added or removed.' })
      .exactOptional(),
  })
  .meta({
    description:
      '`TelemetryUsbPeripheralsEvent` is triggered USB devices are either added or removed.',
  })

export type GoogleChromeManagementV1TelemetryUsbPeripheralsEvent = z.infer<
  typeof GoogleChromeManagementV1TelemetryUsbPeripheralsEventSchema
>

export const GoogleChromeManagementV1TelemetryUserInfoSchema = z
  .object({
    email: z
      .string()
      .meta({ description: "Output only. User's email.", readOnly: true })
      .exactOptional(),
    orgUnitId: z
      .string()
      .meta({ description: 'Output only. Organization unit ID of the user.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Information about a user associated with telemetry data.' })

export type GoogleChromeManagementV1TelemetryUserInfo = z.infer<
  typeof GoogleChromeManagementV1TelemetryUserInfoSchema
>

export const GoogleChromeManagementV1TelemetryEventSchema = z
  .object({
    audioSevereUnderrunEvent: GoogleChromeManagementV1TelemetryAudioSevereUnderrunEventSchema.meta({
      description:
        'Output only. Payload for audio severe underrun event. Present only when the `event_type` field is `AUDIO_SEVERE_UNDERRUN`.',
      readOnly: true,
    }).exactOptional(),
    device: GoogleChromeManagementV1TelemetryDeviceInfoSchema.meta({
      description: 'Output only. Information about the device associated with the event.',
      readOnly: true,
    }).exactOptional(),
    eventType: z
      .enum([
        'EVENT_TYPE_UNSPECIFIED',
        'AUDIO_SEVERE_UNDERRUN',
        'USB_ADDED',
        'USB_REMOVED',
        'NETWORK_HTTPS_LATENCY_CHANGE',
      ])
      .meta({ description: 'The event type of the current event.' })
      .exactOptional(),
    httpsLatencyChangeEvent: GoogleChromeManagementV1TelemetryHttpsLatencyChangeEventSchema.meta({
      description:
        'Output only. Payload for HTTPS latency change event. Present only when `event_type` is `NETWORK_HTTPS_LATENCY_CHANGE`.',
      readOnly: true,
    }).exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. Resource name of the event.', readOnly: true })
      .exactOptional(),
    reportTime: z
      .string()
      .meta({ description: 'Timestamp that represents when the event was reported.' })
      .exactOptional(),
    usbPeripheralsEvent: GoogleChromeManagementV1TelemetryUsbPeripheralsEventSchema.meta({
      description:
        'Output only. Payload for usb peripherals event. Present only when the `event_type` field is either `USB_ADDED` or `USB_REMOVED`.',
      readOnly: true,
    }).exactOptional(),
    user: GoogleChromeManagementV1TelemetryUserInfoSchema.meta({
      description: 'Output only. Information about the user associated with the event.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({ description: 'Telemetry data reported by a managed device.' })

export type GoogleChromeManagementV1TelemetryEvent = z.infer<
  typeof GoogleChromeManagementV1TelemetryEventSchema
>

export const GoogleChromeManagementV1ListTelemetryEventsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'Token to specify next page in the list.' })
      .exactOptional(),
    telemetryEvents: z
      .array(GoogleChromeManagementV1TelemetryEventSchema)
      .meta({ description: 'Telemetry events returned in the response.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for listing telemetry events for a customer.' })

export type GoogleChromeManagementV1ListTelemetryEventsResponse = z.infer<
  typeof GoogleChromeManagementV1ListTelemetryEventsResponseSchema
>

export const GoogleChromeManagementV1TelemetryUserDeviceSchema = z
  .object({
    audioStatusReport: z
      .array(GoogleChromeManagementV1AudioStatusReportSchema)
      .meta({
        description:
          'Output only. Audio reports collected periodically sorted in a decreasing order of report_time.',
        readOnly: true,
      })
      .exactOptional(),
    deviceId: z
      .string()
      .meta({
        description:
          "The unique Directory API ID of the device. This value is the same as the Admin Console's Directory API ID in the ChromeOS Devices tab.",
      })
      .exactOptional(),
    peripheralsReport: z
      .array(GoogleChromeManagementV1PeripheralsReportSchema)
      .meta({
        description:
          'Output only. Peripherals reports collected periodically sorted in a decreasing order of report_time.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Telemetry data collected for a managed user and device.' })

export type GoogleChromeManagementV1TelemetryUserDevice = z.infer<
  typeof GoogleChromeManagementV1TelemetryUserDeviceSchema
>

export const GoogleChromeManagementV1TelemetryUserSchema = z
  .object({
    customer: z
      .string()
      .meta({ description: 'G Suite Customer whose enterprise enrolled the device.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Resource name of the user.' }).exactOptional(),
    orgUnitId: z.string().meta({ description: 'Organization unit of the user.' }).exactOptional(),
    userDevice: z
      .array(GoogleChromeManagementV1TelemetryUserDeviceSchema)
      .meta({ description: 'Telemetry data collected from a managed user and device.' })
      .exactOptional(),
    userEmail: z.string().meta({ description: 'Email address of the user.' }).exactOptional(),
    userId: z.string().meta({ description: 'Directory ID of the user.' }).exactOptional(),
  })
  .meta({ description: 'Telemetry data collected from a managed user.' })

export type GoogleChromeManagementV1TelemetryUser = z.infer<
  typeof GoogleChromeManagementV1TelemetryUserSchema
>

export const GoogleChromeManagementV1ListTelemetryUsersResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'Token to specify next page in the list.' })
      .exactOptional(),
    telemetryUsers: z
      .array(GoogleChromeManagementV1TelemetryUserSchema)
      .meta({ description: 'Telemetry users returned in the response.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for listing telemetry users for a customer.' })

export type GoogleChromeManagementV1ListTelemetryUsersResponse = z.infer<
  typeof GoogleChromeManagementV1ListTelemetryUsersResponseSchema
>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/chrome.management.appdetails.readonly':
          'See detailed information about apps installed on Chrome browsers and devices managed by your organization',
        'https://www.googleapis.com/auth/chrome.management.reports.readonly':
          'See reports about devices and Chrome browsers managed within your organization',
        'https://www.googleapis.com/auth/chrome.management.telemetry.readonly':
          'See basic device and telemetry information collected from Chrome OS devices or users managed within your organization',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/chrome.management.appdetails.readonly':
          'See detailed information about apps installed on Chrome browsers and devices managed by your organization',
        'https://www.googleapis.com/auth/chrome.management.reports.readonly':
          'See reports about devices and Chrome browsers managed within your organization',
        'https://www.googleapis.com/auth/chrome.management.telemetry.readonly':
          'See basic device and telemetry information collected from Chrome OS devices or users managed within your organization',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getV1CustomerAppsCountChromeAppRequestsHandler = defineHandler({
  param: z.object({ customer: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    orgUnitId: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleChromeManagementV1CountChromeAppRequestsResponseSchema,
})

export const getV1CustomerReportsCountChromeBrowsersNeedingAttentionHandler = defineHandler({
  param: z.object({ customer: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    orgUnitId: z.string().exactOptional(),
  }),
  response: GoogleChromeManagementV1CountChromeBrowsersNeedingAttentionResponseSchema,
})

export const getV1CustomerReportsCountChromeDevicesReachingAutoExpirationDateHandler =
  defineHandler({
    param: z.object({ customer: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      maxAueDate: z.string().exactOptional(),
      minAueDate: z.string().exactOptional(),
      orgUnitId: z.string().exactOptional(),
    }),
    response: GoogleChromeManagementV1CountChromeDevicesReachingAutoExpirationDateResponseSchema,
  })

export const getV1CustomerReportsCountChromeDevicesThatNeedAttentionHandler = defineHandler({
  param: z.object({ customer: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    orgUnitId: z.string().exactOptional(),
    readMask: z.string().exactOptional(),
  }),
  response: GoogleChromeManagementV1CountChromeDevicesThatNeedAttentionResponseSchema,
})

export const getV1CustomerReportsCountChromeHardwareFleetDevicesHandler = defineHandler({
  param: z.object({ customer: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    orgUnitId: z.string().exactOptional(),
    readMask: z.string().exactOptional(),
  }),
  response: GoogleChromeManagementV1CountChromeHardwareFleetDevicesResponseSchema,
})

export const getV1CustomerReportsCountChromeVersionsHandler = defineHandler({
  param: z.object({ customer: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    orgUnitId: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleChromeManagementV1CountChromeVersionsResponseSchema,
})

export const getV1CustomerReportsCountInstalledAppsHandler = defineHandler({
  param: z.object({ customer: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    orgUnitId: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleChromeManagementV1CountInstalledAppsResponseSchema,
})

export const getV1CustomerReportsFindInstalledAppDevicesHandler = defineHandler({
  param: z.object({ customer: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    appId: z.string().exactOptional(),
    appType: z
      .enum(['APP_TYPE_UNSPECIFIED', 'EXTENSION', 'APP', 'THEME', 'HOSTED_APP', 'ANDROID_APP'])
      .exactOptional(),
    filter: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    orgUnitId: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleChromeManagementV1FindInstalledAppDevicesResponseSchema,
})

export const getV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    readMask: z.string().exactOptional(),
  }),
  response: GoogleChromeManagementV1TelemetryUserSchema,
})

export const getV1ParentTelemetryDevicesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    readMask: z.string().exactOptional(),
  }),
  response: GoogleChromeManagementV1ListTelemetryDevicesResponseSchema,
})

export const getV1ParentTelemetryEventsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    readMask: z.string().exactOptional(),
  }),
  response: GoogleChromeManagementV1ListTelemetryEventsResponseSchema,
})

export const getV1ParentTelemetryUsersHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    readMask: z.string().exactOptional(),
  }),
  response: GoogleChromeManagementV1ListTelemetryUsersResponseSchema,
})

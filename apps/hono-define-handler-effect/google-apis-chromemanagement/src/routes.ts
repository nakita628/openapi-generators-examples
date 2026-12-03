import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const GoogleChromeManagementV1AndroidAppPermissionSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The type of the permission.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Permission requested by an Android app.' })

export type GoogleChromeManagementV1AndroidAppPermission = Schema.Schema.Type<
  typeof GoogleChromeManagementV1AndroidAppPermissionSchema
>

export const GoogleChromeManagementV1AndroidAppInfoSchema = Schema.Struct({
  permissions: Schema.optionalKey(
    Schema.Array(GoogleChromeManagementV1AndroidAppPermissionSchema).annotate({
      description: 'Output only. Permissions requested by an Android app.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Android app information.' })

export type GoogleChromeManagementV1AndroidAppInfo = Schema.Schema.Type<
  typeof GoogleChromeManagementV1AndroidAppInfoSchema
>

export const GoogleChromeManagementV1ChromeAppPermissionSchema = Schema.Struct({
  accessUserData: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. If available, whether this permissions grants the app/extension access to user data.',
      readOnly: true,
    }),
  ),
  documentationUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. If available, a URI to a page that has documentation for the current permission.',
      readOnly: true,
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The type of the permission.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Permission requested by a Chrome app or extension.' })

export type GoogleChromeManagementV1ChromeAppPermission = Schema.Schema.Type<
  typeof GoogleChromeManagementV1ChromeAppPermissionSchema
>

export const GoogleChromeManagementV1ChromeAppSiteAccessSchema = Schema.Struct({
  hostMatch: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. This can contain very specific hosts, or patterns like "*.com" for instance.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Represent one host permission.' })

export type GoogleChromeManagementV1ChromeAppSiteAccess = Schema.Schema.Type<
  typeof GoogleChromeManagementV1ChromeAppSiteAccessSchema
>

export const GoogleChromeManagementV1ChromeAppInfoSchema = Schema.Struct({
  googleOwned: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Whether the app or extension is built and maintained by Google. Version-specific field that will only be set when the requested app version is found.',
      readOnly: true,
    }),
  ),
  isCwsHosted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Whether the app or extension is in a published state in the Chrome Web Store.',
      readOnly: true,
    }),
  ),
  isExtensionPolicySupported: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Whether an app supports policy for extensions.',
      readOnly: true,
    }),
  ),
  isKioskOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Whether the app is only for Kiosk mode on ChromeOS devices',
      readOnly: true,
    }),
  ),
  isTheme: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Whether the app or extension is a theme.',
      readOnly: true,
    }),
  ),
  kioskEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Whether this app is enabled for Kiosk mode on ChromeOS devices',
      readOnly: true,
    }),
  ),
  minUserCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. The minimum number of users using this app.',
      readOnly: true,
    }),
  ),
  permissions: Schema.optionalKey(
    Schema.Array(GoogleChromeManagementV1ChromeAppPermissionSchema).annotate({
      description:
        'Output only. Every custom permission requested by the app. Version-specific field that will only be set when the requested app version is found.',
      readOnly: true,
    }),
  ),
  siteAccess: Schema.optionalKey(
    Schema.Array(GoogleChromeManagementV1ChromeAppSiteAccessSchema).annotate({
      description:
        'Output only. Every permission giving access to domains or broad host patterns. ( e.g. www.google.com). This includes the matches from content scripts as well as hosts in the permissions node of the manifest. Version-specific field that will only be set when the requested app version is found.',
      readOnly: true,
    }),
  ),
  supportEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. The app developer has enabled support for their app. Version-specific field that will only be set when the requested app version is found.',
      readOnly: true,
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['ITEM_TYPE_UNSPECIFIED', 'EXTENSION', 'OTHERS']).annotate({
      description: 'Output only. Types of an item in the Chrome Web Store',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Chrome Web Store app information.' })

export type GoogleChromeManagementV1ChromeAppInfo = Schema.Schema.Type<
  typeof GoogleChromeManagementV1ChromeAppInfoSchema
>

export const GoogleRpcStatusSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The status code, which should be an enum value of google.rpc.Code.',
    }),
  ),
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ).annotate({
      description:
        'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
    }),
  ),
}).annotate({
  description:
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
})

export type GoogleRpcStatus = Schema.Schema.Type<typeof GoogleRpcStatusSchema>

export const GoogleChromeManagementV1AppDetailsSchema = Schema.Struct({
  androidAppInfo: Schema.optionalKey(
    GoogleChromeManagementV1AndroidAppInfoSchema.annotate({
      description: 'Output only. Android app information.',
      readOnly: true,
    }),
  ),
  appId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Unique store identifier for the item. Examples: "gmbmikajjgmnabiglmofipeabaddhgne" for the Save to Google Drive Chrome extension, "com.google.android.apps.docs" for the Google Drive Android app.',
      readOnly: true,
    }),
  ),
  chromeAppInfo: Schema.optionalKey(
    GoogleChromeManagementV1ChromeAppInfoSchema.annotate({
      description: 'Output only. Chrome Web Store app information.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "Output only. App's description.", readOnly: true }),
  ),
  detailUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The uri for the detail page of the item.',
      readOnly: true,
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: "Output only. App's display name.", readOnly: true }),
  ),
  firstPublishTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. First published time.', readOnly: true }),
  ),
  homepageUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Home page or Website uri.',
      readOnly: true,
    }),
  ),
  iconUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. A link to an image that can be used as an icon for the product.',
      readOnly: true,
    }),
  ),
  isPaidApp: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Indicates if the app has to be paid for OR has paid content.',
      readOnly: true,
    }),
  ),
  latestPublishTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Latest published time.', readOnly: true }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Format: name=customers/{customer_id}/apps/{chrome|android|web}/{app_id}@{version}',
      readOnly: true,
    }),
  ),
  privacyPolicyUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The URI pointing to the privacy policy of the app, if it was provided by the developer. Version-specific field that will only be set when the requested app version is found.',
      readOnly: true,
    }),
  ),
  publisher: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The publisher of the item.',
      readOnly: true,
    }),
  ),
  reviewNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Number of reviews received. Chrome Web Store review information will always be for the latest version of an app.',
      readOnly: true,
    }),
  ),
  reviewRating: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Output only. The rating of the app (on 5 stars). Chrome Web Store review information will always be for the latest version of an app.',
      readOnly: true,
    }),
  ),
  revisionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. App version. A new revision is committed whenever a new version of the app is published.',
      readOnly: true,
    }),
  ),
  serviceError: Schema.optionalKey(
    GoogleRpcStatusSchema.annotate({
      description: 'Output only. Information about a partial service error if applicable.',
      readOnly: true,
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['APP_ITEM_TYPE_UNSPECIFIED', 'CHROME', 'ANDROID', 'WEB']).annotate({
      description: 'Output only. App type.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Resource representing app details.' })

export type GoogleChromeManagementV1AppDetails = Schema.Schema.Type<
  typeof GoogleChromeManagementV1AppDetailsSchema
>

export const GoogleChromeManagementV1AudioStatusReportSchema = Schema.Struct({
  inputDevice: Schema.optionalKey(
    Schema.String.annotate({
      description: "Output only. Active input device's name.",
      readOnly: true,
    }),
  ),
  inputGain: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: "Output only. Active input device's gain in [0, 100].",
      readOnly: true,
    }),
  ),
  inputMute: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Is active input device mute or not.',
      readOnly: true,
    }),
  ),
  outputDevice: Schema.optionalKey(
    Schema.String.annotate({
      description: "Output only. Active output device's name.",
      readOnly: true,
    }),
  ),
  outputMute: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Is active output device mute or not.',
      readOnly: true,
    }),
  ),
  outputVolume: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: "Output only. Active output device's volume in [0, 100].",
      readOnly: true,
    }),
  ),
  reportTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Timestamp of when the sample was collected on device.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Status data for storage. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDeviceAudioStatus](https://chromeenterprise.google/policies/#ReportDeviceAudioStatus) * Data Collection Frequency: 10 minutes * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
})

export type GoogleChromeManagementV1AudioStatusReport = Schema.Schema.Type<
  typeof GoogleChromeManagementV1AudioStatusReportSchema
>

export const GoogleTypeDateSchema = Schema.Struct({
  day: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
    }),
  ),
  month: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
    }),
  ),
  year: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
    }),
  ),
}).annotate({
  description:
    'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
})

export type GoogleTypeDate = Schema.Schema.Type<typeof GoogleTypeDateSchema>

export const GoogleChromeManagementV1BatteryInfoSchema = Schema.Struct({
  designCapacity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Design capacity (mAmpere-hours).',
      readOnly: true,
    }),
  ),
  designMinVoltage: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Designed minimum output voltage (mV)',
      readOnly: true,
    }),
  ),
  manufactureDate: Schema.optionalKey(
    GoogleTypeDateSchema.annotate({
      description: 'Output only. The date the battery was manufactured.',
      readOnly: true,
    }),
  ),
  manufacturer: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Battery manufacturer.', readOnly: true }),
  ),
  serialNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Battery serial number.', readOnly: true }),
  ),
  technology: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Technology of the battery. Example: Li-ion',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Information about the battery. * This field provides device information, which is static and will not change over time. * Data for this field is controlled via policy: [ReportDevicePowerStatus](https://chromeenterprise.google/policies/#ReportDevicePowerStatus) * Data Collection Frequency: Only at Upload * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
})

export type GoogleChromeManagementV1BatteryInfo = Schema.Schema.Type<
  typeof GoogleChromeManagementV1BatteryInfoSchema
>

export const GoogleChromeManagementV1BatterySampleReportSchema = Schema.Struct({
  chargeRate: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Battery charge percentage.',
      readOnly: true,
    }),
  ),
  current: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Battery current (mA).', readOnly: true }),
  ),
  dischargeRate: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Output only. The battery discharge rate measured in mW. Positive if the battery is being discharged, negative if it's being charged.",
      readOnly: true,
    }),
  ),
  remainingCapacity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Battery remaining capacity (mAmpere-hours).',
      readOnly: true,
    }),
  ),
  reportTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Timestamp of when the sample was collected on device',
      readOnly: true,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Battery status read from sysfs. Example: Discharging',
      readOnly: true,
    }),
  ),
  temperature: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Temperature in Celsius degrees.',
      readOnly: true,
    }),
  ),
  voltage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Battery voltage (millivolt).',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Sampling data for battery. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDevicePowerStatus](https://chromeenterprise.google/policies/#ReportDevicePowerStatus) * Data Collection Frequency: Only at Upload * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
})

export type GoogleChromeManagementV1BatterySampleReport = Schema.Schema.Type<
  typeof GoogleChromeManagementV1BatterySampleReportSchema
>

export const GoogleChromeManagementV1BatteryStatusReportSchema = Schema.Struct({
  batteryHealth: Schema.optionalKey(
    Schema.Literals([
      'BATTERY_HEALTH_UNSPECIFIED',
      'BATTERY_HEALTH_NORMAL',
      'BATTERY_REPLACE_SOON',
      'BATTERY_REPLACE_NOW',
    ]).annotate({ description: 'Output only. Battery health.', readOnly: true }),
  ),
  cycleCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Cycle count.',
      readOnly: true,
    }),
  ),
  fullChargeCapacity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Full charge capacity (mAmpere-hours).',
      readOnly: true,
    }),
  ),
  reportTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Timestamp of when the sample was collected on device',
      readOnly: true,
    }),
  ),
  sample: Schema.optionalKey(
    Schema.Array(GoogleChromeManagementV1BatterySampleReportSchema).annotate({
      description:
        'Output only. Sampling data for the battery sorted in a decreasing order of report_time.',
      readOnly: true,
    }),
  ),
  serialNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Battery serial number.', readOnly: true }),
  ),
}).annotate({
  description:
    'Status data for battery. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDevicePowerStatus](https://chromeenterprise.google/policies/#ReportDevicePowerStatus) * Data Collection Frequency: Only at Upload * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
})

export type GoogleChromeManagementV1BatteryStatusReport = Schema.Schema.Type<
  typeof GoogleChromeManagementV1BatteryStatusReportSchema
>

export const GoogleChromeManagementV1BootPerformanceReportSchema = Schema.Struct({
  bootUpDuration: Schema.optionalKey(
    Schema.String.annotate({ description: 'Total time to boot up.' }),
  ),
  bootUpTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The timestamp when power came on.' }),
  ),
  reportTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Timestamp when the report was collected.' }),
  ),
  shutdownDuration: Schema.optionalKey(
    Schema.String.annotate({ description: 'Total time since shutdown start to power off.' }),
  ),
  shutdownReason: Schema.optionalKey(
    Schema.Literals([
      'SHUTDOWN_REASON_UNSPECIFIED',
      'USER_REQUEST',
      'SYSTEM_UPDATE',
      'LOW_BATTERY',
      'OTHER',
    ]).annotate({ description: 'The shutdown reason.' }),
  ),
  shutdownTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The timestamp when shutdown.' }),
  ),
}).annotate({
  description:
    'Boot performance report of a device. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDeviceBootMode](https://chromeenterprise.google/policies/#ReportDeviceBootMode) * Data Collection Frequency: On every boot up event * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: Yes * Reported for affiliated users only: N/A',
})

export type GoogleChromeManagementV1BootPerformanceReport = Schema.Schema.Type<
  typeof GoogleChromeManagementV1BootPerformanceReportSchema
>

export const GoogleChromeManagementV1BrowserVersionSchema = Schema.Struct({
  channel: Schema.optionalKey(
    Schema.Literals(['RELEASE_CHANNEL_UNSPECIFIED', 'CANARY', 'DEV', 'BETA', 'STABLE']).annotate({
      description: 'Output only. The release channel of the installed browser.',
      readOnly: true,
    }),
  ),
  count: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Count grouped by device_system and major version',
      readOnly: true,
    }),
  ),
  deviceOsVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Version of the system-specified operating system.',
      readOnly: true,
    }),
  ),
  system: Schema.optionalKey(
    Schema.Literals([
      'DEVICE_SYSTEM_UNSPECIFIED',
      'SYSTEM_OTHER',
      'SYSTEM_ANDROID',
      'SYSTEM_IOS',
      'SYSTEM_CROS',
      'SYSTEM_WINDOWS',
      'SYSTEM_MAC',
      'SYSTEM_LINUX',
    ]).annotate({ description: 'Output only. The device operating system.', readOnly: true }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The full version of the installed browser.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Describes a browser version and its install count.' })

export type GoogleChromeManagementV1BrowserVersion = Schema.Schema.Type<
  typeof GoogleChromeManagementV1BrowserVersionSchema
>

export const GoogleChromeManagementV1ChromeAppRequestSchema = Schema.Struct({
  appDetails: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Format: app_details=customers/{customer_id}/apps/chrome/{app_id}',
      readOnly: true,
    }),
  ),
  appId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Unique store identifier for the app. Example: "gmbmikajjgmnabiglmofipeabaddhgne" for the Save to Google Drive Chrome extension.',
      readOnly: true,
    }),
  ),
  detailUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The uri for the detail page of the item.',
      readOnly: true,
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: "Output only. App's display name.", readOnly: true }),
  ),
  iconUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. A link to an image that can be used as an icon for the product.',
      readOnly: true,
    }),
  ),
  latestRequestTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The timestamp of the most recently made request for this app.',
      readOnly: true,
    }),
  ),
  requestCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Total count of requests for this app.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Details of an app installation request.' })

export type GoogleChromeManagementV1ChromeAppRequest = Schema.Schema.Type<
  typeof GoogleChromeManagementV1ChromeAppRequestSchema
>

export const GoogleChromeManagementV1CountChromeAppRequestsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'Token to specify the next page in the list.' }),
  ),
  requestedApps: Schema.optionalKey(
    Schema.Array(GoogleChromeManagementV1ChromeAppRequestSchema).annotate({
      description: 'Count of requested apps matching request.',
    }),
  ),
  totalSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Total number of matching app requests.',
    }),
  ),
}).annotate({ description: 'Response containing summary of requested app installations.' })

export type GoogleChromeManagementV1CountChromeAppRequestsResponse = Schema.Schema.Type<
  typeof GoogleChromeManagementV1CountChromeAppRequestsResponseSchema
>

export const GoogleChromeManagementV1CountChromeBrowsersNeedingAttentionResponseSchema =
  Schema.Struct({
    noRecentActivityCount: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Number of browsers that haven’t had any recent activity',
      }),
    ),
    pendingBrowserUpdateCount: Schema.optionalKey(
      Schema.String.annotate({ description: 'Number of browsers that are pending an OS update' }),
    ),
    recentlyEnrolledCount: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Number of browsers that have been recently enrolled',
      }),
    ),
  }).annotate({ description: 'Response containing counts for browsers that need attention.' })

export type GoogleChromeManagementV1CountChromeBrowsersNeedingAttentionResponse =
  Schema.Schema.Type<
    typeof GoogleChromeManagementV1CountChromeBrowsersNeedingAttentionResponseSchema
  >

export const GoogleChromeManagementV1DeviceAueCountReportSchema = Schema.Struct({
  aueMonth: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'Enum value of month corresponding to the auto update expiration date in UTC time zone. If the device is already expired, this field is empty.',
    }),
  ),
  aueYear: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Int value of year corresponding to the Auto Update Expiration date in UTC time zone. If the device is already expired, this field is empty.',
    }),
  ),
  count: Schema.optionalKey(
    Schema.String.annotate({ description: 'Count of devices of this model.' }),
  ),
  expired: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Boolean value for whether or not the device has already expired.',
    }),
  ),
  model: Schema.optionalKey(
    Schema.String.annotate({ description: 'Public model name of the devices.' }),
  ),
}).annotate({
  description:
    'Report for CountChromeDevicesPerAueDateResponse, contains the count of devices of a specific model and auto update expiration range.',
})

export type GoogleChromeManagementV1DeviceAueCountReport = Schema.Schema.Type<
  typeof GoogleChromeManagementV1DeviceAueCountReportSchema
>

export const GoogleChromeManagementV1CountChromeDevicesReachingAutoExpirationDateResponseSchema =
  Schema.Struct({
    deviceAueCountReports: Schema.optionalKey(
      Schema.Array(GoogleChromeManagementV1DeviceAueCountReportSchema).annotate({
        description:
          'The list of reports sorted by auto update expiration date in ascending order.',
      }),
    ),
  }).annotate({
    description:
      'Response containing a list of devices expiring in each month of a selected time frame. Counts are grouped by model and Auto Update Expiration date.',
  })

export type GoogleChromeManagementV1CountChromeDevicesReachingAutoExpirationDateResponse =
  Schema.Schema.Type<
    typeof GoogleChromeManagementV1CountChromeDevicesReachingAutoExpirationDateResponseSchema
  >

export const GoogleChromeManagementV1CountChromeDevicesThatNeedAttentionResponseSchema =
  Schema.Struct({
    noRecentPolicySyncCount: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Number of ChromeOS devices have not synced policies in the past 28 days.',
      }),
    ),
    noRecentUserActivityCount: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Number of ChromeOS devices that have not seen any user activity in the past 28 days.',
      }),
    ),
    osVersionNotCompliantCount: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Number of devices whose OS version is not compliant.',
      }),
    ),
    pendingUpdate: Schema.optionalKey(
      Schema.String.annotate({ description: 'Number of devices that are pending an OS update.' }),
    ),
    unsupportedPolicyCount: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Number of devices that are unable to apply a policy due to an OS version mismatch.',
      }),
    ),
  }).annotate({ description: 'Response containing counts for devices that need attention.' })

export type GoogleChromeManagementV1CountChromeDevicesThatNeedAttentionResponse =
  Schema.Schema.Type<
    typeof GoogleChromeManagementV1CountChromeDevicesThatNeedAttentionResponseSchema
  >

export const GoogleChromeManagementV1DeviceHardwareCountReportSchema = Schema.Struct({
  bucket: Schema.optionalKey(
    Schema.String.annotate({ description: 'Public name of the hardware specification.' }),
  ),
  count: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Count of devices with a unique hardware specification.',
    }),
  ),
}).annotate({
  description:
    'Report for CountChromeDevicesPerHardwareSpecResponse, contains the count of devices with a unique hardware specification.',
})

export type GoogleChromeManagementV1DeviceHardwareCountReport = Schema.Schema.Type<
  typeof GoogleChromeManagementV1DeviceHardwareCountReportSchema
>

export const GoogleChromeManagementV1CountChromeHardwareFleetDevicesResponseSchema = Schema.Struct({
  cpuReports: Schema.optionalKey(
    Schema.Array(GoogleChromeManagementV1DeviceHardwareCountReportSchema).annotate({
      description:
        'The DeviceHardwareCountReport for device cpu type (for example Intel(R) Core(TM) i7-10610U CPU @ 1.80GHz).',
    }),
  ),
  memoryReports: Schema.optionalKey(
    Schema.Array(GoogleChromeManagementV1DeviceHardwareCountReportSchema).annotate({
      description:
        'The DeviceHardwareCountReport for device memory amount in gigabytes (for example 16).',
    }),
  ),
  modelReports: Schema.optionalKey(
    Schema.Array(GoogleChromeManagementV1DeviceHardwareCountReportSchema).annotate({
      description:
        'The DeviceHardwareCountReport for device model type (for example Acer C7 Chromebook).',
    }),
  ),
  storageReports: Schema.optionalKey(
    Schema.Array(GoogleChromeManagementV1DeviceHardwareCountReportSchema).annotate({
      description:
        'The DeviceHardwareCountReport for device storage amount in gigabytes (for example 128).',
    }),
  ),
}).annotate({
  description:
    'Response containing a list of devices with a specific type of hardware specification from the requested hardware type.',
})

export type GoogleChromeManagementV1CountChromeHardwareFleetDevicesResponse = Schema.Schema.Type<
  typeof GoogleChromeManagementV1CountChromeHardwareFleetDevicesResponseSchema
>

export const GoogleChromeManagementV1CountChromeVersionsResponseSchema = Schema.Struct({
  browserVersions: Schema.optionalKey(
    Schema.Array(GoogleChromeManagementV1BrowserVersionSchema).annotate({
      description: 'List of all browser versions and their install counts.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'Token to specify the next page of the request.' }),
  ),
  totalSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Total number browser versions matching request.',
    }),
  ),
}).annotate({ description: 'Response containing requested browser versions details and counts.' })

export type GoogleChromeManagementV1CountChromeVersionsResponse = Schema.Schema.Type<
  typeof GoogleChromeManagementV1CountChromeVersionsResponseSchema
>

export const GoogleChromeManagementV1InstalledAppSchema = Schema.Struct({
  appId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Unique identifier of the app. For Chrome apps and extensions, the 32-character id (e.g. ehoadneljpdggcbbknedodolkkjodefl). For Android apps, the package name (e.g. com.evernote).',
      readOnly: true,
    }),
  ),
  appInstallType: Schema.optionalKey(
    Schema.Literals([
      'APP_INSTALL_TYPE_UNSPECIFIED',
      'MULTIPLE',
      'NORMAL',
      'ADMIN',
      'DEVELOPMENT',
      'SIDELOAD',
      'OTHER',
    ]).annotate({ description: 'Output only. How the app was installed.', readOnly: true }),
  ),
  appSource: Schema.optionalKey(
    Schema.Literals(['APP_SOURCE_UNSPECIFIED', 'CHROME_WEBSTORE', 'PLAY_STORE']).annotate({
      description: 'Output only. Source of the installed app.',
      readOnly: true,
    }),
  ),
  appType: Schema.optionalKey(
    Schema.Literals([
      'APP_TYPE_UNSPECIFIED',
      'EXTENSION',
      'APP',
      'THEME',
      'HOSTED_APP',
      'ANDROID_APP',
    ]).annotate({ description: 'Output only. Type of the app.', readOnly: true }),
  ),
  browserDeviceCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Count of browser devices with this app installed.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Description of the installed app.',
      readOnly: true,
    }),
  ),
  disabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Whether the app is disabled.',
      readOnly: true,
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Name of the installed app.',
      readOnly: true,
    }),
  ),
  homepageUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Homepage uri of the installed app.',
      readOnly: true,
    }),
  ),
  osUserCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Count of ChromeOS users with this app installed.',
      readOnly: true,
    }),
  ),
  permissions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Output only. Permissions of the installed app.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Describes an installed app.' })

export type GoogleChromeManagementV1InstalledApp = Schema.Schema.Type<
  typeof GoogleChromeManagementV1InstalledAppSchema
>

export const GoogleChromeManagementV1CountInstalledAppsResponseSchema = Schema.Struct({
  installedApps: Schema.optionalKey(
    Schema.Array(GoogleChromeManagementV1InstalledAppSchema).annotate({
      description: 'List of installed apps matching request.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'Token to specify the next page of the request.' }),
  ),
  totalSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Total number of installed apps matching request.',
    }),
  ),
}).annotate({ description: 'Response containing details of queried installed apps.' })

export type GoogleChromeManagementV1CountInstalledAppsResponse = Schema.Schema.Type<
  typeof GoogleChromeManagementV1CountInstalledAppsResponseSchema
>

export const GoogleChromeManagementV1CpuInfoSchema = Schema.Struct({
  architecture: Schema.optionalKey(
    Schema.Literals(['ARCHITECTURE_UNSPECIFIED', 'X64']).annotate({
      description:
        'Output only. Architecture type for the CPU. * This field provides device information, which is static and will not change over time. * Data for this field is controlled via policy: [ReportDeviceCpuInfo](https://chromeenterprise.google/policies/#ReportDeviceCpuInfo) * Data Collection Frequency: Only at Upload * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
      readOnly: true,
    }),
  ),
  keylockerConfigured: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Whether keylocker is configured.`TRUE` = Enabled; `FALSE` = disabled. Only reported if keylockerSupported = `TRUE`.',
      readOnly: true,
    }),
  ),
  keylockerSupported: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Whether keylocker is supported.',
      readOnly: true,
    }),
  ),
  maxClockSpeed: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. The max CPU clock speed in kHz.',
      readOnly: true,
    }),
  ),
  model: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The CPU model name. Example: Intel(R) Core(TM) i5-8250U CPU @ 1.60GHz',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'CPU specifications for the device * This field provides device information, which is static and will not change over time. * Data for this field is controlled via policy: [ReportDeviceCpuInfo](https://chromeenterprise.google/policies/#ReportDeviceCpuInfo) * Data Collection Frequency: Only at Upload * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
})

export type GoogleChromeManagementV1CpuInfo = Schema.Schema.Type<
  typeof GoogleChromeManagementV1CpuInfoSchema
>

export const GoogleChromeManagementV1CpuTemperatureInfoSchema = Schema.Struct({
  label: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. CPU label. Example: Core 0',
      readOnly: true,
    }),
  ),
  temperatureCelsius: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. CPU temperature in Celsius.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'CPU temperature of a device. Sampled per CPU core in Celsius. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDeviceCpuInfo](https://chromeenterprise.google/policies/#ReportDeviceCpuInfo) * Data Collection Frequency: Every 10 minutes * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
})

export type GoogleChromeManagementV1CpuTemperatureInfo = Schema.Schema.Type<
  typeof GoogleChromeManagementV1CpuTemperatureInfoSchema
>

export const GoogleChromeManagementV1CpuStatusReportSchema = Schema.Struct({
  cpuTemperatureInfo: Schema.optionalKey(
    Schema.Array(GoogleChromeManagementV1CpuTemperatureInfoSchema).annotate({
      description: 'Output only. CPU temperature sample info per CPU core in Celsius',
      readOnly: true,
    }),
  ),
  cpuUtilizationPct: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Sample of CPU utilization (0-100 percent).',
      readOnly: true,
    }),
  ),
  reportTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The timestamp in milliseconds representing time at which this report was sampled.',
      readOnly: true,
    }),
  ),
  sampleFrequency: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Frequency the report is sampled.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Provides information about the status of the CPU. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDeviceCpuInfo](https://chromeenterprise.google/policies/#ReportDeviceCpuInfo) * Data Collection Frequency: Every 10 minutes * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
})

export type GoogleChromeManagementV1CpuStatusReport = Schema.Schema.Type<
  typeof GoogleChromeManagementV1CpuStatusReportSchema
>

export const GoogleChromeManagementV1DeviceSchema = Schema.Struct({
  deviceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The ID of the device that reported this Chrome browser information.',
      readOnly: true,
    }),
  ),
  machine: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The name of the machine within its local network.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Describes a device reporting Chrome browser information.' })

export type GoogleChromeManagementV1Device = Schema.Schema.Type<
  typeof GoogleChromeManagementV1DeviceSchema
>

export const GoogleChromeManagementV1DiskInfoSchema = Schema.Struct({
  bytesReadThisSession: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Number of bytes read since last boot.',
      readOnly: true,
    }),
  ),
  bytesWrittenThisSession: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Number of bytes written since last boot.',
      readOnly: true,
    }),
  ),
  discardTimeThisSession: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Time spent discarding since last boot. Discarding is writing to clear blocks which are no longer in use. Supported on kernels 4.18+.',
      readOnly: true,
    }),
  ),
  health: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Disk health.', readOnly: true }),
  ),
  ioTimeThisSession: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Counts the time the disk and queue were busy, so unlike the fields above, parallel requests are not counted multiple times.',
      readOnly: true,
    }),
  ),
  manufacturer: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Disk manufacturer.', readOnly: true }),
  ),
  model: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Disk model.', readOnly: true }),
  ),
  readTimeThisSession: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time spent reading from disk since last boot.',
      readOnly: true,
    }),
  ),
  serialNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Disk serial number.', readOnly: true }),
  ),
  sizeBytes: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Disk size.', readOnly: true }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Disk type: eMMC / NVMe / ATA / SCSI.',
      readOnly: true,
    }),
  ),
  volumeIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Output only. Disk volumes.',
      readOnly: true,
    }),
  ),
  writeTimeThisSession: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time spent writing to disk since last boot.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Status of the single storage device.' })

export type GoogleChromeManagementV1DiskInfo = Schema.Schema.Type<
  typeof GoogleChromeManagementV1DiskInfoSchema
>

export const GoogleChromeManagementV1DisplayDeviceSchema = Schema.Struct({
  displayHeightMm: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Display height in millimeters.',
      readOnly: true,
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Display device name.', readOnly: true }),
  ),
  displayWidthMm: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Display width in millimeters.',
      readOnly: true,
    }),
  ),
  internal: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Is display internal or not.',
      readOnly: true,
    }),
  ),
  manufactureYear: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Year of manufacture.',
      readOnly: true,
    }),
  ),
  manufacturerId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Three letter manufacturer ID.',
      readOnly: true,
    }),
  ),
  modelId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Manufacturer product code.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Information of a display device.' })

export type GoogleChromeManagementV1DisplayDevice = Schema.Schema.Type<
  typeof GoogleChromeManagementV1DisplayDeviceSchema
>

export const GoogleChromeManagementV1DisplayInfoSchema = Schema.Struct({
  deviceId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Represents the graphics card device id.',
      readOnly: true,
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Display device name.', readOnly: true }),
  ),
  isInternal: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Indicates if display is internal or not.',
      readOnly: true,
    }),
  ),
  refreshRate: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Refresh rate in Hz.',
      readOnly: true,
    }),
  ),
  resolutionHeight: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Resolution height in pixels.',
      readOnly: true,
    }),
  ),
  resolutionWidth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Resolution width in pixels.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Information for a display.' })

export type GoogleChromeManagementV1DisplayInfo = Schema.Schema.Type<
  typeof GoogleChromeManagementV1DisplayInfoSchema
>

export const GoogleChromeManagementV1FindInstalledAppDevicesResponseSchema = Schema.Struct({
  devices: Schema.optionalKey(
    Schema.Array(GoogleChromeManagementV1DeviceSchema).annotate({
      description:
        'A list of devices which have the app installed. Sorted in ascending alphabetical order on the Device.machine field.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'Token to specify the next page of the request.' }),
  ),
  totalSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Total number of devices matching request.',
    }),
  ),
}).annotate({ description: 'Response containing a list of devices with queried app installed.' })

export type GoogleChromeManagementV1FindInstalledAppDevicesResponse = Schema.Schema.Type<
  typeof GoogleChromeManagementV1FindInstalledAppDevicesResponseSchema
>

export const GoogleChromeManagementV1GraphicsAdapterInfoSchema = Schema.Struct({
  adapter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Adapter name. Example: Mesa DRI Intel(R) UHD Graphics 620 (Kabylake GT2).',
      readOnly: true,
    }),
  ),
  deviceId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Represents the graphics card device id.',
      readOnly: true,
    }),
  ),
  driverVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Version of the GPU driver.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Information of a graphics adapter (GPU).' })

export type GoogleChromeManagementV1GraphicsAdapterInfo = Schema.Schema.Type<
  typeof GoogleChromeManagementV1GraphicsAdapterInfoSchema
>

export const GoogleChromeManagementV1TouchScreenDeviceSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Touch screen device display name.',
      readOnly: true,
    }),
  ),
  stylusCapable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Touch screen device is stylus capable or not.',
      readOnly: true,
    }),
  ),
  touchPointCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Number of touch points supported on the device.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Information of an internal touch screen device.' })

export type GoogleChromeManagementV1TouchScreenDevice = Schema.Schema.Type<
  typeof GoogleChromeManagementV1TouchScreenDeviceSchema
>

export const GoogleChromeManagementV1TouchScreenInfoSchema = Schema.Struct({
  devices: Schema.optionalKey(
    Schema.Array(GoogleChromeManagementV1TouchScreenDeviceSchema).annotate({
      description: 'Output only. List of the internal touch screen devices.',
      readOnly: true,
    }),
  ),
  touchpadLibrary: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Touchpad library name used by the input stack.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Information on the device touch screen.' })

export type GoogleChromeManagementV1TouchScreenInfo = Schema.Schema.Type<
  typeof GoogleChromeManagementV1TouchScreenInfoSchema
>

export const GoogleChromeManagementV1GraphicsInfoSchema = Schema.Struct({
  adapterInfo: Schema.optionalKey(
    GoogleChromeManagementV1GraphicsAdapterInfoSchema.annotate({
      description: 'Output only. Information about the graphics adapter (GPU).',
      readOnly: true,
    }),
  ),
  displayDevices: Schema.optionalKey(
    Schema.Array(GoogleChromeManagementV1DisplayDeviceSchema).annotate({
      description: 'Output only. Information about the display(s) of the device.',
      readOnly: true,
    }),
  ),
  eprivacySupported: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Is ePrivacy screen supported or not.',
      readOnly: true,
    }),
  ),
  touchScreenInfo: Schema.optionalKey(
    GoogleChromeManagementV1TouchScreenInfoSchema.annotate({
      description: 'Output only. Information about the internal touch screen(s) of the device.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Information of the graphics subsystem. * This field provides device information, which is static and will not change over time. * Data for this field is controlled via policy: [ReportDeviceGraphicsStatus](https://chromeenterprise.google/policies/#ReportDeviceGraphicsStatus) * Data Collection Frequency: Only at Upload * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
})

export type GoogleChromeManagementV1GraphicsInfo = Schema.Schema.Type<
  typeof GoogleChromeManagementV1GraphicsInfoSchema
>

export const GoogleChromeManagementV1GraphicsStatusReportSchema = Schema.Struct({
  displays: Schema.optionalKey(
    Schema.Array(GoogleChromeManagementV1DisplayInfoSchema).annotate({
      description: 'Output only. Information about the displays for the device.',
      readOnly: true,
    }),
  ),
  reportTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time at which the graphics data was reported.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Information of the graphics subsystem. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDeviceGraphicsInfo](https://chromeenterprise.google/policies/#ReportDeviceGraphicsInfo) * Data Collection Frequency: 3 hours. * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
})

export type GoogleChromeManagementV1GraphicsStatusReport = Schema.Schema.Type<
  typeof GoogleChromeManagementV1GraphicsStatusReportSchema
>

export const GoogleChromeManagementV1HttpsLatencyRoutineDataSchema = Schema.Struct({
  latency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. HTTPS latency if routine succeeded or failed because of HIGH_LATENCY or VERY_HIGH_LATENCY.',
      readOnly: true,
    }),
  ),
  problem: Schema.optionalKey(
    Schema.Literals([
      'HTTPS_LATENCY_PROBLEM_UNSPECIFIED',
      'FAILED_DNS_RESOLUTIONS',
      'FAILED_HTTPS_REQUESTS',
      'HIGH_LATENCY',
      'VERY_HIGH_LATENCY',
    ]).annotate({
      description: 'Output only. HTTPS latency routine problem if a problem occurred.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Data that describes the result of the HTTPS latency diagnostics routine, with the HTTPS requests issued to Google websites.',
})

export type GoogleChromeManagementV1HttpsLatencyRoutineData = Schema.Schema.Type<
  typeof GoogleChromeManagementV1HttpsLatencyRoutineDataSchema
>

export const GoogleChromeManagementV1TotalMemoryEncryptionInfoSchema = Schema.Struct({
  encryptionAlgorithm: Schema.optionalKey(
    Schema.Literals([
      'MEMORY_ENCRYPTION_ALGORITHM_UNSPECIFIED',
      'MEMORY_ENCRYPTION_ALGORITHM_UNKNOWN',
      'MEMORY_ENCRYPTION_ALGORITHM_AES_XTS_128',
      'MEMORY_ENCRYPTION_ALGORITHM_AES_XTS_256',
    ]).annotate({ description: 'Memory encryption algorithm.' }),
  ),
  encryptionState: Schema.optionalKey(
    Schema.Literals([
      'MEMORY_ENCRYPTION_STATE_UNSPECIFIED',
      'MEMORY_ENCRYPTION_STATE_UNKNOWN',
      'MEMORY_ENCRYPTION_STATE_DISABLED',
      'MEMORY_ENCRYPTION_STATE_TME',
      'MEMORY_ENCRYPTION_STATE_MKTME',
    ]).annotate({ description: 'The state of memory encryption on the device.' }),
  ),
  keyLength: Schema.optionalKey(
    Schema.String.annotate({ description: 'The length of the encryption keys.' }),
  ),
  maxKeys: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The maximum number of keys that can be used for encryption.',
    }),
  ),
}).annotate({
  description:
    'Memory encryption information of a device. * This field provides device information, which is static and will not change over time. * Data for this field is controlled via policy: [ReportDeviceMemoryInfo](https://chromeenterprise.google/policies/#ReportDeviceMemoryInfo) * Data Collection Frequency: At device startup * Default Data Reporting Frequency: At device startup - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: Yes * Reported for affiliated users only: N/A',
})

export type GoogleChromeManagementV1TotalMemoryEncryptionInfo = Schema.Schema.Type<
  typeof GoogleChromeManagementV1TotalMemoryEncryptionInfoSchema
>

export const GoogleChromeManagementV1MemoryInfoSchema = Schema.Struct({
  availableRamBytes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Amount of available RAM in bytes.',
      readOnly: true,
    }),
  ),
  totalMemoryEncryption: Schema.optionalKey(
    GoogleChromeManagementV1TotalMemoryEncryptionInfoSchema.annotate({
      description: 'Output only. Total memory encryption info for the device.',
      readOnly: true,
    }),
  ),
  totalRamBytes: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Total RAM in bytes.', readOnly: true }),
  ),
}).annotate({
  description:
    'Memory information of a device. * This field has both telemetry and device information: - `totalRamBytes` - Device information - `availableRamBytes` - Telemetry information - `totalMemoryEncryption` - Device information * Data for this field is controlled via policy: [ReportDeviceMemoryInfo](https://chromeenterprise.google/policies/#ReportDeviceMemoryInfo) * Data Collection Frequency: - `totalRamBytes` - Only at upload - `availableRamBytes` - Every 10 minutes - `totalMemoryEncryption` - at device startup * Default Data Reporting Frequency: - `totalRamBytes` - 3 hours - `availableRamBytes` - 3 hours - `totalMemoryEncryption` - at device startup - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: only for `totalMemoryEncryption` * Reported for affiliated users only: N/A',
})

export type GoogleChromeManagementV1MemoryInfo = Schema.Schema.Type<
  typeof GoogleChromeManagementV1MemoryInfoSchema
>

export const GoogleChromeManagementV1MemoryStatusReportSchema = Schema.Struct({
  pageFaults: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Number of page faults during this collection',
      readOnly: true,
    }),
  ),
  reportTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The timestamp in milliseconds representing time at which this report was sampled.',
      readOnly: true,
    }),
  ),
  sampleFrequency: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Frequency the report is sampled.',
      readOnly: true,
    }),
  ),
  systemRamFreeBytes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Amount of free RAM in bytes (unreliable due to Garbage Collection).',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Contains samples of memory status reports. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDeviceMemoryInfo](https://chromeenterprise.google/policies/#ReportDeviceMemoryInfo) * Data Collection Frequency: Only at upload, SystemRamFreeByes is collected every 10 minutes * Default Data Reporting Frequency: Every 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
})

export type GoogleChromeManagementV1MemoryStatusReport = Schema.Schema.Type<
  typeof GoogleChromeManagementV1MemoryStatusReportSchema
>

export const GoogleChromeManagementV1NetworkDiagnosticsReportSchema = Schema.Struct({
  httpsLatencyData: Schema.optionalKey(
    GoogleChromeManagementV1HttpsLatencyRoutineDataSchema.annotate({
      description: 'Output only. HTTPS latency test data.',
      readOnly: true,
    }),
  ),
  reportTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Timestamp of when the diagnostics were collected.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    "Network testing results to determine the health of the device's network connection, for example whether the HTTPS latency is high or normal.",
})

export type GoogleChromeManagementV1NetworkDiagnosticsReport = Schema.Schema.Type<
  typeof GoogleChromeManagementV1NetworkDiagnosticsReportSchema
>

export const GoogleChromeManagementV1NetworkDeviceSchema = Schema.Struct({
  iccid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. The integrated circuit card ID associated with the device's sim card.",
      readOnly: true,
    }),
  ),
  imei: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. IMEI (if applicable) of the corresponding network device.',
      readOnly: true,
    }),
  ),
  macAddress: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. MAC address (if applicable) of the corresponding network device.',
      readOnly: true,
    }),
  ),
  mdn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. The mobile directory number associated with the device's sim card.",
      readOnly: true,
    }),
  ),
  meid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. MEID (if applicable) of the corresponding network device.',
      readOnly: true,
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'NETWORK_DEVICE_TYPE_UNSPECIFIED',
      'CELLULAR_DEVICE',
      'ETHERNET_DEVICE',
      'WIFI_DEVICE',
    ]).annotate({ description: 'Output only. Network device type.', readOnly: true }),
  ),
}).annotate({
  description:
    'Details about the network device. * This field provides device information, which is static and will not change over time. * Data for this field is controlled via policy: [ReportNetworkDeviceConfiguration](https://chromeenterprise.google/policies/#ReportNetworkDeviceConfiguration) * Data Collection Frequency: At device startup * Default Data Reporting Frequency: At device startup - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: Yes * Reported for affiliated users only: N/A',
})

export type GoogleChromeManagementV1NetworkDevice = Schema.Schema.Type<
  typeof GoogleChromeManagementV1NetworkDeviceSchema
>

export const GoogleChromeManagementV1NetworkInfoSchema = Schema.Struct({
  networkDevices: Schema.optionalKey(
    Schema.Array(GoogleChromeManagementV1NetworkDeviceSchema).annotate({
      description: 'Output only. List of network devices.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Network device information. * This field provides device information, which is static and will not change over time. * Data for this field is controlled via policy: [ReportNetworkDeviceConfiguration](https://chromeenterprise.google/policies/#ReportNetworkDeviceConfiguration) * Data Collection Frequency: At device startup * Default Data Reporting Frequency: At device startup - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: Yes * Reported for affiliated users only: N/A',
})

export type GoogleChromeManagementV1NetworkInfo = Schema.Schema.Type<
  typeof GoogleChromeManagementV1NetworkInfoSchema
>

export const GoogleChromeManagementV1NetworkStatusReportSchema = Schema.Struct({
  connectionState: Schema.optionalKey(
    Schema.Literals([
      'NETWORK_CONNECTION_STATE_UNSPECIFIED',
      'ONLINE',
      'CONNECTED',
      'PORTAL',
      'CONNECTING',
      'NOT_CONNECTED',
    ]).annotate({
      description: 'Output only. Current connection state of the network.',
      readOnly: true,
    }),
  ),
  connectionType: Schema.optionalKey(
    Schema.Literals([
      'NETWORK_TYPE_UNSPECIFIED',
      'CELLULAR',
      'ETHERNET',
      'TETHER',
      'VPN',
      'WIFI',
    ]).annotate({ description: 'Output only. Network connection type.', readOnly: true }),
  ),
  encryptionOn: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Whether the wifi encryption key is turned off.',
      readOnly: true,
    }),
  ),
  gatewayIpAddress: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Gateway IP address.', readOnly: true }),
  ),
  guid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Network connection guid.',
      readOnly: true,
    }),
  ),
  lanIpAddress: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. LAN IP address.', readOnly: true }),
  ),
  receivingBitRateMbps: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Receiving bit rate measured in Megabits per second.',
      readOnly: true,
    }),
  ),
  reportTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time at which the network state was reported.',
      readOnly: true,
    }),
  ),
  sampleFrequency: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Frequency the report is sampled.',
      readOnly: true,
    }),
  ),
  signalStrengthDbm: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Signal strength for wireless networks measured in decibels.',
      readOnly: true,
    }),
  ),
  transmissionBitRateMbps: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Transmission bit rate measured in Megabits per second.',
      readOnly: true,
    }),
  ),
  transmissionPowerDbm: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Transmission power measured in decibels.',
      readOnly: true,
    }),
  ),
  wifiLinkQuality: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Wifi link quality. Value ranges from [0, 70]. 0 indicates no signal and 70 indicates a strong signal.',
      readOnly: true,
    }),
  ),
  wifiPowerManagementEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Output only. Wifi power management enabled',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'State of visible/configured networks. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportNetworkStatus](https://chromeenterprise.google/policies/#ReportNetworkStatus) * Data Collection Frequency: 60 minutes * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: Yes * Reported for affiliated users only: Yes',
})

export type GoogleChromeManagementV1NetworkStatusReport = Schema.Schema.Type<
  typeof GoogleChromeManagementV1NetworkStatusReportSchema
>

export const GoogleChromeManagementV1OsUpdateStatusSchema = Schema.Struct({
  lastRebootTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Timestamp of the last reboot.',
      readOnly: true,
    }),
  ),
  lastUpdateCheckTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Timestamp of the last update check.',
      readOnly: true,
    }),
  ),
  lastUpdateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Timestamp of the last successful update.',
      readOnly: true,
    }),
  ),
  newPlatformVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. New platform version of the os image being downloaded and applied. It is only set when update status is OS_IMAGE_DOWNLOAD_IN_PROGRESS or OS_UPDATE_NEED_REBOOT. Note this could be a dummy "0.0.0.0" for OS_UPDATE_NEED_REBOOT status for some edge cases, e.g. update engine is restarted without a reboot.',
      readOnly: true,
    }),
  ),
  newRequestedPlatformVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. New requested platform version from the pending updated kiosk app.',
      readOnly: true,
    }),
  ),
  updateState: Schema.optionalKey(
    Schema.Literals([
      'UPDATE_STATE_UNSPECIFIED',
      'OS_IMAGE_DOWNLOAD_NOT_STARTED',
      'OS_IMAGE_DOWNLOAD_IN_PROGRESS',
      'OS_UPDATE_NEED_REBOOT',
    ]).annotate({ description: 'Output only. Current state of the os update.', readOnly: true }),
  ),
}).annotate({
  description:
    'Contains information regarding the current OS update status. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDeviceOsUpdateStatus](https://chromeenterprise.google/policies/#ReportDeviceOsUpdateStatus) * Data Collection Frequency: Only at Upload * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
})

export type GoogleChromeManagementV1OsUpdateStatus = Schema.Schema.Type<
  typeof GoogleChromeManagementV1OsUpdateStatusSchema
>

export const GoogleChromeManagementV1UsbPeripheralReportSchema = Schema.Struct({
  categories: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Output only. Categories the device belongs to https://www.usb.org/defined-class-codes',
      readOnly: true,
    }),
  ),
  classId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Class ID https://www.usb.org/defined-class-codes',
      readOnly: true,
    }),
  ),
  firmwareVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Firmware version', readOnly: true }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Device name, model name, or product name',
      readOnly: true,
    }),
  ),
  pid: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Product ID',
      readOnly: true,
    }),
  ),
  subclassId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Subclass ID https://www.usb.org/defined-class-codes',
      readOnly: true,
    }),
  ),
  vendor: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Vendor name', readOnly: true }),
  ),
  vid: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. Vendor ID',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'USB connected peripheral report.' })

export type GoogleChromeManagementV1UsbPeripheralReport = Schema.Schema.Type<
  typeof GoogleChromeManagementV1UsbPeripheralReportSchema
>

export const GoogleChromeManagementV1PeripheralsReportSchema = Schema.Struct({
  reportTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Timestamp of when the report was collected.',
      readOnly: true,
    }),
  ),
  usbPeripheralReport: Schema.optionalKey(
    Schema.Array(GoogleChromeManagementV1UsbPeripheralReportSchema).annotate({
      description: 'Reports of all usb connected devices.',
    }),
  ),
}).annotate({ description: 'Peripherals report.' })

export type GoogleChromeManagementV1PeripheralsReport = Schema.Schema.Type<
  typeof GoogleChromeManagementV1PeripheralsReportSchema
>

export const GoogleChromeManagementV1StorageInfoDiskVolumeSchema = Schema.Struct({
  storageFreeBytes: Schema.optionalKey(
    Schema.String.annotate({ description: 'Free storage space in bytes.' }),
  ),
  storageTotalBytes: Schema.optionalKey(
    Schema.String.annotate({ description: 'Total storage space in bytes.' }),
  ),
  volumeId: Schema.optionalKey(Schema.String.annotate({ description: 'Disk volume id.' })),
}).annotate({ description: 'Information for disk volumes' })

export type GoogleChromeManagementV1StorageInfoDiskVolume = Schema.Schema.Type<
  typeof GoogleChromeManagementV1StorageInfoDiskVolumeSchema
>

export const GoogleChromeManagementV1StorageInfoSchema = Schema.Struct({
  availableDiskBytes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The available space for user data storage in the device in bytes.',
    }),
  ),
  totalDiskBytes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The total space for user data storage in the device in bytes.',
    }),
  ),
  volume: Schema.optionalKey(
    Schema.Array(GoogleChromeManagementV1StorageInfoDiskVolumeSchema).annotate({
      description: 'Information for disk volumes',
    }),
  ),
}).annotate({
  description:
    'Status data for storage. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDeviceStorageStatus](https://chromeenterprise.google/policies/#ReportDeviceStorageStatus) * Data Collection Frequency: Only at Upload * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
})

export type GoogleChromeManagementV1StorageInfo = Schema.Schema.Type<
  typeof GoogleChromeManagementV1StorageInfoSchema
>

export const GoogleChromeManagementV1StorageStatusReportSchema = Schema.Struct({
  disk: Schema.optionalKey(
    Schema.Array(GoogleChromeManagementV1DiskInfoSchema).annotate({
      description: 'Output only. Reports on disk.',
      readOnly: true,
    }),
  ),
  reportTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Timestamp of when the sample was collected on device',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Status data for storage. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDeviceStorageStatus](https://chromeenterprise.google/policies/#ReportDeviceStorageStatus) * Data Collection Frequency: Only at Upload * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
})

export type GoogleChromeManagementV1StorageStatusReport = Schema.Schema.Type<
  typeof GoogleChromeManagementV1StorageStatusReportSchema
>

export const GoogleChromeManagementV1ThunderboltInfoSchema = Schema.Struct({
  securityLevel: Schema.optionalKey(
    Schema.Literals([
      'THUNDERBOLT_SECURITY_LEVEL_UNSPECIFIED',
      'THUNDERBOLT_SECURITY_NONE_LEVEL',
      'THUNDERBOLT_SECURITY_USER_LEVEL',
      'THUNDERBOLT_SECURITY_SECURE_LEVEL',
      'THUNDERBOLT_SECURITY_DP_ONLY_LEVEL',
      'THUNDERBOLT_SECURITY_USB_ONLY_LEVEL',
      'THUNDERBOLT_SECURITY_NO_PCIE_LEVEL',
    ]).annotate({ description: 'Security level of the Thunderbolt bus.' }),
  ),
}).annotate({
  description:
    'Thunderbolt bus info. * This field provides device information, which is static and will not change over time. * Data for this field is controlled via policy: [ReportDeviceSecurityStatus](https://chromeenterprise.google/policies/#ReportDeviceSecurityStatus) * Data Collection Frequency: At device startup * Default Data Reporting Frequency: At device startup - Policy Controlled: No * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: Yes * Reported for affiliated users only: N/A',
})

export type GoogleChromeManagementV1ThunderboltInfo = Schema.Schema.Type<
  typeof GoogleChromeManagementV1ThunderboltInfoSchema
>

export const GoogleChromeManagementV1TelemetryDeviceSchema = Schema.Struct({
  audioStatusReport: Schema.optionalKey(
    Schema.Array(GoogleChromeManagementV1AudioStatusReportSchema).annotate({
      description:
        'Output only. Audio reports collected periodically sorted in a decreasing order of report_time.',
      readOnly: true,
    }),
  ),
  batteryInfo: Schema.optionalKey(
    Schema.Array(GoogleChromeManagementV1BatteryInfoSchema).annotate({
      description: 'Output only. Information on battery specs for the device.',
      readOnly: true,
    }),
  ),
  batteryStatusReport: Schema.optionalKey(
    Schema.Array(GoogleChromeManagementV1BatteryStatusReportSchema).annotate({
      description: 'Output only. Battery reports collected periodically.',
      readOnly: true,
    }),
  ),
  bootPerformanceReport: Schema.optionalKey(
    Schema.Array(GoogleChromeManagementV1BootPerformanceReportSchema).annotate({
      description: 'Output only. Boot performance reports of the device.',
      readOnly: true,
    }),
  ),
  cpuInfo: Schema.optionalKey(
    Schema.Array(GoogleChromeManagementV1CpuInfoSchema).annotate({
      description: 'Output only. Information regarding CPU specs for the device.',
      readOnly: true,
    }),
  ),
  cpuStatusReport: Schema.optionalKey(
    Schema.Array(GoogleChromeManagementV1CpuStatusReportSchema).annotate({
      description:
        'Output only. CPU status reports collected periodically sorted in a decreasing order of report_time.',
      readOnly: true,
    }),
  ),
  customer: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Google Workspace Customer whose enterprise enrolled the device.',
      readOnly: true,
    }),
  ),
  deviceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. The unique Directory API ID of the device. This value is the same as the Admin Console's Directory API ID in the ChromeOS Devices tab",
      readOnly: true,
    }),
  ),
  graphicsInfo: Schema.optionalKey(
    GoogleChromeManagementV1GraphicsInfoSchema.annotate({
      description:
        'Output only. Contains information regarding Graphic peripherals for the device.',
      readOnly: true,
    }),
  ),
  graphicsStatusReport: Schema.optionalKey(
    Schema.Array(GoogleChromeManagementV1GraphicsStatusReportSchema).annotate({
      description: 'Output only. Graphics reports collected periodically.',
      readOnly: true,
    }),
  ),
  memoryInfo: Schema.optionalKey(
    GoogleChromeManagementV1MemoryInfoSchema.annotate({
      description: 'Output only. Information regarding memory specs for the device.',
      readOnly: true,
    }),
  ),
  memoryStatusReport: Schema.optionalKey(
    Schema.Array(GoogleChromeManagementV1MemoryStatusReportSchema).annotate({
      description:
        'Output only. Memory status reports collected periodically sorted decreasing by report_time.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Resource name of the device.',
      readOnly: true,
    }),
  ),
  networkDiagnosticsReport: Schema.optionalKey(
    Schema.Array(GoogleChromeManagementV1NetworkDiagnosticsReportSchema).annotate({
      description: 'Output only. Network diagnostics collected periodically.',
      readOnly: true,
    }),
  ),
  networkInfo: Schema.optionalKey(
    GoogleChromeManagementV1NetworkInfoSchema.annotate({
      description: 'Output only. Network devices information.',
      readOnly: true,
    }),
  ),
  networkStatusReport: Schema.optionalKey(
    Schema.Array(GoogleChromeManagementV1NetworkStatusReportSchema).annotate({
      description: 'Output only. Network specs collected periodically.',
      readOnly: true,
    }),
  ),
  orgUnitId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Organization unit ID of the device.',
      readOnly: true,
    }),
  ),
  osUpdateStatus: Schema.optionalKey(
    Schema.Array(GoogleChromeManagementV1OsUpdateStatusSchema).annotate({
      description: 'Output only. Contains relevant information regarding ChromeOS update status.',
      readOnly: true,
    }),
  ),
  peripheralsReport: Schema.optionalKey(
    Schema.Array(GoogleChromeManagementV1PeripheralsReportSchema).annotate({
      description:
        'Output only. Peripherals reports collected periodically sorted in a decreasing order of report_time.',
      readOnly: true,
    }),
  ),
  serialNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. Device serial number. This value is the same as the Admin Console's Serial Number in the ChromeOS Devices tab.",
      readOnly: true,
    }),
  ),
  storageInfo: Schema.optionalKey(
    GoogleChromeManagementV1StorageInfoSchema.annotate({
      description: 'Output only. Information of storage specs for the device.',
      readOnly: true,
    }),
  ),
  storageStatusReport: Schema.optionalKey(
    Schema.Array(GoogleChromeManagementV1StorageStatusReportSchema).annotate({
      description: 'Output only. Storage reports collected periodically.',
      readOnly: true,
    }),
  ),
  thunderboltInfo: Schema.optionalKey(
    Schema.Array(GoogleChromeManagementV1ThunderboltInfoSchema).annotate({
      description: 'Output only. Information on Thunderbolt bus.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Telemetry data collected from a managed device.' })

export type GoogleChromeManagementV1TelemetryDevice = Schema.Schema.Type<
  typeof GoogleChromeManagementV1TelemetryDeviceSchema
>

export const GoogleChromeManagementV1ListTelemetryDevicesResponseSchema = Schema.Struct({
  devices: Schema.optionalKey(
    Schema.Array(GoogleChromeManagementV1TelemetryDeviceSchema).annotate({
      description: 'Telemetry devices returned in the response.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'Token to specify next page in the list.' }),
  ),
})

export type GoogleChromeManagementV1ListTelemetryDevicesResponse = Schema.Schema.Type<
  typeof GoogleChromeManagementV1ListTelemetryDevicesResponseSchema
>

export const GoogleChromeManagementV1TelemetryAudioSevereUnderrunEventSchema = Schema.Struct(
  {},
).annotate({
  description:
    '`TelemetryAudioSevereUnderrunEvent` is triggered when a audio devices run out of buffer data for more than 5 seconds.',
})

export type GoogleChromeManagementV1TelemetryAudioSevereUnderrunEvent = Schema.Schema.Type<
  typeof GoogleChromeManagementV1TelemetryAudioSevereUnderrunEventSchema
>

export const GoogleChromeManagementV1TelemetryDeviceInfoSchema = Schema.Struct({
  deviceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. The unique Directory API ID of the device. This value is the same as the Admin Console's Directory API ID in the ChromeOS Devices tab.",
      readOnly: true,
    }),
  ),
  orgUnitId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Organization unit ID of the device.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Information about a device associated with telemetry data.' })

export type GoogleChromeManagementV1TelemetryDeviceInfo = Schema.Schema.Type<
  typeof GoogleChromeManagementV1TelemetryDeviceInfoSchema
>

export const GoogleChromeManagementV1TelemetryHttpsLatencyChangeEventSchema = Schema.Struct({
  httpsLatencyRoutineData: Schema.optionalKey(
    GoogleChromeManagementV1HttpsLatencyRoutineDataSchema.annotate({
      description: 'HTTPS latency routine data that triggered the event.',
    }),
  ),
  httpsLatencyState: Schema.optionalKey(
    Schema.Literals(['HTTPS_LATENCY_STATE_UNSPECIFIED', 'RECOVERY', 'PROBLEM']).annotate({
      description: 'Current HTTPS latency state.',
    }),
  ),
}).annotate({
  description:
    'Https latency routine is run periodically and `TelemetryHttpsLatencyChangeEvent` is triggered if a latency problem was detected or if the device has recovered from a latency problem..',
})

export type GoogleChromeManagementV1TelemetryHttpsLatencyChangeEvent = Schema.Schema.Type<
  typeof GoogleChromeManagementV1TelemetryHttpsLatencyChangeEventSchema
>

export const GoogleChromeManagementV1TelemetryUsbPeripheralsEventSchema = Schema.Struct({
  usbPeripheralReport: Schema.optionalKey(
    Schema.Array(GoogleChromeManagementV1UsbPeripheralReportSchema).annotate({
      description: 'List of usb devices that were either added or removed.',
    }),
  ),
}).annotate({
  description:
    '`TelemetryUsbPeripheralsEvent` is triggered USB devices are either added or removed.',
})

export type GoogleChromeManagementV1TelemetryUsbPeripheralsEvent = Schema.Schema.Type<
  typeof GoogleChromeManagementV1TelemetryUsbPeripheralsEventSchema
>

export const GoogleChromeManagementV1TelemetryUserInfoSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({ description: "Output only. User's email.", readOnly: true }),
  ),
  orgUnitId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Organization unit ID of the user.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Information about a user associated with telemetry data.' })

export type GoogleChromeManagementV1TelemetryUserInfo = Schema.Schema.Type<
  typeof GoogleChromeManagementV1TelemetryUserInfoSchema
>

export const GoogleChromeManagementV1TelemetryEventSchema = Schema.Struct({
  audioSevereUnderrunEvent: Schema.optionalKey(
    GoogleChromeManagementV1TelemetryAudioSevereUnderrunEventSchema.annotate({
      description:
        'Output only. Payload for audio severe underrun event. Present only when the `event_type` field is `AUDIO_SEVERE_UNDERRUN`.',
      readOnly: true,
    }),
  ),
  device: Schema.optionalKey(
    GoogleChromeManagementV1TelemetryDeviceInfoSchema.annotate({
      description: 'Output only. Information about the device associated with the event.',
      readOnly: true,
    }),
  ),
  eventType: Schema.optionalKey(
    Schema.Literals([
      'EVENT_TYPE_UNSPECIFIED',
      'AUDIO_SEVERE_UNDERRUN',
      'USB_ADDED',
      'USB_REMOVED',
      'NETWORK_HTTPS_LATENCY_CHANGE',
    ]).annotate({ description: 'The event type of the current event.' }),
  ),
  httpsLatencyChangeEvent: Schema.optionalKey(
    GoogleChromeManagementV1TelemetryHttpsLatencyChangeEventSchema.annotate({
      description:
        'Output only. Payload for HTTPS latency change event. Present only when `event_type` is `NETWORK_HTTPS_LATENCY_CHANGE`.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Resource name of the event.',
      readOnly: true,
    }),
  ),
  reportTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timestamp that represents when the event was reported.',
    }),
  ),
  usbPeripheralsEvent: Schema.optionalKey(
    GoogleChromeManagementV1TelemetryUsbPeripheralsEventSchema.annotate({
      description:
        'Output only. Payload for usb peripherals event. Present only when the `event_type` field is either `USB_ADDED` or `USB_REMOVED`.',
      readOnly: true,
    }),
  ),
  user: Schema.optionalKey(
    GoogleChromeManagementV1TelemetryUserInfoSchema.annotate({
      description: 'Output only. Information about the user associated with the event.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Telemetry data reported by a managed device.' })

export type GoogleChromeManagementV1TelemetryEvent = Schema.Schema.Type<
  typeof GoogleChromeManagementV1TelemetryEventSchema
>

export const GoogleChromeManagementV1ListTelemetryEventsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'Token to specify next page in the list.' }),
  ),
  telemetryEvents: Schema.optionalKey(
    Schema.Array(GoogleChromeManagementV1TelemetryEventSchema).annotate({
      description: 'Telemetry events returned in the response.',
    }),
  ),
}).annotate({ description: 'Response message for listing telemetry events for a customer.' })

export type GoogleChromeManagementV1ListTelemetryEventsResponse = Schema.Schema.Type<
  typeof GoogleChromeManagementV1ListTelemetryEventsResponseSchema
>

export const GoogleChromeManagementV1TelemetryUserDeviceSchema = Schema.Struct({
  audioStatusReport: Schema.optionalKey(
    Schema.Array(GoogleChromeManagementV1AudioStatusReportSchema).annotate({
      description:
        'Output only. Audio reports collected periodically sorted in a decreasing order of report_time.',
      readOnly: true,
    }),
  ),
  deviceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The unique Directory API ID of the device. This value is the same as the Admin Console's Directory API ID in the ChromeOS Devices tab.",
    }),
  ),
  peripheralsReport: Schema.optionalKey(
    Schema.Array(GoogleChromeManagementV1PeripheralsReportSchema).annotate({
      description:
        'Output only. Peripherals reports collected periodically sorted in a decreasing order of report_time.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Telemetry data collected for a managed user and device.' })

export type GoogleChromeManagementV1TelemetryUserDevice = Schema.Schema.Type<
  typeof GoogleChromeManagementV1TelemetryUserDeviceSchema
>

export const GoogleChromeManagementV1TelemetryUserSchema = Schema.Struct({
  customer: Schema.optionalKey(
    Schema.String.annotate({
      description: 'G Suite Customer whose enterprise enrolled the device.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Resource name of the user.' })),
  orgUnitId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Organization unit of the user.' }),
  ),
  userDevice: Schema.optionalKey(
    Schema.Array(GoogleChromeManagementV1TelemetryUserDeviceSchema).annotate({
      description: 'Telemetry data collected from a managed user and device.',
    }),
  ),
  userEmail: Schema.optionalKey(
    Schema.String.annotate({ description: 'Email address of the user.' }),
  ),
  userId: Schema.optionalKey(Schema.String.annotate({ description: 'Directory ID of the user.' })),
}).annotate({ description: 'Telemetry data collected from a managed user.' })

export type GoogleChromeManagementV1TelemetryUser = Schema.Schema.Type<
  typeof GoogleChromeManagementV1TelemetryUserSchema
>

export const GoogleChromeManagementV1ListTelemetryUsersResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'Token to specify next page in the list.' }),
  ),
  telemetryUsers: Schema.optionalKey(
    Schema.Array(GoogleChromeManagementV1TelemetryUserSchema).annotate({
      description: 'Telemetry users returned in the response.',
    }),
  ),
}).annotate({ description: 'Response message for listing telemetry users for a customer.' })

export type GoogleChromeManagementV1ListTelemetryUsersResponse = Schema.Schema.Type<
  typeof GoogleChromeManagementV1ListTelemetryUsersResponseSchema
>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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
  param: Schema.toStandardSchemaV1(Schema.Struct({ customer: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      orgUnitId: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleChromeManagementV1CountChromeAppRequestsResponseSchema),
})

export const getV1CustomerReportsCountChromeBrowsersNeedingAttentionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customer: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      orgUnitId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    GoogleChromeManagementV1CountChromeBrowsersNeedingAttentionResponseSchema,
  ),
})

export const getV1CustomerReportsCountChromeDevicesReachingAutoExpirationDateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ customer: Schema.String })),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
        maxAueDate: Schema.optionalKey(Schema.String),
        minAueDate: Schema.optionalKey(Schema.String),
        orgUnitId: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      GoogleChromeManagementV1CountChromeDevicesReachingAutoExpirationDateResponseSchema,
    ),
  })

export const getV1CustomerReportsCountChromeDevicesThatNeedAttentionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customer: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      orgUnitId: Schema.optionalKey(Schema.String),
      readMask: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    GoogleChromeManagementV1CountChromeDevicesThatNeedAttentionResponseSchema,
  ),
})

export const getV1CustomerReportsCountChromeHardwareFleetDevicesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customer: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      orgUnitId: Schema.optionalKey(Schema.String),
      readMask: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    GoogleChromeManagementV1CountChromeHardwareFleetDevicesResponseSchema,
  ),
})

export const getV1CustomerReportsCountChromeVersionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customer: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      orgUnitId: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleChromeManagementV1CountChromeVersionsResponseSchema),
})

export const getV1CustomerReportsCountInstalledAppsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customer: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      orgUnitId: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleChromeManagementV1CountInstalledAppsResponseSchema),
})

export const getV1CustomerReportsFindInstalledAppDevicesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customer: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      appId: Schema.optionalKey(Schema.String),
      appType: Schema.optionalKey(
        Schema.Literals([
          'APP_TYPE_UNSPECIFIED',
          'EXTENSION',
          'APP',
          'THEME',
          'HOSTED_APP',
          'ANDROID_APP',
        ]),
      ),
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      orgUnitId: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    GoogleChromeManagementV1FindInstalledAppDevicesResponseSchema,
  ),
})

export const getV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      readMask: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleChromeManagementV1TelemetryUserSchema),
})

export const getV1ParentTelemetryDevicesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      readMask: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleChromeManagementV1ListTelemetryDevicesResponseSchema),
})

export const getV1ParentTelemetryEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      readMask: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleChromeManagementV1ListTelemetryEventsResponseSchema),
})

export const getV1ParentTelemetryUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      readMask: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleChromeManagementV1ListTelemetryUsersResponseSchema),
})

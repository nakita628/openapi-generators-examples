import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const GoogleChromeManagementV1AndroidAppPermissionSchema = type({
  'type?': type('string').describe('Output only. The type of the permission.'),
}).describe('Permission requested by an Android app.')

export type GoogleChromeManagementV1AndroidAppPermission =
  typeof GoogleChromeManagementV1AndroidAppPermissionSchema.infer

export const GoogleChromeManagementV1AndroidAppInfoSchema = type({
  'permissions?': type(GoogleChromeManagementV1AndroidAppPermissionSchema)
    .array()
    .describe('Output only. Permissions requested by an Android app.'),
}).describe('Android app information.')

export type GoogleChromeManagementV1AndroidAppInfo =
  typeof GoogleChromeManagementV1AndroidAppInfoSchema.infer

export const GoogleChromeManagementV1ChromeAppPermissionSchema = type({
  'accessUserData?': type('boolean').describe(
    'Output only. If available, whether this permissions grants the app/extension access to user data.',
  ),
  'documentationUri?': type('string').describe(
    'Output only. If available, a URI to a page that has documentation for the current permission.',
  ),
  'type?': type('string').describe('Output only. The type of the permission.'),
}).describe('Permission requested by a Chrome app or extension.')

export type GoogleChromeManagementV1ChromeAppPermission =
  typeof GoogleChromeManagementV1ChromeAppPermissionSchema.infer

export const GoogleChromeManagementV1ChromeAppSiteAccessSchema = type({
  'hostMatch?': type('string').describe(
    'Output only. This can contain very specific hosts, or patterns like "*.com" for instance.',
  ),
}).describe('Represent one host permission.')

export type GoogleChromeManagementV1ChromeAppSiteAccess =
  typeof GoogleChromeManagementV1ChromeAppSiteAccessSchema.infer

export const GoogleChromeManagementV1ChromeAppInfoSchema = type({
  'googleOwned?': type('boolean').describe(
    'Output only. Whether the app or extension is built and maintained by Google. Version-specific field that will only be set when the requested app version is found.',
  ),
  'isCwsHosted?': type('boolean').describe(
    'Output only. Whether the app or extension is in a published state in the Chrome Web Store.',
  ),
  'isExtensionPolicySupported?': type('boolean').describe(
    'Output only. Whether an app supports policy for extensions.',
  ),
  'isKioskOnly?': type('boolean').describe(
    'Output only. Whether the app is only for Kiosk mode on ChromeOS devices',
  ),
  'isTheme?': type('boolean').describe('Output only. Whether the app or extension is a theme.'),
  'kioskEnabled?': type('boolean').describe(
    'Output only. Whether this app is enabled for Kiosk mode on ChromeOS devices',
  ),
  'minUserCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. The minimum number of users using this app.',
  ),
  'permissions?': type(GoogleChromeManagementV1ChromeAppPermissionSchema)
    .array()
    .describe(
      'Output only. Every custom permission requested by the app. Version-specific field that will only be set when the requested app version is found.',
    ),
  'siteAccess?': type(GoogleChromeManagementV1ChromeAppSiteAccessSchema)
    .array()
    .describe(
      'Output only. Every permission giving access to domains or broad host patterns. ( e.g. www.google.com). This includes the matches from content scripts as well as hosts in the permissions node of the manifest. Version-specific field that will only be set when the requested app version is found.',
    ),
  'supportEnabled?': type('boolean').describe(
    'Output only. The app developer has enabled support for their app. Version-specific field that will only be set when the requested app version is found.',
  ),
  'type?': type("'ITEM_TYPE_UNSPECIFIED' | 'EXTENSION' | 'OTHERS'").describe(
    'Output only. Types of an item in the Chrome Web Store',
  ),
}).describe('Chrome Web Store app information.')

export type GoogleChromeManagementV1ChromeAppInfo =
  typeof GoogleChromeManagementV1ChromeAppInfoSchema.infer

export const GoogleRpcStatusSchema = type({
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The status code, which should be an enum value of google.rpc.Code.',
  ),
  'details?': type(
    type({
      '[string]': type('unknown').describe(
        'Properties of the object. Contains field @type with type URL.',
      ),
    }),
  )
    .array()
    .describe(
      'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    ),
  'message?': type('string').describe(
    'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
  ),
}).describe(
  'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
)

export type GoogleRpcStatus = typeof GoogleRpcStatusSchema.infer

export const GoogleChromeManagementV1AppDetailsSchema = type({
  'androidAppInfo?': GoogleChromeManagementV1AndroidAppInfoSchema.describe(
    'Output only. Android app information.',
  ),
  'appId?': type('string').describe(
    'Output only. Unique store identifier for the item. Examples: "gmbmikajjgmnabiglmofipeabaddhgne" for the Save to Google Drive Chrome extension, "com.google.android.apps.docs" for the Google Drive Android app.',
  ),
  'chromeAppInfo?': GoogleChromeManagementV1ChromeAppInfoSchema.describe(
    'Output only. Chrome Web Store app information.',
  ),
  'description?': type('string').describe("Output only. App's description."),
  'detailUri?': type('string').describe('Output only. The uri for the detail page of the item.'),
  'displayName?': type('string').describe("Output only. App's display name."),
  'firstPublishTime?': type('string').describe('Output only. First published time.'),
  'homepageUri?': type('string').describe('Output only. Home page or Website uri.'),
  'iconUri?': type('string').describe(
    'Output only. A link to an image that can be used as an icon for the product.',
  ),
  'isPaidApp?': type('boolean').describe(
    'Output only. Indicates if the app has to be paid for OR has paid content.',
  ),
  'latestPublishTime?': type('string').describe('Output only. Latest published time.'),
  'name?': type('string').describe(
    'Output only. Format: name=customers/{customer_id}/apps/{chrome|android|web}/{app_id}@{version}',
  ),
  'privacyPolicyUri?': type('string').describe(
    'Output only. The URI pointing to the privacy policy of the app, if it was provided by the developer. Version-specific field that will only be set when the requested app version is found.',
  ),
  'publisher?': type('string').describe('Output only. The publisher of the item.'),
  'reviewNumber?': type('string').describe(
    'Output only. Number of reviews received. Chrome Web Store review information will always be for the latest version of an app.',
  ),
  'reviewRating?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe(
      'Output only. The rating of the app (on 5 stars). Chrome Web Store review information will always be for the latest version of an app.',
    ),
  'revisionId?': type('string').describe(
    'Output only. App version. A new revision is committed whenever a new version of the app is published.',
  ),
  'serviceError?': GoogleRpcStatusSchema.describe(
    'Output only. Information about a partial service error if applicable.',
  ),
  'type?': type("'APP_ITEM_TYPE_UNSPECIFIED' | 'CHROME' | 'ANDROID' | 'WEB'").describe(
    'Output only. App type.',
  ),
}).describe('Resource representing app details.')

export type GoogleChromeManagementV1AppDetails =
  typeof GoogleChromeManagementV1AppDetailsSchema.infer

export const GoogleChromeManagementV1AudioStatusReportSchema = type({
  'inputDevice?': type('string').describe("Output only. Active input device's name."),
  'inputGain?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Output only. Active input device's gain in [0, 100].",
  ),
  'inputMute?': type('boolean').describe('Output only. Is active input device mute or not.'),
  'outputDevice?': type('string').describe("Output only. Active output device's name."),
  'outputMute?': type('boolean').describe('Output only. Is active output device mute or not.'),
  'outputVolume?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Output only. Active output device's volume in [0, 100].",
  ),
  'reportTime?': type('string').describe(
    'Output only. Timestamp of when the sample was collected on device.',
  ),
}).describe(
  'Status data for storage. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDeviceAudioStatus](https://chromeenterprise.google/policies/#ReportDeviceAudioStatus) * Data Collection Frequency: 10 minutes * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
)

export type GoogleChromeManagementV1AudioStatusReport =
  typeof GoogleChromeManagementV1AudioStatusReportSchema.infer

export const GoogleTypeDateSchema = type({
  'day?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
  ),
  'month?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
  ),
  'year?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
  ),
}).describe(
  'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
)

export type GoogleTypeDate = typeof GoogleTypeDateSchema.infer

export const GoogleChromeManagementV1BatteryInfoSchema = type({
  'designCapacity?': type('string').describe('Output only. Design capacity (mAmpere-hours).'),
  'designMinVoltage?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Output only. Designed minimum output voltage (mV)'),
  'manufactureDate?': GoogleTypeDateSchema.describe(
    'Output only. The date the battery was manufactured.',
  ),
  'manufacturer?': type('string').describe('Output only. Battery manufacturer.'),
  'serialNumber?': type('string').describe('Output only. Battery serial number.'),
  'technology?': type('string').describe('Output only. Technology of the battery. Example: Li-ion'),
}).describe(
  'Information about the battery. * This field provides device information, which is static and will not change over time. * Data for this field is controlled via policy: [ReportDevicePowerStatus](https://chromeenterprise.google/policies/#ReportDevicePowerStatus) * Data Collection Frequency: Only at Upload * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
)

export type GoogleChromeManagementV1BatteryInfo =
  typeof GoogleChromeManagementV1BatteryInfoSchema.infer

export const GoogleChromeManagementV1BatterySampleReportSchema = type({
  'chargeRate?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. Battery charge percentage.',
  ),
  'current?': type('string').describe('Output only. Battery current (mA).'),
  'dischargeRate?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Output only. The battery discharge rate measured in mW. Positive if the battery is being discharged, negative if it's being charged.",
  ),
  'remainingCapacity?': type('string').describe(
    'Output only. Battery remaining capacity (mAmpere-hours).',
  ),
  'reportTime?': type('string').describe(
    'Output only. Timestamp of when the sample was collected on device',
  ),
  'status?': type('string').describe(
    'Output only. Battery status read from sysfs. Example: Discharging',
  ),
  'temperature?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. Temperature in Celsius degrees.',
  ),
  'voltage?': type('string').describe('Output only. Battery voltage (millivolt).'),
}).describe(
  'Sampling data for battery. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDevicePowerStatus](https://chromeenterprise.google/policies/#ReportDevicePowerStatus) * Data Collection Frequency: Only at Upload * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
)

export type GoogleChromeManagementV1BatterySampleReport =
  typeof GoogleChromeManagementV1BatterySampleReportSchema.infer

export const GoogleChromeManagementV1BatteryStatusReportSchema = type({
  'batteryHealth?': type(
    "'BATTERY_HEALTH_UNSPECIFIED' | 'BATTERY_HEALTH_NORMAL' | 'BATTERY_REPLACE_SOON' | 'BATTERY_REPLACE_NOW'",
  ).describe('Output only. Battery health.'),
  'cycleCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. Cycle count.',
  ),
  'fullChargeCapacity?': type('string').describe(
    'Output only. Full charge capacity (mAmpere-hours).',
  ),
  'reportTime?': type('string').describe(
    'Output only. Timestamp of when the sample was collected on device',
  ),
  'sample?': type(GoogleChromeManagementV1BatterySampleReportSchema)
    .array()
    .describe(
      'Output only. Sampling data for the battery sorted in a decreasing order of report_time.',
    ),
  'serialNumber?': type('string').describe('Output only. Battery serial number.'),
}).describe(
  'Status data for battery. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDevicePowerStatus](https://chromeenterprise.google/policies/#ReportDevicePowerStatus) * Data Collection Frequency: Only at Upload * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
)

export type GoogleChromeManagementV1BatteryStatusReport =
  typeof GoogleChromeManagementV1BatteryStatusReportSchema.infer

export const GoogleChromeManagementV1BootPerformanceReportSchema = type({
  'bootUpDuration?': type('string').describe('Total time to boot up.'),
  'bootUpTime?': type('string').describe('The timestamp when power came on.'),
  'reportTime?': type('string').describe('Timestamp when the report was collected.'),
  'shutdownDuration?': type('string').describe('Total time since shutdown start to power off.'),
  'shutdownReason?': type(
    "'SHUTDOWN_REASON_UNSPECIFIED' | 'USER_REQUEST' | 'SYSTEM_UPDATE' | 'LOW_BATTERY' | 'OTHER'",
  ).describe('The shutdown reason.'),
  'shutdownTime?': type('string').describe('The timestamp when shutdown.'),
}).describe(
  'Boot performance report of a device. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDeviceBootMode](https://chromeenterprise.google/policies/#ReportDeviceBootMode) * Data Collection Frequency: On every boot up event * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: Yes * Reported for affiliated users only: N/A',
)

export type GoogleChromeManagementV1BootPerformanceReport =
  typeof GoogleChromeManagementV1BootPerformanceReportSchema.infer

export const GoogleChromeManagementV1BrowserVersionSchema = type({
  'channel?': type("'RELEASE_CHANNEL_UNSPECIFIED' | 'CANARY' | 'DEV' | 'BETA' | 'STABLE'").describe(
    'Output only. The release channel of the installed browser.',
  ),
  'count?': type('string').describe(
    'Output only. Count grouped by device_system and major version',
  ),
  'deviceOsVersion?': type('string').describe(
    'Output only. Version of the system-specified operating system.',
  ),
  'system?': type(
    "'DEVICE_SYSTEM_UNSPECIFIED' | 'SYSTEM_OTHER' | 'SYSTEM_ANDROID' | 'SYSTEM_IOS' | 'SYSTEM_CROS' | 'SYSTEM_WINDOWS' | 'SYSTEM_MAC' | 'SYSTEM_LINUX'",
  ).describe('Output only. The device operating system.'),
  'version?': type('string').describe('Output only. The full version of the installed browser.'),
}).describe('Describes a browser version and its install count.')

export type GoogleChromeManagementV1BrowserVersion =
  typeof GoogleChromeManagementV1BrowserVersionSchema.infer

export const GoogleChromeManagementV1ChromeAppRequestSchema = type({
  'appDetails?': type('string').describe(
    'Output only. Format: app_details=customers/{customer_id}/apps/chrome/{app_id}',
  ),
  'appId?': type('string').describe(
    'Output only. Unique store identifier for the app. Example: "gmbmikajjgmnabiglmofipeabaddhgne" for the Save to Google Drive Chrome extension.',
  ),
  'detailUri?': type('string').describe('Output only. The uri for the detail page of the item.'),
  'displayName?': type('string').describe("Output only. App's display name."),
  'iconUri?': type('string').describe(
    'Output only. A link to an image that can be used as an icon for the product.',
  ),
  'latestRequestTime?': type('string').describe(
    'Output only. The timestamp of the most recently made request for this app.',
  ),
  'requestCount?': type('string').describe('Output only. Total count of requests for this app.'),
}).describe('Details of an app installation request.')

export type GoogleChromeManagementV1ChromeAppRequest =
  typeof GoogleChromeManagementV1ChromeAppRequestSchema.infer

export const GoogleChromeManagementV1CountChromeAppRequestsResponseSchema = type({
  'nextPageToken?': type('string').describe('Token to specify the next page in the list.'),
  'requestedApps?': type(GoogleChromeManagementV1ChromeAppRequestSchema)
    .array()
    .describe('Count of requested apps matching request.'),
  'totalSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of matching app requests.',
  ),
}).describe('Response containing summary of requested app installations.')

export type GoogleChromeManagementV1CountChromeAppRequestsResponse =
  typeof GoogleChromeManagementV1CountChromeAppRequestsResponseSchema.infer

export const GoogleChromeManagementV1CountChromeBrowsersNeedingAttentionResponseSchema = type({
  'noRecentActivityCount?': type('string').describe(
    'Number of browsers that haven’t had any recent activity',
  ),
  'pendingBrowserUpdateCount?': type('string').describe(
    'Number of browsers that are pending an OS update',
  ),
  'recentlyEnrolledCount?': type('string').describe(
    'Number of browsers that have been recently enrolled',
  ),
}).describe('Response containing counts for browsers that need attention.')

export type GoogleChromeManagementV1CountChromeBrowsersNeedingAttentionResponse =
  typeof GoogleChromeManagementV1CountChromeBrowsersNeedingAttentionResponseSchema.infer

export const GoogleChromeManagementV1DeviceAueCountReportSchema = type({
  'aueMonth?': type(
    "'MONTH_UNSPECIFIED' | 'JANUARY' | 'FEBRUARY' | 'MARCH' | 'APRIL' | 'MAY' | 'JUNE' | 'JULY' | 'AUGUST' | 'SEPTEMBER' | 'OCTOBER' | 'NOVEMBER' | 'DECEMBER'",
  ).describe(
    'Enum value of month corresponding to the auto update expiration date in UTC time zone. If the device is already expired, this field is empty.',
  ),
  'aueYear?': type('string').describe(
    'Int value of year corresponding to the Auto Update Expiration date in UTC time zone. If the device is already expired, this field is empty.',
  ),
  'count?': type('string').describe('Count of devices of this model.'),
  'expired?': type('boolean').describe(
    'Boolean value for whether or not the device has already expired.',
  ),
  'model?': type('string').describe('Public model name of the devices.'),
}).describe(
  'Report for CountChromeDevicesPerAueDateResponse, contains the count of devices of a specific model and auto update expiration range.',
)

export type GoogleChromeManagementV1DeviceAueCountReport =
  typeof GoogleChromeManagementV1DeviceAueCountReportSchema.infer

export const GoogleChromeManagementV1CountChromeDevicesReachingAutoExpirationDateResponseSchema =
  type({
    'deviceAueCountReports?': type(GoogleChromeManagementV1DeviceAueCountReportSchema)
      .array()
      .describe('The list of reports sorted by auto update expiration date in ascending order.'),
  }).describe(
    'Response containing a list of devices expiring in each month of a selected time frame. Counts are grouped by model and Auto Update Expiration date.',
  )

export type GoogleChromeManagementV1CountChromeDevicesReachingAutoExpirationDateResponse =
  typeof GoogleChromeManagementV1CountChromeDevicesReachingAutoExpirationDateResponseSchema.infer

export const GoogleChromeManagementV1CountChromeDevicesThatNeedAttentionResponseSchema = type({
  'noRecentPolicySyncCount?': type('string').describe(
    'Number of ChromeOS devices have not synced policies in the past 28 days.',
  ),
  'noRecentUserActivityCount?': type('string').describe(
    'Number of ChromeOS devices that have not seen any user activity in the past 28 days.',
  ),
  'osVersionNotCompliantCount?': type('string').describe(
    'Number of devices whose OS version is not compliant.',
  ),
  'pendingUpdate?': type('string').describe('Number of devices that are pending an OS update.'),
  'unsupportedPolicyCount?': type('string').describe(
    'Number of devices that are unable to apply a policy due to an OS version mismatch.',
  ),
}).describe('Response containing counts for devices that need attention.')

export type GoogleChromeManagementV1CountChromeDevicesThatNeedAttentionResponse =
  typeof GoogleChromeManagementV1CountChromeDevicesThatNeedAttentionResponseSchema.infer

export const GoogleChromeManagementV1DeviceHardwareCountReportSchema = type({
  'bucket?': type('string').describe('Public name of the hardware specification.'),
  'count?': type('string').describe('Count of devices with a unique hardware specification.'),
}).describe(
  'Report for CountChromeDevicesPerHardwareSpecResponse, contains the count of devices with a unique hardware specification.',
)

export type GoogleChromeManagementV1DeviceHardwareCountReport =
  typeof GoogleChromeManagementV1DeviceHardwareCountReportSchema.infer

export const GoogleChromeManagementV1CountChromeHardwareFleetDevicesResponseSchema = type({
  'cpuReports?': type(GoogleChromeManagementV1DeviceHardwareCountReportSchema)
    .array()
    .describe(
      'The DeviceHardwareCountReport for device cpu type (for example Intel(R) Core(TM) i7-10610U CPU @ 1.80GHz).',
    ),
  'memoryReports?': type(GoogleChromeManagementV1DeviceHardwareCountReportSchema)
    .array()
    .describe(
      'The DeviceHardwareCountReport for device memory amount in gigabytes (for example 16).',
    ),
  'modelReports?': type(GoogleChromeManagementV1DeviceHardwareCountReportSchema)
    .array()
    .describe(
      'The DeviceHardwareCountReport for device model type (for example Acer C7 Chromebook).',
    ),
  'storageReports?': type(GoogleChromeManagementV1DeviceHardwareCountReportSchema)
    .array()
    .describe(
      'The DeviceHardwareCountReport for device storage amount in gigabytes (for example 128).',
    ),
}).describe(
  'Response containing a list of devices with a specific type of hardware specification from the requested hardware type.',
)

export type GoogleChromeManagementV1CountChromeHardwareFleetDevicesResponse =
  typeof GoogleChromeManagementV1CountChromeHardwareFleetDevicesResponseSchema.infer

export const GoogleChromeManagementV1CountChromeVersionsResponseSchema = type({
  'browserVersions?': type(GoogleChromeManagementV1BrowserVersionSchema)
    .array()
    .describe('List of all browser versions and their install counts.'),
  'nextPageToken?': type('string').describe('Token to specify the next page of the request.'),
  'totalSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number browser versions matching request.',
  ),
}).describe('Response containing requested browser versions details and counts.')

export type GoogleChromeManagementV1CountChromeVersionsResponse =
  typeof GoogleChromeManagementV1CountChromeVersionsResponseSchema.infer

export const GoogleChromeManagementV1InstalledAppSchema = type({
  'appId?': type('string').describe(
    'Output only. Unique identifier of the app. For Chrome apps and extensions, the 32-character id (e.g. ehoadneljpdggcbbknedodolkkjodefl). For Android apps, the package name (e.g. com.evernote).',
  ),
  'appInstallType?': type(
    "'APP_INSTALL_TYPE_UNSPECIFIED' | 'MULTIPLE' | 'NORMAL' | 'ADMIN' | 'DEVELOPMENT' | 'SIDELOAD' | 'OTHER'",
  ).describe('Output only. How the app was installed.'),
  'appSource?': type("'APP_SOURCE_UNSPECIFIED' | 'CHROME_WEBSTORE' | 'PLAY_STORE'").describe(
    'Output only. Source of the installed app.',
  ),
  'appType?': type(
    "'APP_TYPE_UNSPECIFIED' | 'EXTENSION' | 'APP' | 'THEME' | 'HOSTED_APP' | 'ANDROID_APP'",
  ).describe('Output only. Type of the app.'),
  'browserDeviceCount?': type('string').describe(
    'Output only. Count of browser devices with this app installed.',
  ),
  'description?': type('string').describe('Output only. Description of the installed app.'),
  'disabled?': type('boolean').describe('Output only. Whether the app is disabled.'),
  'displayName?': type('string').describe('Output only. Name of the installed app.'),
  'homepageUri?': type('string').describe('Output only. Homepage uri of the installed app.'),
  'osUserCount?': type('string').describe(
    'Output only. Count of ChromeOS users with this app installed.',
  ),
  'permissions?': type('string[]').describe('Output only. Permissions of the installed app.'),
}).describe('Describes an installed app.')

export type GoogleChromeManagementV1InstalledApp =
  typeof GoogleChromeManagementV1InstalledAppSchema.infer

export const GoogleChromeManagementV1CountInstalledAppsResponseSchema = type({
  'installedApps?': type(GoogleChromeManagementV1InstalledAppSchema)
    .array()
    .describe('List of installed apps matching request.'),
  'nextPageToken?': type('string').describe('Token to specify the next page of the request.'),
  'totalSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of installed apps matching request.',
  ),
}).describe('Response containing details of queried installed apps.')

export type GoogleChromeManagementV1CountInstalledAppsResponse =
  typeof GoogleChromeManagementV1CountInstalledAppsResponseSchema.infer

export const GoogleChromeManagementV1CpuInfoSchema = type({
  'architecture?': type("'ARCHITECTURE_UNSPECIFIED' | 'X64'").describe(
    'Output only. Architecture type for the CPU. * This field provides device information, which is static and will not change over time. * Data for this field is controlled via policy: [ReportDeviceCpuInfo](https://chromeenterprise.google/policies/#ReportDeviceCpuInfo) * Data Collection Frequency: Only at Upload * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
  ),
  'keylockerConfigured?': type('boolean').describe(
    'Output only. Whether keylocker is configured.`TRUE` = Enabled; `FALSE` = disabled. Only reported if keylockerSupported = `TRUE`.',
  ),
  'keylockerSupported?': type('boolean').describe('Output only. Whether keylocker is supported.'),
  'maxClockSpeed?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. The max CPU clock speed in kHz.',
  ),
  'model?': type('string').describe(
    'Output only. The CPU model name. Example: Intel(R) Core(TM) i5-8250U CPU @ 1.60GHz',
  ),
}).describe(
  'CPU specifications for the device * This field provides device information, which is static and will not change over time. * Data for this field is controlled via policy: [ReportDeviceCpuInfo](https://chromeenterprise.google/policies/#ReportDeviceCpuInfo) * Data Collection Frequency: Only at Upload * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
)

export type GoogleChromeManagementV1CpuInfo = typeof GoogleChromeManagementV1CpuInfoSchema.infer

export const GoogleChromeManagementV1CpuTemperatureInfoSchema = type({
  'label?': type('string').describe('Output only. CPU label. Example: Core 0'),
  'temperatureCelsius?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Output only. CPU temperature in Celsius.'),
}).describe(
  'CPU temperature of a device. Sampled per CPU core in Celsius. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDeviceCpuInfo](https://chromeenterprise.google/policies/#ReportDeviceCpuInfo) * Data Collection Frequency: Every 10 minutes * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
)

export type GoogleChromeManagementV1CpuTemperatureInfo =
  typeof GoogleChromeManagementV1CpuTemperatureInfoSchema.infer

export const GoogleChromeManagementV1CpuStatusReportSchema = type({
  'cpuTemperatureInfo?': type(GoogleChromeManagementV1CpuTemperatureInfoSchema)
    .array()
    .describe('Output only. CPU temperature sample info per CPU core in Celsius'),
  'cpuUtilizationPct?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Output only. Sample of CPU utilization (0-100 percent).'),
  'reportTime?': type('string').describe(
    'Output only. The timestamp in milliseconds representing time at which this report was sampled.',
  ),
  'sampleFrequency?': type('string').describe('Output only. Frequency the report is sampled.'),
}).describe(
  'Provides information about the status of the CPU. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDeviceCpuInfo](https://chromeenterprise.google/policies/#ReportDeviceCpuInfo) * Data Collection Frequency: Every 10 minutes * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
)

export type GoogleChromeManagementV1CpuStatusReport =
  typeof GoogleChromeManagementV1CpuStatusReportSchema.infer

export const GoogleChromeManagementV1DeviceSchema = type({
  'deviceId?': type('string').describe(
    'Output only. The ID of the device that reported this Chrome browser information.',
  ),
  'machine?': type('string').describe(
    'Output only. The name of the machine within its local network.',
  ),
}).describe('Describes a device reporting Chrome browser information.')

export type GoogleChromeManagementV1Device = typeof GoogleChromeManagementV1DeviceSchema.infer

export const GoogleChromeManagementV1DiskInfoSchema = type({
  'bytesReadThisSession?': type('string').describe(
    'Output only. Number of bytes read since last boot.',
  ),
  'bytesWrittenThisSession?': type('string').describe(
    'Output only. Number of bytes written since last boot.',
  ),
  'discardTimeThisSession?': type('string').describe(
    'Output only. Time spent discarding since last boot. Discarding is writing to clear blocks which are no longer in use. Supported on kernels 4.18+.',
  ),
  'health?': type('string').describe('Output only. Disk health.'),
  'ioTimeThisSession?': type('string').describe(
    'Output only. Counts the time the disk and queue were busy, so unlike the fields above, parallel requests are not counted multiple times.',
  ),
  'manufacturer?': type('string').describe('Output only. Disk manufacturer.'),
  'model?': type('string').describe('Output only. Disk model.'),
  'readTimeThisSession?': type('string').describe(
    'Output only. Time spent reading from disk since last boot.',
  ),
  'serialNumber?': type('string').describe('Output only. Disk serial number.'),
  'sizeBytes?': type('string').describe('Output only. Disk size.'),
  'type?': type('string').describe('Output only. Disk type: eMMC / NVMe / ATA / SCSI.'),
  'volumeIds?': type('string[]').describe('Output only. Disk volumes.'),
  'writeTimeThisSession?': type('string').describe(
    'Output only. Time spent writing to disk since last boot.',
  ),
}).describe('Status of the single storage device.')

export type GoogleChromeManagementV1DiskInfo = typeof GoogleChromeManagementV1DiskInfoSchema.infer

export const GoogleChromeManagementV1DisplayDeviceSchema = type({
  'displayHeightMm?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. Display height in millimeters.',
  ),
  'displayName?': type('string').describe('Output only. Display device name.'),
  'displayWidthMm?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. Display width in millimeters.',
  ),
  'internal?': type('boolean').describe('Output only. Is display internal or not.'),
  'manufactureYear?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. Year of manufacture.',
  ),
  'manufacturerId?': type('string').describe('Output only. Three letter manufacturer ID.'),
  'modelId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. Manufacturer product code.',
  ),
}).describe('Information of a display device.')

export type GoogleChromeManagementV1DisplayDevice =
  typeof GoogleChromeManagementV1DisplayDeviceSchema.infer

export const GoogleChromeManagementV1DisplayInfoSchema = type({
  'deviceId?': type('string').describe('Output only. Represents the graphics card device id.'),
  'displayName?': type('string').describe('Output only. Display device name.'),
  'isInternal?': type('boolean').describe('Output only. Indicates if display is internal or not.'),
  'refreshRate?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. Refresh rate in Hz.',
  ),
  'resolutionHeight?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Output only. Resolution height in pixels.'),
  'resolutionWidth?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. Resolution width in pixels.',
  ),
}).describe('Information for a display.')

export type GoogleChromeManagementV1DisplayInfo =
  typeof GoogleChromeManagementV1DisplayInfoSchema.infer

export const GoogleChromeManagementV1FindInstalledAppDevicesResponseSchema = type({
  'devices?': type(GoogleChromeManagementV1DeviceSchema)
    .array()
    .describe(
      'A list of devices which have the app installed. Sorted in ascending alphabetical order on the Device.machine field.',
    ),
  'nextPageToken?': type('string').describe('Token to specify the next page of the request.'),
  'totalSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of devices matching request.',
  ),
}).describe('Response containing a list of devices with queried app installed.')

export type GoogleChromeManagementV1FindInstalledAppDevicesResponse =
  typeof GoogleChromeManagementV1FindInstalledAppDevicesResponseSchema.infer

export const GoogleChromeManagementV1GraphicsAdapterInfoSchema = type({
  'adapter?': type('string').describe(
    'Output only. Adapter name. Example: Mesa DRI Intel(R) UHD Graphics 620 (Kabylake GT2).',
  ),
  'deviceId?': type('string').describe('Output only. Represents the graphics card device id.'),
  'driverVersion?': type('string').describe('Output only. Version of the GPU driver.'),
}).describe('Information of a graphics adapter (GPU).')

export type GoogleChromeManagementV1GraphicsAdapterInfo =
  typeof GoogleChromeManagementV1GraphicsAdapterInfoSchema.infer

export const GoogleChromeManagementV1TouchScreenDeviceSchema = type({
  'displayName?': type('string').describe('Output only. Touch screen device display name.'),
  'stylusCapable?': type('boolean').describe(
    'Output only. Touch screen device is stylus capable or not.',
  ),
  'touchPointCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. Number of touch points supported on the device.',
  ),
}).describe('Information of an internal touch screen device.')

export type GoogleChromeManagementV1TouchScreenDevice =
  typeof GoogleChromeManagementV1TouchScreenDeviceSchema.infer

export const GoogleChromeManagementV1TouchScreenInfoSchema = type({
  'devices?': type(GoogleChromeManagementV1TouchScreenDeviceSchema)
    .array()
    .describe('Output only. List of the internal touch screen devices.'),
  'touchpadLibrary?': type('string').describe(
    'Output only. Touchpad library name used by the input stack.',
  ),
}).describe('Information on the device touch screen.')

export type GoogleChromeManagementV1TouchScreenInfo =
  typeof GoogleChromeManagementV1TouchScreenInfoSchema.infer

export const GoogleChromeManagementV1GraphicsInfoSchema = type({
  'adapterInfo?': GoogleChromeManagementV1GraphicsAdapterInfoSchema.describe(
    'Output only. Information about the graphics adapter (GPU).',
  ),
  'displayDevices?': type(GoogleChromeManagementV1DisplayDeviceSchema)
    .array()
    .describe('Output only. Information about the display(s) of the device.'),
  'eprivacySupported?': type('boolean').describe(
    'Output only. Is ePrivacy screen supported or not.',
  ),
  'touchScreenInfo?': GoogleChromeManagementV1TouchScreenInfoSchema.describe(
    'Output only. Information about the internal touch screen(s) of the device.',
  ),
}).describe(
  'Information of the graphics subsystem. * This field provides device information, which is static and will not change over time. * Data for this field is controlled via policy: [ReportDeviceGraphicsStatus](https://chromeenterprise.google/policies/#ReportDeviceGraphicsStatus) * Data Collection Frequency: Only at Upload * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
)

export type GoogleChromeManagementV1GraphicsInfo =
  typeof GoogleChromeManagementV1GraphicsInfoSchema.infer

export const GoogleChromeManagementV1GraphicsStatusReportSchema = type({
  'displays?': type(GoogleChromeManagementV1DisplayInfoSchema)
    .array()
    .describe('Output only. Information about the displays for the device.'),
  'reportTime?': type('string').describe(
    'Output only. Time at which the graphics data was reported.',
  ),
}).describe(
  'Information of the graphics subsystem. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDeviceGraphicsInfo](https://chromeenterprise.google/policies/#ReportDeviceGraphicsInfo) * Data Collection Frequency: 3 hours. * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
)

export type GoogleChromeManagementV1GraphicsStatusReport =
  typeof GoogleChromeManagementV1GraphicsStatusReportSchema.infer

export const GoogleChromeManagementV1HttpsLatencyRoutineDataSchema = type({
  'latency?': type('string').describe(
    'Output only. HTTPS latency if routine succeeded or failed because of HIGH_LATENCY or VERY_HIGH_LATENCY.',
  ),
  'problem?': type(
    "'HTTPS_LATENCY_PROBLEM_UNSPECIFIED' | 'FAILED_DNS_RESOLUTIONS' | 'FAILED_HTTPS_REQUESTS' | 'HIGH_LATENCY' | 'VERY_HIGH_LATENCY'",
  ).describe('Output only. HTTPS latency routine problem if a problem occurred.'),
}).describe(
  'Data that describes the result of the HTTPS latency diagnostics routine, with the HTTPS requests issued to Google websites.',
)

export type GoogleChromeManagementV1HttpsLatencyRoutineData =
  typeof GoogleChromeManagementV1HttpsLatencyRoutineDataSchema.infer

export const GoogleChromeManagementV1TotalMemoryEncryptionInfoSchema = type({
  'encryptionAlgorithm?': type(
    "'MEMORY_ENCRYPTION_ALGORITHM_UNSPECIFIED' | 'MEMORY_ENCRYPTION_ALGORITHM_UNKNOWN' | 'MEMORY_ENCRYPTION_ALGORITHM_AES_XTS_128' | 'MEMORY_ENCRYPTION_ALGORITHM_AES_XTS_256'",
  ).describe('Memory encryption algorithm.'),
  'encryptionState?': type(
    "'MEMORY_ENCRYPTION_STATE_UNSPECIFIED' | 'MEMORY_ENCRYPTION_STATE_UNKNOWN' | 'MEMORY_ENCRYPTION_STATE_DISABLED' | 'MEMORY_ENCRYPTION_STATE_TME' | 'MEMORY_ENCRYPTION_STATE_MKTME'",
  ).describe('The state of memory encryption on the device.'),
  'keyLength?': type('string').describe('The length of the encryption keys.'),
  'maxKeys?': type('string').describe(
    'The maximum number of keys that can be used for encryption.',
  ),
}).describe(
  'Memory encryption information of a device. * This field provides device information, which is static and will not change over time. * Data for this field is controlled via policy: [ReportDeviceMemoryInfo](https://chromeenterprise.google/policies/#ReportDeviceMemoryInfo) * Data Collection Frequency: At device startup * Default Data Reporting Frequency: At device startup - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: Yes * Reported for affiliated users only: N/A',
)

export type GoogleChromeManagementV1TotalMemoryEncryptionInfo =
  typeof GoogleChromeManagementV1TotalMemoryEncryptionInfoSchema.infer

export const GoogleChromeManagementV1MemoryInfoSchema = type({
  'availableRamBytes?': type('string').describe('Output only. Amount of available RAM in bytes.'),
  'totalMemoryEncryption?': GoogleChromeManagementV1TotalMemoryEncryptionInfoSchema.describe(
    'Output only. Total memory encryption info for the device.',
  ),
  'totalRamBytes?': type('string').describe('Output only. Total RAM in bytes.'),
}).describe(
  'Memory information of a device. * This field has both telemetry and device information: - `totalRamBytes` - Device information - `availableRamBytes` - Telemetry information - `totalMemoryEncryption` - Device information * Data for this field is controlled via policy: [ReportDeviceMemoryInfo](https://chromeenterprise.google/policies/#ReportDeviceMemoryInfo) * Data Collection Frequency: - `totalRamBytes` - Only at upload - `availableRamBytes` - Every 10 minutes - `totalMemoryEncryption` - at device startup * Default Data Reporting Frequency: - `totalRamBytes` - 3 hours - `availableRamBytes` - 3 hours - `totalMemoryEncryption` - at device startup - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: only for `totalMemoryEncryption` * Reported for affiliated users only: N/A',
)

export type GoogleChromeManagementV1MemoryInfo =
  typeof GoogleChromeManagementV1MemoryInfoSchema.infer

export const GoogleChromeManagementV1MemoryStatusReportSchema = type({
  'pageFaults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. Number of page faults during this collection',
  ),
  'reportTime?': type('string').describe(
    'Output only. The timestamp in milliseconds representing time at which this report was sampled.',
  ),
  'sampleFrequency?': type('string').describe('Output only. Frequency the report is sampled.'),
  'systemRamFreeBytes?': type('string').describe(
    'Output only. Amount of free RAM in bytes (unreliable due to Garbage Collection).',
  ),
}).describe(
  'Contains samples of memory status reports. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDeviceMemoryInfo](https://chromeenterprise.google/policies/#ReportDeviceMemoryInfo) * Data Collection Frequency: Only at upload, SystemRamFreeByes is collected every 10 minutes * Default Data Reporting Frequency: Every 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
)

export type GoogleChromeManagementV1MemoryStatusReport =
  typeof GoogleChromeManagementV1MemoryStatusReportSchema.infer

export const GoogleChromeManagementV1NetworkDiagnosticsReportSchema = type({
  'httpsLatencyData?': GoogleChromeManagementV1HttpsLatencyRoutineDataSchema.describe(
    'Output only. HTTPS latency test data.',
  ),
  'reportTime?': type('string').describe(
    'Output only. Timestamp of when the diagnostics were collected.',
  ),
}).describe(
  "Network testing results to determine the health of the device's network connection, for example whether the HTTPS latency is high or normal.",
)

export type GoogleChromeManagementV1NetworkDiagnosticsReport =
  typeof GoogleChromeManagementV1NetworkDiagnosticsReportSchema.infer

export const GoogleChromeManagementV1NetworkDeviceSchema = type({
  'iccid?': type('string').describe(
    "Output only. The integrated circuit card ID associated with the device's sim card.",
  ),
  'imei?': type('string').describe(
    'Output only. IMEI (if applicable) of the corresponding network device.',
  ),
  'macAddress?': type('string').describe(
    'Output only. MAC address (if applicable) of the corresponding network device.',
  ),
  'mdn?': type('string').describe(
    "Output only. The mobile directory number associated with the device's sim card.",
  ),
  'meid?': type('string').describe(
    'Output only. MEID (if applicable) of the corresponding network device.',
  ),
  'type?': type(
    "'NETWORK_DEVICE_TYPE_UNSPECIFIED' | 'CELLULAR_DEVICE' | 'ETHERNET_DEVICE' | 'WIFI_DEVICE'",
  ).describe('Output only. Network device type.'),
}).describe(
  'Details about the network device. * This field provides device information, which is static and will not change over time. * Data for this field is controlled via policy: [ReportNetworkDeviceConfiguration](https://chromeenterprise.google/policies/#ReportNetworkDeviceConfiguration) * Data Collection Frequency: At device startup * Default Data Reporting Frequency: At device startup - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: Yes * Reported for affiliated users only: N/A',
)

export type GoogleChromeManagementV1NetworkDevice =
  typeof GoogleChromeManagementV1NetworkDeviceSchema.infer

export const GoogleChromeManagementV1NetworkInfoSchema = type({
  'networkDevices?': type(GoogleChromeManagementV1NetworkDeviceSchema)
    .array()
    .describe('Output only. List of network devices.'),
}).describe(
  'Network device information. * This field provides device information, which is static and will not change over time. * Data for this field is controlled via policy: [ReportNetworkDeviceConfiguration](https://chromeenterprise.google/policies/#ReportNetworkDeviceConfiguration) * Data Collection Frequency: At device startup * Default Data Reporting Frequency: At device startup - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: Yes * Reported for affiliated users only: N/A',
)

export type GoogleChromeManagementV1NetworkInfo =
  typeof GoogleChromeManagementV1NetworkInfoSchema.infer

export const GoogleChromeManagementV1NetworkStatusReportSchema = type({
  'connectionState?': type(
    "'NETWORK_CONNECTION_STATE_UNSPECIFIED' | 'ONLINE' | 'CONNECTED' | 'PORTAL' | 'CONNECTING' | 'NOT_CONNECTED'",
  ).describe('Output only. Current connection state of the network.'),
  'connectionType?': type(
    "'NETWORK_TYPE_UNSPECIFIED' | 'CELLULAR' | 'ETHERNET' | 'TETHER' | 'VPN' | 'WIFI'",
  ).describe('Output only. Network connection type.'),
  'encryptionOn?': type('boolean').describe(
    'Output only. Whether the wifi encryption key is turned off.',
  ),
  'gatewayIpAddress?': type('string').describe('Output only. Gateway IP address.'),
  'guid?': type('string').describe('Output only. Network connection guid.'),
  'lanIpAddress?': type('string').describe('Output only. LAN IP address.'),
  'receivingBitRateMbps?': type('string').describe(
    'Output only. Receiving bit rate measured in Megabits per second.',
  ),
  'reportTime?': type('string').describe(
    'Output only. Time at which the network state was reported.',
  ),
  'sampleFrequency?': type('string').describe('Output only. Frequency the report is sampled.'),
  'signalStrengthDbm?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Output only. Signal strength for wireless networks measured in decibels.'),
  'transmissionBitRateMbps?': type('string').describe(
    'Output only. Transmission bit rate measured in Megabits per second.',
  ),
  'transmissionPowerDbm?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Output only. Transmission power measured in decibels.'),
  'wifiLinkQuality?': type('string').describe(
    'Output only. Wifi link quality. Value ranges from [0, 70]. 0 indicates no signal and 70 indicates a strong signal.',
  ),
  'wifiPowerManagementEnabled?': type('boolean').describe(
    'Output only. Wifi power management enabled',
  ),
}).describe(
  'State of visible/configured networks. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportNetworkStatus](https://chromeenterprise.google/policies/#ReportNetworkStatus) * Data Collection Frequency: 60 minutes * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: Yes * Reported for affiliated users only: Yes',
)

export type GoogleChromeManagementV1NetworkStatusReport =
  typeof GoogleChromeManagementV1NetworkStatusReportSchema.infer

export const GoogleChromeManagementV1OsUpdateStatusSchema = type({
  'lastRebootTime?': type('string').describe('Output only. Timestamp of the last reboot.'),
  'lastUpdateCheckTime?': type('string').describe(
    'Output only. Timestamp of the last update check.',
  ),
  'lastUpdateTime?': type('string').describe(
    'Output only. Timestamp of the last successful update.',
  ),
  'newPlatformVersion?': type('string').describe(
    'Output only. New platform version of the os image being downloaded and applied. It is only set when update status is OS_IMAGE_DOWNLOAD_IN_PROGRESS or OS_UPDATE_NEED_REBOOT. Note this could be a dummy "0.0.0.0" for OS_UPDATE_NEED_REBOOT status for some edge cases, e.g. update engine is restarted without a reboot.',
  ),
  'newRequestedPlatformVersion?': type('string').describe(
    'Output only. New requested platform version from the pending updated kiosk app.',
  ),
  'updateState?': type(
    "'UPDATE_STATE_UNSPECIFIED' | 'OS_IMAGE_DOWNLOAD_NOT_STARTED' | 'OS_IMAGE_DOWNLOAD_IN_PROGRESS' | 'OS_UPDATE_NEED_REBOOT'",
  ).describe('Output only. Current state of the os update.'),
}).describe(
  'Contains information regarding the current OS update status. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDeviceOsUpdateStatus](https://chromeenterprise.google/policies/#ReportDeviceOsUpdateStatus) * Data Collection Frequency: Only at Upload * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
)

export type GoogleChromeManagementV1OsUpdateStatus =
  typeof GoogleChromeManagementV1OsUpdateStatusSchema.infer

export const GoogleChromeManagementV1UsbPeripheralReportSchema = type({
  'categories?': type('string[]').describe(
    'Output only. Categories the device belongs to https://www.usb.org/defined-class-codes',
  ),
  'classId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. Class ID https://www.usb.org/defined-class-codes',
  ),
  'firmwareVersion?': type('string').describe('Output only. Firmware version'),
  'name?': type('string').describe('Output only. Device name, model name, or product name'),
  'pid?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. Product ID',
  ),
  'subclassId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. Subclass ID https://www.usb.org/defined-class-codes',
  ),
  'vendor?': type('string').describe('Output only. Vendor name'),
  'vid?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. Vendor ID',
  ),
}).describe('USB connected peripheral report.')

export type GoogleChromeManagementV1UsbPeripheralReport =
  typeof GoogleChromeManagementV1UsbPeripheralReportSchema.infer

export const GoogleChromeManagementV1PeripheralsReportSchema = type({
  'reportTime?': type('string').describe(
    'Output only. Timestamp of when the report was collected.',
  ),
  'usbPeripheralReport?': type(GoogleChromeManagementV1UsbPeripheralReportSchema)
    .array()
    .describe('Reports of all usb connected devices.'),
}).describe('Peripherals report.')

export type GoogleChromeManagementV1PeripheralsReport =
  typeof GoogleChromeManagementV1PeripheralsReportSchema.infer

export const GoogleChromeManagementV1StorageInfoDiskVolumeSchema = type({
  'storageFreeBytes?': type('string').describe('Free storage space in bytes.'),
  'storageTotalBytes?': type('string').describe('Total storage space in bytes.'),
  'volumeId?': type('string').describe('Disk volume id.'),
}).describe('Information for disk volumes')

export type GoogleChromeManagementV1StorageInfoDiskVolume =
  typeof GoogleChromeManagementV1StorageInfoDiskVolumeSchema.infer

export const GoogleChromeManagementV1StorageInfoSchema = type({
  'availableDiskBytes?': type('string').describe(
    'The available space for user data storage in the device in bytes.',
  ),
  'totalDiskBytes?': type('string').describe(
    'The total space for user data storage in the device in bytes.',
  ),
  'volume?': type(GoogleChromeManagementV1StorageInfoDiskVolumeSchema)
    .array()
    .describe('Information for disk volumes'),
}).describe(
  'Status data for storage. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDeviceStorageStatus](https://chromeenterprise.google/policies/#ReportDeviceStorageStatus) * Data Collection Frequency: Only at Upload * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
)

export type GoogleChromeManagementV1StorageInfo =
  typeof GoogleChromeManagementV1StorageInfoSchema.infer

export const GoogleChromeManagementV1StorageStatusReportSchema = type({
  'disk?': type(GoogleChromeManagementV1DiskInfoSchema)
    .array()
    .describe('Output only. Reports on disk.'),
  'reportTime?': type('string').describe(
    'Output only. Timestamp of when the sample was collected on device',
  ),
}).describe(
  'Status data for storage. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDeviceStorageStatus](https://chromeenterprise.google/policies/#ReportDeviceStorageStatus) * Data Collection Frequency: Only at Upload * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
)

export type GoogleChromeManagementV1StorageStatusReport =
  typeof GoogleChromeManagementV1StorageStatusReportSchema.infer

export const GoogleChromeManagementV1ThunderboltInfoSchema = type({
  'securityLevel?': type(
    "'THUNDERBOLT_SECURITY_LEVEL_UNSPECIFIED' | 'THUNDERBOLT_SECURITY_NONE_LEVEL' | 'THUNDERBOLT_SECURITY_USER_LEVEL' | 'THUNDERBOLT_SECURITY_SECURE_LEVEL' | 'THUNDERBOLT_SECURITY_DP_ONLY_LEVEL' | 'THUNDERBOLT_SECURITY_USB_ONLY_LEVEL' | 'THUNDERBOLT_SECURITY_NO_PCIE_LEVEL'",
  ).describe('Security level of the Thunderbolt bus.'),
}).describe(
  'Thunderbolt bus info. * This field provides device information, which is static and will not change over time. * Data for this field is controlled via policy: [ReportDeviceSecurityStatus](https://chromeenterprise.google/policies/#ReportDeviceSecurityStatus) * Data Collection Frequency: At device startup * Default Data Reporting Frequency: At device startup - Policy Controlled: No * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: Yes * Reported for affiliated users only: N/A',
)

export type GoogleChromeManagementV1ThunderboltInfo =
  typeof GoogleChromeManagementV1ThunderboltInfoSchema.infer

export const GoogleChromeManagementV1TelemetryDeviceSchema = type({
  'audioStatusReport?': type(GoogleChromeManagementV1AudioStatusReportSchema)
    .array()
    .describe(
      'Output only. Audio reports collected periodically sorted in a decreasing order of report_time.',
    ),
  'batteryInfo?': type(GoogleChromeManagementV1BatteryInfoSchema)
    .array()
    .describe('Output only. Information on battery specs for the device.'),
  'batteryStatusReport?': type(GoogleChromeManagementV1BatteryStatusReportSchema)
    .array()
    .describe('Output only. Battery reports collected periodically.'),
  'bootPerformanceReport?': type(GoogleChromeManagementV1BootPerformanceReportSchema)
    .array()
    .describe('Output only. Boot performance reports of the device.'),
  'cpuInfo?': type(GoogleChromeManagementV1CpuInfoSchema)
    .array()
    .describe('Output only. Information regarding CPU specs for the device.'),
  'cpuStatusReport?': type(GoogleChromeManagementV1CpuStatusReportSchema)
    .array()
    .describe(
      'Output only. CPU status reports collected periodically sorted in a decreasing order of report_time.',
    ),
  'customer?': type('string').describe(
    'Output only. Google Workspace Customer whose enterprise enrolled the device.',
  ),
  'deviceId?': type('string').describe(
    "Output only. The unique Directory API ID of the device. This value is the same as the Admin Console's Directory API ID in the ChromeOS Devices tab",
  ),
  'graphicsInfo?': GoogleChromeManagementV1GraphicsInfoSchema.describe(
    'Output only. Contains information regarding Graphic peripherals for the device.',
  ),
  'graphicsStatusReport?': type(GoogleChromeManagementV1GraphicsStatusReportSchema)
    .array()
    .describe('Output only. Graphics reports collected periodically.'),
  'memoryInfo?': GoogleChromeManagementV1MemoryInfoSchema.describe(
    'Output only. Information regarding memory specs for the device.',
  ),
  'memoryStatusReport?': type(GoogleChromeManagementV1MemoryStatusReportSchema)
    .array()
    .describe(
      'Output only. Memory status reports collected periodically sorted decreasing by report_time.',
    ),
  'name?': type('string').describe('Output only. Resource name of the device.'),
  'networkDiagnosticsReport?': type(GoogleChromeManagementV1NetworkDiagnosticsReportSchema)
    .array()
    .describe('Output only. Network diagnostics collected periodically.'),
  'networkInfo?': GoogleChromeManagementV1NetworkInfoSchema.describe(
    'Output only. Network devices information.',
  ),
  'networkStatusReport?': type(GoogleChromeManagementV1NetworkStatusReportSchema)
    .array()
    .describe('Output only. Network specs collected periodically.'),
  'orgUnitId?': type('string').describe('Output only. Organization unit ID of the device.'),
  'osUpdateStatus?': type(GoogleChromeManagementV1OsUpdateStatusSchema)
    .array()
    .describe('Output only. Contains relevant information regarding ChromeOS update status.'),
  'peripheralsReport?': type(GoogleChromeManagementV1PeripheralsReportSchema)
    .array()
    .describe(
      'Output only. Peripherals reports collected periodically sorted in a decreasing order of report_time.',
    ),
  'serialNumber?': type('string').describe(
    "Output only. Device serial number. This value is the same as the Admin Console's Serial Number in the ChromeOS Devices tab.",
  ),
  'storageInfo?': GoogleChromeManagementV1StorageInfoSchema.describe(
    'Output only. Information of storage specs for the device.',
  ),
  'storageStatusReport?': type(GoogleChromeManagementV1StorageStatusReportSchema)
    .array()
    .describe('Output only. Storage reports collected periodically.'),
  'thunderboltInfo?': type(GoogleChromeManagementV1ThunderboltInfoSchema)
    .array()
    .describe('Output only. Information on Thunderbolt bus.'),
}).describe('Telemetry data collected from a managed device.')

export type GoogleChromeManagementV1TelemetryDevice =
  typeof GoogleChromeManagementV1TelemetryDeviceSchema.infer

export const GoogleChromeManagementV1ListTelemetryDevicesResponseSchema = type({
  'devices?': type(GoogleChromeManagementV1TelemetryDeviceSchema)
    .array()
    .describe('Telemetry devices returned in the response.'),
  'nextPageToken?': type('string').describe('Token to specify next page in the list.'),
})

export type GoogleChromeManagementV1ListTelemetryDevicesResponse =
  typeof GoogleChromeManagementV1ListTelemetryDevicesResponseSchema.infer

export const GoogleChromeManagementV1TelemetryAudioSevereUnderrunEventSchema = type({}).describe(
  '`TelemetryAudioSevereUnderrunEvent` is triggered when a audio devices run out of buffer data for more than 5 seconds.',
)

export type GoogleChromeManagementV1TelemetryAudioSevereUnderrunEvent =
  typeof GoogleChromeManagementV1TelemetryAudioSevereUnderrunEventSchema.infer

export const GoogleChromeManagementV1TelemetryDeviceInfoSchema = type({
  'deviceId?': type('string').describe(
    "Output only. The unique Directory API ID of the device. This value is the same as the Admin Console's Directory API ID in the ChromeOS Devices tab.",
  ),
  'orgUnitId?': type('string').describe('Output only. Organization unit ID of the device.'),
}).describe('Information about a device associated with telemetry data.')

export type GoogleChromeManagementV1TelemetryDeviceInfo =
  typeof GoogleChromeManagementV1TelemetryDeviceInfoSchema.infer

export const GoogleChromeManagementV1TelemetryHttpsLatencyChangeEventSchema = type({
  'httpsLatencyRoutineData?': GoogleChromeManagementV1HttpsLatencyRoutineDataSchema.describe(
    'HTTPS latency routine data that triggered the event.',
  ),
  'httpsLatencyState?': type("'HTTPS_LATENCY_STATE_UNSPECIFIED' | 'RECOVERY' | 'PROBLEM'").describe(
    'Current HTTPS latency state.',
  ),
}).describe(
  'Https latency routine is run periodically and `TelemetryHttpsLatencyChangeEvent` is triggered if a latency problem was detected or if the device has recovered from a latency problem..',
)

export type GoogleChromeManagementV1TelemetryHttpsLatencyChangeEvent =
  typeof GoogleChromeManagementV1TelemetryHttpsLatencyChangeEventSchema.infer

export const GoogleChromeManagementV1TelemetryUsbPeripheralsEventSchema = type({
  'usbPeripheralReport?': type(GoogleChromeManagementV1UsbPeripheralReportSchema)
    .array()
    .describe('List of usb devices that were either added or removed.'),
}).describe('`TelemetryUsbPeripheralsEvent` is triggered USB devices are either added or removed.')

export type GoogleChromeManagementV1TelemetryUsbPeripheralsEvent =
  typeof GoogleChromeManagementV1TelemetryUsbPeripheralsEventSchema.infer

export const GoogleChromeManagementV1TelemetryUserInfoSchema = type({
  'email?': type('string').describe("Output only. User's email."),
  'orgUnitId?': type('string').describe('Output only. Organization unit ID of the user.'),
}).describe('Information about a user associated with telemetry data.')

export type GoogleChromeManagementV1TelemetryUserInfo =
  typeof GoogleChromeManagementV1TelemetryUserInfoSchema.infer

export const GoogleChromeManagementV1TelemetryEventSchema = type({
  'audioSevereUnderrunEvent?':
    GoogleChromeManagementV1TelemetryAudioSevereUnderrunEventSchema.describe(
      'Output only. Payload for audio severe underrun event. Present only when the `event_type` field is `AUDIO_SEVERE_UNDERRUN`.',
    ),
  'device?': GoogleChromeManagementV1TelemetryDeviceInfoSchema.describe(
    'Output only. Information about the device associated with the event.',
  ),
  'eventType?': type(
    "'EVENT_TYPE_UNSPECIFIED' | 'AUDIO_SEVERE_UNDERRUN' | 'USB_ADDED' | 'USB_REMOVED' | 'NETWORK_HTTPS_LATENCY_CHANGE'",
  ).describe('The event type of the current event.'),
  'httpsLatencyChangeEvent?':
    GoogleChromeManagementV1TelemetryHttpsLatencyChangeEventSchema.describe(
      'Output only. Payload for HTTPS latency change event. Present only when `event_type` is `NETWORK_HTTPS_LATENCY_CHANGE`.',
    ),
  'name?': type('string').describe('Output only. Resource name of the event.'),
  'reportTime?': type('string').describe('Timestamp that represents when the event was reported.'),
  'usbPeripheralsEvent?': GoogleChromeManagementV1TelemetryUsbPeripheralsEventSchema.describe(
    'Output only. Payload for usb peripherals event. Present only when the `event_type` field is either `USB_ADDED` or `USB_REMOVED`.',
  ),
  'user?': GoogleChromeManagementV1TelemetryUserInfoSchema.describe(
    'Output only. Information about the user associated with the event.',
  ),
}).describe('Telemetry data reported by a managed device.')

export type GoogleChromeManagementV1TelemetryEvent =
  typeof GoogleChromeManagementV1TelemetryEventSchema.infer

export const GoogleChromeManagementV1ListTelemetryEventsResponseSchema = type({
  'nextPageToken?': type('string').describe('Token to specify next page in the list.'),
  'telemetryEvents?': type(GoogleChromeManagementV1TelemetryEventSchema)
    .array()
    .describe('Telemetry events returned in the response.'),
}).describe('Response message for listing telemetry events for a customer.')

export type GoogleChromeManagementV1ListTelemetryEventsResponse =
  typeof GoogleChromeManagementV1ListTelemetryEventsResponseSchema.infer

export const GoogleChromeManagementV1TelemetryUserDeviceSchema = type({
  'audioStatusReport?': type(GoogleChromeManagementV1AudioStatusReportSchema)
    .array()
    .describe(
      'Output only. Audio reports collected periodically sorted in a decreasing order of report_time.',
    ),
  'deviceId?': type('string').describe(
    "The unique Directory API ID of the device. This value is the same as the Admin Console's Directory API ID in the ChromeOS Devices tab.",
  ),
  'peripheralsReport?': type(GoogleChromeManagementV1PeripheralsReportSchema)
    .array()
    .describe(
      'Output only. Peripherals reports collected periodically sorted in a decreasing order of report_time.',
    ),
}).describe('Telemetry data collected for a managed user and device.')

export type GoogleChromeManagementV1TelemetryUserDevice =
  typeof GoogleChromeManagementV1TelemetryUserDeviceSchema.infer

export const GoogleChromeManagementV1TelemetryUserSchema = type({
  'customer?': type('string').describe('G Suite Customer whose enterprise enrolled the device.'),
  'name?': type('string').describe('Resource name of the user.'),
  'orgUnitId?': type('string').describe('Organization unit of the user.'),
  'userDevice?': type(GoogleChromeManagementV1TelemetryUserDeviceSchema)
    .array()
    .describe('Telemetry data collected from a managed user and device.'),
  'userEmail?': type('string').describe('Email address of the user.'),
  'userId?': type('string').describe('Directory ID of the user.'),
}).describe('Telemetry data collected from a managed user.')

export type GoogleChromeManagementV1TelemetryUser =
  typeof GoogleChromeManagementV1TelemetryUserSchema.infer

export const GoogleChromeManagementV1ListTelemetryUsersResponseSchema = type({
  'nextPageToken?': type('string').describe('Token to specify next page in the list.'),
  'telemetryUsers?': type(GoogleChromeManagementV1TelemetryUserSchema)
    .array()
    .describe('Telemetry users returned in the response.'),
}).describe('Response message for listing telemetry users for a customer.')

export type GoogleChromeManagementV1ListTelemetryUsersResponse =
  typeof GoogleChromeManagementV1ListTelemetryUsersResponseSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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
  param: { '~standard': type({ customer: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'orderBy?': 'string',
      'orgUnitId?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleChromeManagementV1CountChromeAppRequestsResponseSchema['~standard'],
  },
})

export const getV1CustomerReportsCountChromeBrowsersNeedingAttentionHandler = defineHandler({
  param: { '~standard': type({ customer: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'orgUnitId?': 'string',
    })['~standard'],
  },
  response: {
    '~standard':
      GoogleChromeManagementV1CountChromeBrowsersNeedingAttentionResponseSchema['~standard'],
  },
})

export const getV1CustomerReportsCountChromeDevicesReachingAutoExpirationDateHandler =
  defineHandler({
    param: { '~standard': type({ customer: 'string' })['~standard'] },
    query: {
      '~standard': type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'maxAueDate?': 'string',
        'minAueDate?': 'string',
        'orgUnitId?': 'string',
      })['~standard'],
    },
    response: {
      '~standard':
        GoogleChromeManagementV1CountChromeDevicesReachingAutoExpirationDateResponseSchema[
          '~standard'
        ],
    },
  })

export const getV1CustomerReportsCountChromeDevicesThatNeedAttentionHandler = defineHandler({
  param: { '~standard': type({ customer: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'orgUnitId?': 'string',
      'readMask?': 'string',
    })['~standard'],
  },
  response: {
    '~standard':
      GoogleChromeManagementV1CountChromeDevicesThatNeedAttentionResponseSchema['~standard'],
  },
})

export const getV1CustomerReportsCountChromeHardwareFleetDevicesHandler = defineHandler({
  param: { '~standard': type({ customer: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'orgUnitId?': 'string',
      'readMask?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleChromeManagementV1CountChromeHardwareFleetDevicesResponseSchema['~standard'],
  },
})

export const getV1CustomerReportsCountChromeVersionsHandler = defineHandler({
  param: { '~standard': type({ customer: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'orgUnitId?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleChromeManagementV1CountChromeVersionsResponseSchema['~standard'] },
})

export const getV1CustomerReportsCountInstalledAppsHandler = defineHandler({
  param: { '~standard': type({ customer: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'orderBy?': 'string',
      'orgUnitId?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleChromeManagementV1CountInstalledAppsResponseSchema['~standard'] },
})

export const getV1CustomerReportsFindInstalledAppDevicesHandler = defineHandler({
  param: { '~standard': type({ customer: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'appId?': 'string',
      'appType?':
        "'APP_TYPE_UNSPECIFIED' | 'EXTENSION' | 'APP' | 'THEME' | 'HOSTED_APP' | 'ANDROID_APP'",
      'filter?': 'string',
      'orderBy?': 'string',
      'orgUnitId?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleChromeManagementV1FindInstalledAppDevicesResponseSchema['~standard'],
  },
})

export const getV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'readMask?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleChromeManagementV1TelemetryUserSchema['~standard'] },
})

export const getV1ParentTelemetryDevicesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'readMask?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleChromeManagementV1ListTelemetryDevicesResponseSchema['~standard'],
  },
})

export const getV1ParentTelemetryEventsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'readMask?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleChromeManagementV1ListTelemetryEventsResponseSchema['~standard'] },
})

export const getV1ParentTelemetryUsersHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'readMask?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleChromeManagementV1ListTelemetryUsersResponseSchema['~standard'] },
})

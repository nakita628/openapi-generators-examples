import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const GoogleChromeManagementV1AndroidAppPermissionSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.string(),
        v.description('Output only. The type of the permission.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Permission requested by an Android app.'),
)

export type GoogleChromeManagementV1AndroidAppPermission = v.InferOutput<
  typeof GoogleChromeManagementV1AndroidAppPermissionSchema
>

export const GoogleChromeManagementV1AndroidAppInfoSchema = v.pipe(
  v.partial(
    v.object({
      permissions: v.pipe(
        v.array(GoogleChromeManagementV1AndroidAppPermissionSchema),
        v.description('Output only. Permissions requested by an Android app.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Android app information.'),
)

export type GoogleChromeManagementV1AndroidAppInfo = v.InferOutput<
  typeof GoogleChromeManagementV1AndroidAppInfoSchema
>

export const GoogleChromeManagementV1ChromeAppPermissionSchema = v.pipe(
  v.partial(
    v.object({
      accessUserData: v.pipe(
        v.boolean(),
        v.description(
          'Output only. If available, whether this permissions grants the app/extension access to user data.',
        ),
        v.metadata({ readOnly: true }),
      ),
      documentationUri: v.pipe(
        v.string(),
        v.description(
          'Output only. If available, a URI to a page that has documentation for the current permission.',
        ),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        v.string(),
        v.description('Output only. The type of the permission.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Permission requested by a Chrome app or extension.'),
)

export type GoogleChromeManagementV1ChromeAppPermission = v.InferOutput<
  typeof GoogleChromeManagementV1ChromeAppPermissionSchema
>

export const GoogleChromeManagementV1ChromeAppSiteAccessSchema = v.pipe(
  v.partial(
    v.object({
      hostMatch: v.pipe(
        v.string(),
        v.description(
          'Output only. This can contain very specific hosts, or patterns like "*.com" for instance.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Represent one host permission.'),
)

export type GoogleChromeManagementV1ChromeAppSiteAccess = v.InferOutput<
  typeof GoogleChromeManagementV1ChromeAppSiteAccessSchema
>

export const GoogleChromeManagementV1ChromeAppInfoSchema = v.pipe(
  v.partial(
    v.object({
      googleOwned: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Whether the app or extension is built and maintained by Google. Version-specific field that will only be set when the requested app version is found.',
        ),
        v.metadata({ readOnly: true }),
      ),
      isCwsHosted: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Whether the app or extension is in a published state in the Chrome Web Store.',
        ),
        v.metadata({ readOnly: true }),
      ),
      isExtensionPolicySupported: v.pipe(
        v.boolean(),
        v.description('Output only. Whether an app supports policy for extensions.'),
        v.metadata({ readOnly: true }),
      ),
      isKioskOnly: v.pipe(
        v.boolean(),
        v.description('Output only. Whether the app is only for Kiosk mode on ChromeOS devices'),
        v.metadata({ readOnly: true }),
      ),
      isTheme: v.pipe(
        v.boolean(),
        v.description('Output only. Whether the app or extension is a theme.'),
        v.metadata({ readOnly: true }),
      ),
      kioskEnabled: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Whether this app is enabled for Kiosk mode on ChromeOS devices',
        ),
        v.metadata({ readOnly: true }),
      ),
      minUserCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. The minimum number of users using this app.'),
        v.metadata({ readOnly: true }),
      ),
      permissions: v.pipe(
        v.array(GoogleChromeManagementV1ChromeAppPermissionSchema),
        v.description(
          'Output only. Every custom permission requested by the app. Version-specific field that will only be set when the requested app version is found.',
        ),
        v.metadata({ readOnly: true }),
      ),
      siteAccess: v.pipe(
        v.array(GoogleChromeManagementV1ChromeAppSiteAccessSchema),
        v.description(
          'Output only. Every permission giving access to domains or broad host patterns. ( e.g. www.google.com). This includes the matches from content scripts as well as hosts in the permissions node of the manifest. Version-specific field that will only be set when the requested app version is found.',
        ),
        v.metadata({ readOnly: true }),
      ),
      supportEnabled: v.pipe(
        v.boolean(),
        v.description(
          'Output only. The app developer has enabled support for their app. Version-specific field that will only be set when the requested app version is found.',
        ),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        v.picklist(['ITEM_TYPE_UNSPECIFIED', 'EXTENSION', 'OTHERS']),
        v.description('Output only. Types of an item in the Chrome Web Store'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Chrome Web Store app information.'),
)

export type GoogleChromeManagementV1ChromeAppInfo = v.InferOutput<
  typeof GoogleChromeManagementV1ChromeAppInfoSchema
>

export const GoogleRpcStatusSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The status code, which should be an enum value of google.rpc.Code.'),
      ),
      details: v.pipe(
        v.array(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
        ),
        v.description(
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
        ),
      ),
    }),
  ),
  v.description(
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  ),
)

export type GoogleRpcStatus = v.InferOutput<typeof GoogleRpcStatusSchema>

export const GoogleChromeManagementV1AppDetailsSchema = v.pipe(
  v.partial(
    v.object({
      androidAppInfo: v.pipe(
        GoogleChromeManagementV1AndroidAppInfoSchema,
        v.description('Output only. Android app information.'),
        v.metadata({ readOnly: true }),
      ),
      appId: v.pipe(
        v.string(),
        v.description(
          'Output only. Unique store identifier for the item. Examples: "gmbmikajjgmnabiglmofipeabaddhgne" for the Save to Google Drive Chrome extension, "com.google.android.apps.docs" for the Google Drive Android app.',
        ),
        v.metadata({ readOnly: true }),
      ),
      chromeAppInfo: v.pipe(
        GoogleChromeManagementV1ChromeAppInfoSchema,
        v.description('Output only. Chrome Web Store app information.'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(
        v.string(),
        v.description("Output only. App's description."),
        v.metadata({ readOnly: true }),
      ),
      detailUri: v.pipe(
        v.string(),
        v.description('Output only. The uri for the detail page of the item.'),
        v.metadata({ readOnly: true }),
      ),
      displayName: v.pipe(
        v.string(),
        v.description("Output only. App's display name."),
        v.metadata({ readOnly: true }),
      ),
      firstPublishTime: v.pipe(
        v.string(),
        v.description('Output only. First published time.'),
        v.metadata({ readOnly: true }),
      ),
      homepageUri: v.pipe(
        v.string(),
        v.description('Output only. Home page or Website uri.'),
        v.metadata({ readOnly: true }),
      ),
      iconUri: v.pipe(
        v.string(),
        v.description(
          'Output only. A link to an image that can be used as an icon for the product.',
        ),
        v.metadata({ readOnly: true }),
      ),
      isPaidApp: v.pipe(
        v.boolean(),
        v.description('Output only. Indicates if the app has to be paid for OR has paid content.'),
        v.metadata({ readOnly: true }),
      ),
      latestPublishTime: v.pipe(
        v.string(),
        v.description('Output only. Latest published time.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. Format: name=customers/{customer_id}/apps/{chrome|android|web}/{app_id}@{version}',
        ),
        v.metadata({ readOnly: true }),
      ),
      privacyPolicyUri: v.pipe(
        v.string(),
        v.description(
          'Output only. The URI pointing to the privacy policy of the app, if it was provided by the developer. Version-specific field that will only be set when the requested app version is found.',
        ),
        v.metadata({ readOnly: true }),
      ),
      publisher: v.pipe(
        v.string(),
        v.description('Output only. The publisher of the item.'),
        v.metadata({ readOnly: true }),
      ),
      reviewNumber: v.pipe(
        v.string(),
        v.description(
          'Output only. Number of reviews received. Chrome Web Store review information will always be for the latest version of an app.',
        ),
        v.metadata({ readOnly: true }),
      ),
      reviewRating: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'Output only. The rating of the app (on 5 stars). Chrome Web Store review information will always be for the latest version of an app.',
        ),
        v.metadata({ readOnly: true }),
      ),
      revisionId: v.pipe(
        v.string(),
        v.description(
          'Output only. App version. A new revision is committed whenever a new version of the app is published.',
        ),
        v.metadata({ readOnly: true }),
      ),
      serviceError: v.pipe(
        GoogleRpcStatusSchema,
        v.description('Output only. Information about a partial service error if applicable.'),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        v.picklist(['APP_ITEM_TYPE_UNSPECIFIED', 'CHROME', 'ANDROID', 'WEB']),
        v.description('Output only. App type.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Resource representing app details.'),
)

export type GoogleChromeManagementV1AppDetails = v.InferOutput<
  typeof GoogleChromeManagementV1AppDetailsSchema
>

export const GoogleChromeManagementV1AudioStatusReportSchema = v.pipe(
  v.partial(
    v.object({
      inputDevice: v.pipe(
        v.string(),
        v.description("Output only. Active input device's name."),
        v.metadata({ readOnly: true }),
      ),
      inputGain: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description("Output only. Active input device's gain in [0, 100]."),
        v.metadata({ readOnly: true }),
      ),
      inputMute: v.pipe(
        v.boolean(),
        v.description('Output only. Is active input device mute or not.'),
        v.metadata({ readOnly: true }),
      ),
      outputDevice: v.pipe(
        v.string(),
        v.description("Output only. Active output device's name."),
        v.metadata({ readOnly: true }),
      ),
      outputMute: v.pipe(
        v.boolean(),
        v.description('Output only. Is active output device mute or not.'),
        v.metadata({ readOnly: true }),
      ),
      outputVolume: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description("Output only. Active output device's volume in [0, 100]."),
        v.metadata({ readOnly: true }),
      ),
      reportTime: v.pipe(
        v.string(),
        v.description('Output only. Timestamp of when the sample was collected on device.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Status data for storage. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDeviceAudioStatus](https://chromeenterprise.google/policies/#ReportDeviceAudioStatus) * Data Collection Frequency: 10 minutes * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
  ),
)

export type GoogleChromeManagementV1AudioStatusReport = v.InferOutput<
  typeof GoogleChromeManagementV1AudioStatusReportSchema
>

export const GoogleTypeDateSchema = v.pipe(
  v.partial(
    v.object({
      day: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
        ),
      ),
      month: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
        ),
      ),
      year: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  ),
)

export type GoogleTypeDate = v.InferOutput<typeof GoogleTypeDateSchema>

export const GoogleChromeManagementV1BatteryInfoSchema = v.pipe(
  v.partial(
    v.object({
      designCapacity: v.pipe(
        v.string(),
        v.description('Output only. Design capacity (mAmpere-hours).'),
        v.metadata({ readOnly: true }),
      ),
      designMinVoltage: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. Designed minimum output voltage (mV)'),
        v.metadata({ readOnly: true }),
      ),
      manufactureDate: v.pipe(
        GoogleTypeDateSchema,
        v.description('Output only. The date the battery was manufactured.'),
        v.metadata({ readOnly: true }),
      ),
      manufacturer: v.pipe(
        v.string(),
        v.description('Output only. Battery manufacturer.'),
        v.metadata({ readOnly: true }),
      ),
      serialNumber: v.pipe(
        v.string(),
        v.description('Output only. Battery serial number.'),
        v.metadata({ readOnly: true }),
      ),
      technology: v.pipe(
        v.string(),
        v.description('Output only. Technology of the battery. Example: Li-ion'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Information about the battery. * This field provides device information, which is static and will not change over time. * Data for this field is controlled via policy: [ReportDevicePowerStatus](https://chromeenterprise.google/policies/#ReportDevicePowerStatus) * Data Collection Frequency: Only at Upload * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
  ),
)

export type GoogleChromeManagementV1BatteryInfo = v.InferOutput<
  typeof GoogleChromeManagementV1BatteryInfoSchema
>

export const GoogleChromeManagementV1BatterySampleReportSchema = v.pipe(
  v.partial(
    v.object({
      chargeRate: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. Battery charge percentage.'),
        v.metadata({ readOnly: true }),
      ),
      current: v.pipe(
        v.string(),
        v.description('Output only. Battery current (mA).'),
        v.metadata({ readOnly: true }),
      ),
      dischargeRate: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "Output only. The battery discharge rate measured in mW. Positive if the battery is being discharged, negative if it's being charged.",
        ),
        v.metadata({ readOnly: true }),
      ),
      remainingCapacity: v.pipe(
        v.string(),
        v.description('Output only. Battery remaining capacity (mAmpere-hours).'),
        v.metadata({ readOnly: true }),
      ),
      reportTime: v.pipe(
        v.string(),
        v.description('Output only. Timestamp of when the sample was collected on device'),
        v.metadata({ readOnly: true }),
      ),
      status: v.pipe(
        v.string(),
        v.description('Output only. Battery status read from sysfs. Example: Discharging'),
        v.metadata({ readOnly: true }),
      ),
      temperature: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. Temperature in Celsius degrees.'),
        v.metadata({ readOnly: true }),
      ),
      voltage: v.pipe(
        v.string(),
        v.description('Output only. Battery voltage (millivolt).'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Sampling data for battery. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDevicePowerStatus](https://chromeenterprise.google/policies/#ReportDevicePowerStatus) * Data Collection Frequency: Only at Upload * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
  ),
)

export type GoogleChromeManagementV1BatterySampleReport = v.InferOutput<
  typeof GoogleChromeManagementV1BatterySampleReportSchema
>

export const GoogleChromeManagementV1BatteryStatusReportSchema = v.pipe(
  v.partial(
    v.object({
      batteryHealth: v.pipe(
        v.picklist([
          'BATTERY_HEALTH_UNSPECIFIED',
          'BATTERY_HEALTH_NORMAL',
          'BATTERY_REPLACE_SOON',
          'BATTERY_REPLACE_NOW',
        ]),
        v.description('Output only. Battery health.'),
        v.metadata({ readOnly: true }),
      ),
      cycleCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. Cycle count.'),
        v.metadata({ readOnly: true }),
      ),
      fullChargeCapacity: v.pipe(
        v.string(),
        v.description('Output only. Full charge capacity (mAmpere-hours).'),
        v.metadata({ readOnly: true }),
      ),
      reportTime: v.pipe(
        v.string(),
        v.description('Output only. Timestamp of when the sample was collected on device'),
        v.metadata({ readOnly: true }),
      ),
      sample: v.pipe(
        v.array(GoogleChromeManagementV1BatterySampleReportSchema),
        v.description(
          'Output only. Sampling data for the battery sorted in a decreasing order of report_time.',
        ),
        v.metadata({ readOnly: true }),
      ),
      serialNumber: v.pipe(
        v.string(),
        v.description('Output only. Battery serial number.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Status data for battery. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDevicePowerStatus](https://chromeenterprise.google/policies/#ReportDevicePowerStatus) * Data Collection Frequency: Only at Upload * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
  ),
)

export type GoogleChromeManagementV1BatteryStatusReport = v.InferOutput<
  typeof GoogleChromeManagementV1BatteryStatusReportSchema
>

export const GoogleChromeManagementV1BootPerformanceReportSchema = v.pipe(
  v.partial(
    v.object({
      bootUpDuration: v.pipe(v.string(), v.description('Total time to boot up.')),
      bootUpTime: v.pipe(v.string(), v.description('The timestamp when power came on.')),
      reportTime: v.pipe(v.string(), v.description('Timestamp when the report was collected.')),
      shutdownDuration: v.pipe(
        v.string(),
        v.description('Total time since shutdown start to power off.'),
      ),
      shutdownReason: v.pipe(
        v.picklist([
          'SHUTDOWN_REASON_UNSPECIFIED',
          'USER_REQUEST',
          'SYSTEM_UPDATE',
          'LOW_BATTERY',
          'OTHER',
        ]),
        v.description('The shutdown reason.'),
      ),
      shutdownTime: v.pipe(v.string(), v.description('The timestamp when shutdown.')),
    }),
  ),
  v.description(
    'Boot performance report of a device. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDeviceBootMode](https://chromeenterprise.google/policies/#ReportDeviceBootMode) * Data Collection Frequency: On every boot up event * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: Yes * Reported for affiliated users only: N/A',
  ),
)

export type GoogleChromeManagementV1BootPerformanceReport = v.InferOutput<
  typeof GoogleChromeManagementV1BootPerformanceReportSchema
>

export const GoogleChromeManagementV1BrowserVersionSchema = v.pipe(
  v.partial(
    v.object({
      channel: v.pipe(
        v.picklist(['RELEASE_CHANNEL_UNSPECIFIED', 'CANARY', 'DEV', 'BETA', 'STABLE']),
        v.description('Output only. The release channel of the installed browser.'),
        v.metadata({ readOnly: true }),
      ),
      count: v.pipe(
        v.string(),
        v.description('Output only. Count grouped by device_system and major version'),
        v.metadata({ readOnly: true }),
      ),
      deviceOsVersion: v.pipe(
        v.string(),
        v.description('Output only. Version of the system-specified operating system.'),
        v.metadata({ readOnly: true }),
      ),
      system: v.pipe(
        v.picklist([
          'DEVICE_SYSTEM_UNSPECIFIED',
          'SYSTEM_OTHER',
          'SYSTEM_ANDROID',
          'SYSTEM_IOS',
          'SYSTEM_CROS',
          'SYSTEM_WINDOWS',
          'SYSTEM_MAC',
          'SYSTEM_LINUX',
        ]),
        v.description('Output only. The device operating system.'),
        v.metadata({ readOnly: true }),
      ),
      version: v.pipe(
        v.string(),
        v.description('Output only. The full version of the installed browser.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Describes a browser version and its install count.'),
)

export type GoogleChromeManagementV1BrowserVersion = v.InferOutput<
  typeof GoogleChromeManagementV1BrowserVersionSchema
>

export const GoogleChromeManagementV1ChromeAppRequestSchema = v.pipe(
  v.partial(
    v.object({
      appDetails: v.pipe(
        v.string(),
        v.description(
          'Output only. Format: app_details=customers/{customer_id}/apps/chrome/{app_id}',
        ),
        v.metadata({ readOnly: true }),
      ),
      appId: v.pipe(
        v.string(),
        v.description(
          'Output only. Unique store identifier for the app. Example: "gmbmikajjgmnabiglmofipeabaddhgne" for the Save to Google Drive Chrome extension.',
        ),
        v.metadata({ readOnly: true }),
      ),
      detailUri: v.pipe(
        v.string(),
        v.description('Output only. The uri for the detail page of the item.'),
        v.metadata({ readOnly: true }),
      ),
      displayName: v.pipe(
        v.string(),
        v.description("Output only. App's display name."),
        v.metadata({ readOnly: true }),
      ),
      iconUri: v.pipe(
        v.string(),
        v.description(
          'Output only. A link to an image that can be used as an icon for the product.',
        ),
        v.metadata({ readOnly: true }),
      ),
      latestRequestTime: v.pipe(
        v.string(),
        v.description('Output only. The timestamp of the most recently made request for this app.'),
        v.metadata({ readOnly: true }),
      ),
      requestCount: v.pipe(
        v.string(),
        v.description('Output only. Total count of requests for this app.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Details of an app installation request.'),
)

export type GoogleChromeManagementV1ChromeAppRequest = v.InferOutput<
  typeof GoogleChromeManagementV1ChromeAppRequestSchema
>

export const GoogleChromeManagementV1CountChromeAppRequestsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description('Token to specify the next page in the list.'),
      ),
      requestedApps: v.pipe(
        v.array(GoogleChromeManagementV1ChromeAppRequestSchema),
        v.description('Count of requested apps matching request.'),
      ),
      totalSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total number of matching app requests.'),
      ),
    }),
  ),
  v.description('Response containing summary of requested app installations.'),
)

export type GoogleChromeManagementV1CountChromeAppRequestsResponse = v.InferOutput<
  typeof GoogleChromeManagementV1CountChromeAppRequestsResponseSchema
>

export const GoogleChromeManagementV1CountChromeBrowsersNeedingAttentionResponseSchema = v.pipe(
  v.partial(
    v.object({
      noRecentActivityCount: v.pipe(
        v.string(),
        v.description('Number of browsers that haven’t had any recent activity'),
      ),
      pendingBrowserUpdateCount: v.pipe(
        v.string(),
        v.description('Number of browsers that are pending an OS update'),
      ),
      recentlyEnrolledCount: v.pipe(
        v.string(),
        v.description('Number of browsers that have been recently enrolled'),
      ),
    }),
  ),
  v.description('Response containing counts for browsers that need attention.'),
)

export type GoogleChromeManagementV1CountChromeBrowsersNeedingAttentionResponse = v.InferOutput<
  typeof GoogleChromeManagementV1CountChromeBrowsersNeedingAttentionResponseSchema
>

export const GoogleChromeManagementV1DeviceAueCountReportSchema = v.pipe(
  v.partial(
    v.object({
      aueMonth: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'Enum value of month corresponding to the auto update expiration date in UTC time zone. If the device is already expired, this field is empty.',
        ),
      ),
      aueYear: v.pipe(
        v.string(),
        v.description(
          'Int value of year corresponding to the Auto Update Expiration date in UTC time zone. If the device is already expired, this field is empty.',
        ),
      ),
      count: v.pipe(v.string(), v.description('Count of devices of this model.')),
      expired: v.pipe(
        v.boolean(),
        v.description('Boolean value for whether or not the device has already expired.'),
      ),
      model: v.pipe(v.string(), v.description('Public model name of the devices.')),
    }),
  ),
  v.description(
    'Report for CountChromeDevicesPerAueDateResponse, contains the count of devices of a specific model and auto update expiration range.',
  ),
)

export type GoogleChromeManagementV1DeviceAueCountReport = v.InferOutput<
  typeof GoogleChromeManagementV1DeviceAueCountReportSchema
>

export const GoogleChromeManagementV1CountChromeDevicesReachingAutoExpirationDateResponseSchema =
  v.pipe(
    v.partial(
      v.object({
        deviceAueCountReports: v.pipe(
          v.array(GoogleChromeManagementV1DeviceAueCountReportSchema),
          v.description(
            'The list of reports sorted by auto update expiration date in ascending order.',
          ),
        ),
      }),
    ),
    v.description(
      'Response containing a list of devices expiring in each month of a selected time frame. Counts are grouped by model and Auto Update Expiration date.',
    ),
  )

export type GoogleChromeManagementV1CountChromeDevicesReachingAutoExpirationDateResponse =
  v.InferOutput<
    typeof GoogleChromeManagementV1CountChromeDevicesReachingAutoExpirationDateResponseSchema
  >

export const GoogleChromeManagementV1CountChromeDevicesThatNeedAttentionResponseSchema = v.pipe(
  v.partial(
    v.object({
      noRecentPolicySyncCount: v.pipe(
        v.string(),
        v.description('Number of ChromeOS devices have not synced policies in the past 28 days.'),
      ),
      noRecentUserActivityCount: v.pipe(
        v.string(),
        v.description(
          'Number of ChromeOS devices that have not seen any user activity in the past 28 days.',
        ),
      ),
      osVersionNotCompliantCount: v.pipe(
        v.string(),
        v.description('Number of devices whose OS version is not compliant.'),
      ),
      pendingUpdate: v.pipe(
        v.string(),
        v.description('Number of devices that are pending an OS update.'),
      ),
      unsupportedPolicyCount: v.pipe(
        v.string(),
        v.description(
          'Number of devices that are unable to apply a policy due to an OS version mismatch.',
        ),
      ),
    }),
  ),
  v.description('Response containing counts for devices that need attention.'),
)

export type GoogleChromeManagementV1CountChromeDevicesThatNeedAttentionResponse = v.InferOutput<
  typeof GoogleChromeManagementV1CountChromeDevicesThatNeedAttentionResponseSchema
>

export const GoogleChromeManagementV1DeviceHardwareCountReportSchema = v.pipe(
  v.partial(
    v.object({
      bucket: v.pipe(v.string(), v.description('Public name of the hardware specification.')),
      count: v.pipe(
        v.string(),
        v.description('Count of devices with a unique hardware specification.'),
      ),
    }),
  ),
  v.description(
    'Report for CountChromeDevicesPerHardwareSpecResponse, contains the count of devices with a unique hardware specification.',
  ),
)

export type GoogleChromeManagementV1DeviceHardwareCountReport = v.InferOutput<
  typeof GoogleChromeManagementV1DeviceHardwareCountReportSchema
>

export const GoogleChromeManagementV1CountChromeHardwareFleetDevicesResponseSchema = v.pipe(
  v.partial(
    v.object({
      cpuReports: v.pipe(
        v.array(GoogleChromeManagementV1DeviceHardwareCountReportSchema),
        v.description(
          'The DeviceHardwareCountReport for device cpu type (for example Intel(R) Core(TM) i7-10610U CPU @ 1.80GHz).',
        ),
      ),
      memoryReports: v.pipe(
        v.array(GoogleChromeManagementV1DeviceHardwareCountReportSchema),
        v.description(
          'The DeviceHardwareCountReport for device memory amount in gigabytes (for example 16).',
        ),
      ),
      modelReports: v.pipe(
        v.array(GoogleChromeManagementV1DeviceHardwareCountReportSchema),
        v.description(
          'The DeviceHardwareCountReport for device model type (for example Acer C7 Chromebook).',
        ),
      ),
      storageReports: v.pipe(
        v.array(GoogleChromeManagementV1DeviceHardwareCountReportSchema),
        v.description(
          'The DeviceHardwareCountReport for device storage amount in gigabytes (for example 128).',
        ),
      ),
    }),
  ),
  v.description(
    'Response containing a list of devices with a specific type of hardware specification from the requested hardware type.',
  ),
)

export type GoogleChromeManagementV1CountChromeHardwareFleetDevicesResponse = v.InferOutput<
  typeof GoogleChromeManagementV1CountChromeHardwareFleetDevicesResponseSchema
>

export const GoogleChromeManagementV1CountChromeVersionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      browserVersions: v.pipe(
        v.array(GoogleChromeManagementV1BrowserVersionSchema),
        v.description('List of all browser versions and their install counts.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Token to specify the next page of the request.'),
      ),
      totalSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total number browser versions matching request.'),
      ),
    }),
  ),
  v.description('Response containing requested browser versions details and counts.'),
)

export type GoogleChromeManagementV1CountChromeVersionsResponse = v.InferOutput<
  typeof GoogleChromeManagementV1CountChromeVersionsResponseSchema
>

export const GoogleChromeManagementV1InstalledAppSchema = v.pipe(
  v.partial(
    v.object({
      appId: v.pipe(
        v.string(),
        v.description(
          'Output only. Unique identifier of the app. For Chrome apps and extensions, the 32-character id (e.g. ehoadneljpdggcbbknedodolkkjodefl). For Android apps, the package name (e.g. com.evernote).',
        ),
        v.metadata({ readOnly: true }),
      ),
      appInstallType: v.pipe(
        v.picklist([
          'APP_INSTALL_TYPE_UNSPECIFIED',
          'MULTIPLE',
          'NORMAL',
          'ADMIN',
          'DEVELOPMENT',
          'SIDELOAD',
          'OTHER',
        ]),
        v.description('Output only. How the app was installed.'),
        v.metadata({ readOnly: true }),
      ),
      appSource: v.pipe(
        v.picklist(['APP_SOURCE_UNSPECIFIED', 'CHROME_WEBSTORE', 'PLAY_STORE']),
        v.description('Output only. Source of the installed app.'),
        v.metadata({ readOnly: true }),
      ),
      appType: v.pipe(
        v.picklist([
          'APP_TYPE_UNSPECIFIED',
          'EXTENSION',
          'APP',
          'THEME',
          'HOSTED_APP',
          'ANDROID_APP',
        ]),
        v.description('Output only. Type of the app.'),
        v.metadata({ readOnly: true }),
      ),
      browserDeviceCount: v.pipe(
        v.string(),
        v.description('Output only. Count of browser devices with this app installed.'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(
        v.string(),
        v.description('Output only. Description of the installed app.'),
        v.metadata({ readOnly: true }),
      ),
      disabled: v.pipe(
        v.boolean(),
        v.description('Output only. Whether the app is disabled.'),
        v.metadata({ readOnly: true }),
      ),
      displayName: v.pipe(
        v.string(),
        v.description('Output only. Name of the installed app.'),
        v.metadata({ readOnly: true }),
      ),
      homepageUri: v.pipe(
        v.string(),
        v.description('Output only. Homepage uri of the installed app.'),
        v.metadata({ readOnly: true }),
      ),
      osUserCount: v.pipe(
        v.string(),
        v.description('Output only. Count of ChromeOS users with this app installed.'),
        v.metadata({ readOnly: true }),
      ),
      permissions: v.pipe(
        v.array(v.string()),
        v.description('Output only. Permissions of the installed app.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Describes an installed app.'),
)

export type GoogleChromeManagementV1InstalledApp = v.InferOutput<
  typeof GoogleChromeManagementV1InstalledAppSchema
>

export const GoogleChromeManagementV1CountInstalledAppsResponseSchema = v.pipe(
  v.partial(
    v.object({
      installedApps: v.pipe(
        v.array(GoogleChromeManagementV1InstalledAppSchema),
        v.description('List of installed apps matching request.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Token to specify the next page of the request.'),
      ),
      totalSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total number of installed apps matching request.'),
      ),
    }),
  ),
  v.description('Response containing details of queried installed apps.'),
)

export type GoogleChromeManagementV1CountInstalledAppsResponse = v.InferOutput<
  typeof GoogleChromeManagementV1CountInstalledAppsResponseSchema
>

export const GoogleChromeManagementV1CpuInfoSchema = v.pipe(
  v.partial(
    v.object({
      architecture: v.pipe(
        v.picklist(['ARCHITECTURE_UNSPECIFIED', 'X64']),
        v.description(
          'Output only. Architecture type for the CPU. * This field provides device information, which is static and will not change over time. * Data for this field is controlled via policy: [ReportDeviceCpuInfo](https://chromeenterprise.google/policies/#ReportDeviceCpuInfo) * Data Collection Frequency: Only at Upload * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
        ),
        v.metadata({ readOnly: true }),
      ),
      keylockerConfigured: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Whether keylocker is configured.`TRUE` = Enabled; `FALSE` = disabled. Only reported if keylockerSupported = `TRUE`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      keylockerSupported: v.pipe(
        v.boolean(),
        v.description('Output only. Whether keylocker is supported.'),
        v.metadata({ readOnly: true }),
      ),
      maxClockSpeed: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. The max CPU clock speed in kHz.'),
        v.metadata({ readOnly: true }),
      ),
      model: v.pipe(
        v.string(),
        v.description(
          'Output only. The CPU model name. Example: Intel(R) Core(TM) i5-8250U CPU @ 1.60GHz',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'CPU specifications for the device * This field provides device information, which is static and will not change over time. * Data for this field is controlled via policy: [ReportDeviceCpuInfo](https://chromeenterprise.google/policies/#ReportDeviceCpuInfo) * Data Collection Frequency: Only at Upload * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
  ),
)

export type GoogleChromeManagementV1CpuInfo = v.InferOutput<
  typeof GoogleChromeManagementV1CpuInfoSchema
>

export const GoogleChromeManagementV1CpuTemperatureInfoSchema = v.pipe(
  v.partial(
    v.object({
      label: v.pipe(
        v.string(),
        v.description('Output only. CPU label. Example: Core 0'),
        v.metadata({ readOnly: true }),
      ),
      temperatureCelsius: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. CPU temperature in Celsius.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'CPU temperature of a device. Sampled per CPU core in Celsius. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDeviceCpuInfo](https://chromeenterprise.google/policies/#ReportDeviceCpuInfo) * Data Collection Frequency: Every 10 minutes * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
  ),
)

export type GoogleChromeManagementV1CpuTemperatureInfo = v.InferOutput<
  typeof GoogleChromeManagementV1CpuTemperatureInfoSchema
>

export const GoogleChromeManagementV1CpuStatusReportSchema = v.pipe(
  v.partial(
    v.object({
      cpuTemperatureInfo: v.pipe(
        v.array(GoogleChromeManagementV1CpuTemperatureInfoSchema),
        v.description('Output only. CPU temperature sample info per CPU core in Celsius'),
        v.metadata({ readOnly: true }),
      ),
      cpuUtilizationPct: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. Sample of CPU utilization (0-100 percent).'),
        v.metadata({ readOnly: true }),
      ),
      reportTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The timestamp in milliseconds representing time at which this report was sampled.',
        ),
        v.metadata({ readOnly: true }),
      ),
      sampleFrequency: v.pipe(
        v.string(),
        v.description('Output only. Frequency the report is sampled.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Provides information about the status of the CPU. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDeviceCpuInfo](https://chromeenterprise.google/policies/#ReportDeviceCpuInfo) * Data Collection Frequency: Every 10 minutes * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
  ),
)

export type GoogleChromeManagementV1CpuStatusReport = v.InferOutput<
  typeof GoogleChromeManagementV1CpuStatusReportSchema
>

export const GoogleChromeManagementV1DeviceSchema = v.pipe(
  v.partial(
    v.object({
      deviceId: v.pipe(
        v.string(),
        v.description(
          'Output only. The ID of the device that reported this Chrome browser information.',
        ),
        v.metadata({ readOnly: true }),
      ),
      machine: v.pipe(
        v.string(),
        v.description('Output only. The name of the machine within its local network.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Describes a device reporting Chrome browser information.'),
)

export type GoogleChromeManagementV1Device = v.InferOutput<
  typeof GoogleChromeManagementV1DeviceSchema
>

export const GoogleChromeManagementV1DiskInfoSchema = v.pipe(
  v.partial(
    v.object({
      bytesReadThisSession: v.pipe(
        v.string(),
        v.description('Output only. Number of bytes read since last boot.'),
        v.metadata({ readOnly: true }),
      ),
      bytesWrittenThisSession: v.pipe(
        v.string(),
        v.description('Output only. Number of bytes written since last boot.'),
        v.metadata({ readOnly: true }),
      ),
      discardTimeThisSession: v.pipe(
        v.string(),
        v.description(
          'Output only. Time spent discarding since last boot. Discarding is writing to clear blocks which are no longer in use. Supported on kernels 4.18+.',
        ),
        v.metadata({ readOnly: true }),
      ),
      health: v.pipe(
        v.string(),
        v.description('Output only. Disk health.'),
        v.metadata({ readOnly: true }),
      ),
      ioTimeThisSession: v.pipe(
        v.string(),
        v.description(
          'Output only. Counts the time the disk and queue were busy, so unlike the fields above, parallel requests are not counted multiple times.',
        ),
        v.metadata({ readOnly: true }),
      ),
      manufacturer: v.pipe(
        v.string(),
        v.description('Output only. Disk manufacturer.'),
        v.metadata({ readOnly: true }),
      ),
      model: v.pipe(
        v.string(),
        v.description('Output only. Disk model.'),
        v.metadata({ readOnly: true }),
      ),
      readTimeThisSession: v.pipe(
        v.string(),
        v.description('Output only. Time spent reading from disk since last boot.'),
        v.metadata({ readOnly: true }),
      ),
      serialNumber: v.pipe(
        v.string(),
        v.description('Output only. Disk serial number.'),
        v.metadata({ readOnly: true }),
      ),
      sizeBytes: v.pipe(
        v.string(),
        v.description('Output only. Disk size.'),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        v.string(),
        v.description('Output only. Disk type: eMMC / NVMe / ATA / SCSI.'),
        v.metadata({ readOnly: true }),
      ),
      volumeIds: v.pipe(
        v.array(v.string()),
        v.description('Output only. Disk volumes.'),
        v.metadata({ readOnly: true }),
      ),
      writeTimeThisSession: v.pipe(
        v.string(),
        v.description('Output only. Time spent writing to disk since last boot.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Status of the single storage device.'),
)

export type GoogleChromeManagementV1DiskInfo = v.InferOutput<
  typeof GoogleChromeManagementV1DiskInfoSchema
>

export const GoogleChromeManagementV1DisplayDeviceSchema = v.pipe(
  v.partial(
    v.object({
      displayHeightMm: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. Display height in millimeters.'),
        v.metadata({ readOnly: true }),
      ),
      displayName: v.pipe(
        v.string(),
        v.description('Output only. Display device name.'),
        v.metadata({ readOnly: true }),
      ),
      displayWidthMm: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. Display width in millimeters.'),
        v.metadata({ readOnly: true }),
      ),
      internal: v.pipe(
        v.boolean(),
        v.description('Output only. Is display internal or not.'),
        v.metadata({ readOnly: true }),
      ),
      manufactureYear: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. Year of manufacture.'),
        v.metadata({ readOnly: true }),
      ),
      manufacturerId: v.pipe(
        v.string(),
        v.description('Output only. Three letter manufacturer ID.'),
        v.metadata({ readOnly: true }),
      ),
      modelId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. Manufacturer product code.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Information of a display device.'),
)

export type GoogleChromeManagementV1DisplayDevice = v.InferOutput<
  typeof GoogleChromeManagementV1DisplayDeviceSchema
>

export const GoogleChromeManagementV1DisplayInfoSchema = v.pipe(
  v.partial(
    v.object({
      deviceId: v.pipe(
        v.string(),
        v.description('Output only. Represents the graphics card device id.'),
        v.metadata({ readOnly: true }),
      ),
      displayName: v.pipe(
        v.string(),
        v.description('Output only. Display device name.'),
        v.metadata({ readOnly: true }),
      ),
      isInternal: v.pipe(
        v.boolean(),
        v.description('Output only. Indicates if display is internal or not.'),
        v.metadata({ readOnly: true }),
      ),
      refreshRate: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. Refresh rate in Hz.'),
        v.metadata({ readOnly: true }),
      ),
      resolutionHeight: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. Resolution height in pixels.'),
        v.metadata({ readOnly: true }),
      ),
      resolutionWidth: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. Resolution width in pixels.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Information for a display.'),
)

export type GoogleChromeManagementV1DisplayInfo = v.InferOutput<
  typeof GoogleChromeManagementV1DisplayInfoSchema
>

export const GoogleChromeManagementV1FindInstalledAppDevicesResponseSchema = v.pipe(
  v.partial(
    v.object({
      devices: v.pipe(
        v.array(GoogleChromeManagementV1DeviceSchema),
        v.description(
          'A list of devices which have the app installed. Sorted in ascending alphabetical order on the Device.machine field.',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Token to specify the next page of the request.'),
      ),
      totalSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total number of devices matching request.'),
      ),
    }),
  ),
  v.description('Response containing a list of devices with queried app installed.'),
)

export type GoogleChromeManagementV1FindInstalledAppDevicesResponse = v.InferOutput<
  typeof GoogleChromeManagementV1FindInstalledAppDevicesResponseSchema
>

export const GoogleChromeManagementV1GraphicsAdapterInfoSchema = v.pipe(
  v.partial(
    v.object({
      adapter: v.pipe(
        v.string(),
        v.description(
          'Output only. Adapter name. Example: Mesa DRI Intel(R) UHD Graphics 620 (Kabylake GT2).',
        ),
        v.metadata({ readOnly: true }),
      ),
      deviceId: v.pipe(
        v.string(),
        v.description('Output only. Represents the graphics card device id.'),
        v.metadata({ readOnly: true }),
      ),
      driverVersion: v.pipe(
        v.string(),
        v.description('Output only. Version of the GPU driver.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Information of a graphics adapter (GPU).'),
)

export type GoogleChromeManagementV1GraphicsAdapterInfo = v.InferOutput<
  typeof GoogleChromeManagementV1GraphicsAdapterInfoSchema
>

export const GoogleChromeManagementV1TouchScreenDeviceSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description('Output only. Touch screen device display name.'),
        v.metadata({ readOnly: true }),
      ),
      stylusCapable: v.pipe(
        v.boolean(),
        v.description('Output only. Touch screen device is stylus capable or not.'),
        v.metadata({ readOnly: true }),
      ),
      touchPointCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. Number of touch points supported on the device.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Information of an internal touch screen device.'),
)

export type GoogleChromeManagementV1TouchScreenDevice = v.InferOutput<
  typeof GoogleChromeManagementV1TouchScreenDeviceSchema
>

export const GoogleChromeManagementV1TouchScreenInfoSchema = v.pipe(
  v.partial(
    v.object({
      devices: v.pipe(
        v.array(GoogleChromeManagementV1TouchScreenDeviceSchema),
        v.description('Output only. List of the internal touch screen devices.'),
        v.metadata({ readOnly: true }),
      ),
      touchpadLibrary: v.pipe(
        v.string(),
        v.description('Output only. Touchpad library name used by the input stack.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Information on the device touch screen.'),
)

export type GoogleChromeManagementV1TouchScreenInfo = v.InferOutput<
  typeof GoogleChromeManagementV1TouchScreenInfoSchema
>

export const GoogleChromeManagementV1GraphicsInfoSchema = v.pipe(
  v.partial(
    v.object({
      adapterInfo: v.pipe(
        GoogleChromeManagementV1GraphicsAdapterInfoSchema,
        v.description('Output only. Information about the graphics adapter (GPU).'),
        v.metadata({ readOnly: true }),
      ),
      displayDevices: v.pipe(
        v.array(GoogleChromeManagementV1DisplayDeviceSchema),
        v.description('Output only. Information about the display(s) of the device.'),
        v.metadata({ readOnly: true }),
      ),
      eprivacySupported: v.pipe(
        v.boolean(),
        v.description('Output only. Is ePrivacy screen supported or not.'),
        v.metadata({ readOnly: true }),
      ),
      touchScreenInfo: v.pipe(
        GoogleChromeManagementV1TouchScreenInfoSchema,
        v.description('Output only. Information about the internal touch screen(s) of the device.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Information of the graphics subsystem. * This field provides device information, which is static and will not change over time. * Data for this field is controlled via policy: [ReportDeviceGraphicsStatus](https://chromeenterprise.google/policies/#ReportDeviceGraphicsStatus) * Data Collection Frequency: Only at Upload * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
  ),
)

export type GoogleChromeManagementV1GraphicsInfo = v.InferOutput<
  typeof GoogleChromeManagementV1GraphicsInfoSchema
>

export const GoogleChromeManagementV1GraphicsStatusReportSchema = v.pipe(
  v.partial(
    v.object({
      displays: v.pipe(
        v.array(GoogleChromeManagementV1DisplayInfoSchema),
        v.description('Output only. Information about the displays for the device.'),
        v.metadata({ readOnly: true }),
      ),
      reportTime: v.pipe(
        v.string(),
        v.description('Output only. Time at which the graphics data was reported.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Information of the graphics subsystem. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDeviceGraphicsInfo](https://chromeenterprise.google/policies/#ReportDeviceGraphicsInfo) * Data Collection Frequency: 3 hours. * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
  ),
)

export type GoogleChromeManagementV1GraphicsStatusReport = v.InferOutput<
  typeof GoogleChromeManagementV1GraphicsStatusReportSchema
>

export const GoogleChromeManagementV1HttpsLatencyRoutineDataSchema = v.pipe(
  v.partial(
    v.object({
      latency: v.pipe(
        v.string(),
        v.description(
          'Output only. HTTPS latency if routine succeeded or failed because of HIGH_LATENCY or VERY_HIGH_LATENCY.',
        ),
        v.metadata({ readOnly: true }),
      ),
      problem: v.pipe(
        v.picklist([
          'HTTPS_LATENCY_PROBLEM_UNSPECIFIED',
          'FAILED_DNS_RESOLUTIONS',
          'FAILED_HTTPS_REQUESTS',
          'HIGH_LATENCY',
          'VERY_HIGH_LATENCY',
        ]),
        v.description('Output only. HTTPS latency routine problem if a problem occurred.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Data that describes the result of the HTTPS latency diagnostics routine, with the HTTPS requests issued to Google websites.',
  ),
)

export type GoogleChromeManagementV1HttpsLatencyRoutineData = v.InferOutput<
  typeof GoogleChromeManagementV1HttpsLatencyRoutineDataSchema
>

export const GoogleChromeManagementV1TotalMemoryEncryptionInfoSchema = v.pipe(
  v.partial(
    v.object({
      encryptionAlgorithm: v.pipe(
        v.picklist([
          'MEMORY_ENCRYPTION_ALGORITHM_UNSPECIFIED',
          'MEMORY_ENCRYPTION_ALGORITHM_UNKNOWN',
          'MEMORY_ENCRYPTION_ALGORITHM_AES_XTS_128',
          'MEMORY_ENCRYPTION_ALGORITHM_AES_XTS_256',
        ]),
        v.description('Memory encryption algorithm.'),
      ),
      encryptionState: v.pipe(
        v.picklist([
          'MEMORY_ENCRYPTION_STATE_UNSPECIFIED',
          'MEMORY_ENCRYPTION_STATE_UNKNOWN',
          'MEMORY_ENCRYPTION_STATE_DISABLED',
          'MEMORY_ENCRYPTION_STATE_TME',
          'MEMORY_ENCRYPTION_STATE_MKTME',
        ]),
        v.description('The state of memory encryption on the device.'),
      ),
      keyLength: v.pipe(v.string(), v.description('The length of the encryption keys.')),
      maxKeys: v.pipe(
        v.string(),
        v.description('The maximum number of keys that can be used for encryption.'),
      ),
    }),
  ),
  v.description(
    'Memory encryption information of a device. * This field provides device information, which is static and will not change over time. * Data for this field is controlled via policy: [ReportDeviceMemoryInfo](https://chromeenterprise.google/policies/#ReportDeviceMemoryInfo) * Data Collection Frequency: At device startup * Default Data Reporting Frequency: At device startup - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: Yes * Reported for affiliated users only: N/A',
  ),
)

export type GoogleChromeManagementV1TotalMemoryEncryptionInfo = v.InferOutput<
  typeof GoogleChromeManagementV1TotalMemoryEncryptionInfoSchema
>

export const GoogleChromeManagementV1MemoryInfoSchema = v.pipe(
  v.partial(
    v.object({
      availableRamBytes: v.pipe(
        v.string(),
        v.description('Output only. Amount of available RAM in bytes.'),
        v.metadata({ readOnly: true }),
      ),
      totalMemoryEncryption: v.pipe(
        GoogleChromeManagementV1TotalMemoryEncryptionInfoSchema,
        v.description('Output only. Total memory encryption info for the device.'),
        v.metadata({ readOnly: true }),
      ),
      totalRamBytes: v.pipe(
        v.string(),
        v.description('Output only. Total RAM in bytes.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Memory information of a device. * This field has both telemetry and device information: - `totalRamBytes` - Device information - `availableRamBytes` - Telemetry information - `totalMemoryEncryption` - Device information * Data for this field is controlled via policy: [ReportDeviceMemoryInfo](https://chromeenterprise.google/policies/#ReportDeviceMemoryInfo) * Data Collection Frequency: - `totalRamBytes` - Only at upload - `availableRamBytes` - Every 10 minutes - `totalMemoryEncryption` - at device startup * Default Data Reporting Frequency: - `totalRamBytes` - 3 hours - `availableRamBytes` - 3 hours - `totalMemoryEncryption` - at device startup - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: only for `totalMemoryEncryption` * Reported for affiliated users only: N/A',
  ),
)

export type GoogleChromeManagementV1MemoryInfo = v.InferOutput<
  typeof GoogleChromeManagementV1MemoryInfoSchema
>

export const GoogleChromeManagementV1MemoryStatusReportSchema = v.pipe(
  v.partial(
    v.object({
      pageFaults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. Number of page faults during this collection'),
        v.metadata({ readOnly: true }),
      ),
      reportTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The timestamp in milliseconds representing time at which this report was sampled.',
        ),
        v.metadata({ readOnly: true }),
      ),
      sampleFrequency: v.pipe(
        v.string(),
        v.description('Output only. Frequency the report is sampled.'),
        v.metadata({ readOnly: true }),
      ),
      systemRamFreeBytes: v.pipe(
        v.string(),
        v.description(
          'Output only. Amount of free RAM in bytes (unreliable due to Garbage Collection).',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Contains samples of memory status reports. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDeviceMemoryInfo](https://chromeenterprise.google/policies/#ReportDeviceMemoryInfo) * Data Collection Frequency: Only at upload, SystemRamFreeByes is collected every 10 minutes * Default Data Reporting Frequency: Every 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
  ),
)

export type GoogleChromeManagementV1MemoryStatusReport = v.InferOutput<
  typeof GoogleChromeManagementV1MemoryStatusReportSchema
>

export const GoogleChromeManagementV1NetworkDiagnosticsReportSchema = v.pipe(
  v.partial(
    v.object({
      httpsLatencyData: v.pipe(
        GoogleChromeManagementV1HttpsLatencyRoutineDataSchema,
        v.description('Output only. HTTPS latency test data.'),
        v.metadata({ readOnly: true }),
      ),
      reportTime: v.pipe(
        v.string(),
        v.description('Output only. Timestamp of when the diagnostics were collected.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    "Network testing results to determine the health of the device's network connection, for example whether the HTTPS latency is high or normal.",
  ),
)

export type GoogleChromeManagementV1NetworkDiagnosticsReport = v.InferOutput<
  typeof GoogleChromeManagementV1NetworkDiagnosticsReportSchema
>

export const GoogleChromeManagementV1NetworkDeviceSchema = v.pipe(
  v.partial(
    v.object({
      iccid: v.pipe(
        v.string(),
        v.description(
          "Output only. The integrated circuit card ID associated with the device's sim card.",
        ),
        v.metadata({ readOnly: true }),
      ),
      imei: v.pipe(
        v.string(),
        v.description('Output only. IMEI (if applicable) of the corresponding network device.'),
        v.metadata({ readOnly: true }),
      ),
      macAddress: v.pipe(
        v.string(),
        v.description(
          'Output only. MAC address (if applicable) of the corresponding network device.',
        ),
        v.metadata({ readOnly: true }),
      ),
      mdn: v.pipe(
        v.string(),
        v.description(
          "Output only. The mobile directory number associated with the device's sim card.",
        ),
        v.metadata({ readOnly: true }),
      ),
      meid: v.pipe(
        v.string(),
        v.description('Output only. MEID (if applicable) of the corresponding network device.'),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        v.picklist([
          'NETWORK_DEVICE_TYPE_UNSPECIFIED',
          'CELLULAR_DEVICE',
          'ETHERNET_DEVICE',
          'WIFI_DEVICE',
        ]),
        v.description('Output only. Network device type.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Details about the network device. * This field provides device information, which is static and will not change over time. * Data for this field is controlled via policy: [ReportNetworkDeviceConfiguration](https://chromeenterprise.google/policies/#ReportNetworkDeviceConfiguration) * Data Collection Frequency: At device startup * Default Data Reporting Frequency: At device startup - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: Yes * Reported for affiliated users only: N/A',
  ),
)

export type GoogleChromeManagementV1NetworkDevice = v.InferOutput<
  typeof GoogleChromeManagementV1NetworkDeviceSchema
>

export const GoogleChromeManagementV1NetworkInfoSchema = v.pipe(
  v.partial(
    v.object({
      networkDevices: v.pipe(
        v.array(GoogleChromeManagementV1NetworkDeviceSchema),
        v.description('Output only. List of network devices.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Network device information. * This field provides device information, which is static and will not change over time. * Data for this field is controlled via policy: [ReportNetworkDeviceConfiguration](https://chromeenterprise.google/policies/#ReportNetworkDeviceConfiguration) * Data Collection Frequency: At device startup * Default Data Reporting Frequency: At device startup - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: Yes * Reported for affiliated users only: N/A',
  ),
)

export type GoogleChromeManagementV1NetworkInfo = v.InferOutput<
  typeof GoogleChromeManagementV1NetworkInfoSchema
>

export const GoogleChromeManagementV1NetworkStatusReportSchema = v.pipe(
  v.partial(
    v.object({
      connectionState: v.pipe(
        v.picklist([
          'NETWORK_CONNECTION_STATE_UNSPECIFIED',
          'ONLINE',
          'CONNECTED',
          'PORTAL',
          'CONNECTING',
          'NOT_CONNECTED',
        ]),
        v.description('Output only. Current connection state of the network.'),
        v.metadata({ readOnly: true }),
      ),
      connectionType: v.pipe(
        v.picklist(['NETWORK_TYPE_UNSPECIFIED', 'CELLULAR', 'ETHERNET', 'TETHER', 'VPN', 'WIFI']),
        v.description('Output only. Network connection type.'),
        v.metadata({ readOnly: true }),
      ),
      encryptionOn: v.pipe(
        v.boolean(),
        v.description('Output only. Whether the wifi encryption key is turned off.'),
        v.metadata({ readOnly: true }),
      ),
      gatewayIpAddress: v.pipe(
        v.string(),
        v.description('Output only. Gateway IP address.'),
        v.metadata({ readOnly: true }),
      ),
      guid: v.pipe(
        v.string(),
        v.description('Output only. Network connection guid.'),
        v.metadata({ readOnly: true }),
      ),
      lanIpAddress: v.pipe(
        v.string(),
        v.description('Output only. LAN IP address.'),
        v.metadata({ readOnly: true }),
      ),
      receivingBitRateMbps: v.pipe(
        v.string(),
        v.description('Output only. Receiving bit rate measured in Megabits per second.'),
        v.metadata({ readOnly: true }),
      ),
      reportTime: v.pipe(
        v.string(),
        v.description('Output only. Time at which the network state was reported.'),
        v.metadata({ readOnly: true }),
      ),
      sampleFrequency: v.pipe(
        v.string(),
        v.description('Output only. Frequency the report is sampled.'),
        v.metadata({ readOnly: true }),
      ),
      signalStrengthDbm: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. Signal strength for wireless networks measured in decibels.'),
        v.metadata({ readOnly: true }),
      ),
      transmissionBitRateMbps: v.pipe(
        v.string(),
        v.description('Output only. Transmission bit rate measured in Megabits per second.'),
        v.metadata({ readOnly: true }),
      ),
      transmissionPowerDbm: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. Transmission power measured in decibels.'),
        v.metadata({ readOnly: true }),
      ),
      wifiLinkQuality: v.pipe(
        v.string(),
        v.description(
          'Output only. Wifi link quality. Value ranges from [0, 70]. 0 indicates no signal and 70 indicates a strong signal.',
        ),
        v.metadata({ readOnly: true }),
      ),
      wifiPowerManagementEnabled: v.pipe(
        v.boolean(),
        v.description('Output only. Wifi power management enabled'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'State of visible/configured networks. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportNetworkStatus](https://chromeenterprise.google/policies/#ReportNetworkStatus) * Data Collection Frequency: 60 minutes * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: Yes * Reported for affiliated users only: Yes',
  ),
)

export type GoogleChromeManagementV1NetworkStatusReport = v.InferOutput<
  typeof GoogleChromeManagementV1NetworkStatusReportSchema
>

export const GoogleChromeManagementV1OsUpdateStatusSchema = v.pipe(
  v.partial(
    v.object({
      lastRebootTime: v.pipe(
        v.string(),
        v.description('Output only. Timestamp of the last reboot.'),
        v.metadata({ readOnly: true }),
      ),
      lastUpdateCheckTime: v.pipe(
        v.string(),
        v.description('Output only. Timestamp of the last update check.'),
        v.metadata({ readOnly: true }),
      ),
      lastUpdateTime: v.pipe(
        v.string(),
        v.description('Output only. Timestamp of the last successful update.'),
        v.metadata({ readOnly: true }),
      ),
      newPlatformVersion: v.pipe(
        v.string(),
        v.description(
          'Output only. New platform version of the os image being downloaded and applied. It is only set when update status is OS_IMAGE_DOWNLOAD_IN_PROGRESS or OS_UPDATE_NEED_REBOOT. Note this could be a dummy "0.0.0.0" for OS_UPDATE_NEED_REBOOT status for some edge cases, e.g. update engine is restarted without a reboot.',
        ),
        v.metadata({ readOnly: true }),
      ),
      newRequestedPlatformVersion: v.pipe(
        v.string(),
        v.description(
          'Output only. New requested platform version from the pending updated kiosk app.',
        ),
        v.metadata({ readOnly: true }),
      ),
      updateState: v.pipe(
        v.picklist([
          'UPDATE_STATE_UNSPECIFIED',
          'OS_IMAGE_DOWNLOAD_NOT_STARTED',
          'OS_IMAGE_DOWNLOAD_IN_PROGRESS',
          'OS_UPDATE_NEED_REBOOT',
        ]),
        v.description('Output only. Current state of the os update.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Contains information regarding the current OS update status. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDeviceOsUpdateStatus](https://chromeenterprise.google/policies/#ReportDeviceOsUpdateStatus) * Data Collection Frequency: Only at Upload * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
  ),
)

export type GoogleChromeManagementV1OsUpdateStatus = v.InferOutput<
  typeof GoogleChromeManagementV1OsUpdateStatusSchema
>

export const GoogleChromeManagementV1UsbPeripheralReportSchema = v.pipe(
  v.partial(
    v.object({
      categories: v.pipe(
        v.array(v.string()),
        v.description(
          'Output only. Categories the device belongs to https://www.usb.org/defined-class-codes',
        ),
        v.metadata({ readOnly: true }),
      ),
      classId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. Class ID https://www.usb.org/defined-class-codes'),
        v.metadata({ readOnly: true }),
      ),
      firmwareVersion: v.pipe(
        v.string(),
        v.description('Output only. Firmware version'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. Device name, model name, or product name'),
        v.metadata({ readOnly: true }),
      ),
      pid: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. Product ID'),
        v.metadata({ readOnly: true }),
      ),
      subclassId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. Subclass ID https://www.usb.org/defined-class-codes'),
        v.metadata({ readOnly: true }),
      ),
      vendor: v.pipe(
        v.string(),
        v.description('Output only. Vendor name'),
        v.metadata({ readOnly: true }),
      ),
      vid: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. Vendor ID'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('USB connected peripheral report.'),
)

export type GoogleChromeManagementV1UsbPeripheralReport = v.InferOutput<
  typeof GoogleChromeManagementV1UsbPeripheralReportSchema
>

export const GoogleChromeManagementV1PeripheralsReportSchema = v.pipe(
  v.partial(
    v.object({
      reportTime: v.pipe(
        v.string(),
        v.description('Output only. Timestamp of when the report was collected.'),
        v.metadata({ readOnly: true }),
      ),
      usbPeripheralReport: v.pipe(
        v.array(GoogleChromeManagementV1UsbPeripheralReportSchema),
        v.description('Reports of all usb connected devices.'),
      ),
    }),
  ),
  v.description('Peripherals report.'),
)

export type GoogleChromeManagementV1PeripheralsReport = v.InferOutput<
  typeof GoogleChromeManagementV1PeripheralsReportSchema
>

export const GoogleChromeManagementV1StorageInfoDiskVolumeSchema = v.pipe(
  v.partial(
    v.object({
      storageFreeBytes: v.pipe(v.string(), v.description('Free storage space in bytes.')),
      storageTotalBytes: v.pipe(v.string(), v.description('Total storage space in bytes.')),
      volumeId: v.pipe(v.string(), v.description('Disk volume id.')),
    }),
  ),
  v.description('Information for disk volumes'),
)

export type GoogleChromeManagementV1StorageInfoDiskVolume = v.InferOutput<
  typeof GoogleChromeManagementV1StorageInfoDiskVolumeSchema
>

export const GoogleChromeManagementV1StorageInfoSchema = v.pipe(
  v.partial(
    v.object({
      availableDiskBytes: v.pipe(
        v.string(),
        v.description('The available space for user data storage in the device in bytes.'),
      ),
      totalDiskBytes: v.pipe(
        v.string(),
        v.description('The total space for user data storage in the device in bytes.'),
      ),
      volume: v.pipe(
        v.array(GoogleChromeManagementV1StorageInfoDiskVolumeSchema),
        v.description('Information for disk volumes'),
      ),
    }),
  ),
  v.description(
    'Status data for storage. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDeviceStorageStatus](https://chromeenterprise.google/policies/#ReportDeviceStorageStatus) * Data Collection Frequency: Only at Upload * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
  ),
)

export type GoogleChromeManagementV1StorageInfo = v.InferOutput<
  typeof GoogleChromeManagementV1StorageInfoSchema
>

export const GoogleChromeManagementV1StorageStatusReportSchema = v.pipe(
  v.partial(
    v.object({
      disk: v.pipe(
        v.array(GoogleChromeManagementV1DiskInfoSchema),
        v.description('Output only. Reports on disk.'),
        v.metadata({ readOnly: true }),
      ),
      reportTime: v.pipe(
        v.string(),
        v.description('Output only. Timestamp of when the sample was collected on device'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Status data for storage. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDeviceStorageStatus](https://chromeenterprise.google/policies/#ReportDeviceStorageStatus) * Data Collection Frequency: Only at Upload * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
  ),
)

export type GoogleChromeManagementV1StorageStatusReport = v.InferOutput<
  typeof GoogleChromeManagementV1StorageStatusReportSchema
>

export const GoogleChromeManagementV1ThunderboltInfoSchema = v.pipe(
  v.partial(
    v.object({
      securityLevel: v.pipe(
        v.picklist([
          'THUNDERBOLT_SECURITY_LEVEL_UNSPECIFIED',
          'THUNDERBOLT_SECURITY_NONE_LEVEL',
          'THUNDERBOLT_SECURITY_USER_LEVEL',
          'THUNDERBOLT_SECURITY_SECURE_LEVEL',
          'THUNDERBOLT_SECURITY_DP_ONLY_LEVEL',
          'THUNDERBOLT_SECURITY_USB_ONLY_LEVEL',
          'THUNDERBOLT_SECURITY_NO_PCIE_LEVEL',
        ]),
        v.description('Security level of the Thunderbolt bus.'),
      ),
    }),
  ),
  v.description(
    'Thunderbolt bus info. * This field provides device information, which is static and will not change over time. * Data for this field is controlled via policy: [ReportDeviceSecurityStatus](https://chromeenterprise.google/policies/#ReportDeviceSecurityStatus) * Data Collection Frequency: At device startup * Default Data Reporting Frequency: At device startup - Policy Controlled: No * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: Yes * Reported for affiliated users only: N/A',
  ),
)

export type GoogleChromeManagementV1ThunderboltInfo = v.InferOutput<
  typeof GoogleChromeManagementV1ThunderboltInfoSchema
>

export const GoogleChromeManagementV1TelemetryDeviceSchema = v.pipe(
  v.partial(
    v.object({
      audioStatusReport: v.pipe(
        v.array(GoogleChromeManagementV1AudioStatusReportSchema),
        v.description(
          'Output only. Audio reports collected periodically sorted in a decreasing order of report_time.',
        ),
        v.metadata({ readOnly: true }),
      ),
      batteryInfo: v.pipe(
        v.array(GoogleChromeManagementV1BatteryInfoSchema),
        v.description('Output only. Information on battery specs for the device.'),
        v.metadata({ readOnly: true }),
      ),
      batteryStatusReport: v.pipe(
        v.array(GoogleChromeManagementV1BatteryStatusReportSchema),
        v.description('Output only. Battery reports collected periodically.'),
        v.metadata({ readOnly: true }),
      ),
      bootPerformanceReport: v.pipe(
        v.array(GoogleChromeManagementV1BootPerformanceReportSchema),
        v.description('Output only. Boot performance reports of the device.'),
        v.metadata({ readOnly: true }),
      ),
      cpuInfo: v.pipe(
        v.array(GoogleChromeManagementV1CpuInfoSchema),
        v.description('Output only. Information regarding CPU specs for the device.'),
        v.metadata({ readOnly: true }),
      ),
      cpuStatusReport: v.pipe(
        v.array(GoogleChromeManagementV1CpuStatusReportSchema),
        v.description(
          'Output only. CPU status reports collected periodically sorted in a decreasing order of report_time.',
        ),
        v.metadata({ readOnly: true }),
      ),
      customer: v.pipe(
        v.string(),
        v.description(
          'Output only. Google Workspace Customer whose enterprise enrolled the device.',
        ),
        v.metadata({ readOnly: true }),
      ),
      deviceId: v.pipe(
        v.string(),
        v.description(
          "Output only. The unique Directory API ID of the device. This value is the same as the Admin Console's Directory API ID in the ChromeOS Devices tab",
        ),
        v.metadata({ readOnly: true }),
      ),
      graphicsInfo: v.pipe(
        GoogleChromeManagementV1GraphicsInfoSchema,
        v.description(
          'Output only. Contains information regarding Graphic peripherals for the device.',
        ),
        v.metadata({ readOnly: true }),
      ),
      graphicsStatusReport: v.pipe(
        v.array(GoogleChromeManagementV1GraphicsStatusReportSchema),
        v.description('Output only. Graphics reports collected periodically.'),
        v.metadata({ readOnly: true }),
      ),
      memoryInfo: v.pipe(
        GoogleChromeManagementV1MemoryInfoSchema,
        v.description('Output only. Information regarding memory specs for the device.'),
        v.metadata({ readOnly: true }),
      ),
      memoryStatusReport: v.pipe(
        v.array(GoogleChromeManagementV1MemoryStatusReportSchema),
        v.description(
          'Output only. Memory status reports collected periodically sorted decreasing by report_time.',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. Resource name of the device.'),
        v.metadata({ readOnly: true }),
      ),
      networkDiagnosticsReport: v.pipe(
        v.array(GoogleChromeManagementV1NetworkDiagnosticsReportSchema),
        v.description('Output only. Network diagnostics collected periodically.'),
        v.metadata({ readOnly: true }),
      ),
      networkInfo: v.pipe(
        GoogleChromeManagementV1NetworkInfoSchema,
        v.description('Output only. Network devices information.'),
        v.metadata({ readOnly: true }),
      ),
      networkStatusReport: v.pipe(
        v.array(GoogleChromeManagementV1NetworkStatusReportSchema),
        v.description('Output only. Network specs collected periodically.'),
        v.metadata({ readOnly: true }),
      ),
      orgUnitId: v.pipe(
        v.string(),
        v.description('Output only. Organization unit ID of the device.'),
        v.metadata({ readOnly: true }),
      ),
      osUpdateStatus: v.pipe(
        v.array(GoogleChromeManagementV1OsUpdateStatusSchema),
        v.description(
          'Output only. Contains relevant information regarding ChromeOS update status.',
        ),
        v.metadata({ readOnly: true }),
      ),
      peripheralsReport: v.pipe(
        v.array(GoogleChromeManagementV1PeripheralsReportSchema),
        v.description(
          'Output only. Peripherals reports collected periodically sorted in a decreasing order of report_time.',
        ),
        v.metadata({ readOnly: true }),
      ),
      serialNumber: v.pipe(
        v.string(),
        v.description(
          "Output only. Device serial number. This value is the same as the Admin Console's Serial Number in the ChromeOS Devices tab.",
        ),
        v.metadata({ readOnly: true }),
      ),
      storageInfo: v.pipe(
        GoogleChromeManagementV1StorageInfoSchema,
        v.description('Output only. Information of storage specs for the device.'),
        v.metadata({ readOnly: true }),
      ),
      storageStatusReport: v.pipe(
        v.array(GoogleChromeManagementV1StorageStatusReportSchema),
        v.description('Output only. Storage reports collected periodically.'),
        v.metadata({ readOnly: true }),
      ),
      thunderboltInfo: v.pipe(
        v.array(GoogleChromeManagementV1ThunderboltInfoSchema),
        v.description('Output only. Information on Thunderbolt bus.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Telemetry data collected from a managed device.'),
)

export type GoogleChromeManagementV1TelemetryDevice = v.InferOutput<
  typeof GoogleChromeManagementV1TelemetryDeviceSchema
>

export const GoogleChromeManagementV1ListTelemetryDevicesResponseSchema = v.partial(
  v.object({
    devices: v.pipe(
      v.array(GoogleChromeManagementV1TelemetryDeviceSchema),
      v.description('Telemetry devices returned in the response.'),
    ),
    nextPageToken: v.pipe(v.string(), v.description('Token to specify next page in the list.')),
  }),
)

export type GoogleChromeManagementV1ListTelemetryDevicesResponse = v.InferOutput<
  typeof GoogleChromeManagementV1ListTelemetryDevicesResponseSchema
>

export const GoogleChromeManagementV1TelemetryAudioSevereUnderrunEventSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    '`TelemetryAudioSevereUnderrunEvent` is triggered when a audio devices run out of buffer data for more than 5 seconds.',
  ),
)

export type GoogleChromeManagementV1TelemetryAudioSevereUnderrunEvent = v.InferOutput<
  typeof GoogleChromeManagementV1TelemetryAudioSevereUnderrunEventSchema
>

export const GoogleChromeManagementV1TelemetryDeviceInfoSchema = v.pipe(
  v.partial(
    v.object({
      deviceId: v.pipe(
        v.string(),
        v.description(
          "Output only. The unique Directory API ID of the device. This value is the same as the Admin Console's Directory API ID in the ChromeOS Devices tab.",
        ),
        v.metadata({ readOnly: true }),
      ),
      orgUnitId: v.pipe(
        v.string(),
        v.description('Output only. Organization unit ID of the device.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Information about a device associated with telemetry data.'),
)

export type GoogleChromeManagementV1TelemetryDeviceInfo = v.InferOutput<
  typeof GoogleChromeManagementV1TelemetryDeviceInfoSchema
>

export const GoogleChromeManagementV1TelemetryHttpsLatencyChangeEventSchema = v.pipe(
  v.partial(
    v.object({
      httpsLatencyRoutineData: v.pipe(
        GoogleChromeManagementV1HttpsLatencyRoutineDataSchema,
        v.description('HTTPS latency routine data that triggered the event.'),
      ),
      httpsLatencyState: v.pipe(
        v.picklist(['HTTPS_LATENCY_STATE_UNSPECIFIED', 'RECOVERY', 'PROBLEM']),
        v.description('Current HTTPS latency state.'),
      ),
    }),
  ),
  v.description(
    'Https latency routine is run periodically and `TelemetryHttpsLatencyChangeEvent` is triggered if a latency problem was detected or if the device has recovered from a latency problem..',
  ),
)

export type GoogleChromeManagementV1TelemetryHttpsLatencyChangeEvent = v.InferOutput<
  typeof GoogleChromeManagementV1TelemetryHttpsLatencyChangeEventSchema
>

export const GoogleChromeManagementV1TelemetryUsbPeripheralsEventSchema = v.pipe(
  v.partial(
    v.object({
      usbPeripheralReport: v.pipe(
        v.array(GoogleChromeManagementV1UsbPeripheralReportSchema),
        v.description('List of usb devices that were either added or removed.'),
      ),
    }),
  ),
  v.description(
    '`TelemetryUsbPeripheralsEvent` is triggered USB devices are either added or removed.',
  ),
)

export type GoogleChromeManagementV1TelemetryUsbPeripheralsEvent = v.InferOutput<
  typeof GoogleChromeManagementV1TelemetryUsbPeripheralsEventSchema
>

export const GoogleChromeManagementV1TelemetryUserInfoSchema = v.pipe(
  v.partial(
    v.object({
      email: v.pipe(
        v.string(),
        v.description("Output only. User's email."),
        v.metadata({ readOnly: true }),
      ),
      orgUnitId: v.pipe(
        v.string(),
        v.description('Output only. Organization unit ID of the user.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Information about a user associated with telemetry data.'),
)

export type GoogleChromeManagementV1TelemetryUserInfo = v.InferOutput<
  typeof GoogleChromeManagementV1TelemetryUserInfoSchema
>

export const GoogleChromeManagementV1TelemetryEventSchema = v.pipe(
  v.partial(
    v.object({
      audioSevereUnderrunEvent: v.pipe(
        GoogleChromeManagementV1TelemetryAudioSevereUnderrunEventSchema,
        v.description(
          'Output only. Payload for audio severe underrun event. Present only when the `event_type` field is `AUDIO_SEVERE_UNDERRUN`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      device: v.pipe(
        GoogleChromeManagementV1TelemetryDeviceInfoSchema,
        v.description('Output only. Information about the device associated with the event.'),
        v.metadata({ readOnly: true }),
      ),
      eventType: v.pipe(
        v.picklist([
          'EVENT_TYPE_UNSPECIFIED',
          'AUDIO_SEVERE_UNDERRUN',
          'USB_ADDED',
          'USB_REMOVED',
          'NETWORK_HTTPS_LATENCY_CHANGE',
        ]),
        v.description('The event type of the current event.'),
      ),
      httpsLatencyChangeEvent: v.pipe(
        GoogleChromeManagementV1TelemetryHttpsLatencyChangeEventSchema,
        v.description(
          'Output only. Payload for HTTPS latency change event. Present only when `event_type` is `NETWORK_HTTPS_LATENCY_CHANGE`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. Resource name of the event.'),
        v.metadata({ readOnly: true }),
      ),
      reportTime: v.pipe(
        v.string(),
        v.description('Timestamp that represents when the event was reported.'),
      ),
      usbPeripheralsEvent: v.pipe(
        GoogleChromeManagementV1TelemetryUsbPeripheralsEventSchema,
        v.description(
          'Output only. Payload for usb peripherals event. Present only when the `event_type` field is either `USB_ADDED` or `USB_REMOVED`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      user: v.pipe(
        GoogleChromeManagementV1TelemetryUserInfoSchema,
        v.description('Output only. Information about the user associated with the event.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Telemetry data reported by a managed device.'),
)

export type GoogleChromeManagementV1TelemetryEvent = v.InferOutput<
  typeof GoogleChromeManagementV1TelemetryEventSchema
>

export const GoogleChromeManagementV1ListTelemetryEventsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(v.string(), v.description('Token to specify next page in the list.')),
      telemetryEvents: v.pipe(
        v.array(GoogleChromeManagementV1TelemetryEventSchema),
        v.description('Telemetry events returned in the response.'),
      ),
    }),
  ),
  v.description('Response message for listing telemetry events for a customer.'),
)

export type GoogleChromeManagementV1ListTelemetryEventsResponse = v.InferOutput<
  typeof GoogleChromeManagementV1ListTelemetryEventsResponseSchema
>

export const GoogleChromeManagementV1TelemetryUserDeviceSchema = v.pipe(
  v.partial(
    v.object({
      audioStatusReport: v.pipe(
        v.array(GoogleChromeManagementV1AudioStatusReportSchema),
        v.description(
          'Output only. Audio reports collected periodically sorted in a decreasing order of report_time.',
        ),
        v.metadata({ readOnly: true }),
      ),
      deviceId: v.pipe(
        v.string(),
        v.description(
          "The unique Directory API ID of the device. This value is the same as the Admin Console's Directory API ID in the ChromeOS Devices tab.",
        ),
      ),
      peripheralsReport: v.pipe(
        v.array(GoogleChromeManagementV1PeripheralsReportSchema),
        v.description(
          'Output only. Peripherals reports collected periodically sorted in a decreasing order of report_time.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Telemetry data collected for a managed user and device.'),
)

export type GoogleChromeManagementV1TelemetryUserDevice = v.InferOutput<
  typeof GoogleChromeManagementV1TelemetryUserDeviceSchema
>

export const GoogleChromeManagementV1TelemetryUserSchema = v.pipe(
  v.partial(
    v.object({
      customer: v.pipe(
        v.string(),
        v.description('G Suite Customer whose enterprise enrolled the device.'),
      ),
      name: v.pipe(v.string(), v.description('Resource name of the user.')),
      orgUnitId: v.pipe(v.string(), v.description('Organization unit of the user.')),
      userDevice: v.pipe(
        v.array(GoogleChromeManagementV1TelemetryUserDeviceSchema),
        v.description('Telemetry data collected from a managed user and device.'),
      ),
      userEmail: v.pipe(v.string(), v.description('Email address of the user.')),
      userId: v.pipe(v.string(), v.description('Directory ID of the user.')),
    }),
  ),
  v.description('Telemetry data collected from a managed user.'),
)

export type GoogleChromeManagementV1TelemetryUser = v.InferOutput<
  typeof GoogleChromeManagementV1TelemetryUserSchema
>

export const GoogleChromeManagementV1ListTelemetryUsersResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(v.string(), v.description('Token to specify next page in the list.')),
      telemetryUsers: v.pipe(
        v.array(GoogleChromeManagementV1TelemetryUserSchema),
        v.description('Telemetry users returned in the response.'),
      ),
    }),
  ),
  v.description('Response message for listing telemetry users for a customer.'),
)

export type GoogleChromeManagementV1ListTelemetryUsersResponse = v.InferOutput<
  typeof GoogleChromeManagementV1ListTelemetryUsersResponseSchema
>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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
  param: v.object({ customer: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      orderBy: v.string(),
      orgUnitId: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: GoogleChromeManagementV1CountChromeAppRequestsResponseSchema,
})

export const getV1CustomerReportsCountChromeBrowsersNeedingAttentionHandler = defineHandler({
  param: v.object({ customer: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      orgUnitId: v.string(),
    }),
  ),
  response: GoogleChromeManagementV1CountChromeBrowsersNeedingAttentionResponseSchema,
})

export const getV1CustomerReportsCountChromeDevicesReachingAutoExpirationDateHandler =
  defineHandler({
    param: v.object({ customer: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
        maxAueDate: v.string(),
        minAueDate: v.string(),
        orgUnitId: v.string(),
      }),
    ),
    response: GoogleChromeManagementV1CountChromeDevicesReachingAutoExpirationDateResponseSchema,
  })

export const getV1CustomerReportsCountChromeDevicesThatNeedAttentionHandler = defineHandler({
  param: v.object({ customer: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      orgUnitId: v.string(),
      readMask: v.string(),
    }),
  ),
  response: GoogleChromeManagementV1CountChromeDevicesThatNeedAttentionResponseSchema,
})

export const getV1CustomerReportsCountChromeHardwareFleetDevicesHandler = defineHandler({
  param: v.object({ customer: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      orgUnitId: v.string(),
      readMask: v.string(),
    }),
  ),
  response: GoogleChromeManagementV1CountChromeHardwareFleetDevicesResponseSchema,
})

export const getV1CustomerReportsCountChromeVersionsHandler = defineHandler({
  param: v.object({ customer: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      orgUnitId: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: GoogleChromeManagementV1CountChromeVersionsResponseSchema,
})

export const getV1CustomerReportsCountInstalledAppsHandler = defineHandler({
  param: v.object({ customer: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      orderBy: v.string(),
      orgUnitId: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: GoogleChromeManagementV1CountInstalledAppsResponseSchema,
})

export const getV1CustomerReportsFindInstalledAppDevicesHandler = defineHandler({
  param: v.object({ customer: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      appId: v.string(),
      appType: v.picklist([
        'APP_TYPE_UNSPECIFIED',
        'EXTENSION',
        'APP',
        'THEME',
        'HOSTED_APP',
        'ANDROID_APP',
      ]),
      filter: v.string(),
      orderBy: v.string(),
      orgUnitId: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: GoogleChromeManagementV1FindInstalledAppDevicesResponseSchema,
})

export const getV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      readMask: v.string(),
    }),
  ),
  response: GoogleChromeManagementV1TelemetryUserSchema,
})

export const getV1ParentTelemetryDevicesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      readMask: v.string(),
    }),
  ),
  response: GoogleChromeManagementV1ListTelemetryDevicesResponseSchema,
})

export const getV1ParentTelemetryEventsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      readMask: v.string(),
    }),
  ),
  response: GoogleChromeManagementV1ListTelemetryEventsResponseSchema,
})

export const getV1ParentTelemetryUsersHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      readMask: v.string(),
    }),
  ),
  response: GoogleChromeManagementV1ListTelemetryUsersResponseSchema,
})

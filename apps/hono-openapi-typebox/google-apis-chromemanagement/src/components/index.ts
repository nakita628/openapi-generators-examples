import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const GoogleChromeManagementV1AndroidAppPermissionSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({ description: 'Output only. The type of the permission.', readOnly: true }),
    ),
  },
  {
    ref: 'GoogleChromeManagementV1AndroidAppPermission',
    description: 'Permission requested by an Android app.',
  },
)

export type GoogleChromeManagementV1AndroidAppPermission = Static<
  typeof GoogleChromeManagementV1AndroidAppPermissionSchema
>

export const GoogleChromeManagementV1AndroidAppInfoSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.Array(GoogleChromeManagementV1AndroidAppPermissionSchema, {
        description: 'Output only. Permissions requested by an Android app.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'GoogleChromeManagementV1AndroidAppInfo', description: 'Android app information.' },
)

export type GoogleChromeManagementV1AndroidAppInfo = Static<
  typeof GoogleChromeManagementV1AndroidAppInfoSchema
>

export const GoogleChromeManagementV1ChromeAppPermissionSchema = Type.Object(
  {
    accessUserData: Type.Optional(
      Type.Boolean({
        description:
          'Output only. If available, whether this permissions grants the app/extension access to user data.',
        readOnly: true,
      }),
    ),
    documentationUri: Type.Optional(
      Type.String({
        description:
          'Output only. If available, a URI to a page that has documentation for the current permission.',
        readOnly: true,
      }),
    ),
    type: Type.Optional(
      Type.String({ description: 'Output only. The type of the permission.', readOnly: true }),
    ),
  },
  {
    ref: 'GoogleChromeManagementV1ChromeAppPermission',
    description: 'Permission requested by a Chrome app or extension.',
  },
)

export type GoogleChromeManagementV1ChromeAppPermission = Static<
  typeof GoogleChromeManagementV1ChromeAppPermissionSchema
>

export const GoogleChromeManagementV1ChromeAppSiteAccessSchema = Type.Object(
  {
    hostMatch: Type.Optional(
      Type.String({
        description:
          'Output only. This can contain very specific hosts, or patterns like "*.com" for instance.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleChromeManagementV1ChromeAppSiteAccess',
    description: 'Represent one host permission.',
  },
)

export type GoogleChromeManagementV1ChromeAppSiteAccess = Static<
  typeof GoogleChromeManagementV1ChromeAppSiteAccessSchema
>

export const GoogleChromeManagementV1ChromeAppInfoSchema = Type.Object(
  {
    googleOwned: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Whether the app or extension is built and maintained by Google. Version-specific field that will only be set when the requested app version is found.',
        readOnly: true,
      }),
    ),
    isCwsHosted: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Whether the app or extension is in a published state in the Chrome Web Store.',
        readOnly: true,
      }),
    ),
    isExtensionPolicySupported: Type.Optional(
      Type.Boolean({
        description: 'Output only. Whether an app supports policy for extensions.',
        readOnly: true,
      }),
    ),
    isKioskOnly: Type.Optional(
      Type.Boolean({
        description: 'Output only. Whether the app is only for Kiosk mode on ChromeOS devices',
        readOnly: true,
      }),
    ),
    isTheme: Type.Optional(
      Type.Boolean({
        description: 'Output only. Whether the app or extension is a theme.',
        readOnly: true,
      }),
    ),
    kioskEnabled: Type.Optional(
      Type.Boolean({
        description: 'Output only. Whether this app is enabled for Kiosk mode on ChromeOS devices',
        readOnly: true,
      }),
    ),
    minUserCount: Type.Optional(
      Type.Integer({
        description: 'Output only. The minimum number of users using this app.',
        readOnly: true,
      }),
    ),
    permissions: Type.Optional(
      Type.Array(GoogleChromeManagementV1ChromeAppPermissionSchema, {
        description:
          'Output only. Every custom permission requested by the app. Version-specific field that will only be set when the requested app version is found.',
        readOnly: true,
      }),
    ),
    siteAccess: Type.Optional(
      Type.Array(GoogleChromeManagementV1ChromeAppSiteAccessSchema, {
        description:
          'Output only. Every permission giving access to domains or broad host patterns. ( e.g. www.google.com). This includes the matches from content scripts as well as hosts in the permissions node of the manifest. Version-specific field that will only be set when the requested app version is found.',
        readOnly: true,
      }),
    ),
    supportEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Output only. The app developer has enabled support for their app. Version-specific field that will only be set when the requested app version is found.',
        readOnly: true,
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [Type.Literal('ITEM_TYPE_UNSPECIFIED'), Type.Literal('EXTENSION'), Type.Literal('OTHERS')],
        { description: 'Output only. Types of an item in the Chrome Web Store', readOnly: true },
      ),
    ),
  },
  {
    ref: 'GoogleChromeManagementV1ChromeAppInfo',
    description: 'Chrome Web Store app information.',
  },
)

export type GoogleChromeManagementV1ChromeAppInfo = Static<
  typeof GoogleChromeManagementV1ChromeAppInfoSchema
>

export const GoogleRpcStatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    ref: 'GoogleRpcStatus',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type GoogleRpcStatus = Static<typeof GoogleRpcStatusSchema>

export const GoogleChromeManagementV1AppDetailsSchema = Type.Object(
  {
    androidAppInfo: Type.Optional(GoogleChromeManagementV1AndroidAppInfoSchema),
    appId: Type.Optional(
      Type.String({
        description:
          'Output only. Unique store identifier for the item. Examples: "gmbmikajjgmnabiglmofipeabaddhgne" for the Save to Google Drive Chrome extension, "com.google.android.apps.docs" for the Google Drive Android app.',
        readOnly: true,
      }),
    ),
    chromeAppInfo: Type.Optional(GoogleChromeManagementV1ChromeAppInfoSchema),
    description: Type.Optional(
      Type.String({ description: "Output only. App's description.", readOnly: true }),
    ),
    detailUri: Type.Optional(
      Type.String({
        description: 'Output only. The uri for the detail page of the item.',
        readOnly: true,
      }),
    ),
    displayName: Type.Optional(
      Type.String({ description: "Output only. App's display name.", readOnly: true }),
    ),
    firstPublishTime: Type.Optional(
      Type.String({ description: 'Output only. First published time.', readOnly: true }),
    ),
    homepageUri: Type.Optional(
      Type.String({ description: 'Output only. Home page or Website uri.', readOnly: true }),
    ),
    iconUri: Type.Optional(
      Type.String({
        description: 'Output only. A link to an image that can be used as an icon for the product.',
        readOnly: true,
      }),
    ),
    isPaidApp: Type.Optional(
      Type.Boolean({
        description: 'Output only. Indicates if the app has to be paid for OR has paid content.',
        readOnly: true,
      }),
    ),
    latestPublishTime: Type.Optional(
      Type.String({ description: 'Output only. Latest published time.', readOnly: true }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. Format: name=customers/{customer_id}/apps/{chrome|android|web}/{app_id}@{version}',
        readOnly: true,
      }),
    ),
    privacyPolicyUri: Type.Optional(
      Type.String({
        description:
          'Output only. The URI pointing to the privacy policy of the app, if it was provided by the developer. Version-specific field that will only be set when the requested app version is found.',
        readOnly: true,
      }),
    ),
    publisher: Type.Optional(
      Type.String({ description: 'Output only. The publisher of the item.', readOnly: true }),
    ),
    reviewNumber: Type.Optional(
      Type.String({
        description:
          'Output only. Number of reviews received. Chrome Web Store review information will always be for the latest version of an app.',
        readOnly: true,
      }),
    ),
    reviewRating: Type.Optional(
      Type.Number({
        description:
          'Output only. The rating of the app (on 5 stars). Chrome Web Store review information will always be for the latest version of an app.',
        readOnly: true,
      }),
    ),
    revisionId: Type.Optional(
      Type.String({
        description:
          'Output only. App version. A new revision is committed whenever a new version of the app is published.',
        readOnly: true,
      }),
    ),
    serviceError: Type.Optional(GoogleRpcStatusSchema),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('APP_ITEM_TYPE_UNSPECIFIED'),
          Type.Literal('CHROME'),
          Type.Literal('ANDROID'),
          Type.Literal('WEB'),
        ],
        { description: 'Output only. App type.', readOnly: true },
      ),
    ),
  },
  { ref: 'GoogleChromeManagementV1AppDetails', description: 'Resource representing app details.' },
)

export type GoogleChromeManagementV1AppDetails = Static<
  typeof GoogleChromeManagementV1AppDetailsSchema
>

export const GoogleChromeManagementV1AudioStatusReportSchema = Type.Object(
  {
    inputDevice: Type.Optional(
      Type.String({ description: "Output only. Active input device's name.", readOnly: true }),
    ),
    inputGain: Type.Optional(
      Type.Integer({
        description: "Output only. Active input device's gain in [0, 100].",
        readOnly: true,
      }),
    ),
    inputMute: Type.Optional(
      Type.Boolean({
        description: 'Output only. Is active input device mute or not.',
        readOnly: true,
      }),
    ),
    outputDevice: Type.Optional(
      Type.String({ description: "Output only. Active output device's name.", readOnly: true }),
    ),
    outputMute: Type.Optional(
      Type.Boolean({
        description: 'Output only. Is active output device mute or not.',
        readOnly: true,
      }),
    ),
    outputVolume: Type.Optional(
      Type.Integer({
        description: "Output only. Active output device's volume in [0, 100].",
        readOnly: true,
      }),
    ),
    reportTime: Type.Optional(
      Type.String({
        description: 'Output only. Timestamp of when the sample was collected on device.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleChromeManagementV1AudioStatusReport',
    description:
      'Status data for storage. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDeviceAudioStatus](https://chromeenterprise.google/policies/#ReportDeviceAudioStatus) * Data Collection Frequency: 10 minutes * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
  },
)

export type GoogleChromeManagementV1AudioStatusReport = Static<
  typeof GoogleChromeManagementV1AudioStatusReportSchema
>

export const GoogleTypeDateSchema = Type.Object(
  {
    day: Type.Optional(
      Type.Integer({
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      }),
    ),
    month: Type.Optional(
      Type.Integer({
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      }),
    ),
    year: Type.Optional(
      Type.Integer({
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      }),
    ),
  },
  {
    ref: 'GoogleTypeDate',
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  },
)

export type GoogleTypeDate = Static<typeof GoogleTypeDateSchema>

export const GoogleChromeManagementV1BatteryInfoSchema = Type.Object(
  {
    designCapacity: Type.Optional(
      Type.String({ description: 'Output only. Design capacity (mAmpere-hours).', readOnly: true }),
    ),
    designMinVoltage: Type.Optional(
      Type.Integer({
        description: 'Output only. Designed minimum output voltage (mV)',
        readOnly: true,
      }),
    ),
    manufactureDate: Type.Optional(GoogleTypeDateSchema),
    manufacturer: Type.Optional(
      Type.String({ description: 'Output only. Battery manufacturer.', readOnly: true }),
    ),
    serialNumber: Type.Optional(
      Type.String({ description: 'Output only. Battery serial number.', readOnly: true }),
    ),
    technology: Type.Optional(
      Type.String({
        description: 'Output only. Technology of the battery. Example: Li-ion',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleChromeManagementV1BatteryInfo',
    description:
      'Information about the battery. * This field provides device information, which is static and will not change over time. * Data for this field is controlled via policy: [ReportDevicePowerStatus](https://chromeenterprise.google/policies/#ReportDevicePowerStatus) * Data Collection Frequency: Only at Upload * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
  },
)

export type GoogleChromeManagementV1BatteryInfo = Static<
  typeof GoogleChromeManagementV1BatteryInfoSchema
>

export const GoogleChromeManagementV1BatterySampleReportSchema = Type.Object(
  {
    chargeRate: Type.Optional(
      Type.Integer({ description: 'Output only. Battery charge percentage.', readOnly: true }),
    ),
    current: Type.Optional(
      Type.String({ description: 'Output only. Battery current (mA).', readOnly: true }),
    ),
    dischargeRate: Type.Optional(
      Type.Integer({
        description:
          "Output only. The battery discharge rate measured in mW. Positive if the battery is being discharged, negative if it's being charged.",
        readOnly: true,
      }),
    ),
    remainingCapacity: Type.Optional(
      Type.String({
        description: 'Output only. Battery remaining capacity (mAmpere-hours).',
        readOnly: true,
      }),
    ),
    reportTime: Type.Optional(
      Type.String({
        description: 'Output only. Timestamp of when the sample was collected on device',
        readOnly: true,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'Output only. Battery status read from sysfs. Example: Discharging',
        readOnly: true,
      }),
    ),
    temperature: Type.Optional(
      Type.Integer({ description: 'Output only. Temperature in Celsius degrees.', readOnly: true }),
    ),
    voltage: Type.Optional(
      Type.String({ description: 'Output only. Battery voltage (millivolt).', readOnly: true }),
    ),
  },
  {
    ref: 'GoogleChromeManagementV1BatterySampleReport',
    description:
      'Sampling data for battery. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDevicePowerStatus](https://chromeenterprise.google/policies/#ReportDevicePowerStatus) * Data Collection Frequency: Only at Upload * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
  },
)

export type GoogleChromeManagementV1BatterySampleReport = Static<
  typeof GoogleChromeManagementV1BatterySampleReportSchema
>

export const GoogleChromeManagementV1BatteryStatusReportSchema = Type.Object(
  {
    batteryHealth: Type.Optional(
      Type.Union(
        [
          Type.Literal('BATTERY_HEALTH_UNSPECIFIED'),
          Type.Literal('BATTERY_HEALTH_NORMAL'),
          Type.Literal('BATTERY_REPLACE_SOON'),
          Type.Literal('BATTERY_REPLACE_NOW'),
        ],
        { description: 'Output only. Battery health.', readOnly: true },
      ),
    ),
    cycleCount: Type.Optional(
      Type.Integer({ description: 'Output only. Cycle count.', readOnly: true }),
    ),
    fullChargeCapacity: Type.Optional(
      Type.String({
        description: 'Output only. Full charge capacity (mAmpere-hours).',
        readOnly: true,
      }),
    ),
    reportTime: Type.Optional(
      Type.String({
        description: 'Output only. Timestamp of when the sample was collected on device',
        readOnly: true,
      }),
    ),
    sample: Type.Optional(
      Type.Array(GoogleChromeManagementV1BatterySampleReportSchema, {
        description:
          'Output only. Sampling data for the battery sorted in a decreasing order of report_time.',
        readOnly: true,
      }),
    ),
    serialNumber: Type.Optional(
      Type.String({ description: 'Output only. Battery serial number.', readOnly: true }),
    ),
  },
  {
    ref: 'GoogleChromeManagementV1BatteryStatusReport',
    description:
      'Status data for battery. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDevicePowerStatus](https://chromeenterprise.google/policies/#ReportDevicePowerStatus) * Data Collection Frequency: Only at Upload * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
  },
)

export type GoogleChromeManagementV1BatteryStatusReport = Static<
  typeof GoogleChromeManagementV1BatteryStatusReportSchema
>

export const GoogleChromeManagementV1BootPerformanceReportSchema = Type.Object(
  {
    bootUpDuration: Type.Optional(Type.String({ description: 'Total time to boot up.' })),
    bootUpTime: Type.Optional(Type.String({ description: 'The timestamp when power came on.' })),
    reportTime: Type.Optional(
      Type.String({ description: 'Timestamp when the report was collected.' }),
    ),
    shutdownDuration: Type.Optional(
      Type.String({ description: 'Total time since shutdown start to power off.' }),
    ),
    shutdownReason: Type.Optional(
      Type.Union(
        [
          Type.Literal('SHUTDOWN_REASON_UNSPECIFIED'),
          Type.Literal('USER_REQUEST'),
          Type.Literal('SYSTEM_UPDATE'),
          Type.Literal('LOW_BATTERY'),
          Type.Literal('OTHER'),
        ],
        { description: 'The shutdown reason.' },
      ),
    ),
    shutdownTime: Type.Optional(Type.String({ description: 'The timestamp when shutdown.' })),
  },
  {
    ref: 'GoogleChromeManagementV1BootPerformanceReport',
    description:
      'Boot performance report of a device. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDeviceBootMode](https://chromeenterprise.google/policies/#ReportDeviceBootMode) * Data Collection Frequency: On every boot up event * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: Yes * Reported for affiliated users only: N/A',
  },
)

export type GoogleChromeManagementV1BootPerformanceReport = Static<
  typeof GoogleChromeManagementV1BootPerformanceReportSchema
>

export const GoogleChromeManagementV1BrowserVersionSchema = Type.Object(
  {
    channel: Type.Optional(
      Type.Union(
        [
          Type.Literal('RELEASE_CHANNEL_UNSPECIFIED'),
          Type.Literal('CANARY'),
          Type.Literal('DEV'),
          Type.Literal('BETA'),
          Type.Literal('STABLE'),
        ],
        {
          description: 'Output only. The release channel of the installed browser.',
          readOnly: true,
        },
      ),
    ),
    count: Type.Optional(
      Type.String({
        description: 'Output only. Count grouped by device_system and major version',
        readOnly: true,
      }),
    ),
    deviceOsVersion: Type.Optional(
      Type.String({
        description: 'Output only. Version of the system-specified operating system.',
        readOnly: true,
      }),
    ),
    system: Type.Optional(
      Type.Union(
        [
          Type.Literal('DEVICE_SYSTEM_UNSPECIFIED'),
          Type.Literal('SYSTEM_OTHER'),
          Type.Literal('SYSTEM_ANDROID'),
          Type.Literal('SYSTEM_IOS'),
          Type.Literal('SYSTEM_CROS'),
          Type.Literal('SYSTEM_WINDOWS'),
          Type.Literal('SYSTEM_MAC'),
          Type.Literal('SYSTEM_LINUX'),
        ],
        { description: 'Output only. The device operating system.', readOnly: true },
      ),
    ),
    version: Type.Optional(
      Type.String({
        description: 'Output only. The full version of the installed browser.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleChromeManagementV1BrowserVersion',
    description: 'Describes a browser version and its install count.',
  },
)

export type GoogleChromeManagementV1BrowserVersion = Static<
  typeof GoogleChromeManagementV1BrowserVersionSchema
>

export const GoogleChromeManagementV1ChromeAppRequestSchema = Type.Object(
  {
    appDetails: Type.Optional(
      Type.String({
        description:
          'Output only. Format: app_details=customers/{customer_id}/apps/chrome/{app_id}',
        readOnly: true,
      }),
    ),
    appId: Type.Optional(
      Type.String({
        description:
          'Output only. Unique store identifier for the app. Example: "gmbmikajjgmnabiglmofipeabaddhgne" for the Save to Google Drive Chrome extension.',
        readOnly: true,
      }),
    ),
    detailUri: Type.Optional(
      Type.String({
        description: 'Output only. The uri for the detail page of the item.',
        readOnly: true,
      }),
    ),
    displayName: Type.Optional(
      Type.String({ description: "Output only. App's display name.", readOnly: true }),
    ),
    iconUri: Type.Optional(
      Type.String({
        description: 'Output only. A link to an image that can be used as an icon for the product.',
        readOnly: true,
      }),
    ),
    latestRequestTime: Type.Optional(
      Type.String({
        description: 'Output only. The timestamp of the most recently made request for this app.',
        readOnly: true,
      }),
    ),
    requestCount: Type.Optional(
      Type.String({
        description: 'Output only. Total count of requests for this app.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleChromeManagementV1ChromeAppRequest',
    description: 'Details of an app installation request.',
  },
)

export type GoogleChromeManagementV1ChromeAppRequest = Static<
  typeof GoogleChromeManagementV1ChromeAppRequestSchema
>

export const GoogleChromeManagementV1CountChromeAppRequestsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'Token to specify the next page in the list.' }),
    ),
    requestedApps: Type.Optional(
      Type.Array(GoogleChromeManagementV1ChromeAppRequestSchema, {
        description: 'Count of requested apps matching request.',
      }),
    ),
    totalSize: Type.Optional(
      Type.Integer({ description: 'Total number of matching app requests.' }),
    ),
  },
  {
    ref: 'GoogleChromeManagementV1CountChromeAppRequestsResponse',
    description: 'Response containing summary of requested app installations.',
  },
)

export type GoogleChromeManagementV1CountChromeAppRequestsResponse = Static<
  typeof GoogleChromeManagementV1CountChromeAppRequestsResponseSchema
>

export const GoogleChromeManagementV1CountChromeBrowsersNeedingAttentionResponseSchema =
  Type.Object(
    {
      noRecentActivityCount: Type.Optional(
        Type.String({ description: 'Number of browsers that haven’t had any recent activity' }),
      ),
      pendingBrowserUpdateCount: Type.Optional(
        Type.String({ description: 'Number of browsers that are pending an OS update' }),
      ),
      recentlyEnrolledCount: Type.Optional(
        Type.String({ description: 'Number of browsers that have been recently enrolled' }),
      ),
    },
    {
      ref: 'GoogleChromeManagementV1CountChromeBrowsersNeedingAttentionResponse',
      description: 'Response containing counts for browsers that need attention.',
    },
  )

export type GoogleChromeManagementV1CountChromeBrowsersNeedingAttentionResponse = Static<
  typeof GoogleChromeManagementV1CountChromeBrowsersNeedingAttentionResponseSchema
>

export const GoogleChromeManagementV1DeviceAueCountReportSchema = Type.Object(
  {
    aueMonth: Type.Optional(
      Type.Union(
        [
          Type.Literal('MONTH_UNSPECIFIED'),
          Type.Literal('JANUARY'),
          Type.Literal('FEBRUARY'),
          Type.Literal('MARCH'),
          Type.Literal('APRIL'),
          Type.Literal('MAY'),
          Type.Literal('JUNE'),
          Type.Literal('JULY'),
          Type.Literal('AUGUST'),
          Type.Literal('SEPTEMBER'),
          Type.Literal('OCTOBER'),
          Type.Literal('NOVEMBER'),
          Type.Literal('DECEMBER'),
        ],
        {
          description:
            'Enum value of month corresponding to the auto update expiration date in UTC time zone. If the device is already expired, this field is empty.',
        },
      ),
    ),
    aueYear: Type.Optional(
      Type.String({
        description:
          'Int value of year corresponding to the Auto Update Expiration date in UTC time zone. If the device is already expired, this field is empty.',
      }),
    ),
    count: Type.Optional(Type.String({ description: 'Count of devices of this model.' })),
    expired: Type.Optional(
      Type.Boolean({
        description: 'Boolean value for whether or not the device has already expired.',
      }),
    ),
    model: Type.Optional(Type.String({ description: 'Public model name of the devices.' })),
  },
  {
    ref: 'GoogleChromeManagementV1DeviceAueCountReport',
    description:
      'Report for CountChromeDevicesPerAueDateResponse, contains the count of devices of a specific model and auto update expiration range.',
  },
)

export type GoogleChromeManagementV1DeviceAueCountReport = Static<
  typeof GoogleChromeManagementV1DeviceAueCountReportSchema
>

export const GoogleChromeManagementV1CountChromeDevicesReachingAutoExpirationDateResponseSchema =
  Type.Object(
    {
      deviceAueCountReports: Type.Optional(
        Type.Array(GoogleChromeManagementV1DeviceAueCountReportSchema, {
          description:
            'The list of reports sorted by auto update expiration date in ascending order.',
        }),
      ),
    },
    {
      ref: 'GoogleChromeManagementV1CountChromeDevicesReachingAutoExpirationDateResponse',
      description:
        'Response containing a list of devices expiring in each month of a selected time frame. Counts are grouped by model and Auto Update Expiration date.',
    },
  )

export type GoogleChromeManagementV1CountChromeDevicesReachingAutoExpirationDateResponse = Static<
  typeof GoogleChromeManagementV1CountChromeDevicesReachingAutoExpirationDateResponseSchema
>

export const GoogleChromeManagementV1CountChromeDevicesThatNeedAttentionResponseSchema =
  Type.Object(
    {
      noRecentPolicySyncCount: Type.Optional(
        Type.String({
          description: 'Number of ChromeOS devices have not synced policies in the past 28 days.',
        }),
      ),
      noRecentUserActivityCount: Type.Optional(
        Type.String({
          description:
            'Number of ChromeOS devices that have not seen any user activity in the past 28 days.',
        }),
      ),
      osVersionNotCompliantCount: Type.Optional(
        Type.String({ description: 'Number of devices whose OS version is not compliant.' }),
      ),
      pendingUpdate: Type.Optional(
        Type.String({ description: 'Number of devices that are pending an OS update.' }),
      ),
      unsupportedPolicyCount: Type.Optional(
        Type.String({
          description:
            'Number of devices that are unable to apply a policy due to an OS version mismatch.',
        }),
      ),
    },
    {
      ref: 'GoogleChromeManagementV1CountChromeDevicesThatNeedAttentionResponse',
      description: 'Response containing counts for devices that need attention.',
    },
  )

export type GoogleChromeManagementV1CountChromeDevicesThatNeedAttentionResponse = Static<
  typeof GoogleChromeManagementV1CountChromeDevicesThatNeedAttentionResponseSchema
>

export const GoogleChromeManagementV1DeviceHardwareCountReportSchema = Type.Object(
  {
    bucket: Type.Optional(
      Type.String({ description: 'Public name of the hardware specification.' }),
    ),
    count: Type.Optional(
      Type.String({ description: 'Count of devices with a unique hardware specification.' }),
    ),
  },
  {
    ref: 'GoogleChromeManagementV1DeviceHardwareCountReport',
    description:
      'Report for CountChromeDevicesPerHardwareSpecResponse, contains the count of devices with a unique hardware specification.',
  },
)

export type GoogleChromeManagementV1DeviceHardwareCountReport = Static<
  typeof GoogleChromeManagementV1DeviceHardwareCountReportSchema
>

export const GoogleChromeManagementV1CountChromeHardwareFleetDevicesResponseSchema = Type.Object(
  {
    cpuReports: Type.Optional(
      Type.Array(GoogleChromeManagementV1DeviceHardwareCountReportSchema, {
        description:
          'The DeviceHardwareCountReport for device cpu type (for example Intel(R) Core(TM) i7-10610U CPU @ 1.80GHz).',
      }),
    ),
    memoryReports: Type.Optional(
      Type.Array(GoogleChromeManagementV1DeviceHardwareCountReportSchema, {
        description:
          'The DeviceHardwareCountReport for device memory amount in gigabytes (for example 16).',
      }),
    ),
    modelReports: Type.Optional(
      Type.Array(GoogleChromeManagementV1DeviceHardwareCountReportSchema, {
        description:
          'The DeviceHardwareCountReport for device model type (for example Acer C7 Chromebook).',
      }),
    ),
    storageReports: Type.Optional(
      Type.Array(GoogleChromeManagementV1DeviceHardwareCountReportSchema, {
        description:
          'The DeviceHardwareCountReport for device storage amount in gigabytes (for example 128).',
      }),
    ),
  },
  {
    ref: 'GoogleChromeManagementV1CountChromeHardwareFleetDevicesResponse',
    description:
      'Response containing a list of devices with a specific type of hardware specification from the requested hardware type.',
  },
)

export type GoogleChromeManagementV1CountChromeHardwareFleetDevicesResponse = Static<
  typeof GoogleChromeManagementV1CountChromeHardwareFleetDevicesResponseSchema
>

export const GoogleChromeManagementV1CountChromeVersionsResponseSchema = Type.Object(
  {
    browserVersions: Type.Optional(
      Type.Array(GoogleChromeManagementV1BrowserVersionSchema, {
        description: 'List of all browser versions and their install counts.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Token to specify the next page of the request.' }),
    ),
    totalSize: Type.Optional(
      Type.Integer({ description: 'Total number browser versions matching request.' }),
    ),
  },
  {
    ref: 'GoogleChromeManagementV1CountChromeVersionsResponse',
    description: 'Response containing requested browser versions details and counts.',
  },
)

export type GoogleChromeManagementV1CountChromeVersionsResponse = Static<
  typeof GoogleChromeManagementV1CountChromeVersionsResponseSchema
>

export const GoogleChromeManagementV1InstalledAppSchema = Type.Object(
  {
    appId: Type.Optional(
      Type.String({
        description:
          'Output only. Unique identifier of the app. For Chrome apps and extensions, the 32-character id (e.g. ehoadneljpdggcbbknedodolkkjodefl). For Android apps, the package name (e.g. com.evernote).',
        readOnly: true,
      }),
    ),
    appInstallType: Type.Optional(
      Type.Union(
        [
          Type.Literal('APP_INSTALL_TYPE_UNSPECIFIED'),
          Type.Literal('MULTIPLE'),
          Type.Literal('NORMAL'),
          Type.Literal('ADMIN'),
          Type.Literal('DEVELOPMENT'),
          Type.Literal('SIDELOAD'),
          Type.Literal('OTHER'),
        ],
        { description: 'Output only. How the app was installed.', readOnly: true },
      ),
    ),
    appSource: Type.Optional(
      Type.Union(
        [
          Type.Literal('APP_SOURCE_UNSPECIFIED'),
          Type.Literal('CHROME_WEBSTORE'),
          Type.Literal('PLAY_STORE'),
        ],
        { description: 'Output only. Source of the installed app.', readOnly: true },
      ),
    ),
    appType: Type.Optional(
      Type.Union(
        [
          Type.Literal('APP_TYPE_UNSPECIFIED'),
          Type.Literal('EXTENSION'),
          Type.Literal('APP'),
          Type.Literal('THEME'),
          Type.Literal('HOSTED_APP'),
          Type.Literal('ANDROID_APP'),
        ],
        { description: 'Output only. Type of the app.', readOnly: true },
      ),
    ),
    browserDeviceCount: Type.Optional(
      Type.String({
        description: 'Output only. Count of browser devices with this app installed.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'Output only. Description of the installed app.',
        readOnly: true,
      }),
    ),
    disabled: Type.Optional(
      Type.Boolean({ description: 'Output only. Whether the app is disabled.', readOnly: true }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'Output only. Name of the installed app.', readOnly: true }),
    ),
    homepageUri: Type.Optional(
      Type.String({
        description: 'Output only. Homepage uri of the installed app.',
        readOnly: true,
      }),
    ),
    osUserCount: Type.Optional(
      Type.String({
        description: 'Output only. Count of ChromeOS users with this app installed.',
        readOnly: true,
      }),
    ),
    permissions: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Output only. Permissions of the installed app.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'GoogleChromeManagementV1InstalledApp', description: 'Describes an installed app.' },
)

export type GoogleChromeManagementV1InstalledApp = Static<
  typeof GoogleChromeManagementV1InstalledAppSchema
>

export const GoogleChromeManagementV1CountInstalledAppsResponseSchema = Type.Object(
  {
    installedApps: Type.Optional(
      Type.Array(GoogleChromeManagementV1InstalledAppSchema, {
        description: 'List of installed apps matching request.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Token to specify the next page of the request.' }),
    ),
    totalSize: Type.Optional(
      Type.Integer({ description: 'Total number of installed apps matching request.' }),
    ),
  },
  {
    ref: 'GoogleChromeManagementV1CountInstalledAppsResponse',
    description: 'Response containing details of queried installed apps.',
  },
)

export type GoogleChromeManagementV1CountInstalledAppsResponse = Static<
  typeof GoogleChromeManagementV1CountInstalledAppsResponseSchema
>

export const GoogleChromeManagementV1CpuInfoSchema = Type.Object(
  {
    architecture: Type.Optional(
      Type.Union([Type.Literal('ARCHITECTURE_UNSPECIFIED'), Type.Literal('X64')], {
        description:
          'Output only. Architecture type for the CPU. * This field provides device information, which is static and will not change over time. * Data for this field is controlled via policy: [ReportDeviceCpuInfo](https://chromeenterprise.google/policies/#ReportDeviceCpuInfo) * Data Collection Frequency: Only at Upload * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
        readOnly: true,
      }),
    ),
    keylockerConfigured: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Whether keylocker is configured.`TRUE` = Enabled; `FALSE` = disabled. Only reported if keylockerSupported = `TRUE`.',
        readOnly: true,
      }),
    ),
    keylockerSupported: Type.Optional(
      Type.Boolean({ description: 'Output only. Whether keylocker is supported.', readOnly: true }),
    ),
    maxClockSpeed: Type.Optional(
      Type.Integer({ description: 'Output only. The max CPU clock speed in kHz.', readOnly: true }),
    ),
    model: Type.Optional(
      Type.String({
        description:
          'Output only. The CPU model name. Example: Intel(R) Core(TM) i5-8250U CPU @ 1.60GHz',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleChromeManagementV1CpuInfo',
    description:
      'CPU specifications for the device * This field provides device information, which is static and will not change over time. * Data for this field is controlled via policy: [ReportDeviceCpuInfo](https://chromeenterprise.google/policies/#ReportDeviceCpuInfo) * Data Collection Frequency: Only at Upload * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
  },
)

export type GoogleChromeManagementV1CpuInfo = Static<typeof GoogleChromeManagementV1CpuInfoSchema>

export const GoogleChromeManagementV1CpuTemperatureInfoSchema = Type.Object(
  {
    label: Type.Optional(
      Type.String({ description: 'Output only. CPU label. Example: Core 0', readOnly: true }),
    ),
    temperatureCelsius: Type.Optional(
      Type.Integer({ description: 'Output only. CPU temperature in Celsius.', readOnly: true }),
    ),
  },
  {
    ref: 'GoogleChromeManagementV1CpuTemperatureInfo',
    description:
      'CPU temperature of a device. Sampled per CPU core in Celsius. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDeviceCpuInfo](https://chromeenterprise.google/policies/#ReportDeviceCpuInfo) * Data Collection Frequency: Every 10 minutes * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
  },
)

export type GoogleChromeManagementV1CpuTemperatureInfo = Static<
  typeof GoogleChromeManagementV1CpuTemperatureInfoSchema
>

export const GoogleChromeManagementV1CpuStatusReportSchema = Type.Object(
  {
    cpuTemperatureInfo: Type.Optional(
      Type.Array(GoogleChromeManagementV1CpuTemperatureInfoSchema, {
        description: 'Output only. CPU temperature sample info per CPU core in Celsius',
        readOnly: true,
      }),
    ),
    cpuUtilizationPct: Type.Optional(
      Type.Integer({
        description: 'Output only. Sample of CPU utilization (0-100 percent).',
        readOnly: true,
      }),
    ),
    reportTime: Type.Optional(
      Type.String({
        description:
          'Output only. The timestamp in milliseconds representing time at which this report was sampled.',
        readOnly: true,
      }),
    ),
    sampleFrequency: Type.Optional(
      Type.String({ description: 'Output only. Frequency the report is sampled.', readOnly: true }),
    ),
  },
  {
    ref: 'GoogleChromeManagementV1CpuStatusReport',
    description:
      'Provides information about the status of the CPU. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDeviceCpuInfo](https://chromeenterprise.google/policies/#ReportDeviceCpuInfo) * Data Collection Frequency: Every 10 minutes * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
  },
)

export type GoogleChromeManagementV1CpuStatusReport = Static<
  typeof GoogleChromeManagementV1CpuStatusReportSchema
>

export const GoogleChromeManagementV1DeviceSchema = Type.Object(
  {
    deviceId: Type.Optional(
      Type.String({
        description:
          'Output only. The ID of the device that reported this Chrome browser information.',
        readOnly: true,
      }),
    ),
    machine: Type.Optional(
      Type.String({
        description: 'Output only. The name of the machine within its local network.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleChromeManagementV1Device',
    description: 'Describes a device reporting Chrome browser information.',
  },
)

export type GoogleChromeManagementV1Device = Static<typeof GoogleChromeManagementV1DeviceSchema>

export const GoogleChromeManagementV1DiskInfoSchema = Type.Object(
  {
    bytesReadThisSession: Type.Optional(
      Type.String({
        description: 'Output only. Number of bytes read since last boot.',
        readOnly: true,
      }),
    ),
    bytesWrittenThisSession: Type.Optional(
      Type.String({
        description: 'Output only. Number of bytes written since last boot.',
        readOnly: true,
      }),
    ),
    discardTimeThisSession: Type.Optional(
      Type.String({
        description:
          'Output only. Time spent discarding since last boot. Discarding is writing to clear blocks which are no longer in use. Supported on kernels 4.18+.',
        readOnly: true,
      }),
    ),
    health: Type.Optional(
      Type.String({ description: 'Output only. Disk health.', readOnly: true }),
    ),
    ioTimeThisSession: Type.Optional(
      Type.String({
        description:
          'Output only. Counts the time the disk and queue were busy, so unlike the fields above, parallel requests are not counted multiple times.',
        readOnly: true,
      }),
    ),
    manufacturer: Type.Optional(
      Type.String({ description: 'Output only. Disk manufacturer.', readOnly: true }),
    ),
    model: Type.Optional(Type.String({ description: 'Output only. Disk model.', readOnly: true })),
    readTimeThisSession: Type.Optional(
      Type.String({
        description: 'Output only. Time spent reading from disk since last boot.',
        readOnly: true,
      }),
    ),
    serialNumber: Type.Optional(
      Type.String({ description: 'Output only. Disk serial number.', readOnly: true }),
    ),
    sizeBytes: Type.Optional(
      Type.String({ description: 'Output only. Disk size.', readOnly: true }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'Output only. Disk type: eMMC / NVMe / ATA / SCSI.',
        readOnly: true,
      }),
    ),
    volumeIds: Type.Optional(
      Type.Array(Type.String(), { description: 'Output only. Disk volumes.', readOnly: true }),
    ),
    writeTimeThisSession: Type.Optional(
      Type.String({
        description: 'Output only. Time spent writing to disk since last boot.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'GoogleChromeManagementV1DiskInfo', description: 'Status of the single storage device.' },
)

export type GoogleChromeManagementV1DiskInfo = Static<typeof GoogleChromeManagementV1DiskInfoSchema>

export const GoogleChromeManagementV1DisplayDeviceSchema = Type.Object(
  {
    displayHeightMm: Type.Optional(
      Type.Integer({ description: 'Output only. Display height in millimeters.', readOnly: true }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'Output only. Display device name.', readOnly: true }),
    ),
    displayWidthMm: Type.Optional(
      Type.Integer({ description: 'Output only. Display width in millimeters.', readOnly: true }),
    ),
    internal: Type.Optional(
      Type.Boolean({ description: 'Output only. Is display internal or not.', readOnly: true }),
    ),
    manufactureYear: Type.Optional(
      Type.Integer({ description: 'Output only. Year of manufacture.', readOnly: true }),
    ),
    manufacturerId: Type.Optional(
      Type.String({ description: 'Output only. Three letter manufacturer ID.', readOnly: true }),
    ),
    modelId: Type.Optional(
      Type.Integer({ description: 'Output only. Manufacturer product code.', readOnly: true }),
    ),
  },
  { ref: 'GoogleChromeManagementV1DisplayDevice', description: 'Information of a display device.' },
)

export type GoogleChromeManagementV1DisplayDevice = Static<
  typeof GoogleChromeManagementV1DisplayDeviceSchema
>

export const GoogleChromeManagementV1DisplayInfoSchema = Type.Object(
  {
    deviceId: Type.Optional(
      Type.String({
        description: 'Output only. Represents the graphics card device id.',
        readOnly: true,
      }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'Output only. Display device name.', readOnly: true }),
    ),
    isInternal: Type.Optional(
      Type.Boolean({
        description: 'Output only. Indicates if display is internal or not.',
        readOnly: true,
      }),
    ),
    refreshRate: Type.Optional(
      Type.Integer({ description: 'Output only. Refresh rate in Hz.', readOnly: true }),
    ),
    resolutionHeight: Type.Optional(
      Type.Integer({ description: 'Output only. Resolution height in pixels.', readOnly: true }),
    ),
    resolutionWidth: Type.Optional(
      Type.Integer({ description: 'Output only. Resolution width in pixels.', readOnly: true }),
    ),
  },
  { ref: 'GoogleChromeManagementV1DisplayInfo', description: 'Information for a display.' },
)

export type GoogleChromeManagementV1DisplayInfo = Static<
  typeof GoogleChromeManagementV1DisplayInfoSchema
>

export const GoogleChromeManagementV1FindInstalledAppDevicesResponseSchema = Type.Object(
  {
    devices: Type.Optional(
      Type.Array(GoogleChromeManagementV1DeviceSchema, {
        description:
          'A list of devices which have the app installed. Sorted in ascending alphabetical order on the Device.machine field.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Token to specify the next page of the request.' }),
    ),
    totalSize: Type.Optional(
      Type.Integer({ description: 'Total number of devices matching request.' }),
    ),
  },
  {
    ref: 'GoogleChromeManagementV1FindInstalledAppDevicesResponse',
    description: 'Response containing a list of devices with queried app installed.',
  },
)

export type GoogleChromeManagementV1FindInstalledAppDevicesResponse = Static<
  typeof GoogleChromeManagementV1FindInstalledAppDevicesResponseSchema
>

export const GoogleChromeManagementV1GraphicsAdapterInfoSchema = Type.Object(
  {
    adapter: Type.Optional(
      Type.String({
        description:
          'Output only. Adapter name. Example: Mesa DRI Intel(R) UHD Graphics 620 (Kabylake GT2).',
        readOnly: true,
      }),
    ),
    deviceId: Type.Optional(
      Type.String({
        description: 'Output only. Represents the graphics card device id.',
        readOnly: true,
      }),
    ),
    driverVersion: Type.Optional(
      Type.String({ description: 'Output only. Version of the GPU driver.', readOnly: true }),
    ),
  },
  {
    ref: 'GoogleChromeManagementV1GraphicsAdapterInfo',
    description: 'Information of a graphics adapter (GPU).',
  },
)

export type GoogleChromeManagementV1GraphicsAdapterInfo = Static<
  typeof GoogleChromeManagementV1GraphicsAdapterInfoSchema
>

export const GoogleChromeManagementV1TouchScreenDeviceSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description: 'Output only. Touch screen device display name.',
        readOnly: true,
      }),
    ),
    stylusCapable: Type.Optional(
      Type.Boolean({
        description: 'Output only. Touch screen device is stylus capable or not.',
        readOnly: true,
      }),
    ),
    touchPointCount: Type.Optional(
      Type.Integer({
        description: 'Output only. Number of touch points supported on the device.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleChromeManagementV1TouchScreenDevice',
    description: 'Information of an internal touch screen device.',
  },
)

export type GoogleChromeManagementV1TouchScreenDevice = Static<
  typeof GoogleChromeManagementV1TouchScreenDeviceSchema
>

export const GoogleChromeManagementV1TouchScreenInfoSchema = Type.Object(
  {
    devices: Type.Optional(
      Type.Array(GoogleChromeManagementV1TouchScreenDeviceSchema, {
        description: 'Output only. List of the internal touch screen devices.',
        readOnly: true,
      }),
    ),
    touchpadLibrary: Type.Optional(
      Type.String({
        description: 'Output only. Touchpad library name used by the input stack.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleChromeManagementV1TouchScreenInfo',
    description: 'Information on the device touch screen.',
  },
)

export type GoogleChromeManagementV1TouchScreenInfo = Static<
  typeof GoogleChromeManagementV1TouchScreenInfoSchema
>

export const GoogleChromeManagementV1GraphicsInfoSchema = Type.Object(
  {
    adapterInfo: Type.Optional(GoogleChromeManagementV1GraphicsAdapterInfoSchema),
    displayDevices: Type.Optional(
      Type.Array(GoogleChromeManagementV1DisplayDeviceSchema, {
        description: 'Output only. Information about the display(s) of the device.',
        readOnly: true,
      }),
    ),
    eprivacySupported: Type.Optional(
      Type.Boolean({
        description: 'Output only. Is ePrivacy screen supported or not.',
        readOnly: true,
      }),
    ),
    touchScreenInfo: Type.Optional(GoogleChromeManagementV1TouchScreenInfoSchema),
  },
  {
    ref: 'GoogleChromeManagementV1GraphicsInfo',
    description:
      'Information of the graphics subsystem. * This field provides device information, which is static and will not change over time. * Data for this field is controlled via policy: [ReportDeviceGraphicsStatus](https://chromeenterprise.google/policies/#ReportDeviceGraphicsStatus) * Data Collection Frequency: Only at Upload * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
  },
)

export type GoogleChromeManagementV1GraphicsInfo = Static<
  typeof GoogleChromeManagementV1GraphicsInfoSchema
>

export const GoogleChromeManagementV1GraphicsStatusReportSchema = Type.Object(
  {
    displays: Type.Optional(
      Type.Array(GoogleChromeManagementV1DisplayInfoSchema, {
        description: 'Output only. Information about the displays for the device.',
        readOnly: true,
      }),
    ),
    reportTime: Type.Optional(
      Type.String({
        description: 'Output only. Time at which the graphics data was reported.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleChromeManagementV1GraphicsStatusReport',
    description:
      'Information of the graphics subsystem. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDeviceGraphicsInfo](https://chromeenterprise.google/policies/#ReportDeviceGraphicsInfo) * Data Collection Frequency: 3 hours. * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
  },
)

export type GoogleChromeManagementV1GraphicsStatusReport = Static<
  typeof GoogleChromeManagementV1GraphicsStatusReportSchema
>

export const GoogleChromeManagementV1HttpsLatencyRoutineDataSchema = Type.Object(
  {
    latency: Type.Optional(
      Type.String({
        description:
          'Output only. HTTPS latency if routine succeeded or failed because of HIGH_LATENCY or VERY_HIGH_LATENCY.',
        readOnly: true,
      }),
    ),
    problem: Type.Optional(
      Type.Union(
        [
          Type.Literal('HTTPS_LATENCY_PROBLEM_UNSPECIFIED'),
          Type.Literal('FAILED_DNS_RESOLUTIONS'),
          Type.Literal('FAILED_HTTPS_REQUESTS'),
          Type.Literal('HIGH_LATENCY'),
          Type.Literal('VERY_HIGH_LATENCY'),
        ],
        {
          description: 'Output only. HTTPS latency routine problem if a problem occurred.',
          readOnly: true,
        },
      ),
    ),
  },
  {
    ref: 'GoogleChromeManagementV1HttpsLatencyRoutineData',
    description:
      'Data that describes the result of the HTTPS latency diagnostics routine, with the HTTPS requests issued to Google websites.',
  },
)

export type GoogleChromeManagementV1HttpsLatencyRoutineData = Static<
  typeof GoogleChromeManagementV1HttpsLatencyRoutineDataSchema
>

export const GoogleChromeManagementV1TotalMemoryEncryptionInfoSchema = Type.Object(
  {
    encryptionAlgorithm: Type.Optional(
      Type.Union(
        [
          Type.Literal('MEMORY_ENCRYPTION_ALGORITHM_UNSPECIFIED'),
          Type.Literal('MEMORY_ENCRYPTION_ALGORITHM_UNKNOWN'),
          Type.Literal('MEMORY_ENCRYPTION_ALGORITHM_AES_XTS_128'),
          Type.Literal('MEMORY_ENCRYPTION_ALGORITHM_AES_XTS_256'),
        ],
        { description: 'Memory encryption algorithm.' },
      ),
    ),
    encryptionState: Type.Optional(
      Type.Union(
        [
          Type.Literal('MEMORY_ENCRYPTION_STATE_UNSPECIFIED'),
          Type.Literal('MEMORY_ENCRYPTION_STATE_UNKNOWN'),
          Type.Literal('MEMORY_ENCRYPTION_STATE_DISABLED'),
          Type.Literal('MEMORY_ENCRYPTION_STATE_TME'),
          Type.Literal('MEMORY_ENCRYPTION_STATE_MKTME'),
        ],
        { description: 'The state of memory encryption on the device.' },
      ),
    ),
    keyLength: Type.Optional(Type.String({ description: 'The length of the encryption keys.' })),
    maxKeys: Type.Optional(
      Type.String({ description: 'The maximum number of keys that can be used for encryption.' }),
    ),
  },
  {
    ref: 'GoogleChromeManagementV1TotalMemoryEncryptionInfo',
    description:
      'Memory encryption information of a device. * This field provides device information, which is static and will not change over time. * Data for this field is controlled via policy: [ReportDeviceMemoryInfo](https://chromeenterprise.google/policies/#ReportDeviceMemoryInfo) * Data Collection Frequency: At device startup * Default Data Reporting Frequency: At device startup - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: Yes * Reported for affiliated users only: N/A',
  },
)

export type GoogleChromeManagementV1TotalMemoryEncryptionInfo = Static<
  typeof GoogleChromeManagementV1TotalMemoryEncryptionInfoSchema
>

export const GoogleChromeManagementV1MemoryInfoSchema = Type.Object(
  {
    availableRamBytes: Type.Optional(
      Type.String({
        description: 'Output only. Amount of available RAM in bytes.',
        readOnly: true,
      }),
    ),
    totalMemoryEncryption: Type.Optional(GoogleChromeManagementV1TotalMemoryEncryptionInfoSchema),
    totalRamBytes: Type.Optional(
      Type.String({ description: 'Output only. Total RAM in bytes.', readOnly: true }),
    ),
  },
  {
    ref: 'GoogleChromeManagementV1MemoryInfo',
    description:
      'Memory information of a device. * This field has both telemetry and device information: - `totalRamBytes` - Device information - `availableRamBytes` - Telemetry information - `totalMemoryEncryption` - Device information * Data for this field is controlled via policy: [ReportDeviceMemoryInfo](https://chromeenterprise.google/policies/#ReportDeviceMemoryInfo) * Data Collection Frequency: - `totalRamBytes` - Only at upload - `availableRamBytes` - Every 10 minutes - `totalMemoryEncryption` - at device startup * Default Data Reporting Frequency: - `totalRamBytes` - 3 hours - `availableRamBytes` - 3 hours - `totalMemoryEncryption` - at device startup - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: only for `totalMemoryEncryption` * Reported for affiliated users only: N/A',
  },
)

export type GoogleChromeManagementV1MemoryInfo = Static<
  typeof GoogleChromeManagementV1MemoryInfoSchema
>

export const GoogleChromeManagementV1MemoryStatusReportSchema = Type.Object(
  {
    pageFaults: Type.Optional(
      Type.Integer({
        description: 'Output only. Number of page faults during this collection',
        readOnly: true,
      }),
    ),
    reportTime: Type.Optional(
      Type.String({
        description:
          'Output only. The timestamp in milliseconds representing time at which this report was sampled.',
        readOnly: true,
      }),
    ),
    sampleFrequency: Type.Optional(
      Type.String({ description: 'Output only. Frequency the report is sampled.', readOnly: true }),
    ),
    systemRamFreeBytes: Type.Optional(
      Type.String({
        description:
          'Output only. Amount of free RAM in bytes (unreliable due to Garbage Collection).',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleChromeManagementV1MemoryStatusReport',
    description:
      'Contains samples of memory status reports. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDeviceMemoryInfo](https://chromeenterprise.google/policies/#ReportDeviceMemoryInfo) * Data Collection Frequency: Only at upload, SystemRamFreeByes is collected every 10 minutes * Default Data Reporting Frequency: Every 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
  },
)

export type GoogleChromeManagementV1MemoryStatusReport = Static<
  typeof GoogleChromeManagementV1MemoryStatusReportSchema
>

export const GoogleChromeManagementV1NetworkDiagnosticsReportSchema = Type.Object(
  {
    httpsLatencyData: Type.Optional(GoogleChromeManagementV1HttpsLatencyRoutineDataSchema),
    reportTime: Type.Optional(
      Type.String({
        description: 'Output only. Timestamp of when the diagnostics were collected.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleChromeManagementV1NetworkDiagnosticsReport',
    description:
      "Network testing results to determine the health of the device's network connection, for example whether the HTTPS latency is high or normal.",
  },
)

export type GoogleChromeManagementV1NetworkDiagnosticsReport = Static<
  typeof GoogleChromeManagementV1NetworkDiagnosticsReportSchema
>

export const GoogleChromeManagementV1NetworkDeviceSchema = Type.Object(
  {
    iccid: Type.Optional(
      Type.String({
        description:
          "Output only. The integrated circuit card ID associated with the device's sim card.",
        readOnly: true,
      }),
    ),
    imei: Type.Optional(
      Type.String({
        description: 'Output only. IMEI (if applicable) of the corresponding network device.',
        readOnly: true,
      }),
    ),
    macAddress: Type.Optional(
      Type.String({
        description:
          'Output only. MAC address (if applicable) of the corresponding network device.',
        readOnly: true,
      }),
    ),
    mdn: Type.Optional(
      Type.String({
        description:
          "Output only. The mobile directory number associated with the device's sim card.",
        readOnly: true,
      }),
    ),
    meid: Type.Optional(
      Type.String({
        description: 'Output only. MEID (if applicable) of the corresponding network device.',
        readOnly: true,
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('NETWORK_DEVICE_TYPE_UNSPECIFIED'),
          Type.Literal('CELLULAR_DEVICE'),
          Type.Literal('ETHERNET_DEVICE'),
          Type.Literal('WIFI_DEVICE'),
        ],
        { description: 'Output only. Network device type.', readOnly: true },
      ),
    ),
  },
  {
    ref: 'GoogleChromeManagementV1NetworkDevice',
    description:
      'Details about the network device. * This field provides device information, which is static and will not change over time. * Data for this field is controlled via policy: [ReportNetworkDeviceConfiguration](https://chromeenterprise.google/policies/#ReportNetworkDeviceConfiguration) * Data Collection Frequency: At device startup * Default Data Reporting Frequency: At device startup - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: Yes * Reported for affiliated users only: N/A',
  },
)

export type GoogleChromeManagementV1NetworkDevice = Static<
  typeof GoogleChromeManagementV1NetworkDeviceSchema
>

export const GoogleChromeManagementV1NetworkInfoSchema = Type.Object(
  {
    networkDevices: Type.Optional(
      Type.Array(GoogleChromeManagementV1NetworkDeviceSchema, {
        description: 'Output only. List of network devices.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleChromeManagementV1NetworkInfo',
    description:
      'Network device information. * This field provides device information, which is static and will not change over time. * Data for this field is controlled via policy: [ReportNetworkDeviceConfiguration](https://chromeenterprise.google/policies/#ReportNetworkDeviceConfiguration) * Data Collection Frequency: At device startup * Default Data Reporting Frequency: At device startup - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: Yes * Reported for affiliated users only: N/A',
  },
)

export type GoogleChromeManagementV1NetworkInfo = Static<
  typeof GoogleChromeManagementV1NetworkInfoSchema
>

export const GoogleChromeManagementV1NetworkStatusReportSchema = Type.Object(
  {
    connectionState: Type.Optional(
      Type.Union(
        [
          Type.Literal('NETWORK_CONNECTION_STATE_UNSPECIFIED'),
          Type.Literal('ONLINE'),
          Type.Literal('CONNECTED'),
          Type.Literal('PORTAL'),
          Type.Literal('CONNECTING'),
          Type.Literal('NOT_CONNECTED'),
        ],
        { description: 'Output only. Current connection state of the network.', readOnly: true },
      ),
    ),
    connectionType: Type.Optional(
      Type.Union(
        [
          Type.Literal('NETWORK_TYPE_UNSPECIFIED'),
          Type.Literal('CELLULAR'),
          Type.Literal('ETHERNET'),
          Type.Literal('TETHER'),
          Type.Literal('VPN'),
          Type.Literal('WIFI'),
        ],
        { description: 'Output only. Network connection type.', readOnly: true },
      ),
    ),
    encryptionOn: Type.Optional(
      Type.Boolean({
        description: 'Output only. Whether the wifi encryption key is turned off.',
        readOnly: true,
      }),
    ),
    gatewayIpAddress: Type.Optional(
      Type.String({ description: 'Output only. Gateway IP address.', readOnly: true }),
    ),
    guid: Type.Optional(
      Type.String({ description: 'Output only. Network connection guid.', readOnly: true }),
    ),
    lanIpAddress: Type.Optional(
      Type.String({ description: 'Output only. LAN IP address.', readOnly: true }),
    ),
    receivingBitRateMbps: Type.Optional(
      Type.String({
        description: 'Output only. Receiving bit rate measured in Megabits per second.',
        readOnly: true,
      }),
    ),
    reportTime: Type.Optional(
      Type.String({
        description: 'Output only. Time at which the network state was reported.',
        readOnly: true,
      }),
    ),
    sampleFrequency: Type.Optional(
      Type.String({ description: 'Output only. Frequency the report is sampled.', readOnly: true }),
    ),
    signalStrengthDbm: Type.Optional(
      Type.Integer({
        description: 'Output only. Signal strength for wireless networks measured in decibels.',
        readOnly: true,
      }),
    ),
    transmissionBitRateMbps: Type.Optional(
      Type.String({
        description: 'Output only. Transmission bit rate measured in Megabits per second.',
        readOnly: true,
      }),
    ),
    transmissionPowerDbm: Type.Optional(
      Type.Integer({
        description: 'Output only. Transmission power measured in decibels.',
        readOnly: true,
      }),
    ),
    wifiLinkQuality: Type.Optional(
      Type.String({
        description:
          'Output only. Wifi link quality. Value ranges from [0, 70]. 0 indicates no signal and 70 indicates a strong signal.',
        readOnly: true,
      }),
    ),
    wifiPowerManagementEnabled: Type.Optional(
      Type.Boolean({ description: 'Output only. Wifi power management enabled', readOnly: true }),
    ),
  },
  {
    ref: 'GoogleChromeManagementV1NetworkStatusReport',
    description:
      'State of visible/configured networks. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportNetworkStatus](https://chromeenterprise.google/policies/#ReportNetworkStatus) * Data Collection Frequency: 60 minutes * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: Yes * Reported for affiliated users only: Yes',
  },
)

export type GoogleChromeManagementV1NetworkStatusReport = Static<
  typeof GoogleChromeManagementV1NetworkStatusReportSchema
>

export const GoogleChromeManagementV1OsUpdateStatusSchema = Type.Object(
  {
    lastRebootTime: Type.Optional(
      Type.String({ description: 'Output only. Timestamp of the last reboot.', readOnly: true }),
    ),
    lastUpdateCheckTime: Type.Optional(
      Type.String({
        description: 'Output only. Timestamp of the last update check.',
        readOnly: true,
      }),
    ),
    lastUpdateTime: Type.Optional(
      Type.String({
        description: 'Output only. Timestamp of the last successful update.',
        readOnly: true,
      }),
    ),
    newPlatformVersion: Type.Optional(
      Type.String({
        description:
          'Output only. New platform version of the os image being downloaded and applied. It is only set when update status is OS_IMAGE_DOWNLOAD_IN_PROGRESS or OS_UPDATE_NEED_REBOOT. Note this could be a dummy "0.0.0.0" for OS_UPDATE_NEED_REBOOT status for some edge cases, e.g. update engine is restarted without a reboot.',
        readOnly: true,
      }),
    ),
    newRequestedPlatformVersion: Type.Optional(
      Type.String({
        description:
          'Output only. New requested platform version from the pending updated kiosk app.',
        readOnly: true,
      }),
    ),
    updateState: Type.Optional(
      Type.Union(
        [
          Type.Literal('UPDATE_STATE_UNSPECIFIED'),
          Type.Literal('OS_IMAGE_DOWNLOAD_NOT_STARTED'),
          Type.Literal('OS_IMAGE_DOWNLOAD_IN_PROGRESS'),
          Type.Literal('OS_UPDATE_NEED_REBOOT'),
        ],
        { description: 'Output only. Current state of the os update.', readOnly: true },
      ),
    ),
  },
  {
    ref: 'GoogleChromeManagementV1OsUpdateStatus',
    description:
      'Contains information regarding the current OS update status. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDeviceOsUpdateStatus](https://chromeenterprise.google/policies/#ReportDeviceOsUpdateStatus) * Data Collection Frequency: Only at Upload * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
  },
)

export type GoogleChromeManagementV1OsUpdateStatus = Static<
  typeof GoogleChromeManagementV1OsUpdateStatusSchema
>

export const GoogleChromeManagementV1UsbPeripheralReportSchema = Type.Object(
  {
    categories: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Output only. Categories the device belongs to https://www.usb.org/defined-class-codes',
        readOnly: true,
      }),
    ),
    classId: Type.Optional(
      Type.Integer({
        description: 'Output only. Class ID https://www.usb.org/defined-class-codes',
        readOnly: true,
      }),
    ),
    firmwareVersion: Type.Optional(
      Type.String({ description: 'Output only. Firmware version', readOnly: true }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Output only. Device name, model name, or product name',
        readOnly: true,
      }),
    ),
    pid: Type.Optional(Type.Integer({ description: 'Output only. Product ID', readOnly: true })),
    subclassId: Type.Optional(
      Type.Integer({
        description: 'Output only. Subclass ID https://www.usb.org/defined-class-codes',
        readOnly: true,
      }),
    ),
    vendor: Type.Optional(Type.String({ description: 'Output only. Vendor name', readOnly: true })),
    vid: Type.Optional(Type.Integer({ description: 'Output only. Vendor ID', readOnly: true })),
  },
  {
    ref: 'GoogleChromeManagementV1UsbPeripheralReport',
    description: 'USB connected peripheral report.',
  },
)

export type GoogleChromeManagementV1UsbPeripheralReport = Static<
  typeof GoogleChromeManagementV1UsbPeripheralReportSchema
>

export const GoogleChromeManagementV1PeripheralsReportSchema = Type.Object(
  {
    reportTime: Type.Optional(
      Type.String({
        description: 'Output only. Timestamp of when the report was collected.',
        readOnly: true,
      }),
    ),
    usbPeripheralReport: Type.Optional(
      Type.Array(GoogleChromeManagementV1UsbPeripheralReportSchema, {
        description: 'Reports of all usb connected devices.',
      }),
    ),
  },
  { ref: 'GoogleChromeManagementV1PeripheralsReport', description: 'Peripherals report.' },
)

export type GoogleChromeManagementV1PeripheralsReport = Static<
  typeof GoogleChromeManagementV1PeripheralsReportSchema
>

export const GoogleChromeManagementV1StorageInfoDiskVolumeSchema = Type.Object(
  {
    storageFreeBytes: Type.Optional(Type.String({ description: 'Free storage space in bytes.' })),
    storageTotalBytes: Type.Optional(Type.String({ description: 'Total storage space in bytes.' })),
    volumeId: Type.Optional(Type.String({ description: 'Disk volume id.' })),
  },
  {
    ref: 'GoogleChromeManagementV1StorageInfoDiskVolume',
    description: 'Information for disk volumes',
  },
)

export type GoogleChromeManagementV1StorageInfoDiskVolume = Static<
  typeof GoogleChromeManagementV1StorageInfoDiskVolumeSchema
>

export const GoogleChromeManagementV1StorageInfoSchema = Type.Object(
  {
    availableDiskBytes: Type.Optional(
      Type.String({
        description: 'The available space for user data storage in the device in bytes.',
      }),
    ),
    totalDiskBytes: Type.Optional(
      Type.String({ description: 'The total space for user data storage in the device in bytes.' }),
    ),
    volume: Type.Optional(
      Type.Array(GoogleChromeManagementV1StorageInfoDiskVolumeSchema, {
        description: 'Information for disk volumes',
      }),
    ),
  },
  {
    ref: 'GoogleChromeManagementV1StorageInfo',
    description:
      'Status data for storage. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDeviceStorageStatus](https://chromeenterprise.google/policies/#ReportDeviceStorageStatus) * Data Collection Frequency: Only at Upload * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
  },
)

export type GoogleChromeManagementV1StorageInfo = Static<
  typeof GoogleChromeManagementV1StorageInfoSchema
>

export const GoogleChromeManagementV1StorageStatusReportSchema = Type.Object(
  {
    disk: Type.Optional(
      Type.Array(GoogleChromeManagementV1DiskInfoSchema, {
        description: 'Output only. Reports on disk.',
        readOnly: true,
      }),
    ),
    reportTime: Type.Optional(
      Type.String({
        description: 'Output only. Timestamp of when the sample was collected on device',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleChromeManagementV1StorageStatusReport',
    description:
      'Status data for storage. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDeviceStorageStatus](https://chromeenterprise.google/policies/#ReportDeviceStorageStatus) * Data Collection Frequency: Only at Upload * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
  },
)

export type GoogleChromeManagementV1StorageStatusReport = Static<
  typeof GoogleChromeManagementV1StorageStatusReportSchema
>

export const GoogleChromeManagementV1ThunderboltInfoSchema = Type.Object(
  {
    securityLevel: Type.Optional(
      Type.Union(
        [
          Type.Literal('THUNDERBOLT_SECURITY_LEVEL_UNSPECIFIED'),
          Type.Literal('THUNDERBOLT_SECURITY_NONE_LEVEL'),
          Type.Literal('THUNDERBOLT_SECURITY_USER_LEVEL'),
          Type.Literal('THUNDERBOLT_SECURITY_SECURE_LEVEL'),
          Type.Literal('THUNDERBOLT_SECURITY_DP_ONLY_LEVEL'),
          Type.Literal('THUNDERBOLT_SECURITY_USB_ONLY_LEVEL'),
          Type.Literal('THUNDERBOLT_SECURITY_NO_PCIE_LEVEL'),
        ],
        { description: 'Security level of the Thunderbolt bus.' },
      ),
    ),
  },
  {
    ref: 'GoogleChromeManagementV1ThunderboltInfo',
    description:
      'Thunderbolt bus info. * This field provides device information, which is static and will not change over time. * Data for this field is controlled via policy: [ReportDeviceSecurityStatus](https://chromeenterprise.google/policies/#ReportDeviceSecurityStatus) * Data Collection Frequency: At device startup * Default Data Reporting Frequency: At device startup - Policy Controlled: No * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: Yes * Reported for affiliated users only: N/A',
  },
)

export type GoogleChromeManagementV1ThunderboltInfo = Static<
  typeof GoogleChromeManagementV1ThunderboltInfoSchema
>

export const GoogleChromeManagementV1TelemetryDeviceSchema = Type.Object(
  {
    audioStatusReport: Type.Optional(
      Type.Array(GoogleChromeManagementV1AudioStatusReportSchema, {
        description:
          'Output only. Audio reports collected periodically sorted in a decreasing order of report_time.',
        readOnly: true,
      }),
    ),
    batteryInfo: Type.Optional(
      Type.Array(GoogleChromeManagementV1BatteryInfoSchema, {
        description: 'Output only. Information on battery specs for the device.',
        readOnly: true,
      }),
    ),
    batteryStatusReport: Type.Optional(
      Type.Array(GoogleChromeManagementV1BatteryStatusReportSchema, {
        description: 'Output only. Battery reports collected periodically.',
        readOnly: true,
      }),
    ),
    bootPerformanceReport: Type.Optional(
      Type.Array(GoogleChromeManagementV1BootPerformanceReportSchema, {
        description: 'Output only. Boot performance reports of the device.',
        readOnly: true,
      }),
    ),
    cpuInfo: Type.Optional(
      Type.Array(GoogleChromeManagementV1CpuInfoSchema, {
        description: 'Output only. Information regarding CPU specs for the device.',
        readOnly: true,
      }),
    ),
    cpuStatusReport: Type.Optional(
      Type.Array(GoogleChromeManagementV1CpuStatusReportSchema, {
        description:
          'Output only. CPU status reports collected periodically sorted in a decreasing order of report_time.',
        readOnly: true,
      }),
    ),
    customer: Type.Optional(
      Type.String({
        description: 'Output only. Google Workspace Customer whose enterprise enrolled the device.',
        readOnly: true,
      }),
    ),
    deviceId: Type.Optional(
      Type.String({
        description:
          "Output only. The unique Directory API ID of the device. This value is the same as the Admin Console's Directory API ID in the ChromeOS Devices tab",
        readOnly: true,
      }),
    ),
    graphicsInfo: Type.Optional(GoogleChromeManagementV1GraphicsInfoSchema),
    graphicsStatusReport: Type.Optional(
      Type.Array(GoogleChromeManagementV1GraphicsStatusReportSchema, {
        description: 'Output only. Graphics reports collected periodically.',
        readOnly: true,
      }),
    ),
    memoryInfo: Type.Optional(GoogleChromeManagementV1MemoryInfoSchema),
    memoryStatusReport: Type.Optional(
      Type.Array(GoogleChromeManagementV1MemoryStatusReportSchema, {
        description:
          'Output only. Memory status reports collected periodically sorted decreasing by report_time.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Output only. Resource name of the device.', readOnly: true }),
    ),
    networkDiagnosticsReport: Type.Optional(
      Type.Array(GoogleChromeManagementV1NetworkDiagnosticsReportSchema, {
        description: 'Output only. Network diagnostics collected periodically.',
        readOnly: true,
      }),
    ),
    networkInfo: Type.Optional(GoogleChromeManagementV1NetworkInfoSchema),
    networkStatusReport: Type.Optional(
      Type.Array(GoogleChromeManagementV1NetworkStatusReportSchema, {
        description: 'Output only. Network specs collected periodically.',
        readOnly: true,
      }),
    ),
    orgUnitId: Type.Optional(
      Type.String({
        description: 'Output only. Organization unit ID of the device.',
        readOnly: true,
      }),
    ),
    osUpdateStatus: Type.Optional(
      Type.Array(GoogleChromeManagementV1OsUpdateStatusSchema, {
        description: 'Output only. Contains relevant information regarding ChromeOS update status.',
        readOnly: true,
      }),
    ),
    peripheralsReport: Type.Optional(
      Type.Array(GoogleChromeManagementV1PeripheralsReportSchema, {
        description:
          'Output only. Peripherals reports collected periodically sorted in a decreasing order of report_time.',
        readOnly: true,
      }),
    ),
    serialNumber: Type.Optional(
      Type.String({
        description:
          "Output only. Device serial number. This value is the same as the Admin Console's Serial Number in the ChromeOS Devices tab.",
        readOnly: true,
      }),
    ),
    storageInfo: Type.Optional(GoogleChromeManagementV1StorageInfoSchema),
    storageStatusReport: Type.Optional(
      Type.Array(GoogleChromeManagementV1StorageStatusReportSchema, {
        description: 'Output only. Storage reports collected periodically.',
        readOnly: true,
      }),
    ),
    thunderboltInfo: Type.Optional(
      Type.Array(GoogleChromeManagementV1ThunderboltInfoSchema, {
        description: 'Output only. Information on Thunderbolt bus.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleChromeManagementV1TelemetryDevice',
    description: 'Telemetry data collected from a managed device.',
  },
)

export type GoogleChromeManagementV1TelemetryDevice = Static<
  typeof GoogleChromeManagementV1TelemetryDeviceSchema
>

export const GoogleChromeManagementV1ListTelemetryDevicesResponseSchema = Type.Object(
  {
    devices: Type.Optional(
      Type.Array(GoogleChromeManagementV1TelemetryDeviceSchema, {
        description: 'Telemetry devices returned in the response.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Token to specify next page in the list.' }),
    ),
  },
  { ref: 'GoogleChromeManagementV1ListTelemetryDevicesResponse' },
)

export type GoogleChromeManagementV1ListTelemetryDevicesResponse = Static<
  typeof GoogleChromeManagementV1ListTelemetryDevicesResponseSchema
>

export const GoogleChromeManagementV1TelemetryAudioSevereUnderrunEventSchema = Type.Object(
  {},
  {
    ref: 'GoogleChromeManagementV1TelemetryAudioSevereUnderrunEvent',
    description:
      '`TelemetryAudioSevereUnderrunEvent` is triggered when a audio devices run out of buffer data for more than 5 seconds.',
  },
)

export type GoogleChromeManagementV1TelemetryAudioSevereUnderrunEvent = Static<
  typeof GoogleChromeManagementV1TelemetryAudioSevereUnderrunEventSchema
>

export const GoogleChromeManagementV1TelemetryDeviceInfoSchema = Type.Object(
  {
    deviceId: Type.Optional(
      Type.String({
        description:
          "Output only. The unique Directory API ID of the device. This value is the same as the Admin Console's Directory API ID in the ChromeOS Devices tab.",
        readOnly: true,
      }),
    ),
    orgUnitId: Type.Optional(
      Type.String({
        description: 'Output only. Organization unit ID of the device.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleChromeManagementV1TelemetryDeviceInfo',
    description: 'Information about a device associated with telemetry data.',
  },
)

export type GoogleChromeManagementV1TelemetryDeviceInfo = Static<
  typeof GoogleChromeManagementV1TelemetryDeviceInfoSchema
>

export const GoogleChromeManagementV1TelemetryHttpsLatencyChangeEventSchema = Type.Object(
  {
    httpsLatencyRoutineData: Type.Optional(GoogleChromeManagementV1HttpsLatencyRoutineDataSchema),
    httpsLatencyState: Type.Optional(
      Type.Union(
        [
          Type.Literal('HTTPS_LATENCY_STATE_UNSPECIFIED'),
          Type.Literal('RECOVERY'),
          Type.Literal('PROBLEM'),
        ],
        { description: 'Current HTTPS latency state.' },
      ),
    ),
  },
  {
    ref: 'GoogleChromeManagementV1TelemetryHttpsLatencyChangeEvent',
    description:
      'Https latency routine is run periodically and `TelemetryHttpsLatencyChangeEvent` is triggered if a latency problem was detected or if the device has recovered from a latency problem..',
  },
)

export type GoogleChromeManagementV1TelemetryHttpsLatencyChangeEvent = Static<
  typeof GoogleChromeManagementV1TelemetryHttpsLatencyChangeEventSchema
>

export const GoogleChromeManagementV1TelemetryUsbPeripheralsEventSchema = Type.Object(
  {
    usbPeripheralReport: Type.Optional(
      Type.Array(GoogleChromeManagementV1UsbPeripheralReportSchema, {
        description: 'List of usb devices that were either added or removed.',
      }),
    ),
  },
  {
    ref: 'GoogleChromeManagementV1TelemetryUsbPeripheralsEvent',
    description:
      '`TelemetryUsbPeripheralsEvent` is triggered USB devices are either added or removed.',
  },
)

export type GoogleChromeManagementV1TelemetryUsbPeripheralsEvent = Static<
  typeof GoogleChromeManagementV1TelemetryUsbPeripheralsEventSchema
>

export const GoogleChromeManagementV1TelemetryUserInfoSchema = Type.Object(
  {
    email: Type.Optional(
      Type.String({ description: "Output only. User's email.", readOnly: true }),
    ),
    orgUnitId: Type.Optional(
      Type.String({
        description: 'Output only. Organization unit ID of the user.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleChromeManagementV1TelemetryUserInfo',
    description: 'Information about a user associated with telemetry data.',
  },
)

export type GoogleChromeManagementV1TelemetryUserInfo = Static<
  typeof GoogleChromeManagementV1TelemetryUserInfoSchema
>

export const GoogleChromeManagementV1TelemetryEventSchema = Type.Object(
  {
    audioSevereUnderrunEvent: Type.Optional(
      GoogleChromeManagementV1TelemetryAudioSevereUnderrunEventSchema,
    ),
    device: Type.Optional(GoogleChromeManagementV1TelemetryDeviceInfoSchema),
    eventType: Type.Optional(
      Type.Union(
        [
          Type.Literal('EVENT_TYPE_UNSPECIFIED'),
          Type.Literal('AUDIO_SEVERE_UNDERRUN'),
          Type.Literal('USB_ADDED'),
          Type.Literal('USB_REMOVED'),
          Type.Literal('NETWORK_HTTPS_LATENCY_CHANGE'),
        ],
        { description: 'The event type of the current event.' },
      ),
    ),
    httpsLatencyChangeEvent: Type.Optional(
      GoogleChromeManagementV1TelemetryHttpsLatencyChangeEventSchema,
    ),
    name: Type.Optional(
      Type.String({ description: 'Output only. Resource name of the event.', readOnly: true }),
    ),
    reportTime: Type.Optional(
      Type.String({ description: 'Timestamp that represents when the event was reported.' }),
    ),
    usbPeripheralsEvent: Type.Optional(GoogleChromeManagementV1TelemetryUsbPeripheralsEventSchema),
    user: Type.Optional(GoogleChromeManagementV1TelemetryUserInfoSchema),
  },
  {
    ref: 'GoogleChromeManagementV1TelemetryEvent',
    description: 'Telemetry data reported by a managed device.',
  },
)

export type GoogleChromeManagementV1TelemetryEvent = Static<
  typeof GoogleChromeManagementV1TelemetryEventSchema
>

export const GoogleChromeManagementV1ListTelemetryEventsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'Token to specify next page in the list.' }),
    ),
    telemetryEvents: Type.Optional(
      Type.Array(GoogleChromeManagementV1TelemetryEventSchema, {
        description: 'Telemetry events returned in the response.',
      }),
    ),
  },
  {
    ref: 'GoogleChromeManagementV1ListTelemetryEventsResponse',
    description: 'Response message for listing telemetry events for a customer.',
  },
)

export type GoogleChromeManagementV1ListTelemetryEventsResponse = Static<
  typeof GoogleChromeManagementV1ListTelemetryEventsResponseSchema
>

export const GoogleChromeManagementV1TelemetryUserDeviceSchema = Type.Object(
  {
    audioStatusReport: Type.Optional(
      Type.Array(GoogleChromeManagementV1AudioStatusReportSchema, {
        description:
          'Output only. Audio reports collected periodically sorted in a decreasing order of report_time.',
        readOnly: true,
      }),
    ),
    deviceId: Type.Optional(
      Type.String({
        description:
          "The unique Directory API ID of the device. This value is the same as the Admin Console's Directory API ID in the ChromeOS Devices tab.",
      }),
    ),
    peripheralsReport: Type.Optional(
      Type.Array(GoogleChromeManagementV1PeripheralsReportSchema, {
        description:
          'Output only. Peripherals reports collected periodically sorted in a decreasing order of report_time.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleChromeManagementV1TelemetryUserDevice',
    description: 'Telemetry data collected for a managed user and device.',
  },
)

export type GoogleChromeManagementV1TelemetryUserDevice = Static<
  typeof GoogleChromeManagementV1TelemetryUserDeviceSchema
>

export const GoogleChromeManagementV1TelemetryUserSchema = Type.Object(
  {
    customer: Type.Optional(
      Type.String({ description: 'G Suite Customer whose enterprise enrolled the device.' }),
    ),
    name: Type.Optional(Type.String({ description: 'Resource name of the user.' })),
    orgUnitId: Type.Optional(Type.String({ description: 'Organization unit of the user.' })),
    userDevice: Type.Optional(
      Type.Array(GoogleChromeManagementV1TelemetryUserDeviceSchema, {
        description: 'Telemetry data collected from a managed user and device.',
      }),
    ),
    userEmail: Type.Optional(Type.String({ description: 'Email address of the user.' })),
    userId: Type.Optional(Type.String({ description: 'Directory ID of the user.' })),
  },
  {
    ref: 'GoogleChromeManagementV1TelemetryUser',
    description: 'Telemetry data collected from a managed user.',
  },
)

export type GoogleChromeManagementV1TelemetryUser = Static<
  typeof GoogleChromeManagementV1TelemetryUserSchema
>

export const GoogleChromeManagementV1ListTelemetryUsersResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'Token to specify next page in the list.' }),
    ),
    telemetryUsers: Type.Optional(
      Type.Array(GoogleChromeManagementV1TelemetryUserSchema, {
        description: 'Telemetry users returned in the response.',
      }),
    ),
  },
  {
    ref: 'GoogleChromeManagementV1ListTelemetryUsersResponse',
    description: 'Response message for listing telemetry users for a customer.',
  },
)

export type GoogleChromeManagementV1ListTelemetryUsersResponse = Static<
  typeof GoogleChromeManagementV1ListTelemetryUsersResponseSchema
>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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

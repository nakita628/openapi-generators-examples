import { t } from 'elysia'

export const GoogleChromeManagementV1AndroidAppPermissionSchema = t.Object(
  {
    type: t.ReadonlyOptional(
      t.String({ description: 'Output only. The type of the permission.', readOnly: true }),
    ),
  },
  { description: 'Permission requested by an Android app.' },
)

export const GoogleChromeManagementV1AndroidAppInfoSchema = t.Object(
  {
    permissions: t.ReadonlyOptional(
      t.Array(GoogleChromeManagementV1AndroidAppPermissionSchema, {
        description: 'Output only. Permissions requested by an Android app.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Android app information.' },
)

export const GoogleChromeManagementV1ChromeAppPermissionSchema = t.Object(
  {
    accessUserData: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. If available, whether this permissions grants the app/extension access to user data.',
        readOnly: true,
      }),
    ),
    documentationUri: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. If available, a URI to a page that has documentation for the current permission.',
        readOnly: true,
      }),
    ),
    type: t.ReadonlyOptional(
      t.String({ description: 'Output only. The type of the permission.', readOnly: true }),
    ),
  },
  { description: 'Permission requested by a Chrome app or extension.' },
)

export const GoogleChromeManagementV1ChromeAppSiteAccessSchema = t.Object(
  {
    hostMatch: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. This can contain very specific hosts, or patterns like "*.com" for instance.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Represent one host permission.' },
)

export const GoogleChromeManagementV1ChromeAppInfoSchema = t.Object(
  {
    googleOwned: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Whether the app or extension is built and maintained by Google. Version-specific field that will only be set when the requested app version is found.',
        readOnly: true,
      }),
    ),
    isCwsHosted: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Whether the app or extension is in a published state in the Chrome Web Store.',
        readOnly: true,
      }),
    ),
    isExtensionPolicySupported: t.ReadonlyOptional(
      t.Boolean({
        description: 'Output only. Whether an app supports policy for extensions.',
        readOnly: true,
      }),
    ),
    isKioskOnly: t.ReadonlyOptional(
      t.Boolean({
        description: 'Output only. Whether the app is only for Kiosk mode on ChromeOS devices',
        readOnly: true,
      }),
    ),
    isTheme: t.ReadonlyOptional(
      t.Boolean({
        description: 'Output only. Whether the app or extension is a theme.',
        readOnly: true,
      }),
    ),
    kioskEnabled: t.ReadonlyOptional(
      t.Boolean({
        description: 'Output only. Whether this app is enabled for Kiosk mode on ChromeOS devices',
        readOnly: true,
      }),
    ),
    minUserCount: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. The minimum number of users using this app.',
        readOnly: true,
      }),
    ),
    permissions: t.ReadonlyOptional(
      t.Array(GoogleChromeManagementV1ChromeAppPermissionSchema, {
        description:
          'Output only. Every custom permission requested by the app. Version-specific field that will only be set when the requested app version is found.',
        readOnly: true,
      }),
    ),
    siteAccess: t.ReadonlyOptional(
      t.Array(GoogleChromeManagementV1ChromeAppSiteAccessSchema, {
        description:
          'Output only. Every permission giving access to domains or broad host patterns. ( e.g. www.google.com). This includes the matches from content scripts as well as hosts in the permissions node of the manifest. Version-specific field that will only be set when the requested app version is found.',
        readOnly: true,
      }),
    ),
    supportEnabled: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. The app developer has enabled support for their app. Version-specific field that will only be set when the requested app version is found.',
        readOnly: true,
      }),
    ),
    type: t.ReadonlyOptional(
      t.UnionEnum(['ITEM_TYPE_UNSPECIFIED', 'EXTENSION', 'OTHERS'], {
        description: 'Output only. Types of an item in the Chrome Web Store',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  { description: 'Chrome Web Store app information.' },
)

export const GoogleRpcStatusSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export const GoogleChromeManagementV1AppDetailsSchema = t.Object(
  {
    androidAppInfo: t.ReadonlyOptional(GoogleChromeManagementV1AndroidAppInfoSchema),
    appId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Unique store identifier for the item. Examples: "gmbmikajjgmnabiglmofipeabaddhgne" for the Save to Google Drive Chrome extension, "com.google.android.apps.docs" for the Google Drive Android app.',
        readOnly: true,
      }),
    ),
    chromeAppInfo: t.ReadonlyOptional(GoogleChromeManagementV1ChromeAppInfoSchema),
    description: t.ReadonlyOptional(
      t.String({ description: "Output only. App's description.", readOnly: true }),
    ),
    detailUri: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The uri for the detail page of the item.',
        readOnly: true,
      }),
    ),
    displayName: t.ReadonlyOptional(
      t.String({ description: "Output only. App's display name.", readOnly: true }),
    ),
    firstPublishTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. First published time.', readOnly: true }),
    ),
    homepageUri: t.ReadonlyOptional(
      t.String({ description: 'Output only. Home page or Website uri.', readOnly: true }),
    ),
    iconUri: t.ReadonlyOptional(
      t.String({
        description: 'Output only. A link to an image that can be used as an icon for the product.',
        readOnly: true,
      }),
    ),
    isPaidApp: t.ReadonlyOptional(
      t.Boolean({
        description: 'Output only. Indicates if the app has to be paid for OR has paid content.',
        readOnly: true,
      }),
    ),
    latestPublishTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. Latest published time.', readOnly: true }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Format: name=customers/{customer_id}/apps/{chrome|android|web}/{app_id}@{version}',
        readOnly: true,
      }),
    ),
    privacyPolicyUri: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The URI pointing to the privacy policy of the app, if it was provided by the developer. Version-specific field that will only be set when the requested app version is found.',
        readOnly: true,
      }),
    ),
    publisher: t.ReadonlyOptional(
      t.String({ description: 'Output only. The publisher of the item.', readOnly: true }),
    ),
    reviewNumber: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Number of reviews received. Chrome Web Store review information will always be for the latest version of an app.',
        readOnly: true,
      }),
    ),
    reviewRating: t.ReadonlyOptional(
      t.Number({
        format: 'float',
        description:
          'Output only. The rating of the app (on 5 stars). Chrome Web Store review information will always be for the latest version of an app.',
        readOnly: true,
      }),
    ),
    revisionId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. App version. A new revision is committed whenever a new version of the app is published.',
        readOnly: true,
      }),
    ),
    serviceError: t.ReadonlyOptional(GoogleRpcStatusSchema),
    type: t.ReadonlyOptional(
      t.UnionEnum(['APP_ITEM_TYPE_UNSPECIFIED', 'CHROME', 'ANDROID', 'WEB'], {
        description: 'Output only. App type.',
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  { description: 'Resource representing app details.' },
)

export const GoogleChromeManagementV1AudioStatusReportSchema = t.Object(
  {
    inputDevice: t.ReadonlyOptional(
      t.String({ description: "Output only. Active input device's name.", readOnly: true }),
    ),
    inputGain: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: "Output only. Active input device's gain in [0, 100].",
        readOnly: true,
      }),
    ),
    inputMute: t.ReadonlyOptional(
      t.Boolean({
        description: 'Output only. Is active input device mute or not.',
        readOnly: true,
      }),
    ),
    outputDevice: t.ReadonlyOptional(
      t.String({ description: "Output only. Active output device's name.", readOnly: true }),
    ),
    outputMute: t.ReadonlyOptional(
      t.Boolean({
        description: 'Output only. Is active output device mute or not.',
        readOnly: true,
      }),
    ),
    outputVolume: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: "Output only. Active output device's volume in [0, 100].",
        readOnly: true,
      }),
    ),
    reportTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Timestamp of when the sample was collected on device.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'Status data for storage. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDeviceAudioStatus](https://chromeenterprise.google/policies/#ReportDeviceAudioStatus) * Data Collection Frequency: 10 minutes * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
  },
)

export const GoogleTypeDateSchema = t.Object(
  {
    day: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      }),
    ),
    month: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      }),
    ),
    year: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      }),
    ),
  },
  {
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  },
)

export const GoogleChromeManagementV1BatteryInfoSchema = t.Object(
  {
    designCapacity: t.ReadonlyOptional(
      t.String({ description: 'Output only. Design capacity (mAmpere-hours).', readOnly: true }),
    ),
    designMinVoltage: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Designed minimum output voltage (mV)',
        readOnly: true,
      }),
    ),
    manufactureDate: t.ReadonlyOptional(GoogleTypeDateSchema),
    manufacturer: t.ReadonlyOptional(
      t.String({ description: 'Output only. Battery manufacturer.', readOnly: true }),
    ),
    serialNumber: t.ReadonlyOptional(
      t.String({ description: 'Output only. Battery serial number.', readOnly: true }),
    ),
    technology: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Technology of the battery. Example: Li-ion',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'Information about the battery. * This field provides device information, which is static and will not change over time. * Data for this field is controlled via policy: [ReportDevicePowerStatus](https://chromeenterprise.google/policies/#ReportDevicePowerStatus) * Data Collection Frequency: Only at Upload * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
  },
)

export const GoogleChromeManagementV1BatterySampleReportSchema = t.Object(
  {
    chargeRate: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Battery charge percentage.',
        readOnly: true,
      }),
    ),
    current: t.ReadonlyOptional(
      t.String({ description: 'Output only. Battery current (mA).', readOnly: true }),
    ),
    dischargeRate: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Output only. The battery discharge rate measured in mW. Positive if the battery is being discharged, negative if it's being charged.",
        readOnly: true,
      }),
    ),
    remainingCapacity: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Battery remaining capacity (mAmpere-hours).',
        readOnly: true,
      }),
    ),
    reportTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Timestamp of when the sample was collected on device',
        readOnly: true,
      }),
    ),
    status: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Battery status read from sysfs. Example: Discharging',
        readOnly: true,
      }),
    ),
    temperature: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Temperature in Celsius degrees.',
        readOnly: true,
      }),
    ),
    voltage: t.ReadonlyOptional(
      t.String({ description: 'Output only. Battery voltage (millivolt).', readOnly: true }),
    ),
  },
  {
    description:
      'Sampling data for battery. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDevicePowerStatus](https://chromeenterprise.google/policies/#ReportDevicePowerStatus) * Data Collection Frequency: Only at Upload * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
  },
)

export const GoogleChromeManagementV1BatteryStatusReportSchema = t.Object(
  {
    batteryHealth: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'BATTERY_HEALTH_UNSPECIFIED',
          'BATTERY_HEALTH_NORMAL',
          'BATTERY_REPLACE_SOON',
          'BATTERY_REPLACE_NOW',
        ],
        { description: 'Output only. Battery health.', readOnly: true, default: undefined },
      ),
    ),
    cycleCount: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Cycle count.',
        readOnly: true,
      }),
    ),
    fullChargeCapacity: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Full charge capacity (mAmpere-hours).',
        readOnly: true,
      }),
    ),
    reportTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Timestamp of when the sample was collected on device',
        readOnly: true,
      }),
    ),
    sample: t.ReadonlyOptional(
      t.Array(GoogleChromeManagementV1BatterySampleReportSchema, {
        description:
          'Output only. Sampling data for the battery sorted in a decreasing order of report_time.',
        readOnly: true,
      }),
    ),
    serialNumber: t.ReadonlyOptional(
      t.String({ description: 'Output only. Battery serial number.', readOnly: true }),
    ),
  },
  {
    description:
      'Status data for battery. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDevicePowerStatus](https://chromeenterprise.google/policies/#ReportDevicePowerStatus) * Data Collection Frequency: Only at Upload * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
  },
)

export const GoogleChromeManagementV1BootPerformanceReportSchema = t.Object(
  {
    bootUpDuration: t.Optional(t.String({ description: 'Total time to boot up.' })),
    bootUpTime: t.Optional(t.String({ description: 'The timestamp when power came on.' })),
    reportTime: t.Optional(t.String({ description: 'Timestamp when the report was collected.' })),
    shutdownDuration: t.Optional(
      t.String({ description: 'Total time since shutdown start to power off.' }),
    ),
    shutdownReason: t.Optional(
      t.UnionEnum(
        ['SHUTDOWN_REASON_UNSPECIFIED', 'USER_REQUEST', 'SYSTEM_UPDATE', 'LOW_BATTERY', 'OTHER'],
        { description: 'The shutdown reason.', default: undefined },
      ),
    ),
    shutdownTime: t.Optional(t.String({ description: 'The timestamp when shutdown.' })),
  },
  {
    description:
      'Boot performance report of a device. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDeviceBootMode](https://chromeenterprise.google/policies/#ReportDeviceBootMode) * Data Collection Frequency: On every boot up event * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: Yes * Reported for affiliated users only: N/A',
  },
)

export const GoogleChromeManagementV1BrowserVersionSchema = t.Object(
  {
    channel: t.ReadonlyOptional(
      t.UnionEnum(['RELEASE_CHANNEL_UNSPECIFIED', 'CANARY', 'DEV', 'BETA', 'STABLE'], {
        description: 'Output only. The release channel of the installed browser.',
        readOnly: true,
        default: undefined,
      }),
    ),
    count: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Count grouped by device_system and major version',
        readOnly: true,
      }),
    ),
    deviceOsVersion: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Version of the system-specified operating system.',
        readOnly: true,
      }),
    ),
    system: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'DEVICE_SYSTEM_UNSPECIFIED',
          'SYSTEM_OTHER',
          'SYSTEM_ANDROID',
          'SYSTEM_IOS',
          'SYSTEM_CROS',
          'SYSTEM_WINDOWS',
          'SYSTEM_MAC',
          'SYSTEM_LINUX',
        ],
        {
          description: 'Output only. The device operating system.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    version: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The full version of the installed browser.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Describes a browser version and its install count.' },
)

export const GoogleChromeManagementV1ChromeAppRequestSchema = t.Object(
  {
    appDetails: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Format: app_details=customers/{customer_id}/apps/chrome/{app_id}',
        readOnly: true,
      }),
    ),
    appId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Unique store identifier for the app. Example: "gmbmikajjgmnabiglmofipeabaddhgne" for the Save to Google Drive Chrome extension.',
        readOnly: true,
      }),
    ),
    detailUri: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The uri for the detail page of the item.',
        readOnly: true,
      }),
    ),
    displayName: t.ReadonlyOptional(
      t.String({ description: "Output only. App's display name.", readOnly: true }),
    ),
    iconUri: t.ReadonlyOptional(
      t.String({
        description: 'Output only. A link to an image that can be used as an icon for the product.',
        readOnly: true,
      }),
    ),
    latestRequestTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp of the most recently made request for this app.',
        readOnly: true,
      }),
    ),
    requestCount: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Total count of requests for this app.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Details of an app installation request.' },
)

export const GoogleChromeManagementV1CountChromeAppRequestsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({ description: 'Token to specify the next page in the list.' }),
    ),
    requestedApps: t.Optional(
      t.Array(GoogleChromeManagementV1ChromeAppRequestSchema, {
        description: 'Count of requested apps matching request.',
      }),
    ),
    totalSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Total number of matching app requests.',
      }),
    ),
  },
  { description: 'Response containing summary of requested app installations.' },
)

export const GoogleChromeManagementV1CountChromeBrowsersNeedingAttentionResponseSchema = t.Object(
  {
    noRecentActivityCount: t.Optional(
      t.String({ description: 'Number of browsers that haven’t had any recent activity' }),
    ),
    pendingBrowserUpdateCount: t.Optional(
      t.String({ description: 'Number of browsers that are pending an OS update' }),
    ),
    recentlyEnrolledCount: t.Optional(
      t.String({ description: 'Number of browsers that have been recently enrolled' }),
    ),
  },
  { description: 'Response containing counts for browsers that need attention.' },
)

export const GoogleChromeManagementV1DeviceAueCountReportSchema = t.Object(
  {
    aueMonth: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'Enum value of month corresponding to the auto update expiration date in UTC time zone. If the device is already expired, this field is empty.',
          default: undefined,
        },
      ),
    ),
    aueYear: t.Optional(
      t.String({
        description:
          'Int value of year corresponding to the Auto Update Expiration date in UTC time zone. If the device is already expired, this field is empty.',
      }),
    ),
    count: t.Optional(t.String({ description: 'Count of devices of this model.' })),
    expired: t.Optional(
      t.Boolean({
        description: 'Boolean value for whether or not the device has already expired.',
      }),
    ),
    model: t.Optional(t.String({ description: 'Public model name of the devices.' })),
  },
  {
    description:
      'Report for CountChromeDevicesPerAueDateResponse, contains the count of devices of a specific model and auto update expiration range.',
  },
)

export const GoogleChromeManagementV1CountChromeDevicesReachingAutoExpirationDateResponseSchema =
  t.Object(
    {
      deviceAueCountReports: t.Optional(
        t.Array(GoogleChromeManagementV1DeviceAueCountReportSchema, {
          description:
            'The list of reports sorted by auto update expiration date in ascending order.',
        }),
      ),
    },
    {
      description:
        'Response containing a list of devices expiring in each month of a selected time frame. Counts are grouped by model and Auto Update Expiration date.',
    },
  )

export const GoogleChromeManagementV1CountChromeDevicesThatNeedAttentionResponseSchema = t.Object(
  {
    noRecentPolicySyncCount: t.Optional(
      t.String({
        description: 'Number of ChromeOS devices have not synced policies in the past 28 days.',
      }),
    ),
    noRecentUserActivityCount: t.Optional(
      t.String({
        description:
          'Number of ChromeOS devices that have not seen any user activity in the past 28 days.',
      }),
    ),
    osVersionNotCompliantCount: t.Optional(
      t.String({ description: 'Number of devices whose OS version is not compliant.' }),
    ),
    pendingUpdate: t.Optional(
      t.String({ description: 'Number of devices that are pending an OS update.' }),
    ),
    unsupportedPolicyCount: t.Optional(
      t.String({
        description:
          'Number of devices that are unable to apply a policy due to an OS version mismatch.',
      }),
    ),
  },
  { description: 'Response containing counts for devices that need attention.' },
)

export const GoogleChromeManagementV1DeviceHardwareCountReportSchema = t.Object(
  {
    bucket: t.Optional(t.String({ description: 'Public name of the hardware specification.' })),
    count: t.Optional(
      t.String({ description: 'Count of devices with a unique hardware specification.' }),
    ),
  },
  {
    description:
      'Report for CountChromeDevicesPerHardwareSpecResponse, contains the count of devices with a unique hardware specification.',
  },
)

export const GoogleChromeManagementV1CountChromeHardwareFleetDevicesResponseSchema = t.Object(
  {
    cpuReports: t.Optional(
      t.Array(GoogleChromeManagementV1DeviceHardwareCountReportSchema, {
        description:
          'The DeviceHardwareCountReport for device cpu type (for example Intel(R) Core(TM) i7-10610U CPU @ 1.80GHz).',
      }),
    ),
    memoryReports: t.Optional(
      t.Array(GoogleChromeManagementV1DeviceHardwareCountReportSchema, {
        description:
          'The DeviceHardwareCountReport for device memory amount in gigabytes (for example 16).',
      }),
    ),
    modelReports: t.Optional(
      t.Array(GoogleChromeManagementV1DeviceHardwareCountReportSchema, {
        description:
          'The DeviceHardwareCountReport for device model type (for example Acer C7 Chromebook).',
      }),
    ),
    storageReports: t.Optional(
      t.Array(GoogleChromeManagementV1DeviceHardwareCountReportSchema, {
        description:
          'The DeviceHardwareCountReport for device storage amount in gigabytes (for example 128).',
      }),
    ),
  },
  {
    description:
      'Response containing a list of devices with a specific type of hardware specification from the requested hardware type.',
  },
)

export const GoogleChromeManagementV1CountChromeVersionsResponseSchema = t.Object(
  {
    browserVersions: t.Optional(
      t.Array(GoogleChromeManagementV1BrowserVersionSchema, {
        description: 'List of all browser versions and their install counts.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'Token to specify the next page of the request.' }),
    ),
    totalSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Total number browser versions matching request.',
      }),
    ),
  },
  { description: 'Response containing requested browser versions details and counts.' },
)

export const GoogleChromeManagementV1InstalledAppSchema = t.Object(
  {
    appId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Unique identifier of the app. For Chrome apps and extensions, the 32-character id (e.g. ehoadneljpdggcbbknedodolkkjodefl). For Android apps, the package name (e.g. com.evernote).',
        readOnly: true,
      }),
    ),
    appInstallType: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'APP_INSTALL_TYPE_UNSPECIFIED',
          'MULTIPLE',
          'NORMAL',
          'ADMIN',
          'DEVELOPMENT',
          'SIDELOAD',
          'OTHER',
        ],
        {
          description: 'Output only. How the app was installed.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    appSource: t.ReadonlyOptional(
      t.UnionEnum(['APP_SOURCE_UNSPECIFIED', 'CHROME_WEBSTORE', 'PLAY_STORE'], {
        description: 'Output only. Source of the installed app.',
        readOnly: true,
        default: undefined,
      }),
    ),
    appType: t.ReadonlyOptional(
      t.UnionEnum(
        ['APP_TYPE_UNSPECIFIED', 'EXTENSION', 'APP', 'THEME', 'HOSTED_APP', 'ANDROID_APP'],
        { description: 'Output only. Type of the app.', readOnly: true, default: undefined },
      ),
    ),
    browserDeviceCount: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Count of browser devices with this app installed.',
        readOnly: true,
      }),
    ),
    description: t.ReadonlyOptional(
      t.String({ description: 'Output only. Description of the installed app.', readOnly: true }),
    ),
    disabled: t.ReadonlyOptional(
      t.Boolean({ description: 'Output only. Whether the app is disabled.', readOnly: true }),
    ),
    displayName: t.ReadonlyOptional(
      t.String({ description: 'Output only. Name of the installed app.', readOnly: true }),
    ),
    homepageUri: t.ReadonlyOptional(
      t.String({ description: 'Output only. Homepage uri of the installed app.', readOnly: true }),
    ),
    osUserCount: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Count of ChromeOS users with this app installed.',
        readOnly: true,
      }),
    ),
    permissions: t.ReadonlyOptional(
      t.Array(t.String(), {
        description: 'Output only. Permissions of the installed app.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Describes an installed app.' },
)

export const GoogleChromeManagementV1CountInstalledAppsResponseSchema = t.Object(
  {
    installedApps: t.Optional(
      t.Array(GoogleChromeManagementV1InstalledAppSchema, {
        description: 'List of installed apps matching request.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'Token to specify the next page of the request.' }),
    ),
    totalSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Total number of installed apps matching request.',
      }),
    ),
  },
  { description: 'Response containing details of queried installed apps.' },
)

export const GoogleChromeManagementV1CpuInfoSchema = t.Object(
  {
    architecture: t.ReadonlyOptional(
      t.UnionEnum(['ARCHITECTURE_UNSPECIFIED', 'X64'], {
        description:
          'Output only. Architecture type for the CPU. * This field provides device information, which is static and will not change over time. * Data for this field is controlled via policy: [ReportDeviceCpuInfo](https://chromeenterprise.google/policies/#ReportDeviceCpuInfo) * Data Collection Frequency: Only at Upload * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
        readOnly: true,
        default: undefined,
      }),
    ),
    keylockerConfigured: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Whether keylocker is configured.`TRUE` = Enabled; `FALSE` = disabled. Only reported if keylockerSupported = `TRUE`.',
        readOnly: true,
      }),
    ),
    keylockerSupported: t.ReadonlyOptional(
      t.Boolean({ description: 'Output only. Whether keylocker is supported.', readOnly: true }),
    ),
    maxClockSpeed: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. The max CPU clock speed in kHz.',
        readOnly: true,
      }),
    ),
    model: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The CPU model name. Example: Intel(R) Core(TM) i5-8250U CPU @ 1.60GHz',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'CPU specifications for the device * This field provides device information, which is static and will not change over time. * Data for this field is controlled via policy: [ReportDeviceCpuInfo](https://chromeenterprise.google/policies/#ReportDeviceCpuInfo) * Data Collection Frequency: Only at Upload * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
  },
)

export const GoogleChromeManagementV1CpuTemperatureInfoSchema = t.Object(
  {
    label: t.ReadonlyOptional(
      t.String({ description: 'Output only. CPU label. Example: Core 0', readOnly: true }),
    ),
    temperatureCelsius: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. CPU temperature in Celsius.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'CPU temperature of a device. Sampled per CPU core in Celsius. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDeviceCpuInfo](https://chromeenterprise.google/policies/#ReportDeviceCpuInfo) * Data Collection Frequency: Every 10 minutes * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
  },
)

export const GoogleChromeManagementV1CpuStatusReportSchema = t.Object(
  {
    cpuTemperatureInfo: t.ReadonlyOptional(
      t.Array(GoogleChromeManagementV1CpuTemperatureInfoSchema, {
        description: 'Output only. CPU temperature sample info per CPU core in Celsius',
        readOnly: true,
      }),
    ),
    cpuUtilizationPct: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Sample of CPU utilization (0-100 percent).',
        readOnly: true,
      }),
    ),
    reportTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The timestamp in milliseconds representing time at which this report was sampled.',
        readOnly: true,
      }),
    ),
    sampleFrequency: t.ReadonlyOptional(
      t.String({ description: 'Output only. Frequency the report is sampled.', readOnly: true }),
    ),
  },
  {
    description:
      'Provides information about the status of the CPU. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDeviceCpuInfo](https://chromeenterprise.google/policies/#ReportDeviceCpuInfo) * Data Collection Frequency: Every 10 minutes * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
  },
)

export const GoogleChromeManagementV1DeviceSchema = t.Object(
  {
    deviceId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The ID of the device that reported this Chrome browser information.',
        readOnly: true,
      }),
    ),
    machine: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The name of the machine within its local network.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Describes a device reporting Chrome browser information.' },
)

export const GoogleChromeManagementV1DiskInfoSchema = t.Object(
  {
    bytesReadThisSession: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Number of bytes read since last boot.',
        readOnly: true,
      }),
    ),
    bytesWrittenThisSession: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Number of bytes written since last boot.',
        readOnly: true,
      }),
    ),
    discardTimeThisSession: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Time spent discarding since last boot. Discarding is writing to clear blocks which are no longer in use. Supported on kernels 4.18+.',
        readOnly: true,
      }),
    ),
    health: t.ReadonlyOptional(
      t.String({ description: 'Output only. Disk health.', readOnly: true }),
    ),
    ioTimeThisSession: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Counts the time the disk and queue were busy, so unlike the fields above, parallel requests are not counted multiple times.',
        readOnly: true,
      }),
    ),
    manufacturer: t.ReadonlyOptional(
      t.String({ description: 'Output only. Disk manufacturer.', readOnly: true }),
    ),
    model: t.ReadonlyOptional(
      t.String({ description: 'Output only. Disk model.', readOnly: true }),
    ),
    readTimeThisSession: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time spent reading from disk since last boot.',
        readOnly: true,
      }),
    ),
    serialNumber: t.ReadonlyOptional(
      t.String({ description: 'Output only. Disk serial number.', readOnly: true }),
    ),
    sizeBytes: t.ReadonlyOptional(
      t.String({ description: 'Output only. Disk size.', readOnly: true }),
    ),
    type: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Disk type: eMMC / NVMe / ATA / SCSI.',
        readOnly: true,
      }),
    ),
    volumeIds: t.ReadonlyOptional(
      t.Array(t.String(), { description: 'Output only. Disk volumes.', readOnly: true }),
    ),
    writeTimeThisSession: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time spent writing to disk since last boot.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Status of the single storage device.' },
)

export const GoogleChromeManagementV1DisplayDeviceSchema = t.Object(
  {
    displayHeightMm: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Display height in millimeters.',
        readOnly: true,
      }),
    ),
    displayName: t.ReadonlyOptional(
      t.String({ description: 'Output only. Display device name.', readOnly: true }),
    ),
    displayWidthMm: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Display width in millimeters.',
        readOnly: true,
      }),
    ),
    internal: t.ReadonlyOptional(
      t.Boolean({ description: 'Output only. Is display internal or not.', readOnly: true }),
    ),
    manufactureYear: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Year of manufacture.',
        readOnly: true,
      }),
    ),
    manufacturerId: t.ReadonlyOptional(
      t.String({ description: 'Output only. Three letter manufacturer ID.', readOnly: true }),
    ),
    modelId: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Manufacturer product code.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Information of a display device.' },
)

export const GoogleChromeManagementV1DisplayInfoSchema = t.Object(
  {
    deviceId: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Represents the graphics card device id.',
        readOnly: true,
      }),
    ),
    displayName: t.ReadonlyOptional(
      t.String({ description: 'Output only. Display device name.', readOnly: true }),
    ),
    isInternal: t.ReadonlyOptional(
      t.Boolean({
        description: 'Output only. Indicates if display is internal or not.',
        readOnly: true,
      }),
    ),
    refreshRate: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Refresh rate in Hz.',
        readOnly: true,
      }),
    ),
    resolutionHeight: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Resolution height in pixels.',
        readOnly: true,
      }),
    ),
    resolutionWidth: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Resolution width in pixels.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Information for a display.' },
)

export const GoogleChromeManagementV1FindInstalledAppDevicesResponseSchema = t.Object(
  {
    devices: t.Optional(
      t.Array(GoogleChromeManagementV1DeviceSchema, {
        description:
          'A list of devices which have the app installed. Sorted in ascending alphabetical order on the Device.machine field.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'Token to specify the next page of the request.' }),
    ),
    totalSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Total number of devices matching request.',
      }),
    ),
  },
  { description: 'Response containing a list of devices with queried app installed.' },
)

export const GoogleChromeManagementV1GraphicsAdapterInfoSchema = t.Object(
  {
    adapter: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Adapter name. Example: Mesa DRI Intel(R) UHD Graphics 620 (Kabylake GT2).',
        readOnly: true,
      }),
    ),
    deviceId: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Represents the graphics card device id.',
        readOnly: true,
      }),
    ),
    driverVersion: t.ReadonlyOptional(
      t.String({ description: 'Output only. Version of the GPU driver.', readOnly: true }),
    ),
  },
  { description: 'Information of a graphics adapter (GPU).' },
)

export const GoogleChromeManagementV1TouchScreenDeviceSchema = t.Object(
  {
    displayName: t.ReadonlyOptional(
      t.String({ description: 'Output only. Touch screen device display name.', readOnly: true }),
    ),
    stylusCapable: t.ReadonlyOptional(
      t.Boolean({
        description: 'Output only. Touch screen device is stylus capable or not.',
        readOnly: true,
      }),
    ),
    touchPointCount: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Number of touch points supported on the device.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Information of an internal touch screen device.' },
)

export const GoogleChromeManagementV1TouchScreenInfoSchema = t.Object(
  {
    devices: t.ReadonlyOptional(
      t.Array(GoogleChromeManagementV1TouchScreenDeviceSchema, {
        description: 'Output only. List of the internal touch screen devices.',
        readOnly: true,
      }),
    ),
    touchpadLibrary: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Touchpad library name used by the input stack.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Information on the device touch screen.' },
)

export const GoogleChromeManagementV1GraphicsInfoSchema = t.Object(
  {
    adapterInfo: t.ReadonlyOptional(GoogleChromeManagementV1GraphicsAdapterInfoSchema),
    displayDevices: t.ReadonlyOptional(
      t.Array(GoogleChromeManagementV1DisplayDeviceSchema, {
        description: 'Output only. Information about the display(s) of the device.',
        readOnly: true,
      }),
    ),
    eprivacySupported: t.ReadonlyOptional(
      t.Boolean({
        description: 'Output only. Is ePrivacy screen supported or not.',
        readOnly: true,
      }),
    ),
    touchScreenInfo: t.ReadonlyOptional(GoogleChromeManagementV1TouchScreenInfoSchema),
  },
  {
    description:
      'Information of the graphics subsystem. * This field provides device information, which is static and will not change over time. * Data for this field is controlled via policy: [ReportDeviceGraphicsStatus](https://chromeenterprise.google/policies/#ReportDeviceGraphicsStatus) * Data Collection Frequency: Only at Upload * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
  },
)

export const GoogleChromeManagementV1GraphicsStatusReportSchema = t.Object(
  {
    displays: t.ReadonlyOptional(
      t.Array(GoogleChromeManagementV1DisplayInfoSchema, {
        description: 'Output only. Information about the displays for the device.',
        readOnly: true,
      }),
    ),
    reportTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time at which the graphics data was reported.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'Information of the graphics subsystem. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDeviceGraphicsInfo](https://chromeenterprise.google/policies/#ReportDeviceGraphicsInfo) * Data Collection Frequency: 3 hours. * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
  },
)

export const GoogleChromeManagementV1HttpsLatencyRoutineDataSchema = t.Object(
  {
    latency: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. HTTPS latency if routine succeeded or failed because of HIGH_LATENCY or VERY_HIGH_LATENCY.',
        readOnly: true,
      }),
    ),
    problem: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'HTTPS_LATENCY_PROBLEM_UNSPECIFIED',
          'FAILED_DNS_RESOLUTIONS',
          'FAILED_HTTPS_REQUESTS',
          'HIGH_LATENCY',
          'VERY_HIGH_LATENCY',
        ],
        {
          description: 'Output only. HTTPS latency routine problem if a problem occurred.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'Data that describes the result of the HTTPS latency diagnostics routine, with the HTTPS requests issued to Google websites.',
  },
)

export const GoogleChromeManagementV1TotalMemoryEncryptionInfoSchema = t.Object(
  {
    encryptionAlgorithm: t.Optional(
      t.UnionEnum(
        [
          'MEMORY_ENCRYPTION_ALGORITHM_UNSPECIFIED',
          'MEMORY_ENCRYPTION_ALGORITHM_UNKNOWN',
          'MEMORY_ENCRYPTION_ALGORITHM_AES_XTS_128',
          'MEMORY_ENCRYPTION_ALGORITHM_AES_XTS_256',
        ],
        { description: 'Memory encryption algorithm.', default: undefined },
      ),
    ),
    encryptionState: t.Optional(
      t.UnionEnum(
        [
          'MEMORY_ENCRYPTION_STATE_UNSPECIFIED',
          'MEMORY_ENCRYPTION_STATE_UNKNOWN',
          'MEMORY_ENCRYPTION_STATE_DISABLED',
          'MEMORY_ENCRYPTION_STATE_TME',
          'MEMORY_ENCRYPTION_STATE_MKTME',
        ],
        { description: 'The state of memory encryption on the device.', default: undefined },
      ),
    ),
    keyLength: t.Optional(t.String({ description: 'The length of the encryption keys.' })),
    maxKeys: t.Optional(
      t.String({ description: 'The maximum number of keys that can be used for encryption.' }),
    ),
  },
  {
    description:
      'Memory encryption information of a device. * This field provides device information, which is static and will not change over time. * Data for this field is controlled via policy: [ReportDeviceMemoryInfo](https://chromeenterprise.google/policies/#ReportDeviceMemoryInfo) * Data Collection Frequency: At device startup * Default Data Reporting Frequency: At device startup - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: Yes * Reported for affiliated users only: N/A',
  },
)

export const GoogleChromeManagementV1MemoryInfoSchema = t.Object(
  {
    availableRamBytes: t.ReadonlyOptional(
      t.String({ description: 'Output only. Amount of available RAM in bytes.', readOnly: true }),
    ),
    totalMemoryEncryption: t.ReadonlyOptional(
      GoogleChromeManagementV1TotalMemoryEncryptionInfoSchema,
    ),
    totalRamBytes: t.ReadonlyOptional(
      t.String({ description: 'Output only. Total RAM in bytes.', readOnly: true }),
    ),
  },
  {
    description:
      'Memory information of a device. * This field has both telemetry and device information: - `totalRamBytes` - Device information - `availableRamBytes` - Telemetry information - `totalMemoryEncryption` - Device information * Data for this field is controlled via policy: [ReportDeviceMemoryInfo](https://chromeenterprise.google/policies/#ReportDeviceMemoryInfo) * Data Collection Frequency: - `totalRamBytes` - Only at upload - `availableRamBytes` - Every 10 minutes - `totalMemoryEncryption` - at device startup * Default Data Reporting Frequency: - `totalRamBytes` - 3 hours - `availableRamBytes` - 3 hours - `totalMemoryEncryption` - at device startup - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: only for `totalMemoryEncryption` * Reported for affiliated users only: N/A',
  },
)

export const GoogleChromeManagementV1MemoryStatusReportSchema = t.Object(
  {
    pageFaults: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Number of page faults during this collection',
        readOnly: true,
      }),
    ),
    reportTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The timestamp in milliseconds representing time at which this report was sampled.',
        readOnly: true,
      }),
    ),
    sampleFrequency: t.ReadonlyOptional(
      t.String({ description: 'Output only. Frequency the report is sampled.', readOnly: true }),
    ),
    systemRamFreeBytes: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Amount of free RAM in bytes (unreliable due to Garbage Collection).',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'Contains samples of memory status reports. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDeviceMemoryInfo](https://chromeenterprise.google/policies/#ReportDeviceMemoryInfo) * Data Collection Frequency: Only at upload, SystemRamFreeByes is collected every 10 minutes * Default Data Reporting Frequency: Every 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
  },
)

export const GoogleChromeManagementV1NetworkDiagnosticsReportSchema = t.Object(
  {
    httpsLatencyData: t.ReadonlyOptional(GoogleChromeManagementV1HttpsLatencyRoutineDataSchema),
    reportTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Timestamp of when the diagnostics were collected.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      "Network testing results to determine the health of the device's network connection, for example whether the HTTPS latency is high or normal.",
  },
)

export const GoogleChromeManagementV1NetworkDeviceSchema = t.Object(
  {
    iccid: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. The integrated circuit card ID associated with the device's sim card.",
        readOnly: true,
      }),
    ),
    imei: t.ReadonlyOptional(
      t.String({
        description: 'Output only. IMEI (if applicable) of the corresponding network device.',
        readOnly: true,
      }),
    ),
    macAddress: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. MAC address (if applicable) of the corresponding network device.',
        readOnly: true,
      }),
    ),
    mdn: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. The mobile directory number associated with the device's sim card.",
        readOnly: true,
      }),
    ),
    meid: t.ReadonlyOptional(
      t.String({
        description: 'Output only. MEID (if applicable) of the corresponding network device.',
        readOnly: true,
      }),
    ),
    type: t.ReadonlyOptional(
      t.UnionEnum(
        ['NETWORK_DEVICE_TYPE_UNSPECIFIED', 'CELLULAR_DEVICE', 'ETHERNET_DEVICE', 'WIFI_DEVICE'],
        { description: 'Output only. Network device type.', readOnly: true, default: undefined },
      ),
    ),
  },
  {
    description:
      'Details about the network device. * This field provides device information, which is static and will not change over time. * Data for this field is controlled via policy: [ReportNetworkDeviceConfiguration](https://chromeenterprise.google/policies/#ReportNetworkDeviceConfiguration) * Data Collection Frequency: At device startup * Default Data Reporting Frequency: At device startup - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: Yes * Reported for affiliated users only: N/A',
  },
)

export const GoogleChromeManagementV1NetworkInfoSchema = t.Object(
  {
    networkDevices: t.ReadonlyOptional(
      t.Array(GoogleChromeManagementV1NetworkDeviceSchema, {
        description: 'Output only. List of network devices.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'Network device information. * This field provides device information, which is static and will not change over time. * Data for this field is controlled via policy: [ReportNetworkDeviceConfiguration](https://chromeenterprise.google/policies/#ReportNetworkDeviceConfiguration) * Data Collection Frequency: At device startup * Default Data Reporting Frequency: At device startup - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: Yes * Reported for affiliated users only: N/A',
  },
)

export const GoogleChromeManagementV1NetworkStatusReportSchema = t.Object(
  {
    connectionState: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'NETWORK_CONNECTION_STATE_UNSPECIFIED',
          'ONLINE',
          'CONNECTED',
          'PORTAL',
          'CONNECTING',
          'NOT_CONNECTED',
        ],
        {
          description: 'Output only. Current connection state of the network.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    connectionType: t.ReadonlyOptional(
      t.UnionEnum(['NETWORK_TYPE_UNSPECIFIED', 'CELLULAR', 'ETHERNET', 'TETHER', 'VPN', 'WIFI'], {
        description: 'Output only. Network connection type.',
        readOnly: true,
        default: undefined,
      }),
    ),
    encryptionOn: t.ReadonlyOptional(
      t.Boolean({
        description: 'Output only. Whether the wifi encryption key is turned off.',
        readOnly: true,
      }),
    ),
    gatewayIpAddress: t.ReadonlyOptional(
      t.String({ description: 'Output only. Gateway IP address.', readOnly: true }),
    ),
    guid: t.ReadonlyOptional(
      t.String({ description: 'Output only. Network connection guid.', readOnly: true }),
    ),
    lanIpAddress: t.ReadonlyOptional(
      t.String({ description: 'Output only. LAN IP address.', readOnly: true }),
    ),
    receivingBitRateMbps: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Receiving bit rate measured in Megabits per second.',
        readOnly: true,
      }),
    ),
    reportTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time at which the network state was reported.',
        readOnly: true,
      }),
    ),
    sampleFrequency: t.ReadonlyOptional(
      t.String({ description: 'Output only. Frequency the report is sampled.', readOnly: true }),
    ),
    signalStrengthDbm: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Signal strength for wireless networks measured in decibels.',
        readOnly: true,
      }),
    ),
    transmissionBitRateMbps: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Transmission bit rate measured in Megabits per second.',
        readOnly: true,
      }),
    ),
    transmissionPowerDbm: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Transmission power measured in decibels.',
        readOnly: true,
      }),
    ),
    wifiLinkQuality: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Wifi link quality. Value ranges from [0, 70]. 0 indicates no signal and 70 indicates a strong signal.',
        readOnly: true,
      }),
    ),
    wifiPowerManagementEnabled: t.ReadonlyOptional(
      t.Boolean({ description: 'Output only. Wifi power management enabled', readOnly: true }),
    ),
  },
  {
    description:
      'State of visible/configured networks. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportNetworkStatus](https://chromeenterprise.google/policies/#ReportNetworkStatus) * Data Collection Frequency: 60 minutes * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: Yes * Reported for affiliated users only: Yes',
  },
)

export const GoogleChromeManagementV1OsUpdateStatusSchema = t.Object(
  {
    lastRebootTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. Timestamp of the last reboot.', readOnly: true }),
    ),
    lastUpdateCheckTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. Timestamp of the last update check.', readOnly: true }),
    ),
    lastUpdateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Timestamp of the last successful update.',
        readOnly: true,
      }),
    ),
    newPlatformVersion: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. New platform version of the os image being downloaded and applied. It is only set when update status is OS_IMAGE_DOWNLOAD_IN_PROGRESS or OS_UPDATE_NEED_REBOOT. Note this could be a dummy "0.0.0.0" for OS_UPDATE_NEED_REBOOT status for some edge cases, e.g. update engine is restarted without a reboot.',
        readOnly: true,
      }),
    ),
    newRequestedPlatformVersion: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. New requested platform version from the pending updated kiosk app.',
        readOnly: true,
      }),
    ),
    updateState: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'UPDATE_STATE_UNSPECIFIED',
          'OS_IMAGE_DOWNLOAD_NOT_STARTED',
          'OS_IMAGE_DOWNLOAD_IN_PROGRESS',
          'OS_UPDATE_NEED_REBOOT',
        ],
        {
          description: 'Output only. Current state of the os update.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'Contains information regarding the current OS update status. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDeviceOsUpdateStatus](https://chromeenterprise.google/policies/#ReportDeviceOsUpdateStatus) * Data Collection Frequency: Only at Upload * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
  },
)

export const GoogleChromeManagementV1UsbPeripheralReportSchema = t.Object(
  {
    categories: t.ReadonlyOptional(
      t.Array(t.String(), {
        description:
          'Output only. Categories the device belongs to https://www.usb.org/defined-class-codes',
        readOnly: true,
      }),
    ),
    classId: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Class ID https://www.usb.org/defined-class-codes',
        readOnly: true,
      }),
    ),
    firmwareVersion: t.ReadonlyOptional(
      t.String({ description: 'Output only. Firmware version', readOnly: true }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Device name, model name, or product name',
        readOnly: true,
      }),
    ),
    pid: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Product ID',
        readOnly: true,
      }),
    ),
    subclassId: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Subclass ID https://www.usb.org/defined-class-codes',
        readOnly: true,
      }),
    ),
    vendor: t.ReadonlyOptional(
      t.String({ description: 'Output only. Vendor name', readOnly: true }),
    ),
    vid: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. Vendor ID',
        readOnly: true,
      }),
    ),
  },
  { description: 'USB connected peripheral report.' },
)

export const GoogleChromeManagementV1PeripheralsReportSchema = t.Object(
  {
    reportTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Timestamp of when the report was collected.',
        readOnly: true,
      }),
    ),
    usbPeripheralReport: t.Optional(
      t.Array(GoogleChromeManagementV1UsbPeripheralReportSchema, {
        description: 'Reports of all usb connected devices.',
      }),
    ),
  },
  { description: 'Peripherals report.' },
)

export const GoogleChromeManagementV1StorageInfoDiskVolumeSchema = t.Object(
  {
    storageFreeBytes: t.Optional(t.String({ description: 'Free storage space in bytes.' })),
    storageTotalBytes: t.Optional(t.String({ description: 'Total storage space in bytes.' })),
    volumeId: t.Optional(t.String({ description: 'Disk volume id.' })),
  },
  { description: 'Information for disk volumes' },
)

export const GoogleChromeManagementV1StorageInfoSchema = t.Object(
  {
    availableDiskBytes: t.Optional(
      t.String({
        description: 'The available space for user data storage in the device in bytes.',
      }),
    ),
    totalDiskBytes: t.Optional(
      t.String({ description: 'The total space for user data storage in the device in bytes.' }),
    ),
    volume: t.Optional(
      t.Array(GoogleChromeManagementV1StorageInfoDiskVolumeSchema, {
        description: 'Information for disk volumes',
      }),
    ),
  },
  {
    description:
      'Status data for storage. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDeviceStorageStatus](https://chromeenterprise.google/policies/#ReportDeviceStorageStatus) * Data Collection Frequency: Only at Upload * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
  },
)

export const GoogleChromeManagementV1StorageStatusReportSchema = t.Object(
  {
    disk: t.ReadonlyOptional(
      t.Array(GoogleChromeManagementV1DiskInfoSchema, {
        description: 'Output only. Reports on disk.',
        readOnly: true,
      }),
    ),
    reportTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Timestamp of when the sample was collected on device',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'Status data for storage. * This field is telemetry information and this will change over time as the device is utilized. * Data for this field is controlled via policy: [ReportDeviceStorageStatus](https://chromeenterprise.google/policies/#ReportDeviceStorageStatus) * Data Collection Frequency: Only at Upload * Default Data Reporting Frequency: 3 hours - Policy Controlled: Yes * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: No * Reported for affiliated users only: N/A',
  },
)

export const GoogleChromeManagementV1ThunderboltInfoSchema = t.Object(
  {
    securityLevel: t.Optional(
      t.UnionEnum(
        [
          'THUNDERBOLT_SECURITY_LEVEL_UNSPECIFIED',
          'THUNDERBOLT_SECURITY_NONE_LEVEL',
          'THUNDERBOLT_SECURITY_USER_LEVEL',
          'THUNDERBOLT_SECURITY_SECURE_LEVEL',
          'THUNDERBOLT_SECURITY_DP_ONLY_LEVEL',
          'THUNDERBOLT_SECURITY_USB_ONLY_LEVEL',
          'THUNDERBOLT_SECURITY_NO_PCIE_LEVEL',
        ],
        { description: 'Security level of the Thunderbolt bus.', default: undefined },
      ),
    ),
  },
  {
    description:
      'Thunderbolt bus info. * This field provides device information, which is static and will not change over time. * Data for this field is controlled via policy: [ReportDeviceSecurityStatus](https://chromeenterprise.google/policies/#ReportDeviceSecurityStatus) * Data Collection Frequency: At device startup * Default Data Reporting Frequency: At device startup - Policy Controlled: No * Cache: If the device is offline, the collected data is stored locally, and will be reported when the device is next online: Yes * Reported for affiliated users only: N/A',
  },
)

export const GoogleChromeManagementV1TelemetryDeviceSchema = t.Object(
  {
    audioStatusReport: t.ReadonlyOptional(
      t.Array(GoogleChromeManagementV1AudioStatusReportSchema, {
        description:
          'Output only. Audio reports collected periodically sorted in a decreasing order of report_time.',
        readOnly: true,
      }),
    ),
    batteryInfo: t.ReadonlyOptional(
      t.Array(GoogleChromeManagementV1BatteryInfoSchema, {
        description: 'Output only. Information on battery specs for the device.',
        readOnly: true,
      }),
    ),
    batteryStatusReport: t.ReadonlyOptional(
      t.Array(GoogleChromeManagementV1BatteryStatusReportSchema, {
        description: 'Output only. Battery reports collected periodically.',
        readOnly: true,
      }),
    ),
    bootPerformanceReport: t.ReadonlyOptional(
      t.Array(GoogleChromeManagementV1BootPerformanceReportSchema, {
        description: 'Output only. Boot performance reports of the device.',
        readOnly: true,
      }),
    ),
    cpuInfo: t.ReadonlyOptional(
      t.Array(GoogleChromeManagementV1CpuInfoSchema, {
        description: 'Output only. Information regarding CPU specs for the device.',
        readOnly: true,
      }),
    ),
    cpuStatusReport: t.ReadonlyOptional(
      t.Array(GoogleChromeManagementV1CpuStatusReportSchema, {
        description:
          'Output only. CPU status reports collected periodically sorted in a decreasing order of report_time.',
        readOnly: true,
      }),
    ),
    customer: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Google Workspace Customer whose enterprise enrolled the device.',
        readOnly: true,
      }),
    ),
    deviceId: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. The unique Directory API ID of the device. This value is the same as the Admin Console's Directory API ID in the ChromeOS Devices tab",
        readOnly: true,
      }),
    ),
    graphicsInfo: t.ReadonlyOptional(GoogleChromeManagementV1GraphicsInfoSchema),
    graphicsStatusReport: t.ReadonlyOptional(
      t.Array(GoogleChromeManagementV1GraphicsStatusReportSchema, {
        description: 'Output only. Graphics reports collected periodically.',
        readOnly: true,
      }),
    ),
    memoryInfo: t.ReadonlyOptional(GoogleChromeManagementV1MemoryInfoSchema),
    memoryStatusReport: t.ReadonlyOptional(
      t.Array(GoogleChromeManagementV1MemoryStatusReportSchema, {
        description:
          'Output only. Memory status reports collected periodically sorted decreasing by report_time.',
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({ description: 'Output only. Resource name of the device.', readOnly: true }),
    ),
    networkDiagnosticsReport: t.ReadonlyOptional(
      t.Array(GoogleChromeManagementV1NetworkDiagnosticsReportSchema, {
        description: 'Output only. Network diagnostics collected periodically.',
        readOnly: true,
      }),
    ),
    networkInfo: t.ReadonlyOptional(GoogleChromeManagementV1NetworkInfoSchema),
    networkStatusReport: t.ReadonlyOptional(
      t.Array(GoogleChromeManagementV1NetworkStatusReportSchema, {
        description: 'Output only. Network specs collected periodically.',
        readOnly: true,
      }),
    ),
    orgUnitId: t.ReadonlyOptional(
      t.String({ description: 'Output only. Organization unit ID of the device.', readOnly: true }),
    ),
    osUpdateStatus: t.ReadonlyOptional(
      t.Array(GoogleChromeManagementV1OsUpdateStatusSchema, {
        description: 'Output only. Contains relevant information regarding ChromeOS update status.',
        readOnly: true,
      }),
    ),
    peripheralsReport: t.ReadonlyOptional(
      t.Array(GoogleChromeManagementV1PeripheralsReportSchema, {
        description:
          'Output only. Peripherals reports collected periodically sorted in a decreasing order of report_time.',
        readOnly: true,
      }),
    ),
    serialNumber: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. Device serial number. This value is the same as the Admin Console's Serial Number in the ChromeOS Devices tab.",
        readOnly: true,
      }),
    ),
    storageInfo: t.ReadonlyOptional(GoogleChromeManagementV1StorageInfoSchema),
    storageStatusReport: t.ReadonlyOptional(
      t.Array(GoogleChromeManagementV1StorageStatusReportSchema, {
        description: 'Output only. Storage reports collected periodically.',
        readOnly: true,
      }),
    ),
    thunderboltInfo: t.ReadonlyOptional(
      t.Array(GoogleChromeManagementV1ThunderboltInfoSchema, {
        description: 'Output only. Information on Thunderbolt bus.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Telemetry data collected from a managed device.' },
)

export const GoogleChromeManagementV1ListTelemetryDevicesResponseSchema = t.Object({
  devices: t.Optional(
    t.Array(GoogleChromeManagementV1TelemetryDeviceSchema, {
      description: 'Telemetry devices returned in the response.',
    }),
  ),
  nextPageToken: t.Optional(t.String({ description: 'Token to specify next page in the list.' })),
})

export const GoogleChromeManagementV1TelemetryAudioSevereUnderrunEventSchema = t.Object(
  {},
  {
    description:
      '`TelemetryAudioSevereUnderrunEvent` is triggered when a audio devices run out of buffer data for more than 5 seconds.',
  },
)

export const GoogleChromeManagementV1TelemetryDeviceInfoSchema = t.Object(
  {
    deviceId: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. The unique Directory API ID of the device. This value is the same as the Admin Console's Directory API ID in the ChromeOS Devices tab.",
        readOnly: true,
      }),
    ),
    orgUnitId: t.ReadonlyOptional(
      t.String({ description: 'Output only. Organization unit ID of the device.', readOnly: true }),
    ),
  },
  { description: 'Information about a device associated with telemetry data.' },
)

export const GoogleChromeManagementV1TelemetryHttpsLatencyChangeEventSchema = t.Object(
  {
    httpsLatencyRoutineData: t.Optional(GoogleChromeManagementV1HttpsLatencyRoutineDataSchema),
    httpsLatencyState: t.Optional(
      t.UnionEnum(['HTTPS_LATENCY_STATE_UNSPECIFIED', 'RECOVERY', 'PROBLEM'], {
        description: 'Current HTTPS latency state.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Https latency routine is run periodically and `TelemetryHttpsLatencyChangeEvent` is triggered if a latency problem was detected or if the device has recovered from a latency problem..',
  },
)

export const GoogleChromeManagementV1TelemetryUsbPeripheralsEventSchema = t.Object(
  {
    usbPeripheralReport: t.Optional(
      t.Array(GoogleChromeManagementV1UsbPeripheralReportSchema, {
        description: 'List of usb devices that were either added or removed.',
      }),
    ),
  },
  {
    description:
      '`TelemetryUsbPeripheralsEvent` is triggered USB devices are either added or removed.',
  },
)

export const GoogleChromeManagementV1TelemetryUserInfoSchema = t.Object(
  {
    email: t.ReadonlyOptional(
      t.String({ description: "Output only. User's email.", readOnly: true }),
    ),
    orgUnitId: t.ReadonlyOptional(
      t.String({ description: 'Output only. Organization unit ID of the user.', readOnly: true }),
    ),
  },
  { description: 'Information about a user associated with telemetry data.' },
)

export const GoogleChromeManagementV1TelemetryEventSchema = t.Object(
  {
    audioSevereUnderrunEvent: t.ReadonlyOptional(
      GoogleChromeManagementV1TelemetryAudioSevereUnderrunEventSchema,
    ),
    device: t.ReadonlyOptional(GoogleChromeManagementV1TelemetryDeviceInfoSchema),
    eventType: t.Optional(
      t.UnionEnum(
        [
          'EVENT_TYPE_UNSPECIFIED',
          'AUDIO_SEVERE_UNDERRUN',
          'USB_ADDED',
          'USB_REMOVED',
          'NETWORK_HTTPS_LATENCY_CHANGE',
        ],
        { description: 'The event type of the current event.', default: undefined },
      ),
    ),
    httpsLatencyChangeEvent: t.ReadonlyOptional(
      GoogleChromeManagementV1TelemetryHttpsLatencyChangeEventSchema,
    ),
    name: t.ReadonlyOptional(
      t.String({ description: 'Output only. Resource name of the event.', readOnly: true }),
    ),
    reportTime: t.Optional(
      t.String({ description: 'Timestamp that represents when the event was reported.' }),
    ),
    usbPeripheralsEvent: t.ReadonlyOptional(
      GoogleChromeManagementV1TelemetryUsbPeripheralsEventSchema,
    ),
    user: t.ReadonlyOptional(GoogleChromeManagementV1TelemetryUserInfoSchema),
  },
  { description: 'Telemetry data reported by a managed device.' },
)

export const GoogleChromeManagementV1ListTelemetryEventsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(t.String({ description: 'Token to specify next page in the list.' })),
    telemetryEvents: t.Optional(
      t.Array(GoogleChromeManagementV1TelemetryEventSchema, {
        description: 'Telemetry events returned in the response.',
      }),
    ),
  },
  { description: 'Response message for listing telemetry events for a customer.' },
)

export const GoogleChromeManagementV1TelemetryUserDeviceSchema = t.Object(
  {
    audioStatusReport: t.ReadonlyOptional(
      t.Array(GoogleChromeManagementV1AudioStatusReportSchema, {
        description:
          'Output only. Audio reports collected periodically sorted in a decreasing order of report_time.',
        readOnly: true,
      }),
    ),
    deviceId: t.Optional(
      t.String({
        description:
          "The unique Directory API ID of the device. This value is the same as the Admin Console's Directory API ID in the ChromeOS Devices tab.",
      }),
    ),
    peripheralsReport: t.ReadonlyOptional(
      t.Array(GoogleChromeManagementV1PeripheralsReportSchema, {
        description:
          'Output only. Peripherals reports collected periodically sorted in a decreasing order of report_time.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Telemetry data collected for a managed user and device.' },
)

export const GoogleChromeManagementV1TelemetryUserSchema = t.Object(
  {
    customer: t.Optional(
      t.String({ description: 'G Suite Customer whose enterprise enrolled the device.' }),
    ),
    name: t.Optional(t.String({ description: 'Resource name of the user.' })),
    orgUnitId: t.Optional(t.String({ description: 'Organization unit of the user.' })),
    userDevice: t.Optional(
      t.Array(GoogleChromeManagementV1TelemetryUserDeviceSchema, {
        description: 'Telemetry data collected from a managed user and device.',
      }),
    ),
    userEmail: t.Optional(t.String({ description: 'Email address of the user.' })),
    userId: t.Optional(t.String({ description: 'Directory ID of the user.' })),
  },
  { description: 'Telemetry data collected from a managed user.' },
)

export const GoogleChromeManagementV1ListTelemetryUsersResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(t.String({ description: 'Token to specify next page in the list.' })),
    telemetryUsers: t.Optional(
      t.Array(GoogleChromeManagementV1TelemetryUserSchema, {
        description: 'Telemetry users returned in the response.',
      }),
    ),
  },
  { description: 'Response message for listing telemetry users for a customer.' },
)

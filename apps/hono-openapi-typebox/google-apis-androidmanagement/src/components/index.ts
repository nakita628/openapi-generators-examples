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

export const AdbShellCommandEventSchema = Type.Object(
  {
    shellCmd: Type.Optional(
      Type.String({
        description:
          'Shell command that was issued over ADB via "adb shell command". Redacted to empty string on organization-owned managed profile devices.',
      }),
    ),
  },
  {
    ref: 'AdbShellCommandEvent',
    description: 'A shell command was issued over ADB via “adb shell command”.',
  },
)

export type AdbShellCommandEvent = Static<typeof AdbShellCommandEventSchema>

export const AdbShellInteractiveEventSchema = Type.Object(
  {},
  {
    ref: 'AdbShellInteractiveEvent',
    description: 'An ADB interactive shell was opened via “adb shell”. Intentionally empty.',
  },
)

export type AdbShellInteractiveEvent = Static<typeof AdbShellInteractiveEventSchema>

export const AdvancedSecurityOverridesSchema = Type.Object(
  {
    commonCriteriaMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('COMMON_CRITERIA_MODE_UNSPECIFIED'),
          Type.Literal('COMMON_CRITERIA_MODE_DISABLED'),
          Type.Literal('COMMON_CRITERIA_MODE_ENABLED'),
        ],
        {
          description:
            'Controls Common Criteria Mode—security standards defined in the Common Criteria for Information Technology Security Evaluation (https://www.commoncriteriaportal.org/) (CC). Enabling Common Criteria Mode increases certain security components on a device, including AES-GCM encryption of Bluetooth Long Term Keys, and Wi-Fi configuration stores.Warning: Common Criteria Mode enforces a strict security model typically only required for IT products used in national security systems and other highly sensitive organizations. Standard device use may be affected. Only enabled if required.',
        },
      ),
    ),
    developerSettings: Type.Optional(
      Type.Union(
        [
          Type.Literal('DEVELOPER_SETTINGS_UNSPECIFIED'),
          Type.Literal('DEVELOPER_SETTINGS_DISABLED'),
          Type.Literal('DEVELOPER_SETTINGS_ALLOWED'),
        ],
        {
          description:
            'Controls access to developer settings: developer options and safe boot. Replaces safeBootDisabled (deprecated) and debuggingFeaturesAllowed (deprecated).',
        },
      ),
    ),
    googlePlayProtectVerifyApps: Type.Optional(
      Type.Union(
        [
          Type.Literal('GOOGLE_PLAY_PROTECT_VERIFY_APPS_UNSPECIFIED'),
          Type.Literal('VERIFY_APPS_ENFORCED'),
          Type.Literal('VERIFY_APPS_USER_CHOICE'),
        ],
        {
          description:
            'Whether Google Play Protect verification (https://support.google.com/accounts/answer/2812853) is enforced. Replaces ensureVerifyAppsEnabled (deprecated).',
        },
      ),
    ),
    personalAppsThatCanReadWorkNotifications: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Personal apps that can read work profile notifications using a NotificationListenerService (https://developer.android.com/reference/android/service/notification/NotificationListenerService). By default, no personal apps (aside from system apps) can read work notifications. Each value in the list must be a package name.',
      }),
    ),
    untrustedAppsPolicy: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNTRUSTED_APPS_POLICY_UNSPECIFIED'),
          Type.Literal('DISALLOW_INSTALL'),
          Type.Literal('ALLOW_INSTALL_IN_PERSONAL_PROFILE_ONLY'),
          Type.Literal('ALLOW_INSTALL_DEVICE_WIDE'),
        ],
        {
          description:
            'The policy for untrusted apps (apps from unknown sources) enforced on the device. Replaces install_unknown_sources_allowed (deprecated).',
        },
      ),
    ),
  },
  {
    ref: 'AdvancedSecurityOverrides',
    description:
      "Security policies set to secure values by default. To maintain the security posture of a device, we don't recommend overriding any of the default values.",
  },
)

export type AdvancedSecurityOverrides = Static<typeof AdvancedSecurityOverridesSchema>

export const AlwaysOnVpnPackageSchema = Type.Object(
  {
    lockdownEnabled: Type.Optional(
      Type.Boolean({ description: 'Disallows networking when the VPN is not connected.' }),
    ),
    packageName: Type.Optional(Type.String({ description: 'The package name of the VPN app.' })),
  },
  { ref: 'AlwaysOnVpnPackage', description: 'Configuration for an always-on VPN connection.' },
)

export type AlwaysOnVpnPackage = Static<typeof AlwaysOnVpnPackageSchema>

export const ApiLevelConditionSchema = Type.Object(
  {
    minApiLevel: Type.Optional(
      Type.Integer({
        description:
          "The minimum desired Android Framework API level. If the device doesn't meet the minimum requirement, this condition is satisfied. Must be greater than zero.",
      }),
    ),
  },
  {
    ref: 'ApiLevelCondition',
    description:
      "A compliance rule condition which is satisfied if the Android Framework API level on the device doesn't meet a minimum requirement. There can only be one rule with this type of condition per policy.",
  },
)

export type ApiLevelCondition = Static<typeof ApiLevelConditionSchema>

export const AppProcessInfoSchema = Type.Object(
  {
    apkSha256Hash: Type.Optional(
      Type.String({ description: 'SHA-256 hash of the base APK, in hexadecimal format.' }),
    ),
    packageNames: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Package names of all packages that are associated with the particular user ID. In most cases, this will be a single package name, the package that has been assigned that user ID. If multiple application share a UID then all packages sharing UID will be included.',
      }),
    ),
    pid: Type.Optional(Type.Integer({ description: 'Process ID.' })),
    processName: Type.Optional(Type.String({ description: 'Process name.' })),
    seinfo: Type.Optional(Type.String({ description: 'SELinux policy info.' })),
    startTime: Type.Optional(Type.String({ description: 'Process start time.' })),
    uid: Type.Optional(Type.Integer({ description: 'UID of the package.' })),
  },
  {
    ref: 'AppProcessInfo',
    description:
      'Information about a process. It contains process name, start time, app Uid, app Pid, seinfo tag, hash of the base APK.',
  },
)

export type AppProcessInfo = Static<typeof AppProcessInfoSchema>

export const AppProcessStartEventSchema = Type.Object(
  { processInfo: Type.Optional(AppProcessInfoSchema) },
  {
    ref: 'AppProcessStartEvent',
    description:
      'An app process was started. This is available device-wide on fully managed devices and within the work profile on organization-owned devices with a work profile.',
  },
)

export type AppProcessStartEvent = Static<typeof AppProcessStartEventSchema>

export const AppTrackInfoSchema = Type.Object(
  {
    trackAlias: Type.Optional(
      Type.String({
        description:
          'The track name associated with the trackId, set in the Play Console. The name is modifiable from Play Console.',
      }),
    ),
    trackId: Type.Optional(
      Type.String({
        description:
          'The unmodifiable unique track identifier, taken from the releaseTrackId in the URL of the Play Console page that displays the app’s track information.',
      }),
    ),
  },
  { ref: 'AppTrackInfo', description: 'Id to name association of a app track.' },
)

export type AppTrackInfo = Static<typeof AppTrackInfoSchema>

export const AppVersionSchema = Type.Object(
  {
    production: Type.Optional(
      Type.Boolean({
        description: 'If the value is True, it indicates that this version is a production track.',
      }),
    ),
    trackIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Track identifiers that the app version is published in. This does not include the production track (see production instead).',
      }),
    ),
    versionCode: Type.Optional(
      Type.Integer({ description: 'Unique increasing identifier for the app version.' }),
    ),
    versionString: Type.Optional(
      Type.String({
        description:
          'The string used in the Play store by the app developer to identify the version. The string is not necessarily unique or localized (for example, the string could be "1.4").',
      }),
    ),
  },
  { ref: 'AppVersion', description: 'This represents a single version of the app.' },
)

export type AppVersion = Static<typeof AppVersionSchema>

export const ManagedPropertyEntrySchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'The human-readable name of the value. Localized.' }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'The machine-readable value of the entry, which should be used in the configuration. Not localized.',
      }),
    ),
  },
  { ref: 'ManagedPropertyEntry', description: 'An entry of a managed property.' },
)

export type ManagedPropertyEntry = Static<typeof ManagedPropertyEntrySchema>

export const ManagedPropertySchema = Type.Cyclic(
  {
    ManagedPropertySchema: Type.Object(
      {
        defaultValue: Type.Optional(
          Type.Any({
            description:
              "The default value of the property. BUNDLE_ARRAY properties don't have a default value.",
          }),
        ),
        description: Type.Optional(
          Type.String({
            description:
              'A longer description of the property, providing more detail of what it affects. Localized.',
          }),
        ),
        entries: Type.Optional(
          Type.Array(ManagedPropertyEntrySchema, {
            description: 'For CHOICE or MULTISELECT properties, the list of possible entries.',
          }),
        ),
        key: Type.Optional(
          Type.String({
            description:
              'The unique key that the app uses to identify the property, e.g. "com.google.android.gm.fieldname".',
          }),
        ),
        nestedProperties: Type.Optional(
          Type.Array(Type.Ref('ManagedPropertySchema'), {
            description:
              'For BUNDLE_ARRAY properties, the list of nested properties. A BUNDLE_ARRAY property is at most two levels deep.',
          }),
        ),
        title: Type.Optional(Type.String({ description: 'The name of the property. Localized.' })),
        type: Type.Optional(
          Type.Union(
            [
              Type.Literal('MANAGED_PROPERTY_TYPE_UNSPECIFIED'),
              Type.Literal('BOOL'),
              Type.Literal('STRING'),
              Type.Literal('INTEGER'),
              Type.Literal('CHOICE'),
              Type.Literal('MULTISELECT'),
              Type.Literal('HIDDEN'),
              Type.Literal('BUNDLE'),
              Type.Literal('BUNDLE_ARRAY'),
            ],
            { description: 'The type of the property.' },
          ),
        ),
      },
      { description: 'Managed property.' },
    ),
  },
  'ManagedPropertySchema',
  { ref: 'ManagedProperty' },
)

export type ManagedProperty = Static<typeof ManagedPropertySchema>

export const ApplicationPermissionSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'A longer description of the permission, providing more detail on what it affects. Localized.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the permission. Localized.' })),
    permissionId: Type.Optional(
      Type.String({
        description: 'An opaque string uniquely identifying the permission. Not localized.',
      }),
    ),
  },
  { ref: 'ApplicationPermission', description: 'A permission required by the app.' },
)

export type ApplicationPermission = Static<typeof ApplicationPermissionSchema>

export const ApplicationSchema = Type.Object(
  {
    appPricing: Type.Optional(
      Type.Union(
        [
          Type.Literal('APP_PRICING_UNSPECIFIED'),
          Type.Literal('FREE'),
          Type.Literal('FREE_WITH_IN_APP_PURCHASE'),
          Type.Literal('PAID'),
        ],
        {
          description:
            'Whether this app is free, free with in-app purchases, or paid. If the pricing is unspecified, this means the app is not generally available anymore (even though it might still be available to people who own it).',
        },
      ),
    ),
    appTracks: Type.Optional(
      Type.Array(AppTrackInfoSchema, {
        description: 'Application tracks visible to the enterprise.',
      }),
    ),
    appVersions: Type.Optional(
      Type.Array(AppVersionSchema, { description: 'Versions currently available for this app.' }),
    ),
    author: Type.Optional(
      Type.String({
        description: 'The name of the author of the apps (for example, the app developer).',
      }),
    ),
    availableCountries: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The countries which this app is available in as per ISO 3166-1 alpha-2.',
      }),
    ),
    category: Type.Optional(
      Type.String({ description: 'The app category (e.g. RACING, SOCIAL, etc.)' }),
    ),
    contentRating: Type.Optional(
      Type.Union(
        [
          Type.Literal('CONTENT_RATING_UNSPECIFIED'),
          Type.Literal('THREE_YEARS'),
          Type.Literal('SEVEN_YEARS'),
          Type.Literal('TWELVE_YEARS'),
          Type.Literal('SIXTEEN_YEARS'),
          Type.Literal('EIGHTEEN_YEARS'),
        ],
        { description: 'The content rating for this app.' },
      ),
    ),
    description: Type.Optional(
      Type.String({ description: 'The localized promotional description, if available.' }),
    ),
    distributionChannel: Type.Optional(
      Type.Union(
        [
          Type.Literal('DISTRIBUTION_CHANNEL_UNSPECIFIED'),
          Type.Literal('PUBLIC_GOOGLE_HOSTED'),
          Type.Literal('PRIVATE_GOOGLE_HOSTED'),
          Type.Literal('PRIVATE_SELF_HOSTED'),
        ],
        { description: 'How and to whom the package is made available.' },
      ),
    ),
    features: Type.Optional(
      Type.Array(Type.Union([Type.Literal('APP_FEATURE_UNSPECIFIED'), Type.Literal('VPN_APP')]), {
        description: 'Noteworthy features (if any) of this app.',
      }),
    ),
    fullDescription: Type.Optional(
      Type.String({ description: 'Full app description, if available.' }),
    ),
    iconUrl: Type.Optional(
      Type.String({
        description:
          'A link to an image that can be used as an icon for the app. This image is suitable for use up to a pixel size of 512 x 512.',
      }),
    ),
    managedProperties: Type.Optional(
      Type.Array(ManagedPropertySchema, {
        description: 'The set of managed properties available to be pre-configured for the app.',
      }),
    ),
    minAndroidSdkVersion: Type.Optional(
      Type.Integer({ description: 'The minimum Android SDK necessary to run the app.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the app in the form enterprises/{enterprise}/applications/{package_name}.',
      }),
    ),
    permissions: Type.Optional(
      Type.Array(ApplicationPermissionSchema, {
        description: 'The permissions required by the app.',
      }),
    ),
    playStoreUrl: Type.Optional(
      Type.String({
        description: 'A link to the (consumer) Google Play details page for the app.',
      }),
    ),
    recentChanges: Type.Optional(
      Type.String({
        description: 'A localised description of the recent changes made to the app.',
      }),
    ),
    screenshotUrls: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of screenshot links representing the app.',
      }),
    ),
    smallIconUrl: Type.Optional(
      Type.String({
        description:
          'A link to a smaller image that can be used as an icon for the app. This image is suitable for use up to a pixel size of 128 x 128.',
      }),
    ),
    title: Type.Optional(Type.String({ description: 'The title of the app. Localized.' })),
    updateTime: Type.Optional(
      Type.String({
        description:
          'Output only. The approximate time (within 7 days) the app was last published.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'Application', description: 'Information about an app.' },
)

export type Application = Static<typeof ApplicationSchema>

export const ApplicationEventSchema = Type.Object(
  {
    createTime: Type.Optional(Type.String({ description: 'The creation time of the event.' })),
    eventType: Type.Optional(
      Type.Union(
        [
          Type.Literal('APPLICATION_EVENT_TYPE_UNSPECIFIED'),
          Type.Literal('INSTALLED'),
          Type.Literal('CHANGED'),
          Type.Literal('DATA_CLEARED'),
          Type.Literal('REMOVED'),
          Type.Literal('REPLACED'),
          Type.Literal('RESTARTED'),
          Type.Literal('PINNED'),
          Type.Literal('UNPINNED'),
        ],
        { description: 'App event type.' },
      ),
    ),
  },
  { ref: 'ApplicationEvent', description: 'An app-related event.' },
)

export type ApplicationEvent = Static<typeof ApplicationEventSchema>

export const ExtensionConfigSchema = Type.Object(
  {
    notificationReceiver: Type.Optional(
      Type.String({
        description:
          'Fully qualified class name of the receiver service class for Android Device Policy to notify the extension app of any local command status updates.',
      }),
    ),
    signingKeyFingerprintsSha256: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Hex-encoded SHA-256 hash of the signing certificate of the extension app. Only hexadecimal string representations of 64 characters are valid.If not specified, the signature for the corresponding package name is obtained from the Play Store instead.If this list is empty, the signature of the extension app on the device must match the signature obtained from the Play Store for the app to be able to communicate with Android Device Policy.If this list is not empty, the signature of the extension app on the device must match one of the entries in this list for the app to be able to communicate with Android Device Policy.In production use cases, it is recommended to leave this empty.',
      }),
    ),
  },
  {
    ref: 'ExtensionConfig',
    description:
      'Configuration to enable an app as an extension app, with the capability of interacting with Android Device Policy offline. For Android versions 13 and above, extension apps are exempt from battery restrictions so will not be placed into the restricted App Standby Bucket (https://developer.android.com/topic/performance/appstandby#restricted-bucket). Extensions apps are also protected against users clearing their data or force-closing the application, although admins can continue to use the clear app data command (https://developer.android.com/management/reference/rest/v1/enterprises.devices/issueCommand#CommandType) on extension apps if needed for Android 13 and above.',
  },
)

export type ExtensionConfig = Static<typeof ExtensionConfigSchema>

export const ManagedConfigurationTemplateSchema = Type.Object(
  {
    configurationVariables: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional, a map containing configuration variables defined for the configuration.',
      }),
    ),
    templateId: Type.Optional(
      Type.String({ description: 'The ID of the managed configurations template.' }),
    ),
  },
  {
    ref: 'ManagedConfigurationTemplate',
    description:
      'The managed configurations template for the app, saved from the managed configurations iframe.',
  },
)

export type ManagedConfigurationTemplate = Static<typeof ManagedConfigurationTemplateSchema>

export const PermissionGrantSchema = Type.Object(
  {
    permission: Type.Optional(
      Type.String({
        description:
          'The Android permission or group, e.g. android.permission.READ_CALENDAR or android.permission_group.CALENDAR.',
      }),
    ),
    policy: Type.Optional(
      Type.Union(
        [
          Type.Literal('PERMISSION_POLICY_UNSPECIFIED'),
          Type.Literal('PROMPT'),
          Type.Literal('GRANT'),
          Type.Literal('DENY'),
        ],
        { description: 'The policy for granting the permission.' },
      ),
    ),
  },
  {
    ref: 'PermissionGrant',
    description: 'Configuration for an Android permission and its grant state.',
  },
)

export type PermissionGrant = Static<typeof PermissionGrantSchema>

export const ApplicationPolicySchema = Type.Object(
  {
    accessibleTrackIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of the app’s track IDs that a device belonging to the enterprise can access. If the list contains multiple track IDs, devices receive the latest version among all accessible tracks. If the list contains no track IDs, devices only have access to the app’s production track. More details about each track are available in AppTrackInfo.',
      }),
    ),
    alwaysOnVpnLockdownExemption: Type.Optional(
      Type.Union(
        [
          Type.Literal('ALWAYS_ON_VPN_LOCKDOWN_EXEMPTION_UNSPECIFIED'),
          Type.Literal('VPN_LOCKDOWN_ENFORCED'),
          Type.Literal('VPN_LOCKDOWN_EXEMPTION'),
        ],
        {
          description:
            'Specifies whether the app is allowed networking when the VPN is not connected and alwaysOnVpnPackage.lockdownEnabled is enabled. If set to VPN_LOCKDOWN_ENFORCED, the app is not allowed networking, and if set to VPN_LOCKDOWN_EXEMPTION, the app is allowed networking. Only supported on devices running Android 10 and above. If this is not supported by the device, the device will contain a NonComplianceDetail with non_compliance_reason set to API_LEVEL and a fieldPath. If this is not applicable to the app, the device will contain a NonComplianceDetail with non_compliance_reason set to UNSUPPORTED and a fieldPath. The fieldPath is set to applications[i].alwaysOnVpnLockdownExemption, where i is the index of the package in the applications policy.',
        },
      ),
    ),
    autoUpdateMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('AUTO_UPDATE_MODE_UNSPECIFIED'),
          Type.Literal('AUTO_UPDATE_DEFAULT'),
          Type.Literal('AUTO_UPDATE_POSTPONED'),
          Type.Literal('AUTO_UPDATE_HIGH_PRIORITY'),
        ],
        { description: 'Controls the auto-update mode for the app.' },
      ),
    ),
    connectedWorkAndPersonalApp: Type.Optional(
      Type.Union(
        [
          Type.Literal('CONNECTED_WORK_AND_PERSONAL_APP_UNSPECIFIED'),
          Type.Literal('CONNECTED_WORK_AND_PERSONAL_APP_DISALLOWED'),
          Type.Literal('CONNECTED_WORK_AND_PERSONAL_APP_ALLOWED'),
        ],
        {
          description:
            'Controls whether the app can communicate with itself across a device’s work and personal profiles, subject to user consent.',
        },
      ),
    ),
    defaultPermissionPolicy: Type.Optional(
      Type.Union(
        [
          Type.Literal('PERMISSION_POLICY_UNSPECIFIED'),
          Type.Literal('PROMPT'),
          Type.Literal('GRANT'),
          Type.Literal('DENY'),
        ],
        {
          description:
            'The default policy for all permissions requested by the app. If specified, this overrides the policy-level default_permission_policy which applies to all apps. It does not override the permission_grants which applies to all apps.',
        },
      ),
    ),
    delegatedScopes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('DELEGATED_SCOPE_UNSPECIFIED'),
          Type.Literal('CERT_INSTALL'),
          Type.Literal('MANAGED_CONFIGURATIONS'),
          Type.Literal('BLOCK_UNINSTALL'),
          Type.Literal('PERMISSION_GRANT'),
          Type.Literal('PACKAGE_ACCESS'),
          Type.Literal('ENABLE_SYSTEM_APP'),
          Type.Literal('NETWORK_ACTIVITY_LOGS'),
          Type.Literal('SECURITY_LOGS'),
        ]),
        { description: 'The scopes delegated to the app from Android Device Policy.' },
      ),
    ),
    disabled: Type.Optional(
      Type.Boolean({
        description: 'Whether the app is disabled. When disabled, the app data is still preserved.',
      }),
    ),
    extensionConfig: Type.Optional(ExtensionConfigSchema),
    installType: Type.Optional(
      Type.Union(
        [
          Type.Literal('INSTALL_TYPE_UNSPECIFIED'),
          Type.Literal('PREINSTALLED'),
          Type.Literal('FORCE_INSTALLED'),
          Type.Literal('BLOCKED'),
          Type.Literal('AVAILABLE'),
          Type.Literal('REQUIRED_FOR_SETUP'),
          Type.Literal('KIOSK'),
        ],
        { description: 'The type of installation to perform.' },
      ),
    ),
    lockTaskAllowed: Type.Optional(
      Type.Boolean({
        description:
          'Whether the app is allowed to lock itself in full-screen mode. DEPRECATED. Use InstallType KIOSK or kioskCustomLauncherEnabled to configure a dedicated device.',
      }),
    ),
    managedConfiguration: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'Managed configuration applied to the app. The format for the configuration is dictated by the ManagedProperty values supported by the app. Each field name in the managed configuration must match the key field of the ManagedProperty. The field value must be compatible with the type of the ManagedProperty: *type* *JSON value* BOOL true or false STRING string INTEGER number CHOICE string MULTISELECT array of strings HIDDEN string BUNDLE_ARRAY array of objects ',
      }),
    ),
    managedConfigurationTemplate: Type.Optional(ManagedConfigurationTemplateSchema),
    minimumVersionCode: Type.Optional(
      Type.Integer({
        description:
          'The minimum version of the app that runs on the device. If set, the device attempts to update the app to at least this version code. If the app is not up-to-date, the device will contain a NonComplianceDetail with non_compliance_reason set to APP_NOT_UPDATED. The app must already be published to Google Play with a version code greater than or equal to this value. At most 20 apps may specify a minimum version code per policy.',
      }),
    ),
    packageName: Type.Optional(
      Type.String({
        description:
          'The package name of the app. For example, com.google.android.youtube for the YouTube app.',
      }),
    ),
    permissionGrants: Type.Optional(
      Type.Array(PermissionGrantSchema, {
        description:
          'Explicit permission grants or denials for the app. These values override the default_permission_policy and permission_grants which apply to all apps.',
      }),
    ),
    workProfileWidgets: Type.Optional(
      Type.Union(
        [
          Type.Literal('WORK_PROFILE_WIDGETS_UNSPECIFIED'),
          Type.Literal('WORK_PROFILE_WIDGETS_ALLOWED'),
          Type.Literal('WORK_PROFILE_WIDGETS_DISALLOWED'),
        ],
        {
          description:
            'Specifies whether the app installed in the work profile is allowed to add widgets to the home screen.',
        },
      ),
    ),
  },
  { ref: 'ApplicationPolicy', description: 'Policy for an individual app.' },
)

export type ApplicationPolicy = Static<typeof ApplicationPolicySchema>

export const KeyedAppStateSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({ description: 'The creation time of the app state on the device.' }),
    ),
    data: Type.Optional(
      Type.String({
        description:
          'Optionally, a machine-readable value to be read by the EMM. For example, setting values that the admin can choose to query against in the EMM console (e.g. “notify me if the battery_warning data < 10”).',
      }),
    ),
    key: Type.Optional(
      Type.String({
        description:
          'The key for the app state. Acts as a point of reference for what the app is providing state for. For example, when providing managed configuration feedback, this key could be the managed configuration key.',
      }),
    ),
    lastUpdateTime: Type.Optional(
      Type.String({ description: 'The time the app state was most recently updated.' }),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'Optionally, a free-form message string to explain the app state. If the state was triggered by a particular value (e.g. a managed configuration value), it should be included in the message.',
      }),
    ),
    severity: Type.Optional(
      Type.Union(
        [Type.Literal('SEVERITY_UNSPECIFIED'), Type.Literal('INFO'), Type.Literal('ERROR')],
        { description: 'The severity of the app state.' },
      ),
    ),
  },
  { ref: 'KeyedAppState', description: 'Keyed app state reported by the app.' },
)

export type KeyedAppState = Static<typeof KeyedAppStateSchema>

export const ApplicationReportSchema = Type.Object(
  {
    applicationSource: Type.Optional(
      Type.Union(
        [
          Type.Literal('APPLICATION_SOURCE_UNSPECIFIED'),
          Type.Literal('SYSTEM_APP_FACTORY_VERSION'),
          Type.Literal('SYSTEM_APP_UPDATED_VERSION'),
          Type.Literal('INSTALLED_FROM_PLAY_STORE'),
        ],
        { description: 'The source of the package.' },
      ),
    ),
    displayName: Type.Optional(Type.String({ description: 'The display name of the app.' })),
    events: Type.Optional(
      Type.Array(ApplicationEventSchema, {
        description: 'The list of app events which have occurred in the last 30 hours.',
      }),
    ),
    installerPackageName: Type.Optional(
      Type.String({ description: 'The package name of the app that installed this app.' }),
    ),
    keyedAppStates: Type.Optional(
      Type.Array(KeyedAppStateSchema, {
        description: 'List of keyed app states reported by the app.',
      }),
    ),
    packageName: Type.Optional(Type.String({ description: 'Package name of the app.' })),
    packageSha256Hash: Type.Optional(
      Type.String({
        description:
          "The SHA-256 hash of the app's APK file, which can be used to verify the app hasn't been modified. Each byte of the hash value is represented as a two-digit hexadecimal number.",
      }),
    ),
    signingKeyCertFingerprints: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The SHA-1 hash of each android.content.pm.Signature (https://developer.android.com/reference/android/content/pm/Signature.html) associated with the app package. Each byte of each hash value is represented as a two-digit hexadecimal number.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('APPLICATION_STATE_UNSPECIFIED'),
          Type.Literal('REMOVED'),
          Type.Literal('INSTALLED'),
        ],
        { description: 'Application state.' },
      ),
    ),
    versionCode: Type.Optional(
      Type.Integer({
        description:
          'The app version code, which can be used to determine whether one version is more recent than another.',
      }),
    ),
    versionName: Type.Optional(
      Type.String({ description: 'The app version as displayed to the user.' }),
    ),
  },
  { ref: 'ApplicationReport', description: 'Information reported about an installed app.' },
)

export type ApplicationReport = Static<typeof ApplicationReportSchema>

export const ApplicationReportingSettingsSchema = Type.Object(
  {
    includeRemovedApps: Type.Optional(
      Type.Boolean({ description: 'Whether removed apps are included in application reports.' }),
    ),
  },
  {
    ref: 'ApplicationReportingSettings',
    description: 'Settings controlling the behavior of application reports.',
  },
)

export type ApplicationReportingSettings = Static<typeof ApplicationReportingSettingsSchema>

export const CertAuthorityInstalledEventSchema = Type.Object(
  {
    certificate: Type.Optional(Type.String({ description: 'Subject of the certificate.' })),
    success: Type.Optional(
      Type.Boolean({ description: 'Whether the installation event succeeded.' }),
    ),
    userId: Type.Optional(
      Type.Integer({
        description:
          'The user in which the certificate install event happened. Only available for devices running Android 11 and above.',
      }),
    ),
  },
  {
    ref: 'CertAuthorityInstalledEvent',
    description:
      "A new root certificate was installed into the system's trusted credential storage. This is available device-wide on fully managed devices and within the work profile on organization-owned devices with a work profile.",
  },
)

export type CertAuthorityInstalledEvent = Static<typeof CertAuthorityInstalledEventSchema>

export const CertAuthorityRemovedEventSchema = Type.Object(
  {
    certificate: Type.Optional(Type.String({ description: 'Subject of the certificate.' })),
    success: Type.Optional(Type.Boolean({ description: 'Whether the removal succeeded.' })),
    userId: Type.Optional(
      Type.Integer({
        description:
          'The user in which the certificate removal event occurred. Only available for devices running Android 11 and above.',
      }),
    ),
  },
  {
    ref: 'CertAuthorityRemovedEvent',
    description:
      "A root certificate was removed from the system's trusted credential storage. This is available device-wide on fully managed devices and within the work profile on organization-owned devices with a work profile.",
  },
)

export type CertAuthorityRemovedEvent = Static<typeof CertAuthorityRemovedEventSchema>

export const CertValidationFailureEventSchema = Type.Object(
  {
    failureReason: Type.Optional(
      Type.String({ description: 'The reason why certification validation failed.' }),
    ),
  },
  {
    ref: 'CertValidationFailureEvent',
    description:
      'An X.509v3 certificate failed to validate, currently this validation is performed on the Wi-FI access point and failure may be due to a mismatch upon server certificate validation. However it may in the future include other validation events of an X.509v3 certificate.',
  },
)

export type CertValidationFailureEvent = Static<typeof CertValidationFailureEventSchema>

export const ConnectEventSchema = Type.Object(
  {
    destinationIpAddress: Type.Optional(
      Type.String({ description: 'The destination IP address of the connect call.' }),
    ),
    destinationPort: Type.Optional(
      Type.Integer({ description: 'The destination port of the connect call.' }),
    ),
    packageName: Type.Optional(
      Type.String({ description: 'The package name of the UID that performed the connect call.' }),
    ),
  },
  {
    ref: 'ConnectEvent',
    description: 'A TCP connect event was initiated through the standard network stack.',
  },
)

export type ConnectEvent = Static<typeof ConnectEventSchema>

export const CryptoSelfTestCompletedEventSchema = Type.Object(
  { success: Type.Optional(Type.Boolean({ description: 'Whether the test succeeded.' })) },
  {
    ref: 'CryptoSelfTestCompletedEvent',
    description:
      'Validates whether Android’s built-in cryptographic library (BoringSSL) is valid. Should always succeed on device boot, if it fails, the device should be considered untrusted.',
  },
)

export type CryptoSelfTestCompletedEvent = Static<typeof CryptoSelfTestCompletedEventSchema>

export const DnsEventSchema = Type.Object(
  {
    hostname: Type.Optional(Type.String({ description: 'The hostname that was looked up.' })),
    ipAddresses: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The (possibly truncated) list of the IP addresses returned for DNS lookup (max 10 IPv4 or IPv6 addresses).',
      }),
    ),
    packageName: Type.Optional(
      Type.String({ description: 'The package name of the UID that performed the DNS lookup.' }),
    ),
    totalIpAddressesReturned: Type.Optional(
      Type.String({
        description:
          'The number of IP addresses returned from the DNS lookup event. May be higher than the amount of ip_addresses if there were too many addresses to log.',
      }),
    ),
  },
  {
    ref: 'DnsEvent',
    description: 'A DNS lookup event was initiated through the standard network stack.',
  },
)

export type DnsEvent = Static<typeof DnsEventSchema>

export const FilePulledEventSchema = Type.Object(
  { filePath: Type.Optional(Type.String({ description: 'The path of the file being pulled.' })) },
  { ref: 'FilePulledEvent', description: 'A file was downloaded from the device.' },
)

export type FilePulledEvent = Static<typeof FilePulledEventSchema>

export const FilePushedEventSchema = Type.Object(
  { filePath: Type.Optional(Type.String({ description: 'The path of the file being pushed.' })) },
  { ref: 'FilePushedEvent', description: 'A file was uploaded onto the device.' },
)

export type FilePushedEvent = Static<typeof FilePushedEventSchema>

export const KeyDestructionEventSchema = Type.Object(
  {
    applicationUid: Type.Optional(
      Type.Integer({ description: 'UID of the application which owns the key.' }),
    ),
    keyAlias: Type.Optional(Type.String({ description: 'Alias of the key.' })),
    success: Type.Optional(Type.Boolean({ description: 'Whether the operation was successful.' })),
  },
  {
    ref: 'KeyDestructionEvent',
    description:
      'A cryptographic key including user installed, admin installed and system maintained private key is removed from the device either by the user or management. This is available device-wide on fully managed devices and within the work profile on organization-owned devices with a work profile.',
  },
)

export type KeyDestructionEvent = Static<typeof KeyDestructionEventSchema>

export const KeyGeneratedEventSchema = Type.Object(
  {
    applicationUid: Type.Optional(
      Type.Integer({ description: 'UID of the application which generated the key.' }),
    ),
    keyAlias: Type.Optional(Type.String({ description: 'Alias of the key.' })),
    success: Type.Optional(Type.Boolean({ description: 'Whether the operation was successful.' })),
  },
  {
    ref: 'KeyGeneratedEvent',
    description:
      'A cryptographic key including user installed, admin installed and system maintained private key is installed on the device either by the user or management.This is available device-wide on fully managed devices and within the work profile on organization-owned devices with a work profile.',
  },
)

export type KeyGeneratedEvent = Static<typeof KeyGeneratedEventSchema>

export const KeyImportEventSchema = Type.Object(
  {
    applicationUid: Type.Optional(
      Type.Integer({ description: 'UID of the application which imported the key' }),
    ),
    keyAlias: Type.Optional(Type.String({ description: 'Alias of the key.' })),
    success: Type.Optional(Type.Boolean({ description: 'Whether the operation was successful.' })),
  },
  {
    ref: 'KeyImportEvent',
    description:
      'A cryptographic key including user installed, admin installed and system maintained private key is imported on the device either by the user or management. This is available device-wide on fully managed devices and within the work profile on organization-owned devices with a work profile.',
  },
)

export type KeyImportEvent = Static<typeof KeyImportEventSchema>

export const KeyIntegrityViolationEventSchema = Type.Object(
  {
    applicationUid: Type.Optional(
      Type.Integer({ description: 'UID of the application which owns the key' }),
    ),
    keyAlias: Type.Optional(Type.String({ description: 'Alias of the key.' })),
  },
  {
    ref: 'KeyIntegrityViolationEvent',
    description:
      'A cryptographic key including user installed, admin installed and system maintained private key is determined to be corrupted due to storage corruption, hardware failure or some OS issue. This is available device-wide on fully managed devices and within the work profile on organization-owned devices with a work profile.',
  },
)

export type KeyIntegrityViolationEvent = Static<typeof KeyIntegrityViolationEventSchema>

export const KeyguardDismissAuthAttemptEventSchema = Type.Object(
  {
    strongAuthMethodUsed: Type.Optional(
      Type.Boolean({
        description:
          'Whether a strong form of authentication (password, PIN, or pattern) was used to unlock device.',
      }),
    ),
    success: Type.Optional(
      Type.Boolean({ description: 'Whether the unlock attempt was successful.' }),
    ),
  },
  {
    ref: 'KeyguardDismissAuthAttemptEvent',
    description: 'An attempt was made to unlock the device.',
  },
)

export type KeyguardDismissAuthAttemptEvent = Static<typeof KeyguardDismissAuthAttemptEventSchema>

export const KeyguardDismissedEventSchema = Type.Object(
  {},
  {
    ref: 'KeyguardDismissedEvent',
    description: 'The keyguard was dismissed. Intentionally empty.',
  },
)

export type KeyguardDismissedEvent = Static<typeof KeyguardDismissedEventSchema>

export const KeyguardSecuredEventSchema = Type.Object(
  {},
  {
    ref: 'KeyguardSecuredEvent',
    description: 'The device was locked either by user or timeout. Intentionally empty.',
  },
)

export type KeyguardSecuredEvent = Static<typeof KeyguardSecuredEventSchema>

export const LogBufferSizeCriticalEventSchema = Type.Object(
  {},
  {
    ref: 'LogBufferSizeCriticalEvent',
    description:
      'The usageLog buffer on the device has reached 90% of its capacity, therefore older events may be dropped. Intentionally empty.',
  },
)

export type LogBufferSizeCriticalEvent = Static<typeof LogBufferSizeCriticalEventSchema>

export const LoggingStartedEventSchema = Type.Object(
  {},
  {
    ref: 'LoggingStartedEvent',
    description: 'usageLog policy has been enabled. Intentionally empty.',
  },
)

export type LoggingStartedEvent = Static<typeof LoggingStartedEventSchema>

export const LoggingStoppedEventSchema = Type.Object(
  {},
  {
    ref: 'LoggingStoppedEvent',
    description: 'usageLog policy has been disabled. Intentionally empty.',
  },
)

export type LoggingStoppedEvent = Static<typeof LoggingStoppedEventSchema>

export const MediaMountEventSchema = Type.Object(
  {
    mountPoint: Type.Optional(Type.String({ description: 'Mount point.' })),
    volumeLabel: Type.Optional(
      Type.String({
        description:
          'Volume label. Redacted to empty string on organization-owned managed profile devices.',
      }),
    ),
  },
  { ref: 'MediaMountEvent', description: 'Removable media was mounted.' },
)

export type MediaMountEvent = Static<typeof MediaMountEventSchema>

export const MediaUnmountEventSchema = Type.Object(
  {
    mountPoint: Type.Optional(Type.String({ description: 'Mount point.' })),
    volumeLabel: Type.Optional(
      Type.String({
        description:
          'Volume label. Redacted to empty string on organization-owned managed profile devices.',
      }),
    ),
  },
  { ref: 'MediaUnmountEvent', description: 'Removable media was unmounted.' },
)

export type MediaUnmountEvent = Static<typeof MediaUnmountEventSchema>

export const OsShutdownEventSchema = Type.Object(
  {},
  { ref: 'OsShutdownEvent', description: 'Device was shutdown. Intentionally empty.' },
)

export type OsShutdownEvent = Static<typeof OsShutdownEventSchema>

export const OsStartupEventSchema = Type.Object(
  {
    verifiedBootState: Type.Optional(
      Type.Union(
        [
          Type.Literal('VERIFIED_BOOT_STATE_UNSPECIFIED'),
          Type.Literal('GREEN'),
          Type.Literal('YELLOW'),
          Type.Literal('ORANGE'),
        ],
        { description: 'Verified Boot state.' },
      ),
    ),
    verityMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('DM_VERITY_MODE_UNSPECIFIED'),
          Type.Literal('ENFORCING'),
          Type.Literal('IO_ERROR'),
          Type.Literal('DISABLED'),
        ],
        { description: 'dm-verity mode.' },
      ),
    ),
  },
  { ref: 'OsStartupEvent', description: 'Device was started.' },
)

export type OsStartupEvent = Static<typeof OsStartupEventSchema>

export const RemoteLockEventSchema = Type.Object(
  {
    adminPackageName: Type.Optional(
      Type.String({ description: 'Package name of the admin app requesting the change.' }),
    ),
    adminUserId: Type.Optional(
      Type.Integer({
        description: 'User ID of the admin app from the which the change was requested.',
      }),
    ),
    targetUserId: Type.Optional(
      Type.Integer({ description: 'User ID in which the change was requested in.' }),
    ),
  },
  {
    ref: 'RemoteLockEvent',
    description: 'The device or profile has been remotely locked via the LOCK command.',
  },
)

export type RemoteLockEvent = Static<typeof RemoteLockEventSchema>

export const WipeFailureEventSchema = Type.Object(
  {},
  {
    ref: 'WipeFailureEvent',
    description:
      'The work profile or company-owned device failed to wipe when requested. This could be user initiated or admin initiated e.g. delete was received. Intentionally empty.',
  },
)

export type WipeFailureEvent = Static<typeof WipeFailureEventSchema>

export const UsageLogEventSchema = Type.Object(
  {
    adbShellCommandEvent: Type.Optional(AdbShellCommandEventSchema),
    adbShellInteractiveEvent: Type.Optional(AdbShellInteractiveEventSchema),
    appProcessStartEvent: Type.Optional(AppProcessStartEventSchema),
    certAuthorityInstalledEvent: Type.Optional(CertAuthorityInstalledEventSchema),
    certAuthorityRemovedEvent: Type.Optional(CertAuthorityRemovedEventSchema),
    certValidationFailureEvent: Type.Optional(CertValidationFailureEventSchema),
    connectEvent: Type.Optional(ConnectEventSchema),
    cryptoSelfTestCompletedEvent: Type.Optional(CryptoSelfTestCompletedEventSchema),
    dnsEvent: Type.Optional(DnsEventSchema),
    eventId: Type.Optional(Type.String({ description: 'Unique id of the event.' })),
    eventTime: Type.Optional(
      Type.String({ description: 'Device timestamp when the event was logged.' }),
    ),
    eventType: Type.Optional(
      Type.Union(
        [
          Type.Literal('EVENT_TYPE_UNSPECIFIED'),
          Type.Literal('ADB_SHELL_COMMAND'),
          Type.Literal('ADB_SHELL_INTERACTIVE'),
          Type.Literal('APP_PROCESS_START'),
          Type.Literal('KEYGUARD_DISMISSED'),
          Type.Literal('KEYGUARD_DISMISS_AUTH_ATTEMPT'),
          Type.Literal('KEYGUARD_SECURED'),
          Type.Literal('FILE_PULLED'),
          Type.Literal('FILE_PUSHED'),
          Type.Literal('CERT_AUTHORITY_INSTALLED'),
          Type.Literal('CERT_AUTHORITY_REMOVED'),
          Type.Literal('CERT_VALIDATION_FAILURE'),
          Type.Literal('CRYPTO_SELF_TEST_COMPLETED'),
          Type.Literal('KEY_DESTRUCTION'),
          Type.Literal('KEY_GENERATED'),
          Type.Literal('KEY_IMPORT'),
          Type.Literal('KEY_INTEGRITY_VIOLATION'),
          Type.Literal('LOGGING_STARTED'),
          Type.Literal('LOGGING_STOPPED'),
          Type.Literal('LOG_BUFFER_SIZE_CRITICAL'),
          Type.Literal('MEDIA_MOUNT'),
          Type.Literal('MEDIA_UNMOUNT'),
          Type.Literal('OS_SHUTDOWN'),
          Type.Literal('OS_STARTUP'),
          Type.Literal('REMOTE_LOCK'),
          Type.Literal('WIPE_FAILURE'),
          Type.Literal('CONNECT'),
          Type.Literal('DNS'),
        ],
        {
          description:
            'The particular usage log event type that was reported on the device. Use this to determine which event field to access.',
        },
      ),
    ),
    filePulledEvent: Type.Optional(FilePulledEventSchema),
    filePushedEvent: Type.Optional(FilePushedEventSchema),
    keyDestructionEvent: Type.Optional(KeyDestructionEventSchema),
    keyGeneratedEvent: Type.Optional(KeyGeneratedEventSchema),
    keyImportEvent: Type.Optional(KeyImportEventSchema),
    keyIntegrityViolationEvent: Type.Optional(KeyIntegrityViolationEventSchema),
    keyguardDismissAuthAttemptEvent: Type.Optional(KeyguardDismissAuthAttemptEventSchema),
    keyguardDismissedEvent: Type.Optional(KeyguardDismissedEventSchema),
    keyguardSecuredEvent: Type.Optional(KeyguardSecuredEventSchema),
    logBufferSizeCriticalEvent: Type.Optional(LogBufferSizeCriticalEventSchema),
    loggingStartedEvent: Type.Optional(LoggingStartedEventSchema),
    loggingStoppedEvent: Type.Optional(LoggingStoppedEventSchema),
    mediaMountEvent: Type.Optional(MediaMountEventSchema),
    mediaUnmountEvent: Type.Optional(MediaUnmountEventSchema),
    osShutdownEvent: Type.Optional(OsShutdownEventSchema),
    osStartupEvent: Type.Optional(OsStartupEventSchema),
    remoteLockEvent: Type.Optional(RemoteLockEventSchema),
    wipeFailureEvent: Type.Optional(WipeFailureEventSchema),
  },
  { ref: 'UsageLogEvent', description: 'An event logged on the device.' },
)

export type UsageLogEvent = Static<typeof UsageLogEventSchema>

export const BatchUsageLogEventsSchema = Type.Object(
  {
    device: Type.Optional(
      Type.String({
        description:
          'The name of the device in the form ‘enterprises/{enterpriseId}/devices/{deviceId}’',
      }),
    ),
    retrievalTime: Type.Optional(
      Type.String({
        description:
          'The device timestamp when the batch of events were collected from the device.',
      }),
    ),
    usageLogEvents: Type.Optional(
      Type.Array(UsageLogEventSchema, {
        description:
          'The list of UsageLogEvent that were reported by the device, sorted chronologically by the event time.',
      }),
    ),
    user: Type.Optional(
      Type.String({
        description:
          'The resource name of the user that owns this device in the form ‘enterprises/{enterpriseId}/users/{userId}’.',
      }),
    ),
  },
  { ref: 'BatchUsageLogEvents', description: 'Batched event logs of events from the device.' },
)

export type BatchUsageLogEvents = Static<typeof BatchUsageLogEventsSchema>

export const BlockActionSchema = Type.Object(
  {
    blockAfterDays: Type.Optional(
      Type.Integer({
        description:
          'Number of days the policy is non-compliant before the device or work profile is blocked. To block access immediately, set to 0. blockAfterDays must be less than wipeAfterDays.',
      }),
    ),
    blockScope: Type.Optional(
      Type.Union(
        [
          Type.Literal('BLOCK_SCOPE_UNSPECIFIED'),
          Type.Literal('BLOCK_SCOPE_WORK_PROFILE'),
          Type.Literal('BLOCK_SCOPE_DEVICE'),
        ],
        {
          description:
            'Specifies the scope of this BlockAction. Only applicable to devices that are company-owned.',
        },
      ),
    ),
  },
  {
    ref: 'BlockAction',
    description:
      'An action to block access to apps and data on a fully managed device or in a work profile. This action also triggers a device or work profile to displays a user-facing notification with information (where possible) on how to correct the compliance issue. Note: wipeAction must also be specified.',
  },
)

export type BlockAction = Static<typeof BlockActionSchema>

export const ChoosePrivateKeyRuleSchema = Type.Object(
  {
    packageNames: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The package names to which this rule applies. The hash of the signing certificate for each app is verified against the hash provided by Play. If no package names are specified, then the alias is provided to all apps that call KeyChain.choosePrivateKeyAlias (https://developer.android.com/reference/android/security/KeyChain#choosePrivateKeyAlias%28android.app.Activity,%20android.security.KeyChainAliasCallback,%20java.lang.String[],%20java.security.Principal[],%20java.lang.String,%20int,%20java.lang.String%29) or any overloads (but not without calling KeyChain.choosePrivateKeyAlias, even on Android 11 and above). Any app with the same Android UID as a package specified here will have access when they call KeyChain.choosePrivateKeyAlias.',
      }),
    ),
    privateKeyAlias: Type.Optional(
      Type.String({ description: 'The alias of the private key to be used.' }),
    ),
    urlPattern: Type.Optional(
      Type.String({
        description:
          'The URL pattern to match against the URL of the request. If not set or empty, it matches all URLs. This uses the regular expression syntax of java.util.regex.Pattern.',
      }),
    ),
  },
  {
    ref: 'ChoosePrivateKeyRule',
    description:
      "Controls apps' access to private keys. The rule determines which private key, if any, Android Device Policy grants to the specified app. Access is granted either when the app calls KeyChain.choosePrivateKeyAlias (https://developer.android.com/reference/android/security/KeyChain#choosePrivateKeyAlias%28android.app.Activity,%20android.security.KeyChainAliasCallback,%20java.lang.String[],%20java.security.Principal[],%20java.lang.String,%20int,%20java.lang.String%29) (or any overloads) to request a private key alias for a given URL, or for rules that are not URL-specific (that is, if urlPattern is not set, or set to the empty string or .*) on Android 11 and above, directly so that the app can call KeyChain.getPrivateKey (https://developer.android.com/reference/android/security/KeyChain#getPrivateKey%28android.content.Context,%20java.lang.String%29), without first having to call KeyChain.choosePrivateKeyAlias.When an app calls KeyChain.choosePrivateKeyAlias if more than one choosePrivateKeyRules matches, the last matching rule defines which key alias to return.",
  },
)

export type ChoosePrivateKeyRule = Static<typeof ChoosePrivateKeyRuleSchema>

export const ClearAppsDataParamsSchema = Type.Object(
  {
    packageNames: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The package names of the apps whose data will be cleared when the command is executed.',
      }),
    ),
  },
  {
    ref: 'ClearAppsDataParams',
    description:
      'Parameters associated with the CLEAR_APP_DATA command to clear the data of specified apps from the device.',
  },
)

export type ClearAppsDataParams = Static<typeof ClearAppsDataParamsSchema>

export const PerAppResultSchema = Type.Object(
  {
    clearingResult: Type.Optional(
      Type.Union(
        [
          Type.Literal('CLEARING_RESULT_UNSPECIFIED'),
          Type.Literal('SUCCESS'),
          Type.Literal('APP_NOT_FOUND'),
          Type.Literal('APP_PROTECTED'),
          Type.Literal('API_LEVEL'),
        ],
        { description: 'The result of an attempt to clear the data of a single app.' },
      ),
    ),
  },
  {
    ref: 'PerAppResult',
    description: 'The result of an attempt to clear the data of a single app.',
  },
)

export type PerAppResult = Static<typeof PerAppResultSchema>

export const ClearAppsDataStatusSchema = Type.Object(
  {
    results: Type.Optional(
      Type.Record(Type.String(), PerAppResultSchema, {
        description:
          'The per-app results, a mapping from package names to the respective clearing result.',
      }),
    ),
  },
  {
    ref: 'ClearAppsDataStatus',
    description:
      'Status of the CLEAR_APP_DATA command to clear the data of specified apps from the device.',
  },
)

export type ClearAppsDataStatus = Static<typeof ClearAppsDataStatusSchema>

export const CommandSchema = Type.Object(
  {
    clearAppsDataParams: Type.Optional(ClearAppsDataParamsSchema),
    clearAppsDataStatus: Type.Optional(ClearAppsDataStatusSchema),
    createTime: Type.Optional(
      Type.String({
        description:
          'The timestamp at which the command was created. The timestamp is automatically generated by the server.',
      }),
    ),
    duration: Type.Optional(
      Type.String({
        description:
          'The duration for which the command is valid. The command will expire if not executed by the device during this time. The default duration if unspecified is ten minutes. There is no maximum duration.',
      }),
    ),
    errorCode: Type.Optional(
      Type.Union(
        [
          Type.Literal('COMMAND_ERROR_CODE_UNSPECIFIED'),
          Type.Literal('UNKNOWN'),
          Type.Literal('API_LEVEL'),
          Type.Literal('MANAGEMENT_MODE'),
          Type.Literal('INVALID_VALUE'),
          Type.Literal('UNSUPPORTED'),
        ],
        {
          description:
            'If the command failed, an error code explaining the failure. This is not set when the command is cancelled by the caller.',
        },
      ),
    ),
    newPassword: Type.Optional(
      Type.String({
        description: 'For commands of type RESET_PASSWORD, optionally specifies the new password.',
      }),
    ),
    resetPasswordFlags: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('RESET_PASSWORD_FLAG_UNSPECIFIED'),
          Type.Literal('REQUIRE_ENTRY'),
          Type.Literal('DO_NOT_ASK_CREDENTIALS_ON_BOOT'),
          Type.Literal('LOCK_NOW'),
        ]),
        { description: 'For commands of type RESET_PASSWORD, optionally specifies flags.' },
      ),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('COMMAND_TYPE_UNSPECIFIED'),
          Type.Literal('LOCK'),
          Type.Literal('RESET_PASSWORD'),
          Type.Literal('REBOOT'),
          Type.Literal('RELINQUISH_OWNERSHIP'),
          Type.Literal('CLEAR_APP_DATA'),
        ],
        { description: 'The type of the command.' },
      ),
    ),
    userName: Type.Optional(
      Type.String({
        description:
          'The resource name of the user that owns the device in the form enterprises/{enterpriseId}/users/{userId}. This is automatically generated by the server based on the device the command is sent to.',
      }),
    ),
  },
  { ref: 'Command', description: 'A command.' },
)

export type Command = Static<typeof CommandSchema>

export const CommonCriteriaModeInfoSchema = Type.Object(
  {
    commonCriteriaModeStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('COMMON_CRITERIA_MODE_STATUS_UNKNOWN'),
          Type.Literal('COMMON_CRITERIA_MODE_DISABLED'),
          Type.Literal('COMMON_CRITERIA_MODE_ENABLED'),
        ],
        { description: 'Whether Common Criteria Mode is enabled.' },
      ),
    ),
  },
  {
    ref: 'CommonCriteriaModeInfo',
    description:
      "Information about Common Criteria Mode—security standards defined in the Common Criteria for Information Technology Security Evaluation (https://www.commoncriteriaportal.org/) (CC).This information is only available if statusReportingSettings.commonCriteriaModeEnabled is true in the device's policy.",
  },
)

export type CommonCriteriaModeInfo = Static<typeof CommonCriteriaModeInfoSchema>

export const NonComplianceDetailConditionSchema = Type.Object(
  {
    nonComplianceReason: Type.Optional(
      Type.Union(
        [
          Type.Literal('NON_COMPLIANCE_REASON_UNSPECIFIED'),
          Type.Literal('API_LEVEL'),
          Type.Literal('MANAGEMENT_MODE'),
          Type.Literal('USER_ACTION'),
          Type.Literal('INVALID_VALUE'),
          Type.Literal('APP_NOT_INSTALLED'),
          Type.Literal('UNSUPPORTED'),
          Type.Literal('APP_INSTALLED'),
          Type.Literal('PENDING'),
          Type.Literal('APP_INCOMPATIBLE'),
          Type.Literal('APP_NOT_UPDATED'),
        ],
        {
          description:
            'The reason the device is not in compliance with the setting. If not set, then this condition matches any reason.',
        },
      ),
    ),
    packageName: Type.Optional(
      Type.String({
        description:
          "The package name of the app that's out of compliance. If not set, then this condition matches any package name.",
      }),
    ),
    settingName: Type.Optional(
      Type.String({
        description:
          'The name of the policy setting. This is the JSON field name of a top-level Policy field. If not set, then this condition matches any setting name.',
      }),
    ),
  },
  {
    ref: 'NonComplianceDetailCondition',
    description:
      'A compliance rule condition which is satisfied if there exists any matching NonComplianceDetail for the device. A NonComplianceDetail matches a NonComplianceDetailCondition if all the fields which are set within the NonComplianceDetailCondition match the corresponding NonComplianceDetail fields.',
  },
)

export type NonComplianceDetailCondition = Static<typeof NonComplianceDetailConditionSchema>

export const ComplianceRuleSchema = Type.Object(
  {
    apiLevelCondition: Type.Optional(ApiLevelConditionSchema),
    disableApps: Type.Optional(
      Type.Boolean({
        description:
          'If set to true, the rule includes a mitigating action to disable apps so that the device is effectively disabled, but app data is preserved. If the device is running an app in locked task mode, the app will be closed and a UI showing the reason for non-compliance will be displayed.',
      }),
    ),
    nonComplianceDetailCondition: Type.Optional(NonComplianceDetailConditionSchema),
    packageNamesToDisable: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'If set, the rule includes a mitigating action to disable apps specified in the list, but app data is preserved.',
      }),
    ),
  },
  {
    ref: 'ComplianceRule',
    description:
      'A rule declaring which mitigating actions to take when a device is not compliant with its policy. For every rule, there is always an implicit mitigating action to set policy_compliant to false for the Device resource, and display a message on the device indicating that the device is not compliant with its policy. Other mitigating actions may optionally be taken as well, depending on the field values in the rule.',
  },
)

export type ComplianceRule = Static<typeof ComplianceRuleSchema>

export const ContactInfoSchema = Type.Object(
  {
    contactEmail: Type.Optional(
      Type.String({
        description:
          'Email address for a point of contact, which will be used to send important announcements related to managed Google Play.',
      }),
    ),
    dataProtectionOfficerEmail: Type.Optional(
      Type.String({
        description:
          'The email of the data protection officer. The email is validated but not verified.',
      }),
    ),
    dataProtectionOfficerName: Type.Optional(
      Type.String({ description: 'The name of the data protection officer.' }),
    ),
    dataProtectionOfficerPhone: Type.Optional(
      Type.String({
        description:
          'The phone number of the data protection officer The phone number is validated but not verified.',
      }),
    ),
    euRepresentativeEmail: Type.Optional(
      Type.String({
        description: 'The email of the EU representative. The email is validated but not verified.',
      }),
    ),
    euRepresentativeName: Type.Optional(
      Type.String({ description: 'The name of the EU representative.' }),
    ),
    euRepresentativePhone: Type.Optional(
      Type.String({
        description:
          'The phone number of the EU representative. The phone number is validated but not verified.',
      }),
    ),
  },
  { ref: 'ContactInfo', description: 'Contact details for managed Google Play enterprises.' },
)

export type ContactInfo = Static<typeof ContactInfoSchema>

export const ContentProviderEndpointSchema = Type.Object(
  {
    packageName: Type.Optional(
      Type.String({ description: 'This feature is not generally available.' }),
    ),
    signingCertsSha256: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Required. This feature is not generally available.',
      }),
    ),
    uri: Type.Optional(Type.String({ description: 'This feature is not generally available.' })),
  },
  { ref: 'ContentProviderEndpoint', description: 'This feature is not generally available.' },
)

export type ContentProviderEndpoint = Static<typeof ContentProviderEndpointSchema>

export const CrossProfilePoliciesSchema = Type.Object(
  {
    crossProfileCopyPaste: Type.Optional(
      Type.Union(
        [
          Type.Literal('CROSS_PROFILE_COPY_PASTE_UNSPECIFIED'),
          Type.Literal('COPY_FROM_WORK_TO_PERSONAL_DISALLOWED'),
          Type.Literal('CROSS_PROFILE_COPY_PASTE_ALLOWED'),
        ],
        {
          description:
            'Whether text copied from one profile (personal or work) can be pasted in the other profile.',
        },
      ),
    ),
    crossProfileDataSharing: Type.Optional(
      Type.Union(
        [
          Type.Literal('CROSS_PROFILE_DATA_SHARING_UNSPECIFIED'),
          Type.Literal('CROSS_PROFILE_DATA_SHARING_DISALLOWED'),
          Type.Literal('DATA_SHARING_FROM_WORK_TO_PERSONAL_DISALLOWED'),
          Type.Literal('CROSS_PROFILE_DATA_SHARING_ALLOWED'),
        ],
        {
          description:
            'Whether data from one profile (personal or work) can be shared with apps in the other profile. Specifically controls simple data sharing via intents. Management of other cross-profile communication channels, such as contact search, copy/paste, or connected work & personal apps, are configured separately.',
        },
      ),
    ),
    showWorkContactsInPersonalProfile: Type.Optional(
      Type.Union(
        [
          Type.Literal('SHOW_WORK_CONTACTS_IN_PERSONAL_PROFILE_UNSPECIFIED'),
          Type.Literal('SHOW_WORK_CONTACTS_IN_PERSONAL_PROFILE_DISALLOWED'),
          Type.Literal('SHOW_WORK_CONTACTS_IN_PERSONAL_PROFILE_ALLOWED'),
        ],
        {
          description:
            'Whether contacts stored in the work profile can be shown in personal profile contact searches and incoming calls.',
        },
      ),
    ),
    workProfileWidgetsDefault: Type.Optional(
      Type.Union(
        [
          Type.Literal('WORK_PROFILE_WIDGETS_DEFAULT_UNSPECIFIED'),
          Type.Literal('WORK_PROFILE_WIDGETS_DEFAULT_ALLOWED'),
          Type.Literal('WORK_PROFILE_WIDGETS_DEFAULT_DISALLOWED'),
        ],
        {
          description:
            'Specifies the default behaviour for work profile widgets. If the policy does not specify work_profile_widgets for a specific application, it will behave according to the value specified here.',
        },
      ),
    ),
  },
  { ref: 'CrossProfilePolicies', description: 'Cross-profile policies applied on the device.' },
)

export type CrossProfilePolicies = Static<typeof CrossProfilePoliciesSchema>

export const DateSchema = Type.Object(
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
    ref: 'Date',
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: A full date, with non-zero year, month, and day values. A month and day, with a zero year (for example, an anniversary). A year on its own, with a zero month and a zero day. A year and month, with a zero day (for example, a credit card expiration date).Related types: google.type.TimeOfDay google.type.DateTime google.protobuf.Timestamp',
  },
)

export type Date = Static<typeof DateSchema>

export const PasswordRequirementsSchema = Type.Object(
  {
    maximumFailedPasswordsForWipe: Type.Optional(
      Type.Integer({
        description:
          'Number of incorrect device-unlock passwords that can be entered before a device is wiped. A value of 0 means there is no restriction.',
      }),
    ),
    passwordExpirationTimeout: Type.Optional(
      Type.String({ description: 'Password expiration timeout.' }),
    ),
    passwordHistoryLength: Type.Optional(
      Type.Integer({
        description:
          "The length of the password history. After setting this field, the user won't be able to enter a new password that is the same as any password in the history. A value of 0 means there is no restriction.",
      }),
    ),
    passwordMinimumLength: Type.Optional(
      Type.Integer({
        description:
          'The minimum allowed password length. A value of 0 means there is no restriction. Only enforced when password_quality is NUMERIC, NUMERIC_COMPLEX, ALPHABETIC, ALPHANUMERIC, or COMPLEX.',
      }),
    ),
    passwordMinimumLetters: Type.Optional(
      Type.Integer({
        description:
          'Minimum number of letters required in the password. Only enforced when password_quality is COMPLEX.',
      }),
    ),
    passwordMinimumLowerCase: Type.Optional(
      Type.Integer({
        description:
          'Minimum number of lower case letters required in the password. Only enforced when password_quality is COMPLEX.',
      }),
    ),
    passwordMinimumNonLetter: Type.Optional(
      Type.Integer({
        description:
          'Minimum number of non-letter characters (numerical digits or symbols) required in the password. Only enforced when password_quality is COMPLEX.',
      }),
    ),
    passwordMinimumNumeric: Type.Optional(
      Type.Integer({
        description:
          'Minimum number of numerical digits required in the password. Only enforced when password_quality is COMPLEX.',
      }),
    ),
    passwordMinimumSymbols: Type.Optional(
      Type.Integer({
        description:
          'Minimum number of symbols required in the password. Only enforced when password_quality is COMPLEX.',
      }),
    ),
    passwordMinimumUpperCase: Type.Optional(
      Type.Integer({
        description:
          'Minimum number of upper case letters required in the password. Only enforced when password_quality is COMPLEX.',
      }),
    ),
    passwordQuality: Type.Optional(
      Type.Union(
        [
          Type.Literal('PASSWORD_QUALITY_UNSPECIFIED'),
          Type.Literal('BIOMETRIC_WEAK'),
          Type.Literal('SOMETHING'),
          Type.Literal('NUMERIC'),
          Type.Literal('NUMERIC_COMPLEX'),
          Type.Literal('ALPHABETIC'),
          Type.Literal('ALPHANUMERIC'),
          Type.Literal('COMPLEX'),
          Type.Literal('COMPLEXITY_LOW'),
          Type.Literal('COMPLEXITY_MEDIUM'),
          Type.Literal('COMPLEXITY_HIGH'),
        ],
        { description: 'The required password quality.' },
      ),
    ),
    passwordScope: Type.Optional(
      Type.Union(
        [
          Type.Literal('SCOPE_UNSPECIFIED'),
          Type.Literal('SCOPE_DEVICE'),
          Type.Literal('SCOPE_PROFILE'),
        ],
        { description: 'The scope that the password requirement applies to.' },
      ),
    ),
    requirePasswordUnlock: Type.Optional(
      Type.Union(
        [
          Type.Literal('REQUIRE_PASSWORD_UNLOCK_UNSPECIFIED'),
          Type.Literal('USE_DEFAULT_DEVICE_TIMEOUT'),
          Type.Literal('REQUIRE_EVERY_DAY'),
        ],
        {
          description:
            'The length of time after a device or work profile is unlocked using a strong form of authentication (password, PIN, pattern) that it can be unlocked using any other authentication method (e.g. fingerprint, trust agents, face). After the specified time period elapses, only strong forms of authentication can be used to unlock the device or work profile.',
        },
      ),
    ),
    unifiedLockSettings: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNIFIED_LOCK_SETTINGS_UNSPECIFIED'),
          Type.Literal('ALLOW_UNIFIED_WORK_AND_PERSONAL_LOCK'),
          Type.Literal('REQUIRE_SEPARATE_WORK_LOCK'),
        ],
        {
          description:
            'Controls whether a unified lock is allowed for the device and the work profile, on devices running Android 9 and above with a work profile. This can be set only if password_scope is set to SCOPE_PROFILE, the policy will be rejected otherwise. If user has not set a separate work lock and this field is set to REQUIRE_SEPARATE_WORK_LOCK, a NonComplianceDetail is reported with nonComplianceReason set to USER_ACTION.',
        },
      ),
    ),
  },
  {
    ref: 'PasswordRequirements',
    description: 'Requirements for the password used to unlock a device.',
  },
)

export type PasswordRequirements = Static<typeof PasswordRequirementsSchema>

export const DeviceSettingsSchema = Type.Object(
  {
    adbEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether ADB (https://developer.android.com/studio/command-line/adb.html) is enabled on the device.',
      }),
    ),
    developmentSettingsEnabled: Type.Optional(
      Type.Boolean({ description: 'Whether developer mode is enabled on the device.' }),
    ),
    encryptionStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('ENCRYPTION_STATUS_UNSPECIFIED'),
          Type.Literal('UNSUPPORTED'),
          Type.Literal('INACTIVE'),
          Type.Literal('ACTIVATING'),
          Type.Literal('ACTIVE'),
          Type.Literal('ACTIVE_DEFAULT_KEY'),
          Type.Literal('ACTIVE_PER_USER'),
        ],
        { description: 'Encryption status from DevicePolicyManager.' },
      ),
    ),
    isDeviceSecure: Type.Optional(
      Type.Boolean({ description: 'Whether the device is secured with PIN/password.' }),
    ),
    isEncrypted: Type.Optional(
      Type.Boolean({ description: 'Whether the storage encryption is enabled.' }),
    ),
    unknownSourcesEnabled: Type.Optional(
      Type.Boolean({ description: 'Whether installing apps from unknown sources is enabled.' }),
    ),
    verifyAppsEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether Google Play Protect verification (https://support.google.com/accounts/answer/2812853) is enforced on the device.',
      }),
    ),
  },
  {
    ref: 'DeviceSettings',
    description: 'Information about security related device settings on device.',
  },
)

export type DeviceSettings = Static<typeof DeviceSettingsSchema>

export const UserFacingMessageSchema = Type.Object(
  {
    defaultMessage: Type.Optional(
      Type.String({
        description:
          "The default message displayed if no localized message is specified or the user's locale doesn't match with any of the localized messages. A default message must be provided if any localized messages are provided.",
      }),
    ),
    localizedMessages: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'A map containing pairs, where locale is a well-formed BCP 47 language (https://www.w3.org/International/articles/language-tags/) code, such as en-US, es-ES, or fr.',
      }),
    ),
  },
  {
    ref: 'UserFacingMessage',
    description:
      'Provides a user-facing message with locale info. The maximum message length is 4096 characters.',
  },
)

export type UserFacingMessage = Static<typeof UserFacingMessageSchema>

export const DisplaySchema = Type.Object(
  {
    density: Type.Optional(
      Type.Integer({ description: 'Display density expressed as dots-per-inch.' }),
    ),
    displayId: Type.Optional(Type.Integer({ description: 'Unique display id.' })),
    height: Type.Optional(Type.Integer({ description: 'Display height in pixels.' })),
    name: Type.Optional(Type.String({ description: 'Name of the display.' })),
    refreshRate: Type.Optional(
      Type.Integer({ description: 'Refresh rate of the display in frames per second.' }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('DISPLAY_STATE_UNSPECIFIED'),
          Type.Literal('OFF'),
          Type.Literal('ON'),
          Type.Literal('DOZE'),
          Type.Literal('SUSPENDED'),
        ],
        { description: 'State of the display.' },
      ),
    ),
    width: Type.Optional(Type.Integer({ description: 'Display width in pixels.' })),
  },
  { ref: 'Display', description: 'Device display information.' },
)

export type Display = Static<typeof DisplaySchema>

export const HardwareInfoSchema = Type.Object(
  {
    batteryShutdownTemperatures: Type.Optional(
      Type.Array(Type.Number(), {
        description:
          'Battery shutdown temperature thresholds in Celsius for each battery on the device.',
      }),
    ),
    batteryThrottlingTemperatures: Type.Optional(
      Type.Array(Type.Number(), {
        description:
          'Battery throttling temperature thresholds in Celsius for each battery on the device.',
      }),
    ),
    brand: Type.Optional(Type.String({ description: 'Brand of the device. For example, Google.' })),
    cpuShutdownTemperatures: Type.Optional(
      Type.Array(Type.Number(), {
        description: 'CPU shutdown temperature thresholds in Celsius for each CPU on the device.',
      }),
    ),
    cpuThrottlingTemperatures: Type.Optional(
      Type.Array(Type.Number(), {
        description: 'CPU throttling temperature thresholds in Celsius for each CPU on the device.',
      }),
    ),
    deviceBasebandVersion: Type.Optional(
      Type.String({ description: 'Baseband version. For example, MDM9625_104662.22.05.34p.' }),
    ),
    enterpriseSpecificId: Type.Optional(
      Type.String({
        description:
          'Output only. ID that uniquely identifies a personally-owned device in a particular organization. On the same physical device when enrolled with the same organization, this ID persists across setups and even factory resets. This ID is available on personally-owned devices with a work profile on devices running Android 12 and above.',
        readOnly: true,
      }),
    ),
    gpuShutdownTemperatures: Type.Optional(
      Type.Array(Type.Number(), {
        description: 'GPU shutdown temperature thresholds in Celsius for each GPU on the device.',
      }),
    ),
    gpuThrottlingTemperatures: Type.Optional(
      Type.Array(Type.Number(), {
        description: 'GPU throttling temperature thresholds in Celsius for each GPU on the device.',
      }),
    ),
    hardware: Type.Optional(
      Type.String({ description: 'Name of the hardware. For example, Angler.' }),
    ),
    manufacturer: Type.Optional(
      Type.String({ description: 'Manufacturer. For example, Motorola.' }),
    ),
    model: Type.Optional(
      Type.String({ description: 'The model of the device. For example, Asus Nexus 7.' }),
    ),
    serialNumber: Type.Optional(Type.String({ description: 'The device serial number.' })),
    skinShutdownTemperatures: Type.Optional(
      Type.Array(Type.Number(), {
        description: 'Device skin shutdown temperature thresholds in Celsius.',
      }),
    ),
    skinThrottlingTemperatures: Type.Optional(
      Type.Array(Type.Number(), {
        description: 'Device skin throttling temperature thresholds in Celsius.',
      }),
    ),
  },
  {
    ref: 'HardwareInfo',
    description:
      "Information about device hardware. The fields related to temperature thresholds are only available if hardwareStatusEnabled is true in the device's policy.",
  },
)

export type HardwareInfo = Static<typeof HardwareInfoSchema>

export const HardwareStatusSchema = Type.Object(
  {
    batteryTemperatures: Type.Optional(
      Type.Array(Type.Number(), {
        description: 'Current battery temperatures in Celsius for each battery on the device.',
      }),
    ),
    cpuTemperatures: Type.Optional(
      Type.Array(Type.Number(), {
        description: 'Current CPU temperatures in Celsius for each CPU on the device.',
      }),
    ),
    cpuUsages: Type.Optional(
      Type.Array(Type.Number(), {
        description:
          'CPU usages in percentage for each core available on the device. Usage is 0 for each unplugged core. Empty array implies that CPU usage is not supported in the system.',
      }),
    ),
    createTime: Type.Optional(
      Type.String({ description: 'The time the measurements were taken.' }),
    ),
    fanSpeeds: Type.Optional(
      Type.Array(Type.Number(), {
        description:
          'Fan speeds in RPM for each fan on the device. Empty array means that there are no fans or fan speed is not supported on the system.',
      }),
    ),
    gpuTemperatures: Type.Optional(
      Type.Array(Type.Number(), {
        description: 'Current GPU temperatures in Celsius for each GPU on the device.',
      }),
    ),
    skinTemperatures: Type.Optional(
      Type.Array(Type.Number(), { description: 'Current device skin temperatures in Celsius.' }),
    ),
  },
  {
    ref: 'HardwareStatus',
    description:
      'Hardware status. Temperatures may be compared to the temperature thresholds available in hardwareInfo to determine hardware health.',
  },
)

export type HardwareStatus = Static<typeof HardwareStatusSchema>

export const MemoryEventSchema = Type.Object(
  {
    byteCount: Type.Optional(
      Type.String({
        description:
          'The number of free bytes in the medium, or for EXTERNAL_STORAGE_DETECTED, the total capacity in bytes of the storage medium.',
      }),
    ),
    createTime: Type.Optional(Type.String({ description: 'The creation time of the event.' })),
    eventType: Type.Optional(
      Type.Union(
        [
          Type.Literal('MEMORY_EVENT_TYPE_UNSPECIFIED'),
          Type.Literal('RAM_MEASURED'),
          Type.Literal('INTERNAL_STORAGE_MEASURED'),
          Type.Literal('EXTERNAL_STORAGE_DETECTED'),
          Type.Literal('EXTERNAL_STORAGE_REMOVED'),
          Type.Literal('EXTERNAL_STORAGE_MEASURED'),
        ],
        { description: 'Event type.' },
      ),
    ),
  },
  { ref: 'MemoryEvent', description: 'An event related to memory and storage measurements.' },
)

export type MemoryEvent = Static<typeof MemoryEventSchema>

export const MemoryInfoSchema = Type.Object(
  {
    totalInternalStorage: Type.Optional(
      Type.String({ description: 'Total internal storage on device in bytes.' }),
    ),
    totalRam: Type.Optional(Type.String({ description: 'Total RAM on device in bytes.' })),
  },
  { ref: 'MemoryInfo', description: 'Information about device memory and storage.' },
)

export type MemoryInfo = Static<typeof MemoryInfoSchema>

export const TelephonyInfoSchema = Type.Object(
  {
    carrierName: Type.Optional(
      Type.String({ description: 'The carrier name associated with this SIM card.' }),
    ),
    phoneNumber: Type.Optional(
      Type.String({ description: 'The phone number associated with this SIM card.' }),
    ),
  },
  {
    ref: 'TelephonyInfo',
    description:
      'Telephony information associated with a given SIM card on the device. Only supported on fully managed devices starting from Android API level 23.',
  },
)

export type TelephonyInfo = Static<typeof TelephonyInfoSchema>

export const NetworkInfoSchema = Type.Object(
  {
    imei: Type.Optional(
      Type.String({ description: 'IMEI number of the GSM device. For example, A1000031212.' }),
    ),
    meid: Type.Optional(
      Type.String({ description: 'MEID number of the CDMA device. For example, A00000292788E1.' }),
    ),
    networkOperatorName: Type.Optional(
      Type.String({
        description: 'Alphabetic name of current registered operator. For example, Vodafone.',
      }),
    ),
    telephonyInfos: Type.Optional(
      Type.Array(TelephonyInfoSchema, {
        description:
          'Provides telephony information associated with each SIM card on the device. Only supported on fully managed devices starting from Android API level 23.',
      }),
    ),
    wifiMacAddress: Type.Optional(
      Type.String({
        description: 'Wi-Fi MAC address of the device. For example, 7c:11:11:11:11:11.',
      }),
    ),
  },
  { ref: 'NetworkInfo', description: 'Device network info.' },
)

export type NetworkInfo = Static<typeof NetworkInfoSchema>

export const OncWifiContextSchema = Type.Object(
  {
    wifiGuid: Type.Optional(
      Type.String({ description: 'The GUID of non-compliant Wi-Fi configuration.' }),
    ),
  },
  {
    ref: 'OncWifiContext',
    description: 'Additional context for non-compliance related to Wi-Fi configuration.',
  },
)

export type OncWifiContext = Static<typeof OncWifiContextSchema>

export const PasswordPoliciesContextSchema = Type.Object(
  {
    passwordPolicyScope: Type.Optional(
      Type.Union(
        [
          Type.Literal('SCOPE_UNSPECIFIED'),
          Type.Literal('SCOPE_DEVICE'),
          Type.Literal('SCOPE_PROFILE'),
        ],
        { description: 'The scope of non-compliant password.' },
      ),
    ),
  },
  {
    ref: 'PasswordPoliciesContext',
    description: 'Additional context for non-compliance related to password policies.',
  },
)

export type PasswordPoliciesContext = Static<typeof PasswordPoliciesContextSchema>

export const SpecificNonComplianceContextSchema = Type.Object(
  {
    oncWifiContext: Type.Optional(OncWifiContextSchema),
    passwordPoliciesContext: Type.Optional(PasswordPoliciesContextSchema),
  },
  {
    ref: 'SpecificNonComplianceContext',
    description: 'Additional context for SpecificNonComplianceReason.',
  },
)

export type SpecificNonComplianceContext = Static<typeof SpecificNonComplianceContextSchema>

export const NonComplianceDetailSchema = Type.Object(
  {
    currentValue: Type.Optional(
      Type.Any({
        description:
          'If the policy setting could not be applied, the current value of the setting on the device.',
      }),
    ),
    fieldPath: Type.Optional(
      Type.String({
        description:
          'For settings with nested fields, if a particular nested field is out of compliance, this specifies the full path to the offending field. The path is formatted in the same way the policy JSON field would be referenced in JavaScript, that is: 1) For object-typed fields, the field name is followed by a dot then by a subfield name. 2) For array-typed fields, the field name is followed by the array index enclosed in brackets. For example, to indicate a problem with the url field in the externalData field in the 3rd application, the path would be applications[2].externalData.url',
      }),
    ),
    installationFailureReason: Type.Optional(
      Type.Union(
        [
          Type.Literal('INSTALLATION_FAILURE_REASON_UNSPECIFIED'),
          Type.Literal('INSTALLATION_FAILURE_REASON_UNKNOWN'),
          Type.Literal('IN_PROGRESS'),
          Type.Literal('NOT_FOUND'),
          Type.Literal('NOT_COMPATIBLE_WITH_DEVICE'),
          Type.Literal('NOT_APPROVED'),
          Type.Literal('PERMISSIONS_NOT_ACCEPTED'),
          Type.Literal('NOT_AVAILABLE_IN_COUNTRY'),
          Type.Literal('NO_LICENSES_REMAINING'),
          Type.Literal('NOT_ENROLLED'),
          Type.Literal('USER_INVALID'),
        ],
        {
          description:
            "If package_name is set and the non-compliance reason is APP_NOT_INSTALLED or APP_NOT_UPDATED, the detailed reason the app can't be installed or updated.",
        },
      ),
    ),
    nonComplianceReason: Type.Optional(
      Type.Union(
        [
          Type.Literal('NON_COMPLIANCE_REASON_UNSPECIFIED'),
          Type.Literal('API_LEVEL'),
          Type.Literal('MANAGEMENT_MODE'),
          Type.Literal('USER_ACTION'),
          Type.Literal('INVALID_VALUE'),
          Type.Literal('APP_NOT_INSTALLED'),
          Type.Literal('UNSUPPORTED'),
          Type.Literal('APP_INSTALLED'),
          Type.Literal('PENDING'),
          Type.Literal('APP_INCOMPATIBLE'),
          Type.Literal('APP_NOT_UPDATED'),
        ],
        { description: 'The reason the device is not in compliance with the setting.' },
      ),
    ),
    packageName: Type.Optional(
      Type.String({
        description: 'The package name indicating which app is out of compliance, if applicable.',
      }),
    ),
    settingName: Type.Optional(
      Type.String({
        description:
          'The name of the policy setting. This is the JSON field name of a top-level Policy field.',
      }),
    ),
    specificNonComplianceContext: Type.Optional(SpecificNonComplianceContextSchema),
    specificNonComplianceReason: Type.Optional(
      Type.Union(
        [
          Type.Literal('SPECIFIC_NON_COMPLIANCE_REASON_UNSPECIFIED'),
          Type.Literal('PASSWORD_POLICIES_USER_CREDENTIALS_CONFIRMATION_REQUIRED'),
          Type.Literal('PASSWORD_POLICIES_PASSWORD_EXPIRED'),
          Type.Literal('PASSWORD_POLICIES_PASSWORD_NOT_SUFFICIENT'),
          Type.Literal('ONC_WIFI_INVALID_VALUE'),
          Type.Literal('ONC_WIFI_API_LEVEL'),
        ],
        {
          description:
            'The policy-specific reason the device is not in compliance with the setting.',
        },
      ),
    ),
  },
  {
    ref: 'NonComplianceDetail',
    description: 'Provides detail about non-compliance with a policy setting.',
  },
)

export type NonComplianceDetail = Static<typeof NonComplianceDetailSchema>

export const PowerManagementEventSchema = Type.Object(
  {
    batteryLevel: Type.Optional(
      Type.Number({
        description: 'For BATTERY_LEVEL_COLLECTED events, the battery level as a percentage.',
      }),
    ),
    createTime: Type.Optional(Type.String({ description: 'The creation time of the event.' })),
    eventType: Type.Optional(
      Type.Union(
        [
          Type.Literal('POWER_MANAGEMENT_EVENT_TYPE_UNSPECIFIED'),
          Type.Literal('BATTERY_LEVEL_COLLECTED'),
          Type.Literal('POWER_CONNECTED'),
          Type.Literal('POWER_DISCONNECTED'),
          Type.Literal('BATTERY_LOW'),
          Type.Literal('BATTERY_OKAY'),
          Type.Literal('BOOT_COMPLETED'),
          Type.Literal('SHUTDOWN'),
        ],
        { description: 'Event type.' },
      ),
    ),
  },
  { ref: 'PowerManagementEvent', description: 'A power management event.' },
)

export type PowerManagementEvent = Static<typeof PowerManagementEventSchema>

export const PostureDetailSchema = Type.Object(
  {
    advice: Type.Optional(
      Type.Array(UserFacingMessageSchema, {
        description:
          'Corresponding admin-facing advice to mitigate this security risk and improve the security posture of the device.',
      }),
    ),
    securityRisk: Type.Optional(
      Type.Union(
        [
          Type.Literal('SECURITY_RISK_UNSPECIFIED'),
          Type.Literal('UNKNOWN_OS'),
          Type.Literal('COMPROMISED_OS'),
          Type.Literal('HARDWARE_BACKED_EVALUATION_FAILED'),
        ],
        {
          description:
            'A specific security risk that negatively affects the security posture of the device.',
        },
      ),
    ),
  },
  {
    ref: 'PostureDetail',
    description: 'Additional details regarding the security posture of the device.',
  },
)

export type PostureDetail = Static<typeof PostureDetailSchema>

export const SecurityPostureSchema = Type.Object(
  {
    devicePosture: Type.Optional(
      Type.Union(
        [
          Type.Literal('POSTURE_UNSPECIFIED'),
          Type.Literal('SECURE'),
          Type.Literal('AT_RISK'),
          Type.Literal('POTENTIALLY_COMPROMISED'),
        ],
        { description: "Device's security posture value." },
      ),
    ),
    postureDetails: Type.Optional(
      Type.Array(PostureDetailSchema, {
        description: 'Additional details regarding the security posture of the device.',
      }),
    ),
  },
  {
    ref: 'SecurityPosture',
    description:
      'The security posture of the device, as determined by the current device state and the policies applied.',
  },
)

export type SecurityPosture = Static<typeof SecurityPostureSchema>

export const SystemUpdateInfoSchema = Type.Object(
  {
    updateReceivedTime: Type.Optional(
      Type.String({
        description:
          'The time when the update was first available. A zero value indicates that this field is not set. This field is set only if an update is available (that is, updateStatus is neither UPDATE_STATUS_UNKNOWN nor UP_TO_DATE).',
      }),
    ),
    updateStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('UPDATE_STATUS_UNKNOWN'),
          Type.Literal('UP_TO_DATE'),
          Type.Literal('UNKNOWN_UPDATE_AVAILABLE'),
          Type.Literal('SECURITY_UPDATE_AVAILABLE'),
          Type.Literal('OS_UPDATE_AVAILABLE'),
        ],
        { description: 'The status of an update: whether an update exists and what type it is.' },
      ),
    ),
  },
  { ref: 'SystemUpdateInfo', description: 'Information about a potential pending system update.' },
)

export type SystemUpdateInfo = Static<typeof SystemUpdateInfoSchema>

export const SoftwareInfoSchema = Type.Object(
  {
    androidBuildNumber: Type.Optional(
      Type.String({
        description:
          'Android build ID string meant for displaying to the user. For example, shamu-userdebug 6.0.1 MOB30I 2756745 dev-keys.',
      }),
    ),
    androidBuildTime: Type.Optional(Type.String({ description: 'Build time.' })),
    androidDevicePolicyVersionCode: Type.Optional(
      Type.Integer({ description: 'The Android Device Policy app version code.' }),
    ),
    androidDevicePolicyVersionName: Type.Optional(
      Type.String({
        description: 'The Android Device Policy app version as displayed to the user.',
      }),
    ),
    androidVersion: Type.Optional(
      Type.String({ description: 'The user-visible Android version string. For example, 6.0.1.' }),
    ),
    bootloaderVersion: Type.Optional(
      Type.String({ description: 'The system bootloader version number, e.g. 0.6.7.' }),
    ),
    deviceBuildSignature: Type.Optional(
      Type.String({
        description:
          "SHA-256 hash of android.content.pm.Signature (https://developer.android.com/reference/android/content/pm/Signature.html) associated with the system package, which can be used to verify that the system build hasn't been modified.",
      }),
    ),
    deviceKernelVersion: Type.Optional(
      Type.String({ description: 'Kernel version, for example, 2.6.32.9-g103d848.' }),
    ),
    primaryLanguageCode: Type.Optional(
      Type.String({
        description: 'An IETF BCP 47 language code for the primary locale on the device.',
      }),
    ),
    securityPatchLevel: Type.Optional(
      Type.String({ description: 'Security patch level, e.g. 2016-05-01.' }),
    ),
    systemUpdateInfo: Type.Optional(SystemUpdateInfoSchema),
  },
  { ref: 'SoftwareInfo', description: 'Information about device software.' },
)

export type SoftwareInfo = Static<typeof SoftwareInfoSchema>

export const UserSchema = Type.Object(
  {
    accountIdentifier: Type.Optional(
      Type.String({
        description:
          "A unique identifier you create for this user, such as user342 or asset#44418. This field must be set when the user is created and can't be updated. This field must not contain personally identifiable information (PII). This identifier must be 1024 characters or less; otherwise, the update policy request will fail.",
      }),
    ),
  },
  { ref: 'User', description: 'A user belonging to an enterprise.' },
)

export type User = Static<typeof UserSchema>

export const DeviceSchema = Type.Object(
  {
    apiLevel: Type.Optional(
      Type.Integer({
        description: 'The API level of the Android platform version running on the device.',
      }),
    ),
    applicationReports: Type.Optional(
      Type.Array(ApplicationReportSchema, {
        description:
          "Reports for apps installed on the device. This information is only available when application_reports_enabled is true in the device's policy.",
      }),
    ),
    appliedPasswordPolicies: Type.Optional(
      Type.Array(PasswordRequirementsSchema, {
        description:
          'The password requirements currently applied to the device. The applied requirements may be slightly different from those specified in passwordPolicies in some cases. fieldPath is set based on passwordPolicies.',
      }),
    ),
    appliedPolicyName: Type.Optional(
      Type.String({ description: 'The name of the policy currently applied to the device.' }),
    ),
    appliedPolicyVersion: Type.Optional(
      Type.String({ description: 'The version of the policy currently applied to the device.' }),
    ),
    appliedState: Type.Optional(
      Type.Union(
        [
          Type.Literal('DEVICE_STATE_UNSPECIFIED'),
          Type.Literal('ACTIVE'),
          Type.Literal('DISABLED'),
          Type.Literal('DELETED'),
          Type.Literal('PROVISIONING'),
        ],
        { description: 'The state currently applied to the device.' },
      ),
    ),
    commonCriteriaModeInfo: Type.Optional(CommonCriteriaModeInfoSchema),
    deviceSettings: Type.Optional(DeviceSettingsSchema),
    disabledReason: Type.Optional(UserFacingMessageSchema),
    displays: Type.Optional(
      Type.Array(DisplaySchema, {
        description:
          "Detailed information about displays on the device. This information is only available if displayInfoEnabled is true in the device's policy.",
      }),
    ),
    enrollmentTime: Type.Optional(Type.String({ description: 'The time of device enrollment.' })),
    enrollmentTokenData: Type.Optional(
      Type.String({
        description:
          'If the device was enrolled with an enrollment token with additional data provided, this field contains that data.',
      }),
    ),
    enrollmentTokenName: Type.Optional(
      Type.String({
        description:
          'If the device was enrolled with an enrollment token, this field contains the name of the token.',
      }),
    ),
    hardwareInfo: Type.Optional(HardwareInfoSchema),
    hardwareStatusSamples: Type.Optional(
      Type.Array(HardwareStatusSchema, {
        description:
          "Hardware status samples in chronological order. This information is only available if hardwareStatusEnabled is true in the device's policy.",
      }),
    ),
    lastPolicyComplianceReportTime: Type.Optional(Type.String({ description: 'Deprecated.' })),
    lastPolicySyncTime: Type.Optional(
      Type.String({ description: 'The last time the device fetched its policy.' }),
    ),
    lastStatusReportTime: Type.Optional(
      Type.String({ description: 'The last time the device sent a status report.' }),
    ),
    managementMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('MANAGEMENT_MODE_UNSPECIFIED'),
          Type.Literal('DEVICE_OWNER'),
          Type.Literal('PROFILE_OWNER'),
        ],
        {
          description:
            'The type of management mode Android Device Policy takes on the device. This influences which policy settings are supported.',
        },
      ),
    ),
    memoryEvents: Type.Optional(
      Type.Array(MemoryEventSchema, {
        description:
          "Events related to memory and storage measurements in chronological order. This information is only available if memoryInfoEnabled is true in the device's policy.",
      }),
    ),
    memoryInfo: Type.Optional(MemoryInfoSchema),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the device in the form enterprises/{enterpriseId}/devices/{deviceId}.',
      }),
    ),
    networkInfo: Type.Optional(NetworkInfoSchema),
    nonComplianceDetails: Type.Optional(
      Type.Array(NonComplianceDetailSchema, {
        description: 'Details about policy settings that the device is not compliant with.',
      }),
    ),
    ownership: Type.Optional(
      Type.Union(
        [
          Type.Literal('OWNERSHIP_UNSPECIFIED'),
          Type.Literal('COMPANY_OWNED'),
          Type.Literal('PERSONALLY_OWNED'),
        ],
        { description: 'Ownership of the managed device.' },
      ),
    ),
    policyCompliant: Type.Optional(
      Type.Boolean({ description: 'Whether the device is compliant with its policy.' }),
    ),
    policyName: Type.Optional(
      Type.String({
        description:
          "The name of the policy applied to the device, in the form enterprises/{enterpriseId}/policies/{policyId}. If not specified, the policy_name for the device's user is applied. This field can be modified by a patch request. You can specify only the policyId when calling enterprises.devices.patch, as long as the policyId doesn’t contain any slashes. The rest of the policy name is inferred.",
      }),
    ),
    powerManagementEvents: Type.Optional(
      Type.Array(PowerManagementEventSchema, {
        description:
          "Power management events on the device in chronological order. This information is only available if powerManagementEventsEnabled is true in the device's policy.",
      }),
    ),
    previousDeviceNames: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'If the same physical device has been enrolled multiple times, this field contains its previous device names. The serial number is used as the unique identifier to determine if the same physical device has enrolled previously. The names are in chronological order.',
      }),
    ),
    securityPosture: Type.Optional(SecurityPostureSchema),
    softwareInfo: Type.Optional(SoftwareInfoSchema),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('DEVICE_STATE_UNSPECIFIED'),
          Type.Literal('ACTIVE'),
          Type.Literal('DISABLED'),
          Type.Literal('DELETED'),
          Type.Literal('PROVISIONING'),
        ],
        {
          description:
            'The state to be applied to the device. This field can be modified by a patch request. Note that when calling enterprises.devices.patch, ACTIVE and DISABLED are the only allowable values. To enter the device into a DELETED state, call enterprises.devices.delete.',
        },
      ),
    ),
    systemProperties: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          "Map of selected system properties name and value related to the device. This information is only available if systemPropertiesEnabled is true in the device's policy.",
      }),
    ),
    user: Type.Optional(UserSchema),
    userName: Type.Optional(
      Type.String({
        description:
          'The resource name of the user that owns this device in the form enterprises/{enterpriseId}/users/{userId}.',
      }),
    ),
  },
  {
    ref: 'Device',
    description:
      "A device owned by an enterprise. Unless otherwise noted, all fields are read-only and can't be modified by enterprises.devices.patch.",
  },
)

export type Device = Static<typeof DeviceSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); } ',
  },
)

export type Empty = Static<typeof EmptySchema>

export const EnrollmentTokenSchema = Type.Object(
  {
    additionalData: Type.Optional(
      Type.String({
        description:
          'Optional, arbitrary data associated with the enrollment token. This could contain, for example, the ID of an org unit the device is assigned to after enrollment. After a device enrolls with the token, this data will be exposed in the enrollment_token_data field of the Device resource. The data must be 1024 characters or less; otherwise, the creation request will fail.',
      }),
    ),
    allowPersonalUsage: Type.Optional(
      Type.Union(
        [
          Type.Literal('ALLOW_PERSONAL_USAGE_UNSPECIFIED'),
          Type.Literal('PERSONAL_USAGE_ALLOWED'),
          Type.Literal('PERSONAL_USAGE_DISALLOWED'),
        ],
        {
          description:
            'Controls whether personal usage is allowed on a device provisioned with this enrollment token.For company-owned devices: Enabling personal usage allows the user to set up a work profile on the device. Disabling personal usage requires the user provision the device as a fully managed device.For personally-owned devices: Enabling personal usage allows the user to set up a work profile on the device. Disabling personal usage will prevent the device from provisioning. Personal usage cannot be disabled on personally-owned device.',
        },
      ),
    ),
    duration: Type.Optional(
      Type.String({
        description:
          'The length of time the enrollment token is valid, ranging from 1 minute to Durations.MAX_VALUE (https://developers.google.com/protocol-buffers/docs/reference/java/com/google/protobuf/util/Durations.html#MAX_VALUE), approximately 10,000 years. If not specified, the default duration is 1 hour. Please note that if requested duration causes the resulting expiration_timestamp to exceed Timestamps.MAX_VALUE (https://developers.google.com/protocol-buffers/docs/reference/java/com/google/protobuf/util/Timestamps.html#MAX_VALUE), then expiration_timestamp is coerced to Timestamps.MAX_VALUE.',
      }),
    ),
    expirationTimestamp: Type.Optional(
      Type.String({
        description:
          'The expiration time of the token. This is a read-only field generated by the server.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the enrollment token, which is generated by the server during creation, in the form enterprises/{enterpriseId}/enrollmentTokens/{enrollmentTokenId}.',
      }),
    ),
    oneTimeOnly: Type.Optional(
      Type.Boolean({
        description:
          'Whether the enrollment token is for one time use only. If the flag is set to true, only one device can use it for registration.',
      }),
    ),
    policyName: Type.Optional(
      Type.String({
        description:
          'The name of the policy initially applied to the enrolled device, in the form enterprises/{enterpriseId}/policies/{policyId}. If not specified, the policy_name for the device’s user is applied. If user_name is also not specified, enterprises/{enterpriseId}/policies/default is applied by default. When updating this field, you can specify only the policyId as long as the policyId doesn’t contain any slashes. The rest of the policy name will be inferred.',
      }),
    ),
    qrCode: Type.Optional(
      Type.String({
        description:
          'A JSON string whose UTF-8 representation can be used to generate a QR code to enroll a device with this enrollment token. To enroll a device using NFC, the NFC record must contain a serialized java.util.Properties representation of the properties in the JSON.',
      }),
    ),
    user: Type.Optional(UserSchema),
    value: Type.Optional(
      Type.String({
        description:
          "The token value that's passed to the device and authorizes the device to enroll. This is a read-only field generated by the server.",
      }),
    ),
  },
  { ref: 'EnrollmentToken', description: 'An enrollment token.' },
)

export type EnrollmentToken = Static<typeof EnrollmentTokenSchema>

export const ExternalDataSchema = Type.Object(
  {
    sha256Hash: Type.Optional(
      Type.String({
        description:
          "The base-64 encoded SHA-256 hash of the content hosted at url. If the content doesn't match this hash, Android Device Policy won't use the data.",
      }),
    ),
    url: Type.Optional(
      Type.String({
        description:
          "The absolute URL to the data, which must use either the http or https scheme. Android Device Policy doesn't provide any credentials in the GET request, so the URL must be publicly accessible. Including a long, random component in the URL may be used to prevent attackers from discovering the URL.",
      }),
    ),
  },
  {
    ref: 'ExternalData',
    description:
      'Data hosted at an external location. The data is to be downloaded by Android Device Policy and verified against the hash.',
  },
)

export type ExternalData = Static<typeof ExternalDataSchema>

export const SigninDetailSchema = Type.Object(
  {
    allowPersonalUsage: Type.Optional(
      Type.Union(
        [
          Type.Literal('ALLOW_PERSONAL_USAGE_UNSPECIFIED'),
          Type.Literal('PERSONAL_USAGE_ALLOWED'),
          Type.Literal('PERSONAL_USAGE_DISALLOWED'),
        ],
        {
          description:
            'Controls whether personal usage is allowed on a device provisioned with this enrollment token.For company-owned devices: Enabling personal usage allows the user to set up a work profile on the device. Disabling personal usage requires the user provision the device as a fully managed device.For personally-owned devices: Enabling personal usage allows the user to set up a work profile on the device. Disabling personal usage will prevent the device from provisioning. Personal usage cannot be disabled on personally-owned device.',
        },
      ),
    ),
    qrCode: Type.Optional(
      Type.String({
        description:
          'A JSON string whose UTF-8 representation can be used to generate a QR code to enroll a device with this enrollment token. To enroll a device using NFC, the NFC record must contain a serialized java.util.Properties representation of the properties in the JSON. This is a read-only field generated by the server.',
      }),
    ),
    signinEnrollmentToken: Type.Optional(
      Type.String({
        description:
          'An enterprise wide enrollment token used to trigger custom sign-in flow. This is a read-only field generated by the server.',
      }),
    ),
    signinUrl: Type.Optional(
      Type.String({
        description:
          'Sign-in URL for authentication when device is provisioned with a sign-in enrollment token. The sign-in endpoint should finish authentication flow with a URL in the form of https://enterprise.google.com/android/enroll?et= for a successful login, or https://enterprise.google.com/android/enroll/invalid for a failed login.',
      }),
    ),
  },
  { ref: 'SigninDetail', description: 'A resource containing sign in details for an enterprise.' },
)

export type SigninDetail = Static<typeof SigninDetailSchema>

export const TermsAndConditionsSchema = Type.Object(
  {
    content: Type.Optional(UserFacingMessageSchema),
    header: Type.Optional(UserFacingMessageSchema),
  },
  {
    ref: 'TermsAndConditions',
    description: 'A terms and conditions page to be accepted during provisioning.',
  },
)

export type TermsAndConditions = Static<typeof TermsAndConditionsSchema>

export const EnterpriseSchema = Type.Object(
  {
    appAutoApprovalEnabled: Type.Optional(Type.Boolean({ description: 'Deprecated and unused.' })),
    contactInfo: Type.Optional(ContactInfoSchema),
    enabledNotificationTypes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('NOTIFICATION_TYPE_UNSPECIFIED'),
          Type.Literal('ENROLLMENT'),
          Type.Literal('COMPLIANCE_REPORT'),
          Type.Literal('STATUS_REPORT'),
          Type.Literal('COMMAND'),
          Type.Literal('USAGE_LOGS'),
        ]),
        { description: 'The types of Google Pub/Sub notifications enabled for the enterprise.' },
      ),
    ),
    enterpriseDisplayName: Type.Optional(
      Type.String({
        description:
          'The name of the enterprise displayed to users. This field has a maximum length of 100 characters.',
      }),
    ),
    logo: Type.Optional(ExternalDataSchema),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the enterprise which is generated by the server during creation, in the form enterprises/{enterpriseId}.',
      }),
    ),
    primaryColor: Type.Optional(
      Type.Integer({
        description:
          'A color in RGB format that indicates the predominant color to display in the device management app UI. The color components are stored as follows: (red << 16) | (green << 8) | blue, where the value of each component is between 0 and 255, inclusive.',
      }),
    ),
    pubsubTopic: Type.Optional(
      Type.String({
        description:
          'The topic which Pub/Sub notifications are published to, in the form projects/{project}/topics/{topic}. This field is only required if Pub/Sub notifications are enabled.',
      }),
    ),
    signinDetails: Type.Optional(
      Type.Array(SigninDetailSchema, { description: 'Sign-in details of the enterprise.' }),
    ),
    termsAndConditions: Type.Optional(
      Type.Array(TermsAndConditionsSchema, {
        description:
          'Terms and conditions that must be accepted when provisioning a device for this enterprise. A page of terms is generated for each value in this list.',
      }),
    ),
  },
  { ref: 'Enterprise', description: 'The configuration applied to an enterprise.' },
)

export type Enterprise = Static<typeof EnterpriseSchema>

export const FreezePeriodSchema = Type.Object(
  { endDate: Type.Optional(DateSchema), startDate: Type.Optional(DateSchema) },
  {
    ref: 'FreezePeriod',
    description:
      'A system freeze period. When a device’s clock is within the freeze period, all incoming system updates (including security patches) are blocked and won’t be installed. When a device is outside the freeze period, normal update behavior applies. Leap years are ignored in freeze period calculations, in particular: * If Feb. 29th is set as the start or end date of a freeze period, the freeze period will start or end on Feb. 28th instead. * When a device’s system clock reads Feb. 29th, it’s treated as Feb. 28th. * When calculating the number of days in a freeze period or the time between two freeze periods, Feb. 29th is ignored and not counted as a day.Note: For Freeze Periods to take effect, SystemUpdateType cannot be specified as SYSTEM_UPDATE_TYPE_UNSPECIFIED, because freeze periods require a defined policy to be specified.',
  },
)

export type FreezePeriod = Static<typeof FreezePeriodSchema>

export const IssueCommandResponseSchema = Type.Object(
  {},
  {
    ref: 'IssueCommandResponse',
    description: 'Response on issuing a command. This is currently empty as a placeholder.',
  },
)

export type IssueCommandResponse = Static<typeof IssueCommandResponseSchema>

export const KioskCustomizationSchema = Type.Object(
  {
    deviceSettings: Type.Optional(
      Type.Union(
        [
          Type.Literal('DEVICE_SETTINGS_UNSPECIFIED'),
          Type.Literal('SETTINGS_ACCESS_ALLOWED'),
          Type.Literal('SETTINGS_ACCESS_BLOCKED'),
        ],
        { description: 'Specifies whether the Settings app is allowed in kiosk mode.' },
      ),
    ),
    powerButtonActions: Type.Optional(
      Type.Union(
        [
          Type.Literal('POWER_BUTTON_ACTIONS_UNSPECIFIED'),
          Type.Literal('POWER_BUTTON_AVAILABLE'),
          Type.Literal('POWER_BUTTON_BLOCKED'),
        ],
        {
          description:
            'Sets the behavior of a device in kiosk mode when a user presses and holds (long-presses) the Power button.',
        },
      ),
    ),
    statusBar: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATUS_BAR_UNSPECIFIED'),
          Type.Literal('NOTIFICATIONS_AND_SYSTEM_INFO_ENABLED'),
          Type.Literal('NOTIFICATIONS_AND_SYSTEM_INFO_DISABLED'),
          Type.Literal('SYSTEM_INFO_ONLY'),
        ],
        {
          description:
            'Specifies whether system info and notifications are disabled in kiosk mode.',
        },
      ),
    ),
    systemErrorWarnings: Type.Optional(
      Type.Union(
        [
          Type.Literal('SYSTEM_ERROR_WARNINGS_UNSPECIFIED'),
          Type.Literal('ERROR_AND_WARNINGS_ENABLED'),
          Type.Literal('ERROR_AND_WARNINGS_MUTED'),
        ],
        {
          description:
            'Specifies whether system error dialogs for crashed or unresponsive apps are blocked in kiosk mode. When blocked, the system will force-stop the app as if the user chooses the "close app" option on the UI.',
        },
      ),
    ),
    systemNavigation: Type.Optional(
      Type.Union(
        [
          Type.Literal('SYSTEM_NAVIGATION_UNSPECIFIED'),
          Type.Literal('NAVIGATION_ENABLED'),
          Type.Literal('NAVIGATION_DISABLED'),
          Type.Literal('HOME_BUTTON_ONLY'),
        ],
        {
          description:
            'Specifies which navigation features are enabled (e.g. Home, Overview buttons) in kiosk mode.',
        },
      ),
    ),
  },
  {
    ref: 'KioskCustomization',
    description:
      'Settings controlling the behavior of a device in kiosk mode. To enable kiosk mode, set kioskCustomLauncherEnabled to true or specify an app in the policy with installType KIOSK.',
  },
)

export type KioskCustomization = Static<typeof KioskCustomizationSchema>

export const LaunchAppActionSchema = Type.Object(
  {
    packageName: Type.Optional(Type.String({ description: 'Package name of app to be launched' })),
  },
  { ref: 'LaunchAppAction', description: 'An action to launch an app.' },
)

export type LaunchAppAction = Static<typeof LaunchAppActionSchema>

export const ListDevicesResponseSchema = Type.Object(
  {
    devices: Type.Optional(Type.Array(DeviceSchema, { description: 'The list of devices.' })),
    nextPageToken: Type.Optional(
      Type.String({
        description: 'If there are more results, a token to retrieve next page of results.',
      }),
    ),
  },
  {
    ref: 'ListDevicesResponse',
    description: 'Response to a request to list devices for a given enterprise.',
  },
)

export type ListDevicesResponse = Static<typeof ListDevicesResponseSchema>

export const ListEnrollmentTokensResponseSchema = Type.Object(
  {
    enrollmentTokens: Type.Optional(
      Type.Array(EnrollmentTokenSchema, { description: 'The list of enrollment tokens.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description: 'If there are more results, a token to retrieve next page of results.',
      }),
    ),
  },
  {
    ref: 'ListEnrollmentTokensResponse',
    description: 'Response to a request to list enrollment tokens for a given enterprise.',
  },
)

export type ListEnrollmentTokensResponse = Static<typeof ListEnrollmentTokensResponseSchema>

export const ListEnterprisesResponseSchema = Type.Object(
  {
    enterprises: Type.Optional(
      Type.Array(EnterpriseSchema, { description: 'The list of enterprises.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description: 'If there are more results, a token to retrieve next page of results.',
      }),
    ),
  },
  { ref: 'ListEnterprisesResponse', description: 'Response to a request to list enterprises.' },
)

export type ListEnterprisesResponse = Static<typeof ListEnterprisesResponseSchema>

export const StatusSchema = Type.Object(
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
    ref: 'Status',
    description:
      'The Status type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by gRPC (https://github.com/grpc). Each Status message contains three pieces of data: error code, error message, and error details.You can find out more about this error model and how to work with it in the API Design Guide (https://cloud.google.com/apis/design/errors).',
  },
)

export type Status = Static<typeof StatusSchema>

export const OperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is false, it means the operation is still in progress. If true, the operation is completed, and either error or response is available.',
      }),
    ),
    error: Type.Optional(StatusSchema),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the name should be a resource name ending with operations/{unique_id}.',
      }),
    ),
    response: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'The normal response of the operation in case of success. If the original method returns no data on success, such as Delete, the response is google.protobuf.Empty. If the original method is standard Get/Create/Update, the response should be the resource. For other methods, the response should have the type XxxResponse, where Xxx is the original method name. For example, if the original method name is TakeSnapshot(), the inferred response type is TakeSnapshotResponse.',
        },
      ),
    ),
  },
  {
    ref: 'Operation',
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export type Operation = Static<typeof OperationSchema>

export const ListOperationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
    operations: Type.Optional(
      Type.Array(OperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  {
    ref: 'ListOperationsResponse',
    description: 'The response message for Operations.ListOperations.',
  },
)

export type ListOperationsResponse = Static<typeof ListOperationsResponseSchema>

export const OncCertificateProviderSchema = Type.Object(
  {
    certificateReferences: Type.Optional(
      Type.Array(Type.String(), { description: 'This feature is not generally available.' }),
    ),
    contentProviderEndpoint: Type.Optional(ContentProviderEndpointSchema),
  },
  { ref: 'OncCertificateProvider', description: 'This feature is not generally available.' },
)

export type OncCertificateProvider = Static<typeof OncCertificateProviderSchema>

export const PackageNameListSchema = Type.Object(
  {
    packageNames: Type.Optional(
      Type.Array(Type.String(), { description: 'A list of package names.' }),
    ),
  },
  { ref: 'PackageNameList', description: 'A list of package names.' },
)

export type PackageNameList = Static<typeof PackageNameListSchema>

export const PersistentPreferredActivitySchema = Type.Object(
  {
    actions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "The intent actions to match in the filter. If any actions are included in the filter, then an intent's action must be one of those values for it to match. If no actions are included, the intent action is ignored.",
      }),
    ),
    categories: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The intent categories to match in the filter. An intent includes the categories that it requires, all of which must be included in the filter in order to match. In other words, adding a category to the filter has no impact on matching unless that category is specified in the intent.',
      }),
    ),
    receiverActivity: Type.Optional(
      Type.String({
        description:
          'The activity that should be the default intent handler. This should be an Android component name, e.g. com.android.enterprise.app/.MainActivity. Alternatively, the value may be the package name of an app, which causes Android Device Policy to choose an appropriate activity from the app to handle the intent.',
      }),
    ),
  },
  {
    ref: 'PersistentPreferredActivity',
    description:
      'A default activity for handling intents that match a particular intent filter. Note: To set up a kiosk, use InstallType to KIOSK rather than use persistent preferred activities.',
  },
)

export type PersistentPreferredActivity = Static<typeof PersistentPreferredActivitySchema>

export const PersonalApplicationPolicySchema = Type.Object(
  {
    installType: Type.Optional(
      Type.Union(
        [
          Type.Literal('INSTALL_TYPE_UNSPECIFIED'),
          Type.Literal('BLOCKED'),
          Type.Literal('AVAILABLE'),
        ],
        { description: 'The type of installation to perform.' },
      ),
    ),
    packageName: Type.Optional(
      Type.String({ description: 'The package name of the application.' }),
    ),
  },
  {
    ref: 'PersonalApplicationPolicy',
    description:
      'Policies for apps in the personal profile of a company-owned device with a work profile.',
  },
)

export type PersonalApplicationPolicy = Static<typeof PersonalApplicationPolicySchema>

export const PersonalUsagePoliciesSchema = Type.Object(
  {
    accountTypesWithManagementDisabled: Type.Optional(
      Type.Array(Type.String(), {
        description: "Account types that can't be managed by the user.",
      }),
    ),
    cameraDisabled: Type.Optional(
      Type.Boolean({ description: 'If true, the camera is disabled on the personal profile.' }),
    ),
    maxDaysWithWorkOff: Type.Optional(
      Type.Integer({
        description:
          'Controls how long the work profile can stay off. The duration must be at least 3 days.',
      }),
    ),
    personalApplications: Type.Optional(
      Type.Array(PersonalApplicationPolicySchema, {
        description: 'Policy applied to applications in the personal profile.',
      }),
    ),
    personalPlayStoreMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('PLAY_STORE_MODE_UNSPECIFIED'),
          Type.Literal('BLACKLIST'),
          Type.Literal('BLOCKLIST'),
          Type.Literal('ALLOWLIST'),
        ],
        {
          description:
            'Used together with personalApplications to control how apps in the personal profile are allowed or blocked.',
        },
      ),
    ),
    screenCaptureDisabled: Type.Optional(
      Type.Boolean({ description: 'If true, screen capture is disabled for all users.' }),
    ),
  },
  {
    ref: 'PersonalUsagePolicies',
    description:
      'Policies controlling personal usage on a company-owned device with a work profile.',
  },
)

export type PersonalUsagePolicies = Static<typeof PersonalUsagePoliciesSchema>

export const WipeActionSchema = Type.Object(
  {
    preserveFrp: Type.Optional(
      Type.Boolean({
        description:
          'Whether the factory-reset protection data is preserved on the device. This setting doesn’t apply to work profiles.',
      }),
    ),
    wipeAfterDays: Type.Optional(
      Type.Integer({
        description:
          'Number of days the policy is non-compliant before the device or work profile is wiped. wipeAfterDays must be greater than blockAfterDays.',
      }),
    ),
  },
  {
    ref: 'WipeAction',
    description:
      'An action to reset a company owned device or delete a work profile. Note: blockAction must also be specified.',
  },
)

export type WipeAction = Static<typeof WipeActionSchema>

export const PolicyEnforcementRuleSchema = Type.Object(
  {
    blockAction: Type.Optional(BlockActionSchema),
    settingName: Type.Optional(
      Type.String({
        description:
          'The top-level policy to enforce. For example, applications or passwordPolicies.',
      }),
    ),
    wipeAction: Type.Optional(WipeActionSchema),
  },
  {
    ref: 'PolicyEnforcementRule',
    description:
      'A rule that defines the actions to take if a device or work profile is not compliant with the policy specified in settingName.',
  },
)

export type PolicyEnforcementRule = Static<typeof PolicyEnforcementRuleSchema>

export const ProxyInfoSchema = Type.Object(
  {
    excludedHosts: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'For a direct proxy, the hosts for which the proxy is bypassed. The host names may contain wildcards such as *.example.com.',
      }),
    ),
    host: Type.Optional(Type.String({ description: 'The host of the direct proxy.' })),
    pacUri: Type.Optional(
      Type.String({ description: 'The URI of the PAC script used to configure the proxy.' }),
    ),
    port: Type.Optional(Type.Integer({ description: 'The port of the direct proxy.' })),
  },
  {
    ref: 'ProxyInfo',
    description:
      'Configuration info for an HTTP proxy. For a direct proxy, set the host, port, and excluded_hosts fields. For a PAC script proxy, set the pac_uri field.',
  },
)

export type ProxyInfo = Static<typeof ProxyInfoSchema>

export const SetupActionSchema = Type.Object(
  {
    description: Type.Optional(UserFacingMessageSchema),
    launchApp: Type.Optional(LaunchAppActionSchema),
    title: Type.Optional(UserFacingMessageSchema),
  },
  { ref: 'SetupAction', description: 'An action executed during setup.' },
)

export type SetupAction = Static<typeof SetupActionSchema>

export const StatusReportingSettingsSchema = Type.Object(
  {
    applicationReportingSettings: Type.Optional(ApplicationReportingSettingsSchema),
    applicationReportsEnabled: Type.Optional(
      Type.Boolean({ description: 'Whether app reports are enabled.' }),
    ),
    commonCriteriaModeEnabled: Type.Optional(
      Type.Boolean({ description: 'Whether Common Criteria Mode reporting is enabled.' }),
    ),
    deviceSettingsEnabled: Type.Optional(
      Type.Boolean({ description: 'Whether device settings reporting is enabled.' }),
    ),
    displayInfoEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether displays reporting is enabled. Report data is not available for personally owned devices with work profiles.',
      }),
    ),
    hardwareStatusEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether hardware status reporting is enabled. Report data is not available for personally owned devices with work profiles.',
      }),
    ),
    memoryInfoEnabled: Type.Optional(
      Type.Boolean({ description: 'Whether memory event reporting is enabled.' }),
    ),
    networkInfoEnabled: Type.Optional(
      Type.Boolean({ description: 'Whether network info reporting is enabled.' }),
    ),
    powerManagementEventsEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether power management event reporting is enabled. Report data is not available for personally owned devices with work profiles.',
      }),
    ),
    softwareInfoEnabled: Type.Optional(
      Type.Boolean({ description: 'Whether software info reporting is enabled.' }),
    ),
    systemPropertiesEnabled: Type.Optional(
      Type.Boolean({ description: 'Whether system properties reporting is enabled.' }),
    ),
  },
  {
    ref: 'StatusReportingSettings',
    description: 'Settings controlling the behavior of status reports.',
  },
)

export type StatusReportingSettings = Static<typeof StatusReportingSettingsSchema>

export const SystemUpdateSchema = Type.Object(
  {
    endMinutes: Type.Optional(
      Type.Integer({
        description:
          "If the type is WINDOWED, the end of the maintenance window, measured as the number of minutes after midnight in device's local time. This value must be between 0 and 1439, inclusive. If this value is less than start_minutes, then the maintenance window spans midnight. If the maintenance window specified is smaller than 30 minutes, the actual window is extended to 30 minutes beyond the start time.",
      }),
    ),
    freezePeriods: Type.Optional(
      Type.Array(FreezePeriodSchema, {
        description:
          'An annually repeating time period in which over-the-air (OTA) system updates are postponed to freeze the OS version running on a device. To prevent freezing the device indefinitely, each freeze period must be separated by at least 60 days.',
      }),
    ),
    startMinutes: Type.Optional(
      Type.Integer({
        description:
          "If the type is WINDOWED, the start of the maintenance window, measured as the number of minutes after midnight in the device's local time. This value must be between 0 and 1439, inclusive.",
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('SYSTEM_UPDATE_TYPE_UNSPECIFIED'),
          Type.Literal('AUTOMATIC'),
          Type.Literal('WINDOWED'),
          Type.Literal('POSTPONE'),
        ],
        { description: 'The type of system update to configure.' },
      ),
    ),
  },
  { ref: 'SystemUpdate', description: 'Configuration for managing system updates' },
)

export type SystemUpdate = Static<typeof SystemUpdateSchema>

export const UsageLogSchema = Type.Object(
  {
    enabledLogTypes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('LOG_TYPE_UNSPECIFIED'),
          Type.Literal('SECURITY_LOGS'),
          Type.Literal('NETWORK_ACTIVITY_LOGS'),
        ]),
        {
          description:
            'Specifies which log types are enabled. Note that users will receive on-device messaging when usage logging is enabled.',
        },
      ),
    ),
    uploadOnCellularAllowed: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('LOG_TYPE_UNSPECIFIED'),
          Type.Literal('SECURITY_LOGS'),
          Type.Literal('NETWORK_ACTIVITY_LOGS'),
        ]),
        {
          description:
            'Specifies which of the enabled log types can be uploaded over mobile data. By default logs are queued for upload when the device connects to WiFi.',
        },
      ),
    ),
  },
  {
    ref: 'UsageLog',
    description:
      'Controls types of device activity logs collected from the device and reported via Pub/Sub notification (https://developers.google.com/android/management/notifications).',
  },
)

export type UsageLog = Static<typeof UsageLogSchema>

export const PolicySchema = Type.Object(
  {
    accountTypesWithManagementDisabled: Type.Optional(
      Type.Array(Type.String(), {
        description: "Account types that can't be managed by the user.",
      }),
    ),
    addUserDisabled: Type.Optional(
      Type.Boolean({ description: 'Whether adding new users and profiles is disabled.' }),
    ),
    adjustVolumeDisabled: Type.Optional(
      Type.Boolean({
        description: 'Whether adjusting the master volume is disabled. Also mutes the device.',
      }),
    ),
    advancedSecurityOverrides: Type.Optional(AdvancedSecurityOverridesSchema),
    alwaysOnVpnPackage: Type.Optional(AlwaysOnVpnPackageSchema),
    androidDevicePolicyTracks: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('APP_TRACK_UNSPECIFIED'),
          Type.Literal('PRODUCTION'),
          Type.Literal('BETA'),
        ]),
        {
          description:
            'The app tracks for Android Device Policy the device can access. The device receives the latest version among all accessible tracks. If no tracks are specified, then the device only uses the production track.',
        },
      ),
    ),
    appAutoUpdatePolicy: Type.Optional(
      Type.Union(
        [
          Type.Literal('APP_AUTO_UPDATE_POLICY_UNSPECIFIED'),
          Type.Literal('CHOICE_TO_THE_USER'),
          Type.Literal('NEVER'),
          Type.Literal('WIFI_ONLY'),
          Type.Literal('ALWAYS'),
        ],
        {
          description:
            'Recommended alternative: autoUpdateMode which is set per app, provides greater flexibility around update frequency.When autoUpdateMode is set to AUTO_UPDATE_POSTPONED or AUTO_UPDATE_HIGH_PRIORITY, this field has no effect.The app auto update policy, which controls when automatic app updates can be applied.',
        },
      ),
    ),
    applications: Type.Optional(
      Type.Array(ApplicationPolicySchema, { description: 'Policy applied to apps.' }),
    ),
    autoDateAndTimeZone: Type.Optional(
      Type.Union(
        [
          Type.Literal('AUTO_DATE_AND_TIME_ZONE_UNSPECIFIED'),
          Type.Literal('AUTO_DATE_AND_TIME_ZONE_USER_CHOICE'),
          Type.Literal('AUTO_DATE_AND_TIME_ZONE_ENFORCED'),
        ],
        {
          description:
            'Whether auto date, time, and time zone are enabled on a company-owned device. If this is set, then autoTimeRequired is ignored.',
        },
      ),
    ),
    autoTimeRequired: Type.Optional(
      Type.Boolean({
        description:
          'Whether auto time is required, which prevents the user from manually setting the date and time. If autoDateAndTimeZone is set, this field is ignored.',
      }),
    ),
    blockApplicationsEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether applications other than the ones configured in applications are blocked from being installed. When set, applications that were installed under a previous policy but no longer appear in the policy are automatically uninstalled.',
      }),
    ),
    bluetoothConfigDisabled: Type.Optional(
      Type.Boolean({ description: 'Whether configuring bluetooth is disabled.' }),
    ),
    bluetoothContactSharingDisabled: Type.Optional(
      Type.Boolean({ description: 'Whether bluetooth contact sharing is disabled.' }),
    ),
    bluetoothDisabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether bluetooth is disabled. Prefer this setting over bluetooth_config_disabled because bluetooth_config_disabled can be bypassed by the user.',
      }),
    ),
    cameraAccess: Type.Optional(
      Type.Union(
        [
          Type.Literal('CAMERA_ACCESS_UNSPECIFIED'),
          Type.Literal('CAMERA_ACCESS_USER_CHOICE'),
          Type.Literal('CAMERA_ACCESS_DISABLED'),
          Type.Literal('CAMERA_ACCESS_ENFORCED'),
        ],
        {
          description:
            'Controls the use of the camera and whether the user has access to the camera access toggle.',
        },
      ),
    ),
    cameraDisabled: Type.Optional(
      Type.Boolean({
        description:
          'If camera_access is set to any value other than CAMERA_ACCESS_UNSPECIFIED, this has no effect. Otherwise this field controls whether cameras are disabled: If true, all cameras are disabled, otherwise they are available. For fully managed devices this field applies for all apps on the device. For work profiles, this field applies only to apps in the work profile, and the camera access of apps outside the work profile is unaffected.',
      }),
    ),
    cellBroadcastsConfigDisabled: Type.Optional(
      Type.Boolean({ description: 'Whether configuring cell broadcast is disabled.' }),
    ),
    choosePrivateKeyRules: Type.Optional(
      Type.Array(ChoosePrivateKeyRuleSchema, {
        description:
          "Rules for determining apps' access to private keys. See ChoosePrivateKeyRule for details.",
      }),
    ),
    complianceRules: Type.Optional(
      Type.Array(ComplianceRuleSchema, {
        description:
          'Rules declaring which mitigating actions to take when a device is not compliant with its policy. When the conditions for multiple rules are satisfied, all of the mitigating actions for the rules are taken. There is a maximum limit of 100 rules. Use policy enforcement rules instead.',
      }),
    ),
    createWindowsDisabled: Type.Optional(
      Type.Boolean({ description: 'Whether creating windows besides app windows is disabled.' }),
    ),
    credentialsConfigDisabled: Type.Optional(
      Type.Boolean({ description: 'Whether configuring user credentials is disabled.' }),
    ),
    crossProfilePolicies: Type.Optional(CrossProfilePoliciesSchema),
    dataRoamingDisabled: Type.Optional(
      Type.Boolean({ description: 'Whether roaming data services are disabled.' }),
    ),
    debuggingFeaturesAllowed: Type.Optional(
      Type.Boolean({ description: 'Whether the user is allowed to enable debugging features.' }),
    ),
    defaultPermissionPolicy: Type.Optional(
      Type.Union(
        [
          Type.Literal('PERMISSION_POLICY_UNSPECIFIED'),
          Type.Literal('PROMPT'),
          Type.Literal('GRANT'),
          Type.Literal('DENY'),
        ],
        { description: 'The default permission policy for runtime permission requests.' },
      ),
    ),
    deviceOwnerLockScreenInfo: Type.Optional(UserFacingMessageSchema),
    encryptionPolicy: Type.Optional(
      Type.Union(
        [
          Type.Literal('ENCRYPTION_POLICY_UNSPECIFIED'),
          Type.Literal('ENABLED_WITHOUT_PASSWORD'),
          Type.Literal('ENABLED_WITH_PASSWORD'),
        ],
        { description: 'Whether encryption is enabled' },
      ),
    ),
    ensureVerifyAppsEnabled: Type.Optional(
      Type.Boolean({ description: 'Whether app verification is force-enabled.' }),
    ),
    factoryResetDisabled: Type.Optional(
      Type.Boolean({ description: 'Whether factory resetting from settings is disabled.' }),
    ),
    frpAdminEmails: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Email addresses of device administrators for factory reset protection. When the device is factory reset, it will require one of these admins to log in with the Google account email and password to unlock the device. If no admins are specified, the device won't provide factory reset protection.",
      }),
    ),
    funDisabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether the user is allowed to have fun. Controls whether the Easter egg game in Settings is disabled.',
      }),
    ),
    installAppsDisabled: Type.Optional(
      Type.Boolean({ description: 'Whether user installation of apps is disabled.' }),
    ),
    installUnknownSourcesAllowed: Type.Optional(
      Type.Boolean({ description: 'This field has no effect.' }),
    ),
    keyguardDisabled: Type.Optional(
      Type.Boolean({
        description:
          'If true, this disables the Lock Screen (https://source.android.com/docs/core/display/multi_display/lock-screen) for primary and/or secondary displays.',
      }),
    ),
    keyguardDisabledFeatures: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('KEYGUARD_DISABLED_FEATURE_UNSPECIFIED'),
          Type.Literal('CAMERA'),
          Type.Literal('NOTIFICATIONS'),
          Type.Literal('UNREDACTED_NOTIFICATIONS'),
          Type.Literal('TRUST_AGENTS'),
          Type.Literal('DISABLE_FINGERPRINT'),
          Type.Literal('DISABLE_REMOTE_INPUT'),
          Type.Literal('FACE'),
          Type.Literal('IRIS'),
          Type.Literal('BIOMETRICS'),
          Type.Literal('ALL_FEATURES'),
        ]),
        { description: 'Disabled keyguard customizations, such as widgets.' },
      ),
    ),
    kioskCustomLauncherEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether the kiosk custom launcher is enabled. This replaces the home screen with a launcher that locks down the device to the apps installed via the applications setting. Apps appear on a single page in alphabetical order. Use kioskCustomization to further configure the kiosk device behavior.',
      }),
    ),
    kioskCustomization: Type.Optional(KioskCustomizationSchema),
    locationMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('LOCATION_MODE_UNSPECIFIED'),
          Type.Literal('HIGH_ACCURACY'),
          Type.Literal('SENSORS_ONLY'),
          Type.Literal('BATTERY_SAVING'),
          Type.Literal('OFF'),
          Type.Literal('LOCATION_USER_CHOICE'),
          Type.Literal('LOCATION_ENFORCED'),
          Type.Literal('LOCATION_DISABLED'),
        ],
        { description: 'The degree of location detection enabled.' },
      ),
    ),
    longSupportMessage: Type.Optional(UserFacingMessageSchema),
    maximumTimeToLock: Type.Optional(
      Type.String({
        description:
          'Maximum time in milliseconds for user activity until the device locks. A value of 0 means there is no restriction.',
      }),
    ),
    microphoneAccess: Type.Optional(
      Type.Union(
        [
          Type.Literal('MICROPHONE_ACCESS_UNSPECIFIED'),
          Type.Literal('MICROPHONE_ACCESS_USER_CHOICE'),
          Type.Literal('MICROPHONE_ACCESS_DISABLED'),
          Type.Literal('MICROPHONE_ACCESS_ENFORCED'),
        ],
        {
          description:
            'Controls the use of the microphone and whether the user has access to the microphone access toggle. This applies only on fully managed devices.',
        },
      ),
    ),
    minimumApiLevel: Type.Optional(
      Type.Integer({ description: 'The minimum allowed Android API level.' }),
    ),
    mobileNetworksConfigDisabled: Type.Optional(
      Type.Boolean({ description: 'Whether configuring mobile networks is disabled.' }),
    ),
    modifyAccountsDisabled: Type.Optional(
      Type.Boolean({ description: 'Whether adding or removing accounts is disabled.' }),
    ),
    mountPhysicalMediaDisabled: Type.Optional(
      Type.Boolean({
        description: 'Whether the user mounting physical external media is disabled.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the policy in the form enterprises/{enterpriseId}/policies/{policyId}.',
      }),
    ),
    networkEscapeHatchEnabled: Type.Optional(
      Type.Boolean({
        description:
          "Whether the network escape hatch is enabled. If a network connection can't be made at boot time, the escape hatch prompts the user to temporarily connect to a network in order to refresh the device policy. After applying policy, the temporary network will be forgotten and the device will continue booting. This prevents being unable to connect to a network if there is no suitable network in the last policy and the device boots into an app in lock task mode, or the user is otherwise unable to reach device settings.Note: Setting wifiConfigDisabled to true will override this setting under specific circumstances. Please see wifiConfigDisabled for further details.",
      }),
    ),
    networkResetDisabled: Type.Optional(
      Type.Boolean({ description: 'Whether resetting network settings is disabled.' }),
    ),
    oncCertificateProviders: Type.Optional(
      Type.Array(OncCertificateProviderSchema, {
        description: 'This feature is not generally available.',
      }),
    ),
    openNetworkConfiguration: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'Network configuration for the device. See configure networks for more information.',
      }),
    ),
    outgoingBeamDisabled: Type.Optional(
      Type.Boolean({ description: 'Whether using NFC to beam data from apps is disabled.' }),
    ),
    outgoingCallsDisabled: Type.Optional(
      Type.Boolean({ description: 'Whether outgoing calls are disabled.' }),
    ),
    passwordPolicies: Type.Optional(
      Type.Array(PasswordRequirementsSchema, {
        description:
          'Password requirement policies. Different policies can be set for work profile or fully managed devices by setting the password_scope field in the policy.',
      }),
    ),
    passwordRequirements: Type.Optional(PasswordRequirementsSchema),
    permissionGrants: Type.Optional(
      Type.Array(PermissionGrantSchema, {
        description:
          'Explicit permission or group grants or denials for all apps. These values override the default_permission_policy.',
      }),
    ),
    permittedAccessibilityServices: Type.Optional(PackageNameListSchema),
    permittedInputMethods: Type.Optional(PackageNameListSchema),
    persistentPreferredActivities: Type.Optional(
      Type.Array(PersistentPreferredActivitySchema, {
        description: 'Default intent handler activities.',
      }),
    ),
    personalUsagePolicies: Type.Optional(PersonalUsagePoliciesSchema),
    playStoreMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('PLAY_STORE_MODE_UNSPECIFIED'),
          Type.Literal('WHITELIST'),
          Type.Literal('BLACKLIST'),
        ],
        {
          description:
            'This mode controls which apps are available to the user in the Play Store and the behavior on the device when apps are removed from the policy.',
        },
      ),
    ),
    policyEnforcementRules: Type.Optional(
      Type.Array(PolicyEnforcementRuleSchema, {
        description:
          'Rules that define the behavior when a particular policy can not be applied on device',
      }),
    ),
    preferentialNetworkService: Type.Optional(
      Type.Union(
        [
          Type.Literal('PREFERENTIAL_NETWORK_SERVICE_UNSPECIFIED'),
          Type.Literal('PREFERENTIAL_NETWORK_SERVICE_DISABLED'),
          Type.Literal('PREFERENTIAL_NETWORK_SERVICE_ENABLED'),
        ],
        {
          description:
            "Controls whether preferential network service is enabled on the work profile. For example, an organization may have an agreement with a carrier that all of the work data from its employees' devices will be sent via a network service dedicated for enterprise use. An example of a supported preferential network service is the enterprise slice on 5G networks. This has no effect on fully managed devices.",
        },
      ),
    ),
    privateKeySelectionEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Allows showing UI on a device for a user to choose a private key alias if there are no matching rules in ChoosePrivateKeyRules. For devices below Android P, setting this may leave enterprise keys vulnerable.',
      }),
    ),
    recommendedGlobalProxy: Type.Optional(ProxyInfoSchema),
    removeUserDisabled: Type.Optional(
      Type.Boolean({ description: 'Whether removing other users is disabled.' }),
    ),
    safeBootDisabled: Type.Optional(
      Type.Boolean({ description: 'Whether rebooting the device into safe boot is disabled.' }),
    ),
    screenCaptureDisabled: Type.Optional(
      Type.Boolean({ description: 'Whether screen capture is disabled.' }),
    ),
    setUserIconDisabled: Type.Optional(
      Type.Boolean({ description: 'Whether changing the user icon is disabled.' }),
    ),
    setWallpaperDisabled: Type.Optional(
      Type.Boolean({ description: 'Whether changing the wallpaper is disabled.' }),
    ),
    setupActions: Type.Optional(
      Type.Array(SetupActionSchema, {
        description:
          'Action to take during the setup process. At most one action may be specified.',
      }),
    ),
    shareLocationDisabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether location sharing is disabled. share_location_disabled is supported for both fully managed devices and personally owned work profiles.',
      }),
    ),
    shortSupportMessage: Type.Optional(UserFacingMessageSchema),
    skipFirstUseHintsEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Flag to skip hints on the first use. Enterprise admin can enable the system recommendation for apps to skip their user tutorial and other introductory hints on first start-up.',
      }),
    ),
    smsDisabled: Type.Optional(
      Type.Boolean({ description: 'Whether sending and receiving SMS messages is disabled.' }),
    ),
    statusBarDisabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether the status bar is disabled. This disables notifications, quick settings, and other screen overlays that allow escape from full-screen mode. DEPRECATED. To disable the status bar on a kiosk device, use InstallType KIOSK or kioskCustomLauncherEnabled.',
      }),
    ),
    statusReportingSettings: Type.Optional(StatusReportingSettingsSchema),
    stayOnPluggedModes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('BATTERY_PLUGGED_MODE_UNSPECIFIED'),
          Type.Literal('AC'),
          Type.Literal('USB'),
          Type.Literal('WIRELESS'),
        ]),
        {
          description:
            "The battery plugged in modes for which the device stays on. When using this setting, it is recommended to clear maximum_time_to_lock so that the device doesn't lock itself while it stays on.",
        },
      ),
    ),
    systemUpdate: Type.Optional(SystemUpdateSchema),
    tetheringConfigDisabled: Type.Optional(
      Type.Boolean({
        description: 'Whether configuring tethering and portable hotspots is disabled.',
      }),
    ),
    uninstallAppsDisabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether user uninstallation of applications is disabled. This prevents apps from being uninstalled, even those removed using applications',
      }),
    ),
    unmuteMicrophoneDisabled: Type.Optional(
      Type.Boolean({
        description:
          'If microphone_access is set to any value other than MICROPHONE_ACCESS_UNSPECIFIED, this has no effect. Otherwise this field controls whether microphones are disabled: If true, all microphones are disabled, otherwise they are available. This is available only on fully managed devices.',
      }),
    ),
    usageLog: Type.Optional(UsageLogSchema),
    usbFileTransferDisabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether transferring files over USB is disabled. This is supported only on company-owned devices.',
      }),
    ),
    usbMassStorageEnabled: Type.Optional(
      Type.Boolean({ description: 'Whether USB storage is enabled. Deprecated.' }),
    ),
    version: Type.Optional(
      Type.String({
        description:
          'The version of the policy. This is a read-only field. The version is incremented each time the policy is updated.',
      }),
    ),
    vpnConfigDisabled: Type.Optional(
      Type.Boolean({ description: 'Whether configuring VPN is disabled.' }),
    ),
    wifiConfigDisabled: Type.Optional(
      Type.Boolean({
        description:
          "Whether configuring Wi-Fi access points is disabled. Note: If a network connection can't be made at boot time and configuring Wi-Fi is disabled then network escape hatch will be shown in order to refresh the device policy (see networkEscapeHatchEnabled).",
      }),
    ),
    wifiConfigsLockdownEnabled: Type.Optional(
      Type.Boolean({ description: 'DEPRECATED - Use wifi_config_disabled.' }),
    ),
  },
  {
    ref: 'Policy',
    description:
      'A policy resource represents a group of settings that govern the behavior of a managed device and the apps installed on it.',
  },
)

export type Policy = Static<typeof PolicySchema>

export const ListPoliciesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description: 'If there are more results, a token to retrieve next page of results.',
      }),
    ),
    policies: Type.Optional(Type.Array(PolicySchema, { description: 'The list of policies.' })),
  },
  {
    ref: 'ListPoliciesResponse',
    description: 'Response to a request to list policies for a given enterprise.',
  },
)

export type ListPoliciesResponse = Static<typeof ListPoliciesResponseSchema>

export const WebAppIconSchema = Type.Object(
  {
    imageData: Type.Optional(
      Type.String({
        description:
          'The actual bytes of the image in a base64url encoded string (c.f. RFC4648, section 5 "Base 64 Encoding with URL and Filename Safe Alphabet"). - The image type can be png or jpg. - The image should ideally be square. - The image should ideally have a size of 512x512. ',
      }),
    ),
  },
  {
    ref: 'WebAppIcon',
    description: 'An icon for a web app. Supported formats are: png, jpg and webp.',
  },
)

export type WebAppIcon = Static<typeof WebAppIconSchema>

export const WebAppSchema = Type.Object(
  {
    displayMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('DISPLAY_MODE_UNSPECIFIED'),
          Type.Literal('MINIMAL_UI'),
          Type.Literal('STANDALONE'),
          Type.Literal('FULL_SCREEN'),
        ],
        { description: 'The display mode of the web app.' },
      ),
    ),
    icons: Type.Optional(
      Type.Array(WebAppIconSchema, {
        description: 'A list of icons for the web app. Must have at least one element.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the web app, which is generated by the server during creation in the form enterprises/{enterpriseId}/webApps/{packageName}.',
      }),
    ),
    startUrl: Type.Optional(
      Type.String({
        description:
          'The start URL, i.e. the URL that should load when the user opens the application.',
      }),
    ),
    title: Type.Optional(
      Type.String({
        description:
          'The title of the web app as displayed to the user (e.g., amongst a list of other applications, or as a label for an icon).',
      }),
    ),
    versionCode: Type.Optional(
      Type.String({
        description:
          'The current version of the app.Note that the version can automatically increase during the lifetime of the web app, while Google does internal housekeeping to keep the web app up-to-date.',
      }),
    ),
  },
  { ref: 'WebApp', description: 'A web app.' },
)

export type WebApp = Static<typeof WebAppSchema>

export const ListWebAppsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description: 'If there are more results, a token to retrieve next page of results.',
      }),
    ),
    webApps: Type.Optional(Type.Array(WebAppSchema, { description: 'The list of web apps.' })),
  },
  {
    ref: 'ListWebAppsResponse',
    description: 'Response to a request to list web apps for a given enterprise.',
  },
)

export type ListWebAppsResponse = Static<typeof ListWebAppsResponseSchema>

export const SignupUrlSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'The name of the resource. Use this value in the signupUrl field when calling enterprises.create to complete the enterprise signup flow.',
      }),
    ),
    url: Type.Optional(
      Type.String({
        description:
          "A URL where an enterprise admin can register their enterprise. The page can't be rendered in an iframe.",
      }),
    ),
  },
  { ref: 'SignupUrl', description: 'An enterprise signup URL.' },
)

export type SignupUrl = Static<typeof SignupUrlSchema>

export const WebTokenSchema = Type.Object(
  {
    enabledFeatures: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('FEATURE_UNSPECIFIED'),
          Type.Literal('PLAY_SEARCH'),
          Type.Literal('PRIVATE_APPS'),
          Type.Literal('WEB_APPS'),
          Type.Literal('STORE_BUILDER'),
          Type.Literal('MANAGED_CONFIGURATIONS'),
          Type.Literal('ZERO_TOUCH_CUSTOMER_MANAGEMENT'),
        ]),
        {
          description:
            'The features to enable. Use this if you want to control exactly which feature(s) will be activated; leave empty to allow all features.Restrictions / things to note: - If no features are listed here, all features are enabled — this is the default behavior where you give access to all features to your admins. - This must not contain any FEATURE_UNSPECIFIED values. - Repeated values are ignored ',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the web token, which is generated by the server during creation in the form enterprises/{enterpriseId}/webTokens/{webTokenId}.',
      }),
    ),
    parentFrameUrl: Type.Optional(
      Type.String({
        description:
          'The URL of the parent frame hosting the iframe with the embedded UI. To prevent XSS, the iframe may not be hosted at other URLs. The URL must use the https scheme.',
      }),
    ),
    permissions: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('WEB_TOKEN_PERMISSION_UNSPECIFIED'),
          Type.Literal('APPROVE_APPS'),
        ]),
        {
          description:
            'Permissions available to an admin in the embedded UI. An admin must have all of these permissions in order to view the UI. This field is deprecated.',
        },
      ),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'The token value which is used in the hosting page to generate the iframe with the embedded UI. This is a read-only field generated by the server.',
      }),
    ),
  },
  { ref: 'WebToken', description: 'A web token used to access the managed Google Play iframe.' },
)

export type WebToken = Static<typeof WebTokenSchema>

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
        'https://www.googleapis.com/auth/androidmanagement':
          'Manage Android devices and apps for your customers',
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
        'https://www.googleapis.com/auth/androidmanagement':
          'Manage Android devices and apps for your customers',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

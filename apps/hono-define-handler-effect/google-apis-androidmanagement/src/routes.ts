import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AdbShellCommandEventSchema = Schema.Struct({
  shellCmd: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Shell command that was issued over ADB via "adb shell command". Redacted to empty string on organization-owned managed profile devices.',
    }),
  ),
}).annotate({ description: 'A shell command was issued over ADB via “adb shell command”.' })

export type AdbShellCommandEvent = Schema.Schema.Type<typeof AdbShellCommandEventSchema>

export const AdbShellInteractiveEventSchema = Schema.Struct({}).annotate({
  description: 'An ADB interactive shell was opened via “adb shell”. Intentionally empty.',
})

export type AdbShellInteractiveEvent = Schema.Schema.Type<typeof AdbShellInteractiveEventSchema>

export const AdvancedSecurityOverridesSchema = Schema.Struct({
  commonCriteriaMode: Schema.optionalKey(
    Schema.Literals([
      'COMMON_CRITERIA_MODE_UNSPECIFIED',
      'COMMON_CRITERIA_MODE_DISABLED',
      'COMMON_CRITERIA_MODE_ENABLED',
    ]).annotate({
      description:
        'Controls Common Criteria Mode—security standards defined in the Common Criteria for Information Technology Security Evaluation (https://www.commoncriteriaportal.org/) (CC). Enabling Common Criteria Mode increases certain security components on a device, including AES-GCM encryption of Bluetooth Long Term Keys, and Wi-Fi configuration stores.Warning: Common Criteria Mode enforces a strict security model typically only required for IT products used in national security systems and other highly sensitive organizations. Standard device use may be affected. Only enabled if required.',
    }),
  ),
  developerSettings: Schema.optionalKey(
    Schema.Literals([
      'DEVELOPER_SETTINGS_UNSPECIFIED',
      'DEVELOPER_SETTINGS_DISABLED',
      'DEVELOPER_SETTINGS_ALLOWED',
    ]).annotate({
      description:
        'Controls access to developer settings: developer options and safe boot. Replaces safeBootDisabled (deprecated) and debuggingFeaturesAllowed (deprecated).',
    }),
  ),
  googlePlayProtectVerifyApps: Schema.optionalKey(
    Schema.Literals([
      'GOOGLE_PLAY_PROTECT_VERIFY_APPS_UNSPECIFIED',
      'VERIFY_APPS_ENFORCED',
      'VERIFY_APPS_USER_CHOICE',
    ]).annotate({
      description:
        'Whether Google Play Protect verification (https://support.google.com/accounts/answer/2812853) is enforced. Replaces ensureVerifyAppsEnabled (deprecated).',
    }),
  ),
  personalAppsThatCanReadWorkNotifications: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Personal apps that can read work profile notifications using a NotificationListenerService (https://developer.android.com/reference/android/service/notification/NotificationListenerService). By default, no personal apps (aside from system apps) can read work notifications. Each value in the list must be a package name.',
    }),
  ),
  untrustedAppsPolicy: Schema.optionalKey(
    Schema.Literals([
      'UNTRUSTED_APPS_POLICY_UNSPECIFIED',
      'DISALLOW_INSTALL',
      'ALLOW_INSTALL_IN_PERSONAL_PROFILE_ONLY',
      'ALLOW_INSTALL_DEVICE_WIDE',
    ]).annotate({
      description:
        'The policy for untrusted apps (apps from unknown sources) enforced on the device. Replaces install_unknown_sources_allowed (deprecated).',
    }),
  ),
}).annotate({
  description:
    "Security policies set to secure values by default. To maintain the security posture of a device, we don't recommend overriding any of the default values.",
})

export type AdvancedSecurityOverrides = Schema.Schema.Type<typeof AdvancedSecurityOverridesSchema>

export const AlwaysOnVpnPackageSchema = Schema.Struct({
  lockdownEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Disallows networking when the VPN is not connected.' }),
  ),
  packageName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The package name of the VPN app.' }),
  ),
}).annotate({ description: 'Configuration for an always-on VPN connection.' })

export type AlwaysOnVpnPackage = Schema.Schema.Type<typeof AlwaysOnVpnPackageSchema>

export const ApiLevelConditionSchema = Schema.Struct({
  minApiLevel: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "The minimum desired Android Framework API level. If the device doesn't meet the minimum requirement, this condition is satisfied. Must be greater than zero.",
    }),
  ),
}).annotate({
  description:
    "A compliance rule condition which is satisfied if the Android Framework API level on the device doesn't meet a minimum requirement. There can only be one rule with this type of condition per policy.",
})

export type ApiLevelCondition = Schema.Schema.Type<typeof ApiLevelConditionSchema>

export const AppProcessInfoSchema = Schema.Struct({
  apkSha256Hash: Schema.optionalKey(
    Schema.String.annotate({ description: 'SHA-256 hash of the base APK, in hexadecimal format.' }),
  ),
  packageNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Package names of all packages that are associated with the particular user ID. In most cases, this will be a single package name, the package that has been assigned that user ID. If multiple application share a UID then all packages sharing UID will be included.',
    }),
  ),
  pid: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Process ID.' }),
  ),
  processName: Schema.optionalKey(Schema.String.annotate({ description: 'Process name.' })),
  seinfo: Schema.optionalKey(Schema.String.annotate({ description: 'SELinux policy info.' })),
  startTime: Schema.optionalKey(Schema.String.annotate({ description: 'Process start time.' })),
  uid: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'UID of the package.' }),
  ),
}).annotate({
  description:
    'Information about a process. It contains process name, start time, app Uid, app Pid, seinfo tag, hash of the base APK.',
})

export type AppProcessInfo = Schema.Schema.Type<typeof AppProcessInfoSchema>

export const AppProcessStartEventSchema = Schema.Struct({
  processInfo: Schema.optionalKey(
    AppProcessInfoSchema.annotate({ description: 'Information about a process.' }),
  ),
}).annotate({
  description:
    'An app process was started. This is available device-wide on fully managed devices and within the work profile on organization-owned devices with a work profile.',
})

export type AppProcessStartEvent = Schema.Schema.Type<typeof AppProcessStartEventSchema>

export const AppTrackInfoSchema = Schema.Struct({
  trackAlias: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The track name associated with the trackId, set in the Play Console. The name is modifiable from Play Console.',
    }),
  ),
  trackId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unmodifiable unique track identifier, taken from the releaseTrackId in the URL of the Play Console page that displays the app’s track information.',
    }),
  ),
}).annotate({ description: 'Id to name association of a app track.' })

export type AppTrackInfo = Schema.Schema.Type<typeof AppTrackInfoSchema>

export const AppVersionSchema = Schema.Struct({
  production: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If the value is True, it indicates that this version is a production track.',
    }),
  ),
  trackIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Track identifiers that the app version is published in. This does not include the production track (see production instead).',
    }),
  ),
  versionCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Unique increasing identifier for the app version.',
    }),
  ),
  versionString: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The string used in the Play store by the app developer to identify the version. The string is not necessarily unique or localized (for example, the string could be "1.4").',
    }),
  ),
}).annotate({ description: 'This represents a single version of the app.' })

export type AppVersion = Schema.Schema.Type<typeof AppVersionSchema>

export const ManagedPropertyEntrySchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The human-readable name of the value. Localized.' }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The machine-readable value of the entry, which should be used in the configuration. Not localized.',
    }),
  ),
}).annotate({ description: 'An entry of a managed property.' })

export type ManagedPropertyEntry = Schema.Schema.Type<typeof ManagedPropertyEntrySchema>

type ManagedPropertyType = {
  defaultValue?: { [key: string]: unknown }
  description?: string
  entries?: readonly Schema.Schema.Type<typeof ManagedPropertyEntrySchema>[]
  key?: string
  nestedProperties?: readonly ManagedPropertyType[]
  title?: string
  type?:
    | 'MANAGED_PROPERTY_TYPE_UNSPECIFIED'
    | 'BOOL'
    | 'STRING'
    | 'INTEGER'
    | 'CHOICE'
    | 'MULTISELECT'
    | 'HIDDEN'
    | 'BUNDLE'
    | 'BUNDLE_ARRAY'
}

export const ManagedPropertySchema: Schema.Codec<ManagedPropertyType, unknown> = Schema.Struct({
  defaultValue: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        "The default value of the property. BUNDLE_ARRAY properties don't have a default value.",
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A longer description of the property, providing more detail of what it affects. Localized.',
    }),
  ),
  entries: Schema.optionalKey(
    Schema.Array(ManagedPropertyEntrySchema).annotate({
      description: 'For CHOICE or MULTISELECT properties, the list of possible entries.',
    }),
  ),
  key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique key that the app uses to identify the property, e.g. "com.google.android.gm.fieldname".',
    }),
  ),
  nestedProperties: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => ManagedPropertySchema)).annotate({
      description:
        'For BUNDLE_ARRAY properties, the list of nested properties. A BUNDLE_ARRAY property is at most two levels deep.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the property. Localized.' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'MANAGED_PROPERTY_TYPE_UNSPECIFIED',
      'BOOL',
      'STRING',
      'INTEGER',
      'CHOICE',
      'MULTISELECT',
      'HIDDEN',
      'BUNDLE',
      'BUNDLE_ARRAY',
    ]).annotate({ description: 'The type of the property.' }),
  ),
}).annotate({ description: 'Managed property.' })

export type ManagedProperty = Schema.Schema.Type<typeof ManagedPropertySchema>

export const ApplicationPermissionSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A longer description of the permission, providing more detail on what it affects. Localized.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the permission. Localized.' }),
  ),
  permissionId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An opaque string uniquely identifying the permission. Not localized.',
    }),
  ),
}).annotate({ description: 'A permission required by the app.' })

export type ApplicationPermission = Schema.Schema.Type<typeof ApplicationPermissionSchema>

export const ApplicationSchema = Schema.Struct({
  appPricing: Schema.optionalKey(
    Schema.Literals([
      'APP_PRICING_UNSPECIFIED',
      'FREE',
      'FREE_WITH_IN_APP_PURCHASE',
      'PAID',
    ]).annotate({
      description:
        'Whether this app is free, free with in-app purchases, or paid. If the pricing is unspecified, this means the app is not generally available anymore (even though it might still be available to people who own it).',
    }),
  ),
  appTracks: Schema.optionalKey(
    Schema.Array(AppTrackInfoSchema).annotate({
      description: 'Application tracks visible to the enterprise.',
    }),
  ),
  appVersions: Schema.optionalKey(
    Schema.Array(AppVersionSchema).annotate({
      description: 'Versions currently available for this app.',
    }),
  ),
  author: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the author of the apps (for example, the app developer).',
    }),
  ),
  availableCountries: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The countries which this app is available in as per ISO 3166-1 alpha-2.',
    }),
  ),
  category: Schema.optionalKey(
    Schema.String.annotate({ description: 'The app category (e.g. RACING, SOCIAL, etc.)' }),
  ),
  contentRating: Schema.optionalKey(
    Schema.Literals([
      'CONTENT_RATING_UNSPECIFIED',
      'THREE_YEARS',
      'SEVEN_YEARS',
      'TWELVE_YEARS',
      'SIXTEEN_YEARS',
      'EIGHTEEN_YEARS',
    ]).annotate({ description: 'The content rating for this app.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The localized promotional description, if available.' }),
  ),
  distributionChannel: Schema.optionalKey(
    Schema.Literals([
      'DISTRIBUTION_CHANNEL_UNSPECIFIED',
      'PUBLIC_GOOGLE_HOSTED',
      'PRIVATE_GOOGLE_HOSTED',
      'PRIVATE_SELF_HOSTED',
    ]).annotate({ description: 'How and to whom the package is made available.' }),
  ),
  features: Schema.optionalKey(
    Schema.Array(Schema.Literals(['APP_FEATURE_UNSPECIFIED', 'VPN_APP'])).annotate({
      description: 'Noteworthy features (if any) of this app.',
    }),
  ),
  fullDescription: Schema.optionalKey(
    Schema.String.annotate({ description: 'Full app description, if available.' }),
  ),
  iconUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A link to an image that can be used as an icon for the app. This image is suitable for use up to a pixel size of 512 x 512.',
    }),
  ),
  managedProperties: Schema.optionalKey(
    Schema.Array(ManagedPropertySchema).annotate({
      description: 'The set of managed properties available to be pre-configured for the app.',
    }),
  ),
  minAndroidSdkVersion: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The minimum Android SDK necessary to run the app.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the app in the form enterprises/{enterprise}/applications/{package_name}.',
    }),
  ),
  permissions: Schema.optionalKey(
    Schema.Array(ApplicationPermissionSchema).annotate({
      description: 'The permissions required by the app.',
    }),
  ),
  playStoreUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A link to the (consumer) Google Play details page for the app.',
    }),
  ),
  recentChanges: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A localised description of the recent changes made to the app.',
    }),
  ),
  screenshotUrls: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of screenshot links representing the app.',
    }),
  ),
  smallIconUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A link to a smaller image that can be used as an icon for the app. This image is suitable for use up to a pixel size of 128 x 128.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'The title of the app. Localized.' }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The approximate time (within 7 days) the app was last published.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Information about an app.' })

export type Application = Schema.Schema.Type<typeof ApplicationSchema>

export const ApplicationEventSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The creation time of the event.' }),
  ),
  eventType: Schema.optionalKey(
    Schema.Literals([
      'APPLICATION_EVENT_TYPE_UNSPECIFIED',
      'INSTALLED',
      'CHANGED',
      'DATA_CLEARED',
      'REMOVED',
      'REPLACED',
      'RESTARTED',
      'PINNED',
      'UNPINNED',
    ]).annotate({ description: 'App event type.' }),
  ),
}).annotate({ description: 'An app-related event.' })

export type ApplicationEvent = Schema.Schema.Type<typeof ApplicationEventSchema>

export const ExtensionConfigSchema = Schema.Struct({
  notificationReceiver: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Fully qualified class name of the receiver service class for Android Device Policy to notify the extension app of any local command status updates.',
    }),
  ),
  signingKeyFingerprintsSha256: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Hex-encoded SHA-256 hash of the signing certificate of the extension app. Only hexadecimal string representations of 64 characters are valid.If not specified, the signature for the corresponding package name is obtained from the Play Store instead.If this list is empty, the signature of the extension app on the device must match the signature obtained from the Play Store for the app to be able to communicate with Android Device Policy.If this list is not empty, the signature of the extension app on the device must match one of the entries in this list for the app to be able to communicate with Android Device Policy.In production use cases, it is recommended to leave this empty.',
    }),
  ),
}).annotate({
  description:
    'Configuration to enable an app as an extension app, with the capability of interacting with Android Device Policy offline. For Android versions 13 and above, extension apps are exempt from battery restrictions so will not be placed into the restricted App Standby Bucket (https://developer.android.com/topic/performance/appstandby#restricted-bucket). Extensions apps are also protected against users clearing their data or force-closing the application, although admins can continue to use the clear app data command (https://developer.android.com/management/reference/rest/v1/enterprises.devices/issueCommand#CommandType) on extension apps if needed for Android 13 and above.',
})

export type ExtensionConfig = Schema.Schema.Type<typeof ExtensionConfigSchema>

export const ManagedConfigurationTemplateSchema = Schema.Struct({
  configurationVariables: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional, a map containing configuration variables defined for the configuration.',
    }),
  ),
  templateId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the managed configurations template.' }),
  ),
}).annotate({
  description:
    'The managed configurations template for the app, saved from the managed configurations iframe.',
})

export type ManagedConfigurationTemplate = Schema.Schema.Type<
  typeof ManagedConfigurationTemplateSchema
>

export const PermissionGrantSchema = Schema.Struct({
  permission: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Android permission or group, e.g. android.permission.READ_CALENDAR or android.permission_group.CALENDAR.',
    }),
  ),
  policy: Schema.optionalKey(
    Schema.Literals(['PERMISSION_POLICY_UNSPECIFIED', 'PROMPT', 'GRANT', 'DENY']).annotate({
      description: 'The policy for granting the permission.',
    }),
  ),
}).annotate({ description: 'Configuration for an Android permission and its grant state.' })

export type PermissionGrant = Schema.Schema.Type<typeof PermissionGrantSchema>

export const ApplicationPolicySchema = Schema.Struct({
  accessibleTrackIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of the app’s track IDs that a device belonging to the enterprise can access. If the list contains multiple track IDs, devices receive the latest version among all accessible tracks. If the list contains no track IDs, devices only have access to the app’s production track. More details about each track are available in AppTrackInfo.',
    }),
  ),
  alwaysOnVpnLockdownExemption: Schema.optionalKey(
    Schema.Literals([
      'ALWAYS_ON_VPN_LOCKDOWN_EXEMPTION_UNSPECIFIED',
      'VPN_LOCKDOWN_ENFORCED',
      'VPN_LOCKDOWN_EXEMPTION',
    ]).annotate({
      description:
        'Specifies whether the app is allowed networking when the VPN is not connected and alwaysOnVpnPackage.lockdownEnabled is enabled. If set to VPN_LOCKDOWN_ENFORCED, the app is not allowed networking, and if set to VPN_LOCKDOWN_EXEMPTION, the app is allowed networking. Only supported on devices running Android 10 and above. If this is not supported by the device, the device will contain a NonComplianceDetail with non_compliance_reason set to API_LEVEL and a fieldPath. If this is not applicable to the app, the device will contain a NonComplianceDetail with non_compliance_reason set to UNSUPPORTED and a fieldPath. The fieldPath is set to applications[i].alwaysOnVpnLockdownExemption, where i is the index of the package in the applications policy.',
    }),
  ),
  autoUpdateMode: Schema.optionalKey(
    Schema.Literals([
      'AUTO_UPDATE_MODE_UNSPECIFIED',
      'AUTO_UPDATE_DEFAULT',
      'AUTO_UPDATE_POSTPONED',
      'AUTO_UPDATE_HIGH_PRIORITY',
    ]).annotate({ description: 'Controls the auto-update mode for the app.' }),
  ),
  connectedWorkAndPersonalApp: Schema.optionalKey(
    Schema.Literals([
      'CONNECTED_WORK_AND_PERSONAL_APP_UNSPECIFIED',
      'CONNECTED_WORK_AND_PERSONAL_APP_DISALLOWED',
      'CONNECTED_WORK_AND_PERSONAL_APP_ALLOWED',
    ]).annotate({
      description:
        'Controls whether the app can communicate with itself across a device’s work and personal profiles, subject to user consent.',
    }),
  ),
  defaultPermissionPolicy: Schema.optionalKey(
    Schema.Literals(['PERMISSION_POLICY_UNSPECIFIED', 'PROMPT', 'GRANT', 'DENY']).annotate({
      description:
        'The default policy for all permissions requested by the app. If specified, this overrides the policy-level default_permission_policy which applies to all apps. It does not override the permission_grants which applies to all apps.',
    }),
  ),
  delegatedScopes: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'DELEGATED_SCOPE_UNSPECIFIED',
        'CERT_INSTALL',
        'MANAGED_CONFIGURATIONS',
        'BLOCK_UNINSTALL',
        'PERMISSION_GRANT',
        'PACKAGE_ACCESS',
        'ENABLE_SYSTEM_APP',
        'NETWORK_ACTIVITY_LOGS',
        'SECURITY_LOGS',
      ]),
    ).annotate({ description: 'The scopes delegated to the app from Android Device Policy.' }),
  ),
  disabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the app is disabled. When disabled, the app data is still preserved.',
    }),
  ),
  extensionConfig: Schema.optionalKey(
    ExtensionConfigSchema.annotate({
      description:
        'Configuration to enable this app as an extension app, with the capability of interacting with Android Device Policy offline.This field can be set for at most one app.',
    }),
  ),
  installType: Schema.optionalKey(
    Schema.Literals([
      'INSTALL_TYPE_UNSPECIFIED',
      'PREINSTALLED',
      'FORCE_INSTALLED',
      'BLOCKED',
      'AVAILABLE',
      'REQUIRED_FOR_SETUP',
      'KIOSK',
    ]).annotate({ description: 'The type of installation to perform.' }),
  ),
  lockTaskAllowed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the app is allowed to lock itself in full-screen mode. DEPRECATED. Use InstallType KIOSK or kioskCustomLauncherEnabled to configure a dedicated device.',
    }),
  ),
  managedConfiguration: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        'Managed configuration applied to the app. The format for the configuration is dictated by the ManagedProperty values supported by the app. Each field name in the managed configuration must match the key field of the ManagedProperty. The field value must be compatible with the type of the ManagedProperty: *type* *JSON value* BOOL true or false STRING string INTEGER number CHOICE string MULTISELECT array of strings HIDDEN string BUNDLE_ARRAY array of objects ',
    }),
  ),
  managedConfigurationTemplate: Schema.optionalKey(
    ManagedConfigurationTemplateSchema.annotate({
      description:
        'The managed configurations template for the app, saved from the managed configurations iframe. This field is ignored if managed_configuration is set.',
    }),
  ),
  minimumVersionCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The minimum version of the app that runs on the device. If set, the device attempts to update the app to at least this version code. If the app is not up-to-date, the device will contain a NonComplianceDetail with non_compliance_reason set to APP_NOT_UPDATED. The app must already be published to Google Play with a version code greater than or equal to this value. At most 20 apps may specify a minimum version code per policy.',
    }),
  ),
  packageName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The package name of the app. For example, com.google.android.youtube for the YouTube app.',
    }),
  ),
  permissionGrants: Schema.optionalKey(
    Schema.Array(PermissionGrantSchema).annotate({
      description:
        'Explicit permission grants or denials for the app. These values override the default_permission_policy and permission_grants which apply to all apps.',
    }),
  ),
  workProfileWidgets: Schema.optionalKey(
    Schema.Literals([
      'WORK_PROFILE_WIDGETS_UNSPECIFIED',
      'WORK_PROFILE_WIDGETS_ALLOWED',
      'WORK_PROFILE_WIDGETS_DISALLOWED',
    ]).annotate({
      description:
        'Specifies whether the app installed in the work profile is allowed to add widgets to the home screen.',
    }),
  ),
}).annotate({ description: 'Policy for an individual app.' })

export type ApplicationPolicy = Schema.Schema.Type<typeof ApplicationPolicySchema>

export const KeyedAppStateSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The creation time of the app state on the device.' }),
  ),
  data: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optionally, a machine-readable value to be read by the EMM. For example, setting values that the admin can choose to query against in the EMM console (e.g. “notify me if the battery_warning data < 10”).',
    }),
  ),
  key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The key for the app state. Acts as a point of reference for what the app is providing state for. For example, when providing managed configuration feedback, this key could be the managed configuration key.',
    }),
  ),
  lastUpdateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time the app state was most recently updated.' }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optionally, a free-form message string to explain the app state. If the state was triggered by a particular value (e.g. a managed configuration value), it should be included in the message.',
    }),
  ),
  severity: Schema.optionalKey(
    Schema.Literals(['SEVERITY_UNSPECIFIED', 'INFO', 'ERROR']).annotate({
      description: 'The severity of the app state.',
    }),
  ),
}).annotate({ description: 'Keyed app state reported by the app.' })

export type KeyedAppState = Schema.Schema.Type<typeof KeyedAppStateSchema>

export const ApplicationReportSchema = Schema.Struct({
  applicationSource: Schema.optionalKey(
    Schema.Literals([
      'APPLICATION_SOURCE_UNSPECIFIED',
      'SYSTEM_APP_FACTORY_VERSION',
      'SYSTEM_APP_UPDATED_VERSION',
      'INSTALLED_FROM_PLAY_STORE',
    ]).annotate({ description: 'The source of the package.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The display name of the app.' }),
  ),
  events: Schema.optionalKey(
    Schema.Array(ApplicationEventSchema).annotate({
      description: 'The list of app events which have occurred in the last 30 hours.',
    }),
  ),
  installerPackageName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The package name of the app that installed this app.' }),
  ),
  keyedAppStates: Schema.optionalKey(
    Schema.Array(KeyedAppStateSchema).annotate({
      description: 'List of keyed app states reported by the app.',
    }),
  ),
  packageName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Package name of the app.' }),
  ),
  packageSha256Hash: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The SHA-256 hash of the app's APK file, which can be used to verify the app hasn't been modified. Each byte of the hash value is represented as a two-digit hexadecimal number.",
    }),
  ),
  signingKeyCertFingerprints: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The SHA-1 hash of each android.content.pm.Signature (https://developer.android.com/reference/android/content/pm/Signature.html) associated with the app package. Each byte of each hash value is represented as a two-digit hexadecimal number.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['APPLICATION_STATE_UNSPECIFIED', 'REMOVED', 'INSTALLED']).annotate({
      description: 'Application state.',
    }),
  ),
  versionCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The app version code, which can be used to determine whether one version is more recent than another.',
    }),
  ),
  versionName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The app version as displayed to the user.' }),
  ),
}).annotate({ description: 'Information reported about an installed app.' })

export type ApplicationReport = Schema.Schema.Type<typeof ApplicationReportSchema>

export const ApplicationReportingSettingsSchema = Schema.Struct({
  includeRemovedApps: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether removed apps are included in application reports.',
    }),
  ),
}).annotate({ description: 'Settings controlling the behavior of application reports.' })

export type ApplicationReportingSettings = Schema.Schema.Type<
  typeof ApplicationReportingSettingsSchema
>

export const CertAuthorityInstalledEventSchema = Schema.Struct({
  certificate: Schema.optionalKey(
    Schema.String.annotate({ description: 'Subject of the certificate.' }),
  ),
  success: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the installation event succeeded.' }),
  ),
  userId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The user in which the certificate install event happened. Only available for devices running Android 11 and above.',
    }),
  ),
}).annotate({
  description:
    "A new root certificate was installed into the system's trusted credential storage. This is available device-wide on fully managed devices and within the work profile on organization-owned devices with a work profile.",
})

export type CertAuthorityInstalledEvent = Schema.Schema.Type<
  typeof CertAuthorityInstalledEventSchema
>

export const CertAuthorityRemovedEventSchema = Schema.Struct({
  certificate: Schema.optionalKey(
    Schema.String.annotate({ description: 'Subject of the certificate.' }),
  ),
  success: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the removal succeeded.' }),
  ),
  userId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The user in which the certificate removal event occurred. Only available for devices running Android 11 and above.',
    }),
  ),
}).annotate({
  description:
    "A root certificate was removed from the system's trusted credential storage. This is available device-wide on fully managed devices and within the work profile on organization-owned devices with a work profile.",
})

export type CertAuthorityRemovedEvent = Schema.Schema.Type<typeof CertAuthorityRemovedEventSchema>

export const CertValidationFailureEventSchema = Schema.Struct({
  failureReason: Schema.optionalKey(
    Schema.String.annotate({ description: 'The reason why certification validation failed.' }),
  ),
}).annotate({
  description:
    'An X.509v3 certificate failed to validate, currently this validation is performed on the Wi-FI access point and failure may be due to a mismatch upon server certificate validation. However it may in the future include other validation events of an X.509v3 certificate.',
})

export type CertValidationFailureEvent = Schema.Schema.Type<typeof CertValidationFailureEventSchema>

export const ConnectEventSchema = Schema.Struct({
  destinationIpAddress: Schema.optionalKey(
    Schema.String.annotate({ description: 'The destination IP address of the connect call.' }),
  ),
  destinationPort: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The destination port of the connect call.',
    }),
  ),
  packageName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The package name of the UID that performed the connect call.',
    }),
  ),
}).annotate({
  description: 'A TCP connect event was initiated through the standard network stack.',
})

export type ConnectEvent = Schema.Schema.Type<typeof ConnectEventSchema>

export const CryptoSelfTestCompletedEventSchema = Schema.Struct({
  success: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the test succeeded.' }),
  ),
}).annotate({
  description:
    'Validates whether Android’s built-in cryptographic library (BoringSSL) is valid. Should always succeed on device boot, if it fails, the device should be considered untrusted.',
})

export type CryptoSelfTestCompletedEvent = Schema.Schema.Type<
  typeof CryptoSelfTestCompletedEventSchema
>

export const DnsEventSchema = Schema.Struct({
  hostname: Schema.optionalKey(
    Schema.String.annotate({ description: 'The hostname that was looked up.' }),
  ),
  ipAddresses: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The (possibly truncated) list of the IP addresses returned for DNS lookup (max 10 IPv4 or IPv6 addresses).',
    }),
  ),
  packageName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The package name of the UID that performed the DNS lookup.',
    }),
  ),
  totalIpAddressesReturned: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The number of IP addresses returned from the DNS lookup event. May be higher than the amount of ip_addresses if there were too many addresses to log.',
    }),
  ),
}).annotate({ description: 'A DNS lookup event was initiated through the standard network stack.' })

export type DnsEvent = Schema.Schema.Type<typeof DnsEventSchema>

export const FilePulledEventSchema = Schema.Struct({
  filePath: Schema.optionalKey(
    Schema.String.annotate({ description: 'The path of the file being pulled.' }),
  ),
}).annotate({ description: 'A file was downloaded from the device.' })

export type FilePulledEvent = Schema.Schema.Type<typeof FilePulledEventSchema>

export const FilePushedEventSchema = Schema.Struct({
  filePath: Schema.optionalKey(
    Schema.String.annotate({ description: 'The path of the file being pushed.' }),
  ),
}).annotate({ description: 'A file was uploaded onto the device.' })

export type FilePushedEvent = Schema.Schema.Type<typeof FilePushedEventSchema>

export const KeyDestructionEventSchema = Schema.Struct({
  applicationUid: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'UID of the application which owns the key.',
    }),
  ),
  keyAlias: Schema.optionalKey(Schema.String.annotate({ description: 'Alias of the key.' })),
  success: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the operation was successful.' }),
  ),
}).annotate({
  description:
    'A cryptographic key including user installed, admin installed and system maintained private key is removed from the device either by the user or management. This is available device-wide on fully managed devices and within the work profile on organization-owned devices with a work profile.',
})

export type KeyDestructionEvent = Schema.Schema.Type<typeof KeyDestructionEventSchema>

export const KeyGeneratedEventSchema = Schema.Struct({
  applicationUid: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'UID of the application which generated the key.',
    }),
  ),
  keyAlias: Schema.optionalKey(Schema.String.annotate({ description: 'Alias of the key.' })),
  success: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the operation was successful.' }),
  ),
}).annotate({
  description:
    'A cryptographic key including user installed, admin installed and system maintained private key is installed on the device either by the user or management.This is available device-wide on fully managed devices and within the work profile on organization-owned devices with a work profile.',
})

export type KeyGeneratedEvent = Schema.Schema.Type<typeof KeyGeneratedEventSchema>

export const KeyImportEventSchema = Schema.Struct({
  applicationUid: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'UID of the application which imported the key',
    }),
  ),
  keyAlias: Schema.optionalKey(Schema.String.annotate({ description: 'Alias of the key.' })),
  success: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the operation was successful.' }),
  ),
}).annotate({
  description:
    'A cryptographic key including user installed, admin installed and system maintained private key is imported on the device either by the user or management. This is available device-wide on fully managed devices and within the work profile on organization-owned devices with a work profile.',
})

export type KeyImportEvent = Schema.Schema.Type<typeof KeyImportEventSchema>

export const KeyIntegrityViolationEventSchema = Schema.Struct({
  applicationUid: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'UID of the application which owns the key',
    }),
  ),
  keyAlias: Schema.optionalKey(Schema.String.annotate({ description: 'Alias of the key.' })),
}).annotate({
  description:
    'A cryptographic key including user installed, admin installed and system maintained private key is determined to be corrupted due to storage corruption, hardware failure or some OS issue. This is available device-wide on fully managed devices and within the work profile on organization-owned devices with a work profile.',
})

export type KeyIntegrityViolationEvent = Schema.Schema.Type<typeof KeyIntegrityViolationEventSchema>

export const KeyguardDismissAuthAttemptEventSchema = Schema.Struct({
  strongAuthMethodUsed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether a strong form of authentication (password, PIN, or pattern) was used to unlock device.',
    }),
  ),
  success: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the unlock attempt was successful.' }),
  ),
}).annotate({ description: 'An attempt was made to unlock the device.' })

export type KeyguardDismissAuthAttemptEvent = Schema.Schema.Type<
  typeof KeyguardDismissAuthAttemptEventSchema
>

export const KeyguardDismissedEventSchema = Schema.Struct({}).annotate({
  description: 'The keyguard was dismissed. Intentionally empty.',
})

export type KeyguardDismissedEvent = Schema.Schema.Type<typeof KeyguardDismissedEventSchema>

export const KeyguardSecuredEventSchema = Schema.Struct({}).annotate({
  description: 'The device was locked either by user or timeout. Intentionally empty.',
})

export type KeyguardSecuredEvent = Schema.Schema.Type<typeof KeyguardSecuredEventSchema>

export const LogBufferSizeCriticalEventSchema = Schema.Struct({}).annotate({
  description:
    'The usageLog buffer on the device has reached 90% of its capacity, therefore older events may be dropped. Intentionally empty.',
})

export type LogBufferSizeCriticalEvent = Schema.Schema.Type<typeof LogBufferSizeCriticalEventSchema>

export const LoggingStartedEventSchema = Schema.Struct({}).annotate({
  description: 'usageLog policy has been enabled. Intentionally empty.',
})

export type LoggingStartedEvent = Schema.Schema.Type<typeof LoggingStartedEventSchema>

export const LoggingStoppedEventSchema = Schema.Struct({}).annotate({
  description: 'usageLog policy has been disabled. Intentionally empty.',
})

export type LoggingStoppedEvent = Schema.Schema.Type<typeof LoggingStoppedEventSchema>

export const MediaMountEventSchema = Schema.Struct({
  mountPoint: Schema.optionalKey(Schema.String.annotate({ description: 'Mount point.' })),
  volumeLabel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Volume label. Redacted to empty string on organization-owned managed profile devices.',
    }),
  ),
}).annotate({ description: 'Removable media was mounted.' })

export type MediaMountEvent = Schema.Schema.Type<typeof MediaMountEventSchema>

export const MediaUnmountEventSchema = Schema.Struct({
  mountPoint: Schema.optionalKey(Schema.String.annotate({ description: 'Mount point.' })),
  volumeLabel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Volume label. Redacted to empty string on organization-owned managed profile devices.',
    }),
  ),
}).annotate({ description: 'Removable media was unmounted.' })

export type MediaUnmountEvent = Schema.Schema.Type<typeof MediaUnmountEventSchema>

export const OsShutdownEventSchema = Schema.Struct({}).annotate({
  description: 'Device was shutdown. Intentionally empty.',
})

export type OsShutdownEvent = Schema.Schema.Type<typeof OsShutdownEventSchema>

export const OsStartupEventSchema = Schema.Struct({
  verifiedBootState: Schema.optionalKey(
    Schema.Literals(['VERIFIED_BOOT_STATE_UNSPECIFIED', 'GREEN', 'YELLOW', 'ORANGE']).annotate({
      description: 'Verified Boot state.',
    }),
  ),
  verityMode: Schema.optionalKey(
    Schema.Literals(['DM_VERITY_MODE_UNSPECIFIED', 'ENFORCING', 'IO_ERROR', 'DISABLED']).annotate({
      description: 'dm-verity mode.',
    }),
  ),
}).annotate({ description: 'Device was started.' })

export type OsStartupEvent = Schema.Schema.Type<typeof OsStartupEventSchema>

export const RemoteLockEventSchema = Schema.Struct({
  adminPackageName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Package name of the admin app requesting the change.' }),
  ),
  adminUserId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'User ID of the admin app from the which the change was requested.',
    }),
  ),
  targetUserId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'User ID in which the change was requested in.',
    }),
  ),
}).annotate({ description: 'The device or profile has been remotely locked via the LOCK command.' })

export type RemoteLockEvent = Schema.Schema.Type<typeof RemoteLockEventSchema>

export const WipeFailureEventSchema = Schema.Struct({}).annotate({
  description:
    'The work profile or company-owned device failed to wipe when requested. This could be user initiated or admin initiated e.g. delete was received. Intentionally empty.',
})

export type WipeFailureEvent = Schema.Schema.Type<typeof WipeFailureEventSchema>

export const UsageLogEventSchema = Schema.Struct({
  adbShellCommandEvent: Schema.optionalKey(
    AdbShellCommandEventSchema.annotate({
      description:
        'A shell command was issued over ADB via “adb shell command”. Part of SECURITY_LOGS.',
    }),
  ),
  adbShellInteractiveEvent: Schema.optionalKey(
    AdbShellInteractiveEventSchema.annotate({
      description: 'An ADB interactive shell was opened via “adb shell”. Part of SECURITY_LOGS.',
    }),
  ),
  appProcessStartEvent: Schema.optionalKey(
    AppProcessStartEventSchema.annotate({
      description: 'An app process was started. Part of SECURITY_LOGS.',
    }),
  ),
  certAuthorityInstalledEvent: Schema.optionalKey(
    CertAuthorityInstalledEventSchema.annotate({
      description:
        "A new root certificate was installed into the system's trusted credential storage. Part of SECURITY_LOGS.",
    }),
  ),
  certAuthorityRemovedEvent: Schema.optionalKey(
    CertAuthorityRemovedEventSchema.annotate({
      description:
        "A root certificate was removed from the system's trusted credential storage. Part of SECURITY_LOGS.",
    }),
  ),
  certValidationFailureEvent: Schema.optionalKey(
    CertValidationFailureEventSchema.annotate({
      description:
        'An X.509v3 certificate failed to validate, currently this validation is performed on the Wi-FI access point and failure may be due to a mismatch upon server certificate validation. However it may in the future include other validation events of an X.509v3 certificate. Part of SECURITY_LOGS.',
    }),
  ),
  connectEvent: Schema.optionalKey(
    ConnectEventSchema.annotate({
      description:
        'A TCP connect event was initiated through the standard network stack. Part of NETWORK_ACTIVITY_LOGS.',
    }),
  ),
  cryptoSelfTestCompletedEvent: Schema.optionalKey(
    CryptoSelfTestCompletedEventSchema.annotate({
      description:
        'Validates whether Android’s built-in cryptographic library (BoringSSL) is valid. Should always succeed on device boot, if it fails, the device should be considered untrusted. Part of SECURITY_LOGS.',
    }),
  ),
  dnsEvent: Schema.optionalKey(
    DnsEventSchema.annotate({
      description:
        'A DNS lookup event was initiated through the standard network stack. Part of NETWORK_ACTIVITY_LOGS.',
    }),
  ),
  eventId: Schema.optionalKey(Schema.String.annotate({ description: 'Unique id of the event.' })),
  eventTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Device timestamp when the event was logged.' }),
  ),
  eventType: Schema.optionalKey(
    Schema.Literals([
      'EVENT_TYPE_UNSPECIFIED',
      'ADB_SHELL_COMMAND',
      'ADB_SHELL_INTERACTIVE',
      'APP_PROCESS_START',
      'KEYGUARD_DISMISSED',
      'KEYGUARD_DISMISS_AUTH_ATTEMPT',
      'KEYGUARD_SECURED',
      'FILE_PULLED',
      'FILE_PUSHED',
      'CERT_AUTHORITY_INSTALLED',
      'CERT_AUTHORITY_REMOVED',
      'CERT_VALIDATION_FAILURE',
      'CRYPTO_SELF_TEST_COMPLETED',
      'KEY_DESTRUCTION',
      'KEY_GENERATED',
      'KEY_IMPORT',
      'KEY_INTEGRITY_VIOLATION',
      'LOGGING_STARTED',
      'LOGGING_STOPPED',
      'LOG_BUFFER_SIZE_CRITICAL',
      'MEDIA_MOUNT',
      'MEDIA_UNMOUNT',
      'OS_SHUTDOWN',
      'OS_STARTUP',
      'REMOTE_LOCK',
      'WIPE_FAILURE',
      'CONNECT',
      'DNS',
    ]).annotate({
      description:
        'The particular usage log event type that was reported on the device. Use this to determine which event field to access.',
    }),
  ),
  filePulledEvent: Schema.optionalKey(
    FilePulledEventSchema.annotate({
      description: 'A file was downloaded from the device. Part of SECURITY_LOGS.',
    }),
  ),
  filePushedEvent: Schema.optionalKey(
    FilePushedEventSchema.annotate({
      description: 'A file was uploaded onto the device. Part of SECURITY_LOGS.',
    }),
  ),
  keyDestructionEvent: Schema.optionalKey(
    KeyDestructionEventSchema.annotate({
      description:
        'A cryptographic key including user installed, admin installed and system maintained private key is removed from the device either by the user or management. Part of SECURITY_LOGS.',
    }),
  ),
  keyGeneratedEvent: Schema.optionalKey(
    KeyGeneratedEventSchema.annotate({
      description:
        'A cryptographic key including user installed, admin installed and system maintained private key is installed on the device either by the user or management. Part of SECURITY_LOGS.',
    }),
  ),
  keyImportEvent: Schema.optionalKey(
    KeyImportEventSchema.annotate({
      description:
        'A cryptographic key including user installed, admin installed and system maintained private key is imported on the device either by the user or management. Part of SECURITY_LOGS.',
    }),
  ),
  keyIntegrityViolationEvent: Schema.optionalKey(
    KeyIntegrityViolationEventSchema.annotate({
      description:
        'A cryptographic key including user installed, admin installed and system maintained private key is determined to be corrupted due to storage corruption, hardware failure or some OS issue. Part of SECURITY_LOGS.',
    }),
  ),
  keyguardDismissAuthAttemptEvent: Schema.optionalKey(
    KeyguardDismissAuthAttemptEventSchema.annotate({
      description: 'An attempt was made to unlock the device. Part of SECURITY_LOGS.',
    }),
  ),
  keyguardDismissedEvent: Schema.optionalKey(
    KeyguardDismissedEventSchema.annotate({
      description: 'The keyguard was dismissed. Part of SECURITY_LOGS.',
    }),
  ),
  keyguardSecuredEvent: Schema.optionalKey(
    KeyguardSecuredEventSchema.annotate({
      description: 'The device was locked either by user or timeout. Part of SECURITY_LOGS.',
    }),
  ),
  logBufferSizeCriticalEvent: Schema.optionalKey(
    LogBufferSizeCriticalEventSchema.annotate({
      description:
        'The audit log buffer has reached 90% of its capacity, therefore older events may be dropped. Part of SECURITY_LOGS.',
    }),
  ),
  loggingStartedEvent: Schema.optionalKey(
    LoggingStartedEventSchema.annotate({
      description: 'usageLog policy has been enabled. Part of SECURITY_LOGS.',
    }),
  ),
  loggingStoppedEvent: Schema.optionalKey(
    LoggingStoppedEventSchema.annotate({
      description: 'usageLog policy has been disabled. Part of SECURITY_LOGS.',
    }),
  ),
  mediaMountEvent: Schema.optionalKey(
    MediaMountEventSchema.annotate({
      description: 'Removable media was mounted. Part of SECURITY_LOGS.',
    }),
  ),
  mediaUnmountEvent: Schema.optionalKey(
    MediaUnmountEventSchema.annotate({
      description: 'Removable media was unmounted. Part of SECURITY_LOGS.',
    }),
  ),
  osShutdownEvent: Schema.optionalKey(
    OsShutdownEventSchema.annotate({ description: 'Device was shutdown. Part of SECURITY_LOGS.' }),
  ),
  osStartupEvent: Schema.optionalKey(
    OsStartupEventSchema.annotate({ description: 'Device was started. Part of SECURITY_LOGS.' }),
  ),
  remoteLockEvent: Schema.optionalKey(
    RemoteLockEventSchema.annotate({
      description:
        'The device or profile has been remotely locked via the LOCK command. Part of SECURITY_LOGS.',
    }),
  ),
  wipeFailureEvent: Schema.optionalKey(
    WipeFailureEventSchema.annotate({
      description:
        'The work profile or company-owned device failed to wipe when requested. This could be user initiated or admin initiated e.g. delete was received. Part of SECURITY_LOGS.',
    }),
  ),
}).annotate({ description: 'An event logged on the device.' })

export type UsageLogEvent = Schema.Schema.Type<typeof UsageLogEventSchema>

export const BatchUsageLogEventsSchema = Schema.Struct({
  device: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the device in the form ‘enterprises/{enterpriseId}/devices/{deviceId}’',
    }),
  ),
  retrievalTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The device timestamp when the batch of events were collected from the device.',
    }),
  ),
  usageLogEvents: Schema.optionalKey(
    Schema.Array(UsageLogEventSchema).annotate({
      description:
        'The list of UsageLogEvent that were reported by the device, sorted chronologically by the event time.',
    }),
  ),
  user: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the user that owns this device in the form ‘enterprises/{enterpriseId}/users/{userId}’.',
    }),
  ),
}).annotate({ description: 'Batched event logs of events from the device.' })

export type BatchUsageLogEvents = Schema.Schema.Type<typeof BatchUsageLogEventsSchema>

export const BlockActionSchema = Schema.Struct({
  blockAfterDays: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of days the policy is non-compliant before the device or work profile is blocked. To block access immediately, set to 0. blockAfterDays must be less than wipeAfterDays.',
    }),
  ),
  blockScope: Schema.optionalKey(
    Schema.Literals([
      'BLOCK_SCOPE_UNSPECIFIED',
      'BLOCK_SCOPE_WORK_PROFILE',
      'BLOCK_SCOPE_DEVICE',
    ]).annotate({
      description:
        'Specifies the scope of this BlockAction. Only applicable to devices that are company-owned.',
    }),
  ),
}).annotate({
  description:
    'An action to block access to apps and data on a fully managed device or in a work profile. This action also triggers a device or work profile to displays a user-facing notification with information (where possible) on how to correct the compliance issue. Note: wipeAction must also be specified.',
})

export type BlockAction = Schema.Schema.Type<typeof BlockActionSchema>

export const ChoosePrivateKeyRuleSchema = Schema.Struct({
  packageNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The package names to which this rule applies. The hash of the signing certificate for each app is verified against the hash provided by Play. If no package names are specified, then the alias is provided to all apps that call KeyChain.choosePrivateKeyAlias (https://developer.android.com/reference/android/security/KeyChain#choosePrivateKeyAlias%28android.app.Activity,%20android.security.KeyChainAliasCallback,%20java.lang.String[],%20java.security.Principal[],%20java.lang.String,%20int,%20java.lang.String%29) or any overloads (but not without calling KeyChain.choosePrivateKeyAlias, even on Android 11 and above). Any app with the same Android UID as a package specified here will have access when they call KeyChain.choosePrivateKeyAlias.',
    }),
  ),
  privateKeyAlias: Schema.optionalKey(
    Schema.String.annotate({ description: 'The alias of the private key to be used.' }),
  ),
  urlPattern: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL pattern to match against the URL of the request. If not set or empty, it matches all URLs. This uses the regular expression syntax of java.util.regex.Pattern.',
    }),
  ),
}).annotate({
  description:
    "Controls apps' access to private keys. The rule determines which private key, if any, Android Device Policy grants to the specified app. Access is granted either when the app calls KeyChain.choosePrivateKeyAlias (https://developer.android.com/reference/android/security/KeyChain#choosePrivateKeyAlias%28android.app.Activity,%20android.security.KeyChainAliasCallback,%20java.lang.String[],%20java.security.Principal[],%20java.lang.String,%20int,%20java.lang.String%29) (or any overloads) to request a private key alias for a given URL, or for rules that are not URL-specific (that is, if urlPattern is not set, or set to the empty string or .*) on Android 11 and above, directly so that the app can call KeyChain.getPrivateKey (https://developer.android.com/reference/android/security/KeyChain#getPrivateKey%28android.content.Context,%20java.lang.String%29), without first having to call KeyChain.choosePrivateKeyAlias.When an app calls KeyChain.choosePrivateKeyAlias if more than one choosePrivateKeyRules matches, the last matching rule defines which key alias to return.",
})

export type ChoosePrivateKeyRule = Schema.Schema.Type<typeof ChoosePrivateKeyRuleSchema>

export const ClearAppsDataParamsSchema = Schema.Struct({
  packageNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The package names of the apps whose data will be cleared when the command is executed.',
    }),
  ),
}).annotate({
  description:
    'Parameters associated with the CLEAR_APP_DATA command to clear the data of specified apps from the device.',
})

export type ClearAppsDataParams = Schema.Schema.Type<typeof ClearAppsDataParamsSchema>

export const PerAppResultSchema = Schema.Struct({
  clearingResult: Schema.optionalKey(
    Schema.Literals([
      'CLEARING_RESULT_UNSPECIFIED',
      'SUCCESS',
      'APP_NOT_FOUND',
      'APP_PROTECTED',
      'API_LEVEL',
    ]).annotate({ description: 'The result of an attempt to clear the data of a single app.' }),
  ),
}).annotate({ description: 'The result of an attempt to clear the data of a single app.' })

export type PerAppResult = Schema.Schema.Type<typeof PerAppResultSchema>

export const ClearAppsDataStatusSchema = Schema.Struct({
  results: Schema.optionalKey(
    Schema.Record(Schema.String, PerAppResultSchema).annotate({
      description:
        'The per-app results, a mapping from package names to the respective clearing result.',
    }),
  ),
}).annotate({
  description:
    'Status of the CLEAR_APP_DATA command to clear the data of specified apps from the device.',
})

export type ClearAppsDataStatus = Schema.Schema.Type<typeof ClearAppsDataStatusSchema>

export const CommandSchema = Schema.Struct({
  clearAppsDataParams: Schema.optionalKey(
    ClearAppsDataParamsSchema.annotate({
      description:
        'Parameters for the CLEAR_APP_DATA command to clear the data of specified apps from the device. See ClearAppsDataParams. If this is set, then it is suggested that type should not be set. In this case, the server automatically sets it to CLEAR_APP_DATA. It is also acceptable to explicitly set type to CLEAR_APP_DATA.',
    }),
  ),
  clearAppsDataStatus: Schema.optionalKey(
    ClearAppsDataStatusSchema.annotate({
      description:
        'Output only. Status of the CLEAR_APP_DATA command to clear the data of specified apps from the device. See ClearAppsDataStatus.',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The timestamp at which the command was created. The timestamp is automatically generated by the server.',
    }),
  ),
  duration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The duration for which the command is valid. The command will expire if not executed by the device during this time. The default duration if unspecified is ten minutes. There is no maximum duration.',
    }),
  ),
  errorCode: Schema.optionalKey(
    Schema.Literals([
      'COMMAND_ERROR_CODE_UNSPECIFIED',
      'UNKNOWN',
      'API_LEVEL',
      'MANAGEMENT_MODE',
      'INVALID_VALUE',
      'UNSUPPORTED',
    ]).annotate({
      description:
        'If the command failed, an error code explaining the failure. This is not set when the command is cancelled by the caller.',
    }),
  ),
  newPassword: Schema.optionalKey(
    Schema.String.annotate({
      description: 'For commands of type RESET_PASSWORD, optionally specifies the new password.',
    }),
  ),
  resetPasswordFlags: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'RESET_PASSWORD_FLAG_UNSPECIFIED',
        'REQUIRE_ENTRY',
        'DO_NOT_ASK_CREDENTIALS_ON_BOOT',
        'LOCK_NOW',
      ]),
    ).annotate({ description: 'For commands of type RESET_PASSWORD, optionally specifies flags.' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'COMMAND_TYPE_UNSPECIFIED',
      'LOCK',
      'RESET_PASSWORD',
      'REBOOT',
      'RELINQUISH_OWNERSHIP',
      'CLEAR_APP_DATA',
    ]).annotate({ description: 'The type of the command.' }),
  ),
  userName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the user that owns the device in the form enterprises/{enterpriseId}/users/{userId}. This is automatically generated by the server based on the device the command is sent to.',
    }),
  ),
}).annotate({ description: 'A command.' })

export type Command = Schema.Schema.Type<typeof CommandSchema>

export const CommonCriteriaModeInfoSchema = Schema.Struct({
  commonCriteriaModeStatus: Schema.optionalKey(
    Schema.Literals([
      'COMMON_CRITERIA_MODE_STATUS_UNKNOWN',
      'COMMON_CRITERIA_MODE_DISABLED',
      'COMMON_CRITERIA_MODE_ENABLED',
    ]).annotate({ description: 'Whether Common Criteria Mode is enabled.' }),
  ),
}).annotate({
  description:
    "Information about Common Criteria Mode—security standards defined in the Common Criteria for Information Technology Security Evaluation (https://www.commoncriteriaportal.org/) (CC).This information is only available if statusReportingSettings.commonCriteriaModeEnabled is true in the device's policy.",
})

export type CommonCriteriaModeInfo = Schema.Schema.Type<typeof CommonCriteriaModeInfoSchema>

export const NonComplianceDetailConditionSchema = Schema.Struct({
  nonComplianceReason: Schema.optionalKey(
    Schema.Literals([
      'NON_COMPLIANCE_REASON_UNSPECIFIED',
      'API_LEVEL',
      'MANAGEMENT_MODE',
      'USER_ACTION',
      'INVALID_VALUE',
      'APP_NOT_INSTALLED',
      'UNSUPPORTED',
      'APP_INSTALLED',
      'PENDING',
      'APP_INCOMPATIBLE',
      'APP_NOT_UPDATED',
    ]).annotate({
      description:
        'The reason the device is not in compliance with the setting. If not set, then this condition matches any reason.',
    }),
  ),
  packageName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The package name of the app that's out of compliance. If not set, then this condition matches any package name.",
    }),
  ),
  settingName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the policy setting. This is the JSON field name of a top-level Policy field. If not set, then this condition matches any setting name.',
    }),
  ),
}).annotate({
  description:
    'A compliance rule condition which is satisfied if there exists any matching NonComplianceDetail for the device. A NonComplianceDetail matches a NonComplianceDetailCondition if all the fields which are set within the NonComplianceDetailCondition match the corresponding NonComplianceDetail fields.',
})

export type NonComplianceDetailCondition = Schema.Schema.Type<
  typeof NonComplianceDetailConditionSchema
>

export const ComplianceRuleSchema = Schema.Struct({
  apiLevelCondition: Schema.optionalKey(
    ApiLevelConditionSchema.annotate({
      description:
        "A condition which is satisfied if the Android Framework API level on the device doesn't meet a minimum requirement.",
    }),
  ),
  disableApps: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If set to true, the rule includes a mitigating action to disable apps so that the device is effectively disabled, but app data is preserved. If the device is running an app in locked task mode, the app will be closed and a UI showing the reason for non-compliance will be displayed.',
    }),
  ),
  nonComplianceDetailCondition: Schema.optionalKey(
    NonComplianceDetailConditionSchema.annotate({
      description:
        'A condition which is satisfied if there exists any matching NonComplianceDetail for the device.',
    }),
  ),
  packageNamesToDisable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'If set, the rule includes a mitigating action to disable apps specified in the list, but app data is preserved.',
    }),
  ),
}).annotate({
  description:
    'A rule declaring which mitigating actions to take when a device is not compliant with its policy. For every rule, there is always an implicit mitigating action to set policy_compliant to false for the Device resource, and display a message on the device indicating that the device is not compliant with its policy. Other mitigating actions may optionally be taken as well, depending on the field values in the rule.',
})

export type ComplianceRule = Schema.Schema.Type<typeof ComplianceRuleSchema>

export const ContactInfoSchema = Schema.Struct({
  contactEmail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Email address for a point of contact, which will be used to send important announcements related to managed Google Play.',
    }),
  ),
  dataProtectionOfficerEmail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The email of the data protection officer. The email is validated but not verified.',
    }),
  ),
  dataProtectionOfficerName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the data protection officer.' }),
  ),
  dataProtectionOfficerPhone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The phone number of the data protection officer The phone number is validated but not verified.',
    }),
  ),
  euRepresentativeEmail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The email of the EU representative. The email is validated but not verified.',
    }),
  ),
  euRepresentativeName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the EU representative.' }),
  ),
  euRepresentativePhone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The phone number of the EU representative. The phone number is validated but not verified.',
    }),
  ),
}).annotate({ description: 'Contact details for managed Google Play enterprises.' })

export type ContactInfo = Schema.Schema.Type<typeof ContactInfoSchema>

export const ContentProviderEndpointSchema = Schema.Struct({
  packageName: Schema.optionalKey(
    Schema.String.annotate({ description: 'This feature is not generally available.' }),
  ),
  signingCertsSha256: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Required. This feature is not generally available.',
    }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({ description: 'This feature is not generally available.' }),
  ),
}).annotate({ description: 'This feature is not generally available.' })

export type ContentProviderEndpoint = Schema.Schema.Type<typeof ContentProviderEndpointSchema>

export const CrossProfilePoliciesSchema = Schema.Struct({
  crossProfileCopyPaste: Schema.optionalKey(
    Schema.Literals([
      'CROSS_PROFILE_COPY_PASTE_UNSPECIFIED',
      'COPY_FROM_WORK_TO_PERSONAL_DISALLOWED',
      'CROSS_PROFILE_COPY_PASTE_ALLOWED',
    ]).annotate({
      description:
        'Whether text copied from one profile (personal or work) can be pasted in the other profile.',
    }),
  ),
  crossProfileDataSharing: Schema.optionalKey(
    Schema.Literals([
      'CROSS_PROFILE_DATA_SHARING_UNSPECIFIED',
      'CROSS_PROFILE_DATA_SHARING_DISALLOWED',
      'DATA_SHARING_FROM_WORK_TO_PERSONAL_DISALLOWED',
      'CROSS_PROFILE_DATA_SHARING_ALLOWED',
    ]).annotate({
      description:
        'Whether data from one profile (personal or work) can be shared with apps in the other profile. Specifically controls simple data sharing via intents. Management of other cross-profile communication channels, such as contact search, copy/paste, or connected work & personal apps, are configured separately.',
    }),
  ),
  showWorkContactsInPersonalProfile: Schema.optionalKey(
    Schema.Literals([
      'SHOW_WORK_CONTACTS_IN_PERSONAL_PROFILE_UNSPECIFIED',
      'SHOW_WORK_CONTACTS_IN_PERSONAL_PROFILE_DISALLOWED',
      'SHOW_WORK_CONTACTS_IN_PERSONAL_PROFILE_ALLOWED',
    ]).annotate({
      description:
        'Whether contacts stored in the work profile can be shown in personal profile contact searches and incoming calls.',
    }),
  ),
  workProfileWidgetsDefault: Schema.optionalKey(
    Schema.Literals([
      'WORK_PROFILE_WIDGETS_DEFAULT_UNSPECIFIED',
      'WORK_PROFILE_WIDGETS_DEFAULT_ALLOWED',
      'WORK_PROFILE_WIDGETS_DEFAULT_DISALLOWED',
    ]).annotate({
      description:
        'Specifies the default behaviour for work profile widgets. If the policy does not specify work_profile_widgets for a specific application, it will behave according to the value specified here.',
    }),
  ),
}).annotate({ description: 'Cross-profile policies applied on the device.' })

export type CrossProfilePolicies = Schema.Schema.Type<typeof CrossProfilePoliciesSchema>

export const DateSchema = Schema.Struct({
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
    'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: A full date, with non-zero year, month, and day values. A month and day, with a zero year (for example, an anniversary). A year on its own, with a zero month and a zero day. A year and month, with a zero day (for example, a credit card expiration date).Related types: google.type.TimeOfDay google.type.DateTime google.protobuf.Timestamp',
})

export type Date = Schema.Schema.Type<typeof DateSchema>

export const PasswordRequirementsSchema = Schema.Struct({
  maximumFailedPasswordsForWipe: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of incorrect device-unlock passwords that can be entered before a device is wiped. A value of 0 means there is no restriction.',
    }),
  ),
  passwordExpirationTimeout: Schema.optionalKey(
    Schema.String.annotate({ description: 'Password expiration timeout.' }),
  ),
  passwordHistoryLength: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "The length of the password history. After setting this field, the user won't be able to enter a new password that is the same as any password in the history. A value of 0 means there is no restriction.",
    }),
  ),
  passwordMinimumLength: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The minimum allowed password length. A value of 0 means there is no restriction. Only enforced when password_quality is NUMERIC, NUMERIC_COMPLEX, ALPHABETIC, ALPHANUMERIC, or COMPLEX.',
    }),
  ),
  passwordMinimumLetters: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Minimum number of letters required in the password. Only enforced when password_quality is COMPLEX.',
    }),
  ),
  passwordMinimumLowerCase: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Minimum number of lower case letters required in the password. Only enforced when password_quality is COMPLEX.',
    }),
  ),
  passwordMinimumNonLetter: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Minimum number of non-letter characters (numerical digits or symbols) required in the password. Only enforced when password_quality is COMPLEX.',
    }),
  ),
  passwordMinimumNumeric: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Minimum number of numerical digits required in the password. Only enforced when password_quality is COMPLEX.',
    }),
  ),
  passwordMinimumSymbols: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Minimum number of symbols required in the password. Only enforced when password_quality is COMPLEX.',
    }),
  ),
  passwordMinimumUpperCase: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Minimum number of upper case letters required in the password. Only enforced when password_quality is COMPLEX.',
    }),
  ),
  passwordQuality: Schema.optionalKey(
    Schema.Literals([
      'PASSWORD_QUALITY_UNSPECIFIED',
      'BIOMETRIC_WEAK',
      'SOMETHING',
      'NUMERIC',
      'NUMERIC_COMPLEX',
      'ALPHABETIC',
      'ALPHANUMERIC',
      'COMPLEX',
      'COMPLEXITY_LOW',
      'COMPLEXITY_MEDIUM',
      'COMPLEXITY_HIGH',
    ]).annotate({ description: 'The required password quality.' }),
  ),
  passwordScope: Schema.optionalKey(
    Schema.Literals(['SCOPE_UNSPECIFIED', 'SCOPE_DEVICE', 'SCOPE_PROFILE']).annotate({
      description: 'The scope that the password requirement applies to.',
    }),
  ),
  requirePasswordUnlock: Schema.optionalKey(
    Schema.Literals([
      'REQUIRE_PASSWORD_UNLOCK_UNSPECIFIED',
      'USE_DEFAULT_DEVICE_TIMEOUT',
      'REQUIRE_EVERY_DAY',
    ]).annotate({
      description:
        'The length of time after a device or work profile is unlocked using a strong form of authentication (password, PIN, pattern) that it can be unlocked using any other authentication method (e.g. fingerprint, trust agents, face). After the specified time period elapses, only strong forms of authentication can be used to unlock the device or work profile.',
    }),
  ),
  unifiedLockSettings: Schema.optionalKey(
    Schema.Literals([
      'UNIFIED_LOCK_SETTINGS_UNSPECIFIED',
      'ALLOW_UNIFIED_WORK_AND_PERSONAL_LOCK',
      'REQUIRE_SEPARATE_WORK_LOCK',
    ]).annotate({
      description:
        'Controls whether a unified lock is allowed for the device and the work profile, on devices running Android 9 and above with a work profile. This can be set only if password_scope is set to SCOPE_PROFILE, the policy will be rejected otherwise. If user has not set a separate work lock and this field is set to REQUIRE_SEPARATE_WORK_LOCK, a NonComplianceDetail is reported with nonComplianceReason set to USER_ACTION.',
    }),
  ),
}).annotate({ description: 'Requirements for the password used to unlock a device.' })

export type PasswordRequirements = Schema.Schema.Type<typeof PasswordRequirementsSchema>

export const DeviceSettingsSchema = Schema.Struct({
  adbEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether ADB (https://developer.android.com/studio/command-line/adb.html) is enabled on the device.',
    }),
  ),
  developmentSettingsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether developer mode is enabled on the device.' }),
  ),
  encryptionStatus: Schema.optionalKey(
    Schema.Literals([
      'ENCRYPTION_STATUS_UNSPECIFIED',
      'UNSUPPORTED',
      'INACTIVE',
      'ACTIVATING',
      'ACTIVE',
      'ACTIVE_DEFAULT_KEY',
      'ACTIVE_PER_USER',
    ]).annotate({ description: 'Encryption status from DevicePolicyManager.' }),
  ),
  isDeviceSecure: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the device is secured with PIN/password.' }),
  ),
  isEncrypted: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the storage encryption is enabled.' }),
  ),
  unknownSourcesEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether installing apps from unknown sources is enabled.',
    }),
  ),
  verifyAppsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether Google Play Protect verification (https://support.google.com/accounts/answer/2812853) is enforced on the device.',
    }),
  ),
}).annotate({ description: 'Information about security related device settings on device.' })

export type DeviceSettings = Schema.Schema.Type<typeof DeviceSettingsSchema>

export const UserFacingMessageSchema = Schema.Struct({
  defaultMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The default message displayed if no localized message is specified or the user's locale doesn't match with any of the localized messages. A default message must be provided if any localized messages are provided.",
    }),
  ),
  localizedMessages: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'A map containing pairs, where locale is a well-formed BCP 47 language (https://www.w3.org/International/articles/language-tags/) code, such as en-US, es-ES, or fr.',
    }),
  ),
}).annotate({
  description:
    'Provides a user-facing message with locale info. The maximum message length is 4096 characters.',
})

export type UserFacingMessage = Schema.Schema.Type<typeof UserFacingMessageSchema>

export const DisplaySchema = Schema.Struct({
  density: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Display density expressed as dots-per-inch.',
    }),
  ),
  displayId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Unique display id.' }),
  ),
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Display height in pixels.' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the display.' })),
  refreshRate: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Refresh rate of the display in frames per second.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['DISPLAY_STATE_UNSPECIFIED', 'OFF', 'ON', 'DOZE', 'SUSPENDED']).annotate({
      description: 'State of the display.',
    }),
  ),
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Display width in pixels.' }),
  ),
}).annotate({ description: 'Device display information.' })

export type Display = Schema.Schema.Type<typeof DisplaySchema>

export const HardwareInfoSchema = Schema.Struct({
  batteryShutdownTemperatures: Schema.optionalKey(
    Schema.Array(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ).annotate({
      description:
        'Battery shutdown temperature thresholds in Celsius for each battery on the device.',
    }),
  ),
  batteryThrottlingTemperatures: Schema.optionalKey(
    Schema.Array(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ).annotate({
      description:
        'Battery throttling temperature thresholds in Celsius for each battery on the device.',
    }),
  ),
  brand: Schema.optionalKey(
    Schema.String.annotate({ description: 'Brand of the device. For example, Google.' }),
  ),
  cpuShutdownTemperatures: Schema.optionalKey(
    Schema.Array(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ).annotate({
      description: 'CPU shutdown temperature thresholds in Celsius for each CPU on the device.',
    }),
  ),
  cpuThrottlingTemperatures: Schema.optionalKey(
    Schema.Array(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ).annotate({
      description: 'CPU throttling temperature thresholds in Celsius for each CPU on the device.',
    }),
  ),
  deviceBasebandVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Baseband version. For example, MDM9625_104662.22.05.34p.',
    }),
  ),
  enterpriseSpecificId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. ID that uniquely identifies a personally-owned device in a particular organization. On the same physical device when enrolled with the same organization, this ID persists across setups and even factory resets. This ID is available on personally-owned devices with a work profile on devices running Android 12 and above.',
      readOnly: true,
    }),
  ),
  gpuShutdownTemperatures: Schema.optionalKey(
    Schema.Array(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ).annotate({
      description: 'GPU shutdown temperature thresholds in Celsius for each GPU on the device.',
    }),
  ),
  gpuThrottlingTemperatures: Schema.optionalKey(
    Schema.Array(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ).annotate({
      description: 'GPU throttling temperature thresholds in Celsius for each GPU on the device.',
    }),
  ),
  hardware: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the hardware. For example, Angler.' }),
  ),
  manufacturer: Schema.optionalKey(
    Schema.String.annotate({ description: 'Manufacturer. For example, Motorola.' }),
  ),
  model: Schema.optionalKey(
    Schema.String.annotate({ description: 'The model of the device. For example, Asus Nexus 7.' }),
  ),
  serialNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'The device serial number.' }),
  ),
  skinShutdownTemperatures: Schema.optionalKey(
    Schema.Array(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ).annotate({ description: 'Device skin shutdown temperature thresholds in Celsius.' }),
  ),
  skinThrottlingTemperatures: Schema.optionalKey(
    Schema.Array(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ).annotate({ description: 'Device skin throttling temperature thresholds in Celsius.' }),
  ),
}).annotate({
  description:
    "Information about device hardware. The fields related to temperature thresholds are only available if hardwareStatusEnabled is true in the device's policy.",
})

export type HardwareInfo = Schema.Schema.Type<typeof HardwareInfoSchema>

export const HardwareStatusSchema = Schema.Struct({
  batteryTemperatures: Schema.optionalKey(
    Schema.Array(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ).annotate({
      description: 'Current battery temperatures in Celsius for each battery on the device.',
    }),
  ),
  cpuTemperatures: Schema.optionalKey(
    Schema.Array(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ).annotate({ description: 'Current CPU temperatures in Celsius for each CPU on the device.' }),
  ),
  cpuUsages: Schema.optionalKey(
    Schema.Array(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ).annotate({
      description:
        'CPU usages in percentage for each core available on the device. Usage is 0 for each unplugged core. Empty array implies that CPU usage is not supported in the system.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time the measurements were taken.' }),
  ),
  fanSpeeds: Schema.optionalKey(
    Schema.Array(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ).annotate({
      description:
        'Fan speeds in RPM for each fan on the device. Empty array means that there are no fans or fan speed is not supported on the system.',
    }),
  ),
  gpuTemperatures: Schema.optionalKey(
    Schema.Array(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ).annotate({ description: 'Current GPU temperatures in Celsius for each GPU on the device.' }),
  ),
  skinTemperatures: Schema.optionalKey(
    Schema.Array(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ).annotate({ description: 'Current device skin temperatures in Celsius.' }),
  ),
}).annotate({
  description:
    'Hardware status. Temperatures may be compared to the temperature thresholds available in hardwareInfo to determine hardware health.',
})

export type HardwareStatus = Schema.Schema.Type<typeof HardwareStatusSchema>

export const MemoryEventSchema = Schema.Struct({
  byteCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The number of free bytes in the medium, or for EXTERNAL_STORAGE_DETECTED, the total capacity in bytes of the storage medium.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The creation time of the event.' }),
  ),
  eventType: Schema.optionalKey(
    Schema.Literals([
      'MEMORY_EVENT_TYPE_UNSPECIFIED',
      'RAM_MEASURED',
      'INTERNAL_STORAGE_MEASURED',
      'EXTERNAL_STORAGE_DETECTED',
      'EXTERNAL_STORAGE_REMOVED',
      'EXTERNAL_STORAGE_MEASURED',
    ]).annotate({ description: 'Event type.' }),
  ),
}).annotate({ description: 'An event related to memory and storage measurements.' })

export type MemoryEvent = Schema.Schema.Type<typeof MemoryEventSchema>

export const MemoryInfoSchema = Schema.Struct({
  totalInternalStorage: Schema.optionalKey(
    Schema.String.annotate({ description: 'Total internal storage on device in bytes.' }),
  ),
  totalRam: Schema.optionalKey(
    Schema.String.annotate({ description: 'Total RAM on device in bytes.' }),
  ),
}).annotate({ description: 'Information about device memory and storage.' })

export type MemoryInfo = Schema.Schema.Type<typeof MemoryInfoSchema>

export const TelephonyInfoSchema = Schema.Struct({
  carrierName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The carrier name associated with this SIM card.' }),
  ),
  phoneNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'The phone number associated with this SIM card.' }),
  ),
}).annotate({
  description:
    'Telephony information associated with a given SIM card on the device. Only supported on fully managed devices starting from Android API level 23.',
})

export type TelephonyInfo = Schema.Schema.Type<typeof TelephonyInfoSchema>

export const NetworkInfoSchema = Schema.Struct({
  imei: Schema.optionalKey(
    Schema.String.annotate({
      description: 'IMEI number of the GSM device. For example, A1000031212.',
    }),
  ),
  meid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'MEID number of the CDMA device. For example, A00000292788E1.',
    }),
  ),
  networkOperatorName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Alphabetic name of current registered operator. For example, Vodafone.',
    }),
  ),
  telephonyInfos: Schema.optionalKey(
    Schema.Array(TelephonyInfoSchema).annotate({
      description:
        'Provides telephony information associated with each SIM card on the device. Only supported on fully managed devices starting from Android API level 23.',
    }),
  ),
  wifiMacAddress: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Wi-Fi MAC address of the device. For example, 7c:11:11:11:11:11.',
    }),
  ),
}).annotate({ description: 'Device network info.' })

export type NetworkInfo = Schema.Schema.Type<typeof NetworkInfoSchema>

export const OncWifiContextSchema = Schema.Struct({
  wifiGuid: Schema.optionalKey(
    Schema.String.annotate({ description: 'The GUID of non-compliant Wi-Fi configuration.' }),
  ),
}).annotate({
  description: 'Additional context for non-compliance related to Wi-Fi configuration.',
})

export type OncWifiContext = Schema.Schema.Type<typeof OncWifiContextSchema>

export const PasswordPoliciesContextSchema = Schema.Struct({
  passwordPolicyScope: Schema.optionalKey(
    Schema.Literals(['SCOPE_UNSPECIFIED', 'SCOPE_DEVICE', 'SCOPE_PROFILE']).annotate({
      description: 'The scope of non-compliant password.',
    }),
  ),
}).annotate({ description: 'Additional context for non-compliance related to password policies.' })

export type PasswordPoliciesContext = Schema.Schema.Type<typeof PasswordPoliciesContextSchema>

export const SpecificNonComplianceContextSchema = Schema.Struct({
  oncWifiContext: Schema.optionalKey(
    OncWifiContextSchema.annotate({
      description:
        'Additional context for non-compliance related to Wi-Fi configuration. See ONC_WIFI_INVALID_VALUE and ONC_WIFI_API_LEVEL',
    }),
  ),
  passwordPoliciesContext: Schema.optionalKey(
    PasswordPoliciesContextSchema.annotate({
      description:
        'Additional context for non-compliance related to password policies. See PASSWORD_POLICIES_PASSWORD_EXPIRED and PASSWORD_POLICIES_PASSWORD_NOT_SUFFICIENT.',
    }),
  ),
}).annotate({ description: 'Additional context for SpecificNonComplianceReason.' })

export type SpecificNonComplianceContext = Schema.Schema.Type<
  typeof SpecificNonComplianceContextSchema
>

export const NonComplianceDetailSchema = Schema.Struct({
  currentValue: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'If the policy setting could not be applied, the current value of the setting on the device.',
    }),
  ),
  fieldPath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'For settings with nested fields, if a particular nested field is out of compliance, this specifies the full path to the offending field. The path is formatted in the same way the policy JSON field would be referenced in JavaScript, that is: 1) For object-typed fields, the field name is followed by a dot then by a subfield name. 2) For array-typed fields, the field name is followed by the array index enclosed in brackets. For example, to indicate a problem with the url field in the externalData field in the 3rd application, the path would be applications[2].externalData.url',
    }),
  ),
  installationFailureReason: Schema.optionalKey(
    Schema.Literals([
      'INSTALLATION_FAILURE_REASON_UNSPECIFIED',
      'INSTALLATION_FAILURE_REASON_UNKNOWN',
      'IN_PROGRESS',
      'NOT_FOUND',
      'NOT_COMPATIBLE_WITH_DEVICE',
      'NOT_APPROVED',
      'PERMISSIONS_NOT_ACCEPTED',
      'NOT_AVAILABLE_IN_COUNTRY',
      'NO_LICENSES_REMAINING',
      'NOT_ENROLLED',
      'USER_INVALID',
    ]).annotate({
      description:
        "If package_name is set and the non-compliance reason is APP_NOT_INSTALLED or APP_NOT_UPDATED, the detailed reason the app can't be installed or updated.",
    }),
  ),
  nonComplianceReason: Schema.optionalKey(
    Schema.Literals([
      'NON_COMPLIANCE_REASON_UNSPECIFIED',
      'API_LEVEL',
      'MANAGEMENT_MODE',
      'USER_ACTION',
      'INVALID_VALUE',
      'APP_NOT_INSTALLED',
      'UNSUPPORTED',
      'APP_INSTALLED',
      'PENDING',
      'APP_INCOMPATIBLE',
      'APP_NOT_UPDATED',
    ]).annotate({ description: 'The reason the device is not in compliance with the setting.' }),
  ),
  packageName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The package name indicating which app is out of compliance, if applicable.',
    }),
  ),
  settingName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the policy setting. This is the JSON field name of a top-level Policy field.',
    }),
  ),
  specificNonComplianceContext: Schema.optionalKey(
    SpecificNonComplianceContextSchema.annotate({
      description: 'Additional context for specific_non_compliance_reason.',
    }),
  ),
  specificNonComplianceReason: Schema.optionalKey(
    Schema.Literals([
      'SPECIFIC_NON_COMPLIANCE_REASON_UNSPECIFIED',
      'PASSWORD_POLICIES_USER_CREDENTIALS_CONFIRMATION_REQUIRED',
      'PASSWORD_POLICIES_PASSWORD_EXPIRED',
      'PASSWORD_POLICIES_PASSWORD_NOT_SUFFICIENT',
      'ONC_WIFI_INVALID_VALUE',
      'ONC_WIFI_API_LEVEL',
    ]).annotate({
      description: 'The policy-specific reason the device is not in compliance with the setting.',
    }),
  ),
}).annotate({ description: 'Provides detail about non-compliance with a policy setting.' })

export type NonComplianceDetail = Schema.Schema.Type<typeof NonComplianceDetailSchema>

export const PowerManagementEventSchema = Schema.Struct({
  batteryLevel: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'For BATTERY_LEVEL_COLLECTED events, the battery level as a percentage.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The creation time of the event.' }),
  ),
  eventType: Schema.optionalKey(
    Schema.Literals([
      'POWER_MANAGEMENT_EVENT_TYPE_UNSPECIFIED',
      'BATTERY_LEVEL_COLLECTED',
      'POWER_CONNECTED',
      'POWER_DISCONNECTED',
      'BATTERY_LOW',
      'BATTERY_OKAY',
      'BOOT_COMPLETED',
      'SHUTDOWN',
    ]).annotate({ description: 'Event type.' }),
  ),
}).annotate({ description: 'A power management event.' })

export type PowerManagementEvent = Schema.Schema.Type<typeof PowerManagementEventSchema>

export const PostureDetailSchema = Schema.Struct({
  advice: Schema.optionalKey(
    Schema.Array(UserFacingMessageSchema).annotate({
      description:
        'Corresponding admin-facing advice to mitigate this security risk and improve the security posture of the device.',
    }),
  ),
  securityRisk: Schema.optionalKey(
    Schema.Literals([
      'SECURITY_RISK_UNSPECIFIED',
      'UNKNOWN_OS',
      'COMPROMISED_OS',
      'HARDWARE_BACKED_EVALUATION_FAILED',
    ]).annotate({
      description:
        'A specific security risk that negatively affects the security posture of the device.',
    }),
  ),
}).annotate({ description: 'Additional details regarding the security posture of the device.' })

export type PostureDetail = Schema.Schema.Type<typeof PostureDetailSchema>

export const SecurityPostureSchema = Schema.Struct({
  devicePosture: Schema.optionalKey(
    Schema.Literals([
      'POSTURE_UNSPECIFIED',
      'SECURE',
      'AT_RISK',
      'POTENTIALLY_COMPROMISED',
    ]).annotate({ description: "Device's security posture value." }),
  ),
  postureDetails: Schema.optionalKey(
    Schema.Array(PostureDetailSchema).annotate({
      description: 'Additional details regarding the security posture of the device.',
    }),
  ),
}).annotate({
  description:
    'The security posture of the device, as determined by the current device state and the policies applied.',
})

export type SecurityPosture = Schema.Schema.Type<typeof SecurityPostureSchema>

export const SystemUpdateInfoSchema = Schema.Struct({
  updateReceivedTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time when the update was first available. A zero value indicates that this field is not set. This field is set only if an update is available (that is, updateStatus is neither UPDATE_STATUS_UNKNOWN nor UP_TO_DATE).',
    }),
  ),
  updateStatus: Schema.optionalKey(
    Schema.Literals([
      'UPDATE_STATUS_UNKNOWN',
      'UP_TO_DATE',
      'UNKNOWN_UPDATE_AVAILABLE',
      'SECURITY_UPDATE_AVAILABLE',
      'OS_UPDATE_AVAILABLE',
    ]).annotate({
      description: 'The status of an update: whether an update exists and what type it is.',
    }),
  ),
}).annotate({ description: 'Information about a potential pending system update.' })

export type SystemUpdateInfo = Schema.Schema.Type<typeof SystemUpdateInfoSchema>

export const SoftwareInfoSchema = Schema.Struct({
  androidBuildNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Android build ID string meant for displaying to the user. For example, shamu-userdebug 6.0.1 MOB30I 2756745 dev-keys.',
    }),
  ),
  androidBuildTime: Schema.optionalKey(Schema.String.annotate({ description: 'Build time.' })),
  androidDevicePolicyVersionCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The Android Device Policy app version code.',
    }),
  ),
  androidDevicePolicyVersionName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Android Device Policy app version as displayed to the user.',
    }),
  ),
  androidVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The user-visible Android version string. For example, 6.0.1.',
    }),
  ),
  bootloaderVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'The system bootloader version number, e.g. 0.6.7.' }),
  ),
  deviceBuildSignature: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "SHA-256 hash of android.content.pm.Signature (https://developer.android.com/reference/android/content/pm/Signature.html) associated with the system package, which can be used to verify that the system build hasn't been modified.",
    }),
  ),
  deviceKernelVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'Kernel version, for example, 2.6.32.9-g103d848.' }),
  ),
  primaryLanguageCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An IETF BCP 47 language code for the primary locale on the device.',
    }),
  ),
  securityPatchLevel: Schema.optionalKey(
    Schema.String.annotate({ description: 'Security patch level, e.g. 2016-05-01.' }),
  ),
  systemUpdateInfo: Schema.optionalKey(
    SystemUpdateInfoSchema.annotate({
      description: 'Information about a potential pending system update.',
    }),
  ),
}).annotate({ description: 'Information about device software.' })

export type SoftwareInfo = Schema.Schema.Type<typeof SoftwareInfoSchema>

export const UserSchema = Schema.Struct({
  accountIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A unique identifier you create for this user, such as user342 or asset#44418. This field must be set when the user is created and can't be updated. This field must not contain personally identifiable information (PII). This identifier must be 1024 characters or less; otherwise, the update policy request will fail.",
    }),
  ),
}).annotate({ description: 'A user belonging to an enterprise.' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const DeviceSchema = Schema.Struct({
  apiLevel: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The API level of the Android platform version running on the device.',
    }),
  ),
  applicationReports: Schema.optionalKey(
    Schema.Array(ApplicationReportSchema).annotate({
      description:
        "Reports for apps installed on the device. This information is only available when application_reports_enabled is true in the device's policy.",
    }),
  ),
  appliedPasswordPolicies: Schema.optionalKey(
    Schema.Array(PasswordRequirementsSchema).annotate({
      description:
        'The password requirements currently applied to the device. The applied requirements may be slightly different from those specified in passwordPolicies in some cases. fieldPath is set based on passwordPolicies.',
    }),
  ),
  appliedPolicyName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the policy currently applied to the device.',
    }),
  ),
  appliedPolicyVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The version of the policy currently applied to the device.',
    }),
  ),
  appliedState: Schema.optionalKey(
    Schema.Literals([
      'DEVICE_STATE_UNSPECIFIED',
      'ACTIVE',
      'DISABLED',
      'DELETED',
      'PROVISIONING',
    ]).annotate({ description: 'The state currently applied to the device.' }),
  ),
  commonCriteriaModeInfo: Schema.optionalKey(
    CommonCriteriaModeInfoSchema.annotate({
      description:
        "Information about Common Criteria Mode—security standards defined in the Common Criteria for Information Technology Security Evaluation (https://www.commoncriteriaportal.org/) (CC).This information is only available if statusReportingSettings.commonCriteriaModeEnabled is true in the device's policy.",
    }),
  ),
  deviceSettings: Schema.optionalKey(
    DeviceSettingsSchema.annotate({
      description:
        "Device settings information. This information is only available if deviceSettingsEnabled is true in the device's policy.",
    }),
  ),
  disabledReason: Schema.optionalKey(
    UserFacingMessageSchema.annotate({
      description:
        'If the device state is DISABLED, an optional message that is displayed on the device indicating the reason the device is disabled. This field can be modified by a patch request.',
    }),
  ),
  displays: Schema.optionalKey(
    Schema.Array(DisplaySchema).annotate({
      description:
        "Detailed information about displays on the device. This information is only available if displayInfoEnabled is true in the device's policy.",
    }),
  ),
  enrollmentTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time of device enrollment.' }),
  ),
  enrollmentTokenData: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the device was enrolled with an enrollment token with additional data provided, this field contains that data.',
    }),
  ),
  enrollmentTokenName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the device was enrolled with an enrollment token, this field contains the name of the token.',
    }),
  ),
  hardwareInfo: Schema.optionalKey(
    HardwareInfoSchema.annotate({ description: 'Detailed information about the device hardware.' }),
  ),
  hardwareStatusSamples: Schema.optionalKey(
    Schema.Array(HardwareStatusSchema).annotate({
      description:
        "Hardware status samples in chronological order. This information is only available if hardwareStatusEnabled is true in the device's policy.",
    }),
  ),
  lastPolicyComplianceReportTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Deprecated.' }),
  ),
  lastPolicySyncTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The last time the device fetched its policy.' }),
  ),
  lastStatusReportTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The last time the device sent a status report.' }),
  ),
  managementMode: Schema.optionalKey(
    Schema.Literals(['MANAGEMENT_MODE_UNSPECIFIED', 'DEVICE_OWNER', 'PROFILE_OWNER']).annotate({
      description:
        'The type of management mode Android Device Policy takes on the device. This influences which policy settings are supported.',
    }),
  ),
  memoryEvents: Schema.optionalKey(
    Schema.Array(MemoryEventSchema).annotate({
      description:
        "Events related to memory and storage measurements in chronological order. This information is only available if memoryInfoEnabled is true in the device's policy.",
    }),
  ),
  memoryInfo: Schema.optionalKey(
    MemoryInfoSchema.annotate({
      description: 'Memory information: contains information about device memory and storage.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the device in the form enterprises/{enterpriseId}/devices/{deviceId}.',
    }),
  ),
  networkInfo: Schema.optionalKey(
    NetworkInfoSchema.annotate({
      description:
        "Device network information. This information is only available if networkInfoEnabled is true in the device's policy.",
    }),
  ),
  nonComplianceDetails: Schema.optionalKey(
    Schema.Array(NonComplianceDetailSchema).annotate({
      description: 'Details about policy settings that the device is not compliant with.',
    }),
  ),
  ownership: Schema.optionalKey(
    Schema.Literals(['OWNERSHIP_UNSPECIFIED', 'COMPANY_OWNED', 'PERSONALLY_OWNED']).annotate({
      description: 'Ownership of the managed device.',
    }),
  ),
  policyCompliant: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the device is compliant with its policy.' }),
  ),
  policyName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the policy applied to the device, in the form enterprises/{enterpriseId}/policies/{policyId}. If not specified, the policy_name for the device's user is applied. This field can be modified by a patch request. You can specify only the policyId when calling enterprises.devices.patch, as long as the policyId doesn’t contain any slashes. The rest of the policy name is inferred.",
    }),
  ),
  powerManagementEvents: Schema.optionalKey(
    Schema.Array(PowerManagementEventSchema).annotate({
      description:
        "Power management events on the device in chronological order. This information is only available if powerManagementEventsEnabled is true in the device's policy.",
    }),
  ),
  previousDeviceNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'If the same physical device has been enrolled multiple times, this field contains its previous device names. The serial number is used as the unique identifier to determine if the same physical device has enrolled previously. The names are in chronological order.',
    }),
  ),
  securityPosture: Schema.optionalKey(
    SecurityPostureSchema.annotate({
      description: "Device's security posture value that reflects how secure the device is.",
    }),
  ),
  softwareInfo: Schema.optionalKey(
    SoftwareInfoSchema.annotate({
      description:
        "Detailed information about the device software. This information is only available if softwareInfoEnabled is true in the device's policy.",
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'DEVICE_STATE_UNSPECIFIED',
      'ACTIVE',
      'DISABLED',
      'DELETED',
      'PROVISIONING',
    ]).annotate({
      description:
        'The state to be applied to the device. This field can be modified by a patch request. Note that when calling enterprises.devices.patch, ACTIVE and DISABLED are the only allowable values. To enter the device into a DELETED state, call enterprises.devices.delete.',
    }),
  ),
  systemProperties: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        "Map of selected system properties name and value related to the device. This information is only available if systemPropertiesEnabled is true in the device's policy.",
    }),
  ),
  user: Schema.optionalKey(UserSchema.annotate({ description: 'The user who owns the device.' })),
  userName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the user that owns this device in the form enterprises/{enterpriseId}/users/{userId}.',
    }),
  ),
}).annotate({
  description:
    "A device owned by an enterprise. Unless otherwise noted, all fields are read-only and can't be modified by enterprises.devices.patch.",
})

export type Device = Schema.Schema.Type<typeof DeviceSchema>

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); } ',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const EnrollmentTokenSchema = Schema.Struct({
  additionalData: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional, arbitrary data associated with the enrollment token. This could contain, for example, the ID of an org unit the device is assigned to after enrollment. After a device enrolls with the token, this data will be exposed in the enrollment_token_data field of the Device resource. The data must be 1024 characters or less; otherwise, the creation request will fail.',
    }),
  ),
  allowPersonalUsage: Schema.optionalKey(
    Schema.Literals([
      'ALLOW_PERSONAL_USAGE_UNSPECIFIED',
      'PERSONAL_USAGE_ALLOWED',
      'PERSONAL_USAGE_DISALLOWED',
    ]).annotate({
      description:
        'Controls whether personal usage is allowed on a device provisioned with this enrollment token.For company-owned devices: Enabling personal usage allows the user to set up a work profile on the device. Disabling personal usage requires the user provision the device as a fully managed device.For personally-owned devices: Enabling personal usage allows the user to set up a work profile on the device. Disabling personal usage will prevent the device from provisioning. Personal usage cannot be disabled on personally-owned device.',
    }),
  ),
  duration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The length of time the enrollment token is valid, ranging from 1 minute to Durations.MAX_VALUE (https://developers.google.com/protocol-buffers/docs/reference/java/com/google/protobuf/util/Durations.html#MAX_VALUE), approximately 10,000 years. If not specified, the default duration is 1 hour. Please note that if requested duration causes the resulting expiration_timestamp to exceed Timestamps.MAX_VALUE (https://developers.google.com/protocol-buffers/docs/reference/java/com/google/protobuf/util/Timestamps.html#MAX_VALUE), then expiration_timestamp is coerced to Timestamps.MAX_VALUE.',
    }),
  ),
  expirationTimestamp: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The expiration time of the token. This is a read-only field generated by the server.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the enrollment token, which is generated by the server during creation, in the form enterprises/{enterpriseId}/enrollmentTokens/{enrollmentTokenId}.',
    }),
  ),
  oneTimeOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the enrollment token is for one time use only. If the flag is set to true, only one device can use it for registration.',
    }),
  ),
  policyName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the policy initially applied to the enrolled device, in the form enterprises/{enterpriseId}/policies/{policyId}. If not specified, the policy_name for the device’s user is applied. If user_name is also not specified, enterprises/{enterpriseId}/policies/default is applied by default. When updating this field, you can specify only the policyId as long as the policyId doesn’t contain any slashes. The rest of the policy name will be inferred.',
    }),
  ),
  qrCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A JSON string whose UTF-8 representation can be used to generate a QR code to enroll a device with this enrollment token. To enroll a device using NFC, the NFC record must contain a serialized java.util.Properties representation of the properties in the JSON.',
    }),
  ),
  user: Schema.optionalKey(
    UserSchema.annotate({
      description:
        "The user associated with this enrollment token. If it's specified when the enrollment token is created and the user does not exist, the user will be created. This field must not contain personally identifiable information. Only the account_identifier field needs to be set.",
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The token value that's passed to the device and authorizes the device to enroll. This is a read-only field generated by the server.",
    }),
  ),
}).annotate({ description: 'An enrollment token.' })

export type EnrollmentToken = Schema.Schema.Type<typeof EnrollmentTokenSchema>

export const ExternalDataSchema = Schema.Struct({
  sha256Hash: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The base-64 encoded SHA-256 hash of the content hosted at url. If the content doesn't match this hash, Android Device Policy won't use the data.",
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The absolute URL to the data, which must use either the http or https scheme. Android Device Policy doesn't provide any credentials in the GET request, so the URL must be publicly accessible. Including a long, random component in the URL may be used to prevent attackers from discovering the URL.",
    }),
  ),
}).annotate({
  description:
    'Data hosted at an external location. The data is to be downloaded by Android Device Policy and verified against the hash.',
})

export type ExternalData = Schema.Schema.Type<typeof ExternalDataSchema>

export const SigninDetailSchema = Schema.Struct({
  allowPersonalUsage: Schema.optionalKey(
    Schema.Literals([
      'ALLOW_PERSONAL_USAGE_UNSPECIFIED',
      'PERSONAL_USAGE_ALLOWED',
      'PERSONAL_USAGE_DISALLOWED',
    ]).annotate({
      description:
        'Controls whether personal usage is allowed on a device provisioned with this enrollment token.For company-owned devices: Enabling personal usage allows the user to set up a work profile on the device. Disabling personal usage requires the user provision the device as a fully managed device.For personally-owned devices: Enabling personal usage allows the user to set up a work profile on the device. Disabling personal usage will prevent the device from provisioning. Personal usage cannot be disabled on personally-owned device.',
    }),
  ),
  qrCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A JSON string whose UTF-8 representation can be used to generate a QR code to enroll a device with this enrollment token. To enroll a device using NFC, the NFC record must contain a serialized java.util.Properties representation of the properties in the JSON. This is a read-only field generated by the server.',
    }),
  ),
  signinEnrollmentToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An enterprise wide enrollment token used to trigger custom sign-in flow. This is a read-only field generated by the server.',
    }),
  ),
  signinUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Sign-in URL for authentication when device is provisioned with a sign-in enrollment token. The sign-in endpoint should finish authentication flow with a URL in the form of https://enterprise.google.com/android/enroll?et= for a successful login, or https://enterprise.google.com/android/enroll/invalid for a failed login.',
    }),
  ),
}).annotate({ description: 'A resource containing sign in details for an enterprise.' })

export type SigninDetail = Schema.Schema.Type<typeof SigninDetailSchema>

export const TermsAndConditionsSchema = Schema.Struct({
  content: Schema.optionalKey(
    UserFacingMessageSchema.annotate({
      description:
        'A well-formatted HTML string. It will be parsed on the client with android.text.Html#fromHtml.',
    }),
  ),
  header: Schema.optionalKey(
    UserFacingMessageSchema.annotate({
      description: 'A short header which appears above the HTML content.',
    }),
  ),
}).annotate({ description: 'A terms and conditions page to be accepted during provisioning.' })

export type TermsAndConditions = Schema.Schema.Type<typeof TermsAndConditionsSchema>

export const EnterpriseSchema = Schema.Struct({
  appAutoApprovalEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Deprecated and unused.' }),
  ),
  contactInfo: Schema.optionalKey(
    ContactInfoSchema.annotate({
      description: 'The enterprise contact info of an EMM-managed enterprise.',
    }),
  ),
  enabledNotificationTypes: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'NOTIFICATION_TYPE_UNSPECIFIED',
        'ENROLLMENT',
        'COMPLIANCE_REPORT',
        'STATUS_REPORT',
        'COMMAND',
        'USAGE_LOGS',
      ]),
    ).annotate({
      description: 'The types of Google Pub/Sub notifications enabled for the enterprise.',
    }),
  ),
  enterpriseDisplayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the enterprise displayed to users. This field has a maximum length of 100 characters.',
    }),
  ),
  logo: Schema.optionalKey(
    ExternalDataSchema.annotate({
      description:
        'An image displayed as a logo during device provisioning. Supported types are: image/bmp, image/gif, image/x-ico, image/jpeg, image/png, image/webp, image/vnd.wap.wbmp, image/x-adobe-dng.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the enterprise which is generated by the server during creation, in the form enterprises/{enterpriseId}.',
    }),
  ),
  primaryColor: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'A color in RGB format that indicates the predominant color to display in the device management app UI. The color components are stored as follows: (red << 16) | (green << 8) | blue, where the value of each component is between 0 and 255, inclusive.',
    }),
  ),
  pubsubTopic: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The topic which Pub/Sub notifications are published to, in the form projects/{project}/topics/{topic}. This field is only required if Pub/Sub notifications are enabled.',
    }),
  ),
  signinDetails: Schema.optionalKey(
    Schema.Array(SigninDetailSchema).annotate({
      description: 'Sign-in details of the enterprise.',
    }),
  ),
  termsAndConditions: Schema.optionalKey(
    Schema.Array(TermsAndConditionsSchema).annotate({
      description:
        'Terms and conditions that must be accepted when provisioning a device for this enterprise. A page of terms is generated for each value in this list.',
    }),
  ),
}).annotate({ description: 'The configuration applied to an enterprise.' })

export type Enterprise = Schema.Schema.Type<typeof EnterpriseSchema>

export const FreezePeriodSchema = Schema.Struct({
  endDate: Schema.optionalKey(
    DateSchema.annotate({
      description:
        'The end date (inclusive) of the freeze period. Must be no later than 90 days from the start date. If the end date is earlier than the start date, the freeze period is considered wrapping year-end. Note: year must not be set. For example, {"month": 1,"date": 30}.',
    }),
  ),
  startDate: Schema.optionalKey(
    DateSchema.annotate({
      description:
        'The start date (inclusive) of the freeze period. Note: year must not be set. For example, {"month": 1,"date": 30}.',
    }),
  ),
}).annotate({
  description:
    'A system freeze period. When a device’s clock is within the freeze period, all incoming system updates (including security patches) are blocked and won’t be installed. When a device is outside the freeze period, normal update behavior applies. Leap years are ignored in freeze period calculations, in particular: * If Feb. 29th is set as the start or end date of a freeze period, the freeze period will start or end on Feb. 28th instead. * When a device’s system clock reads Feb. 29th, it’s treated as Feb. 28th. * When calculating the number of days in a freeze period or the time between two freeze periods, Feb. 29th is ignored and not counted as a day.Note: For Freeze Periods to take effect, SystemUpdateType cannot be specified as SYSTEM_UPDATE_TYPE_UNSPECIFIED, because freeze periods require a defined policy to be specified.',
})

export type FreezePeriod = Schema.Schema.Type<typeof FreezePeriodSchema>

export const IssueCommandResponseSchema = Schema.Struct({}).annotate({
  description: 'Response on issuing a command. This is currently empty as a placeholder.',
})

export type IssueCommandResponse = Schema.Schema.Type<typeof IssueCommandResponseSchema>

export const KioskCustomizationSchema = Schema.Struct({
  deviceSettings: Schema.optionalKey(
    Schema.Literals([
      'DEVICE_SETTINGS_UNSPECIFIED',
      'SETTINGS_ACCESS_ALLOWED',
      'SETTINGS_ACCESS_BLOCKED',
    ]).annotate({ description: 'Specifies whether the Settings app is allowed in kiosk mode.' }),
  ),
  powerButtonActions: Schema.optionalKey(
    Schema.Literals([
      'POWER_BUTTON_ACTIONS_UNSPECIFIED',
      'POWER_BUTTON_AVAILABLE',
      'POWER_BUTTON_BLOCKED',
    ]).annotate({
      description:
        'Sets the behavior of a device in kiosk mode when a user presses and holds (long-presses) the Power button.',
    }),
  ),
  statusBar: Schema.optionalKey(
    Schema.Literals([
      'STATUS_BAR_UNSPECIFIED',
      'NOTIFICATIONS_AND_SYSTEM_INFO_ENABLED',
      'NOTIFICATIONS_AND_SYSTEM_INFO_DISABLED',
      'SYSTEM_INFO_ONLY',
    ]).annotate({
      description: 'Specifies whether system info and notifications are disabled in kiosk mode.',
    }),
  ),
  systemErrorWarnings: Schema.optionalKey(
    Schema.Literals([
      'SYSTEM_ERROR_WARNINGS_UNSPECIFIED',
      'ERROR_AND_WARNINGS_ENABLED',
      'ERROR_AND_WARNINGS_MUTED',
    ]).annotate({
      description:
        'Specifies whether system error dialogs for crashed or unresponsive apps are blocked in kiosk mode. When blocked, the system will force-stop the app as if the user chooses the "close app" option on the UI.',
    }),
  ),
  systemNavigation: Schema.optionalKey(
    Schema.Literals([
      'SYSTEM_NAVIGATION_UNSPECIFIED',
      'NAVIGATION_ENABLED',
      'NAVIGATION_DISABLED',
      'HOME_BUTTON_ONLY',
    ]).annotate({
      description:
        'Specifies which navigation features are enabled (e.g. Home, Overview buttons) in kiosk mode.',
    }),
  ),
}).annotate({
  description:
    'Settings controlling the behavior of a device in kiosk mode. To enable kiosk mode, set kioskCustomLauncherEnabled to true or specify an app in the policy with installType KIOSK.',
})

export type KioskCustomization = Schema.Schema.Type<typeof KioskCustomizationSchema>

export const LaunchAppActionSchema = Schema.Struct({
  packageName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Package name of app to be launched' }),
  ),
}).annotate({ description: 'An action to launch an app.' })

export type LaunchAppAction = Schema.Schema.Type<typeof LaunchAppActionSchema>

export const ListDevicesResponseSchema = Schema.Struct({
  devices: Schema.optionalKey(
    Schema.Array(DeviceSchema).annotate({ description: 'The list of devices.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If there are more results, a token to retrieve next page of results.',
    }),
  ),
}).annotate({ description: 'Response to a request to list devices for a given enterprise.' })

export type ListDevicesResponse = Schema.Schema.Type<typeof ListDevicesResponseSchema>

export const ListEnrollmentTokensResponseSchema = Schema.Struct({
  enrollmentTokens: Schema.optionalKey(
    Schema.Array(EnrollmentTokenSchema).annotate({ description: 'The list of enrollment tokens.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If there are more results, a token to retrieve next page of results.',
    }),
  ),
}).annotate({
  description: 'Response to a request to list enrollment tokens for a given enterprise.',
})

export type ListEnrollmentTokensResponse = Schema.Schema.Type<
  typeof ListEnrollmentTokensResponseSchema
>

export const ListEnterprisesResponseSchema = Schema.Struct({
  enterprises: Schema.optionalKey(
    Schema.Array(EnterpriseSchema).annotate({ description: 'The list of enterprises.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If there are more results, a token to retrieve next page of results.',
    }),
  ),
}).annotate({ description: 'Response to a request to list enterprises.' })

export type ListEnterprisesResponse = Schema.Schema.Type<typeof ListEnterprisesResponseSchema>

export const StatusSchema = Schema.Struct({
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
    'The Status type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by gRPC (https://github.com/grpc). Each Status message contains three pieces of data: error code, error message, and error details.You can find out more about this error model and how to work with it in the API Design Guide (https://cloud.google.com/apis/design/errors).',
})

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const OperationSchema = Schema.Struct({
  done: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the value is false, it means the operation is still in progress. If true, the operation is completed, and either error or response is available.',
    }),
  ),
  error: Schema.optionalKey(
    StatusSchema.annotate({
      description: 'The error result of the operation in case of failure or cancellation.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the name should be a resource name ending with operations/{unique_id}.',
    }),
  ),
  response: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'The normal response of the operation in case of success. If the original method returns no data on success, such as Delete, the response is google.protobuf.Empty. If the original method is standard Get/Create/Update, the response should be the resource. For other methods, the response should have the type XxxResponse, where Xxx is the original method name. For example, if the original method name is TakeSnapshot(), the inferred response type is TakeSnapshotResponse.',
    }),
  ),
}).annotate({
  description:
    'This resource represents a long-running operation that is the result of a network API call.',
})

export type Operation = Schema.Schema.Type<typeof OperationSchema>

export const ListOperationsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The standard List next-page token.' }),
  ),
  operations: Schema.optionalKey(
    Schema.Array(OperationSchema).annotate({
      description: 'A list of operations that matches the specified filter in the request.',
    }),
  ),
}).annotate({ description: 'The response message for Operations.ListOperations.' })

export type ListOperationsResponse = Schema.Schema.Type<typeof ListOperationsResponseSchema>

export const OncCertificateProviderSchema = Schema.Struct({
  certificateReferences: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'This feature is not generally available.',
    }),
  ),
  contentProviderEndpoint: Schema.optionalKey(
    ContentProviderEndpointSchema.annotate({
      description: 'This feature is not generally available.',
    }),
  ),
}).annotate({ description: 'This feature is not generally available.' })

export type OncCertificateProvider = Schema.Schema.Type<typeof OncCertificateProviderSchema>

export const PackageNameListSchema = Schema.Struct({
  packageNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'A list of package names.' }),
  ),
}).annotate({ description: 'A list of package names.' })

export type PackageNameList = Schema.Schema.Type<typeof PackageNameListSchema>

export const PersistentPreferredActivitySchema = Schema.Struct({
  actions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The intent actions to match in the filter. If any actions are included in the filter, then an intent's action must be one of those values for it to match. If no actions are included, the intent action is ignored.",
    }),
  ),
  categories: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The intent categories to match in the filter. An intent includes the categories that it requires, all of which must be included in the filter in order to match. In other words, adding a category to the filter has no impact on matching unless that category is specified in the intent.',
    }),
  ),
  receiverActivity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The activity that should be the default intent handler. This should be an Android component name, e.g. com.android.enterprise.app/.MainActivity. Alternatively, the value may be the package name of an app, which causes Android Device Policy to choose an appropriate activity from the app to handle the intent.',
    }),
  ),
}).annotate({
  description:
    'A default activity for handling intents that match a particular intent filter. Note: To set up a kiosk, use InstallType to KIOSK rather than use persistent preferred activities.',
})

export type PersistentPreferredActivity = Schema.Schema.Type<
  typeof PersistentPreferredActivitySchema
>

export const PersonalApplicationPolicySchema = Schema.Struct({
  installType: Schema.optionalKey(
    Schema.Literals(['INSTALL_TYPE_UNSPECIFIED', 'BLOCKED', 'AVAILABLE']).annotate({
      description: 'The type of installation to perform.',
    }),
  ),
  packageName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The package name of the application.' }),
  ),
}).annotate({
  description:
    'Policies for apps in the personal profile of a company-owned device with a work profile.',
})

export type PersonalApplicationPolicy = Schema.Schema.Type<typeof PersonalApplicationPolicySchema>

export const PersonalUsagePoliciesSchema = Schema.Struct({
  accountTypesWithManagementDisabled: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "Account types that can't be managed by the user.",
    }),
  ),
  cameraDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, the camera is disabled on the personal profile.',
    }),
  ),
  maxDaysWithWorkOff: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Controls how long the work profile can stay off. The duration must be at least 3 days.',
    }),
  ),
  personalApplications: Schema.optionalKey(
    Schema.Array(PersonalApplicationPolicySchema).annotate({
      description: 'Policy applied to applications in the personal profile.',
    }),
  ),
  personalPlayStoreMode: Schema.optionalKey(
    Schema.Literals([
      'PLAY_STORE_MODE_UNSPECIFIED',
      'BLACKLIST',
      'BLOCKLIST',
      'ALLOWLIST',
    ]).annotate({
      description:
        'Used together with personalApplications to control how apps in the personal profile are allowed or blocked.',
    }),
  ),
  screenCaptureDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If true, screen capture is disabled for all users.' }),
  ),
}).annotate({
  description: 'Policies controlling personal usage on a company-owned device with a work profile.',
})

export type PersonalUsagePolicies = Schema.Schema.Type<typeof PersonalUsagePoliciesSchema>

export const WipeActionSchema = Schema.Struct({
  preserveFrp: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the factory-reset protection data is preserved on the device. This setting doesn’t apply to work profiles.',
    }),
  ),
  wipeAfterDays: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of days the policy is non-compliant before the device or work profile is wiped. wipeAfterDays must be greater than blockAfterDays.',
    }),
  ),
}).annotate({
  description:
    'An action to reset a company owned device or delete a work profile. Note: blockAction must also be specified.',
})

export type WipeAction = Schema.Schema.Type<typeof WipeActionSchema>

export const PolicyEnforcementRuleSchema = Schema.Struct({
  blockAction: Schema.optionalKey(
    BlockActionSchema.annotate({
      description:
        'An action to block access to apps and data on a company owned device or in a work profile. This action also triggers a user-facing notification with information (where possible) on how to correct the compliance issue. Note: wipeAction must also be specified.',
    }),
  ),
  settingName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The top-level policy to enforce. For example, applications or passwordPolicies.',
    }),
  ),
  wipeAction: Schema.optionalKey(
    WipeActionSchema.annotate({
      description:
        'An action to reset a company owned device or delete a work profile. Note: blockAction must also be specified.',
    }),
  ),
}).annotate({
  description:
    'A rule that defines the actions to take if a device or work profile is not compliant with the policy specified in settingName.',
})

export type PolicyEnforcementRule = Schema.Schema.Type<typeof PolicyEnforcementRuleSchema>

export const ProxyInfoSchema = Schema.Struct({
  excludedHosts: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'For a direct proxy, the hosts for which the proxy is bypassed. The host names may contain wildcards such as *.example.com.',
    }),
  ),
  host: Schema.optionalKey(
    Schema.String.annotate({ description: 'The host of the direct proxy.' }),
  ),
  pacUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URI of the PAC script used to configure the proxy.',
    }),
  ),
  port: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The port of the direct proxy.',
    }),
  ),
}).annotate({
  description:
    'Configuration info for an HTTP proxy. For a direct proxy, set the host, port, and excluded_hosts fields. For a PAC script proxy, set the pac_uri field.',
})

export type ProxyInfo = Schema.Schema.Type<typeof ProxyInfoSchema>

export const SetupActionSchema = Schema.Struct({
  description: Schema.optionalKey(
    UserFacingMessageSchema.annotate({ description: 'Description of this action.' }),
  ),
  launchApp: Schema.optionalKey(
    LaunchAppActionSchema.annotate({
      description:
        'An action to launch an app. The app will be launched with an intent containing an extra with key com.google.android.apps.work.clouddpc.EXTRA_LAUNCHED_AS_SETUP_ACTION set to the boolean value true to indicate that this is a setup action flow. If SetupAction references an app, the corresponding installType in the application policy must be set as REQUIRED_FOR_SETUP or said setup will fail.',
    }),
  ),
  title: Schema.optionalKey(
    UserFacingMessageSchema.annotate({ description: 'Title of this action.' }),
  ),
}).annotate({ description: 'An action executed during setup.' })

export type SetupAction = Schema.Schema.Type<typeof SetupActionSchema>

export const StatusReportingSettingsSchema = Schema.Struct({
  applicationReportingSettings: Schema.optionalKey(
    ApplicationReportingSettingsSchema.annotate({
      description:
        'Application reporting settings. Only applicable if application_reports_enabled is true.',
    }),
  ),
  applicationReportsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether app reports are enabled.' }),
  ),
  commonCriteriaModeEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether Common Criteria Mode reporting is enabled.' }),
  ),
  deviceSettingsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether device settings reporting is enabled.' }),
  ),
  displayInfoEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether displays reporting is enabled. Report data is not available for personally owned devices with work profiles.',
    }),
  ),
  hardwareStatusEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether hardware status reporting is enabled. Report data is not available for personally owned devices with work profiles.',
    }),
  ),
  memoryInfoEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether memory event reporting is enabled.' }),
  ),
  networkInfoEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether network info reporting is enabled.' }),
  ),
  powerManagementEventsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether power management event reporting is enabled. Report data is not available for personally owned devices with work profiles.',
    }),
  ),
  softwareInfoEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether software info reporting is enabled.' }),
  ),
  systemPropertiesEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether system properties reporting is enabled.' }),
  ),
}).annotate({ description: 'Settings controlling the behavior of status reports.' })

export type StatusReportingSettings = Schema.Schema.Type<typeof StatusReportingSettingsSchema>

export const SystemUpdateSchema = Schema.Struct({
  endMinutes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "If the type is WINDOWED, the end of the maintenance window, measured as the number of minutes after midnight in device's local time. This value must be between 0 and 1439, inclusive. If this value is less than start_minutes, then the maintenance window spans midnight. If the maintenance window specified is smaller than 30 minutes, the actual window is extended to 30 minutes beyond the start time.",
    }),
  ),
  freezePeriods: Schema.optionalKey(
    Schema.Array(FreezePeriodSchema).annotate({
      description:
        'An annually repeating time period in which over-the-air (OTA) system updates are postponed to freeze the OS version running on a device. To prevent freezing the device indefinitely, each freeze period must be separated by at least 60 days.',
    }),
  ),
  startMinutes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "If the type is WINDOWED, the start of the maintenance window, measured as the number of minutes after midnight in the device's local time. This value must be between 0 and 1439, inclusive.",
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'SYSTEM_UPDATE_TYPE_UNSPECIFIED',
      'AUTOMATIC',
      'WINDOWED',
      'POSTPONE',
    ]).annotate({ description: 'The type of system update to configure.' }),
  ),
}).annotate({ description: 'Configuration for managing system updates' })

export type SystemUpdate = Schema.Schema.Type<typeof SystemUpdateSchema>

export const UsageLogSchema = Schema.Struct({
  enabledLogTypes: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['LOG_TYPE_UNSPECIFIED', 'SECURITY_LOGS', 'NETWORK_ACTIVITY_LOGS']),
    ).annotate({
      description:
        'Specifies which log types are enabled. Note that users will receive on-device messaging when usage logging is enabled.',
    }),
  ),
  uploadOnCellularAllowed: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['LOG_TYPE_UNSPECIFIED', 'SECURITY_LOGS', 'NETWORK_ACTIVITY_LOGS']),
    ).annotate({
      description:
        'Specifies which of the enabled log types can be uploaded over mobile data. By default logs are queued for upload when the device connects to WiFi.',
    }),
  ),
}).annotate({
  description:
    'Controls types of device activity logs collected from the device and reported via Pub/Sub notification (https://developers.google.com/android/management/notifications).',
})

export type UsageLog = Schema.Schema.Type<typeof UsageLogSchema>

export const PolicySchema = Schema.Struct({
  accountTypesWithManagementDisabled: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "Account types that can't be managed by the user.",
    }),
  ),
  addUserDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether adding new users and profiles is disabled.' }),
  ),
  adjustVolumeDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether adjusting the master volume is disabled. Also mutes the device.',
    }),
  ),
  advancedSecurityOverrides: Schema.optionalKey(
    AdvancedSecurityOverridesSchema.annotate({
      description:
        "Security policies set to secure values by default. To maintain the security posture of a device, we don't recommend overriding any of the default values.",
    }),
  ),
  alwaysOnVpnPackage: Schema.optionalKey(
    AlwaysOnVpnPackageSchema.annotate({
      description:
        'Configuration for an always-on VPN connection. Use with vpn_config_disabled to prevent modification of this setting.',
    }),
  ),
  androidDevicePolicyTracks: Schema.optionalKey(
    Schema.Array(Schema.Literals(['APP_TRACK_UNSPECIFIED', 'PRODUCTION', 'BETA'])).annotate({
      description:
        'The app tracks for Android Device Policy the device can access. The device receives the latest version among all accessible tracks. If no tracks are specified, then the device only uses the production track.',
    }),
  ),
  appAutoUpdatePolicy: Schema.optionalKey(
    Schema.Literals([
      'APP_AUTO_UPDATE_POLICY_UNSPECIFIED',
      'CHOICE_TO_THE_USER',
      'NEVER',
      'WIFI_ONLY',
      'ALWAYS',
    ]).annotate({
      description:
        'Recommended alternative: autoUpdateMode which is set per app, provides greater flexibility around update frequency.When autoUpdateMode is set to AUTO_UPDATE_POSTPONED or AUTO_UPDATE_HIGH_PRIORITY, this field has no effect.The app auto update policy, which controls when automatic app updates can be applied.',
    }),
  ),
  applications: Schema.optionalKey(
    Schema.Array(ApplicationPolicySchema).annotate({ description: 'Policy applied to apps.' }),
  ),
  autoDateAndTimeZone: Schema.optionalKey(
    Schema.Literals([
      'AUTO_DATE_AND_TIME_ZONE_UNSPECIFIED',
      'AUTO_DATE_AND_TIME_ZONE_USER_CHOICE',
      'AUTO_DATE_AND_TIME_ZONE_ENFORCED',
    ]).annotate({
      description:
        'Whether auto date, time, and time zone are enabled on a company-owned device. If this is set, then autoTimeRequired is ignored.',
    }),
  ),
  autoTimeRequired: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether auto time is required, which prevents the user from manually setting the date and time. If autoDateAndTimeZone is set, this field is ignored.',
    }),
  ),
  blockApplicationsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether applications other than the ones configured in applications are blocked from being installed. When set, applications that were installed under a previous policy but no longer appear in the policy are automatically uninstalled.',
    }),
  ),
  bluetoothConfigDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether configuring bluetooth is disabled.' }),
  ),
  bluetoothContactSharingDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether bluetooth contact sharing is disabled.' }),
  ),
  bluetoothDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether bluetooth is disabled. Prefer this setting over bluetooth_config_disabled because bluetooth_config_disabled can be bypassed by the user.',
    }),
  ),
  cameraAccess: Schema.optionalKey(
    Schema.Literals([
      'CAMERA_ACCESS_UNSPECIFIED',
      'CAMERA_ACCESS_USER_CHOICE',
      'CAMERA_ACCESS_DISABLED',
      'CAMERA_ACCESS_ENFORCED',
    ]).annotate({
      description:
        'Controls the use of the camera and whether the user has access to the camera access toggle.',
    }),
  ),
  cameraDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If camera_access is set to any value other than CAMERA_ACCESS_UNSPECIFIED, this has no effect. Otherwise this field controls whether cameras are disabled: If true, all cameras are disabled, otherwise they are available. For fully managed devices this field applies for all apps on the device. For work profiles, this field applies only to apps in the work profile, and the camera access of apps outside the work profile is unaffected.',
    }),
  ),
  cellBroadcastsConfigDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether configuring cell broadcast is disabled.' }),
  ),
  choosePrivateKeyRules: Schema.optionalKey(
    Schema.Array(ChoosePrivateKeyRuleSchema).annotate({
      description:
        "Rules for determining apps' access to private keys. See ChoosePrivateKeyRule for details.",
    }),
  ),
  complianceRules: Schema.optionalKey(
    Schema.Array(ComplianceRuleSchema).annotate({
      description:
        'Rules declaring which mitigating actions to take when a device is not compliant with its policy. When the conditions for multiple rules are satisfied, all of the mitigating actions for the rules are taken. There is a maximum limit of 100 rules. Use policy enforcement rules instead.',
    }),
  ),
  createWindowsDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether creating windows besides app windows is disabled.',
    }),
  ),
  credentialsConfigDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether configuring user credentials is disabled.' }),
  ),
  crossProfilePolicies: Schema.optionalKey(
    CrossProfilePoliciesSchema.annotate({
      description: 'Cross-profile policies applied on the device.',
    }),
  ),
  dataRoamingDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether roaming data services are disabled.' }),
  ),
  debuggingFeaturesAllowed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the user is allowed to enable debugging features.',
    }),
  ),
  defaultPermissionPolicy: Schema.optionalKey(
    Schema.Literals(['PERMISSION_POLICY_UNSPECIFIED', 'PROMPT', 'GRANT', 'DENY']).annotate({
      description: 'The default permission policy for runtime permission requests.',
    }),
  ),
  deviceOwnerLockScreenInfo: Schema.optionalKey(
    UserFacingMessageSchema.annotate({
      description: 'The device owner information to be shown on the lock screen.',
    }),
  ),
  encryptionPolicy: Schema.optionalKey(
    Schema.Literals([
      'ENCRYPTION_POLICY_UNSPECIFIED',
      'ENABLED_WITHOUT_PASSWORD',
      'ENABLED_WITH_PASSWORD',
    ]).annotate({ description: 'Whether encryption is enabled' }),
  ),
  ensureVerifyAppsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether app verification is force-enabled.' }),
  ),
  factoryResetDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether factory resetting from settings is disabled.',
    }),
  ),
  frpAdminEmails: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Email addresses of device administrators for factory reset protection. When the device is factory reset, it will require one of these admins to log in with the Google account email and password to unlock the device. If no admins are specified, the device won't provide factory reset protection.",
    }),
  ),
  funDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the user is allowed to have fun. Controls whether the Easter egg game in Settings is disabled.',
    }),
  ),
  installAppsDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether user installation of apps is disabled.' }),
  ),
  installUnknownSourcesAllowed: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'This field has no effect.' }),
  ),
  keyguardDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, this disables the Lock Screen (https://source.android.com/docs/core/display/multi_display/lock-screen) for primary and/or secondary displays.',
    }),
  ),
  keyguardDisabledFeatures: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'KEYGUARD_DISABLED_FEATURE_UNSPECIFIED',
        'CAMERA',
        'NOTIFICATIONS',
        'UNREDACTED_NOTIFICATIONS',
        'TRUST_AGENTS',
        'DISABLE_FINGERPRINT',
        'DISABLE_REMOTE_INPUT',
        'FACE',
        'IRIS',
        'BIOMETRICS',
        'ALL_FEATURES',
      ]),
    ).annotate({ description: 'Disabled keyguard customizations, such as widgets.' }),
  ),
  kioskCustomLauncherEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the kiosk custom launcher is enabled. This replaces the home screen with a launcher that locks down the device to the apps installed via the applications setting. Apps appear on a single page in alphabetical order. Use kioskCustomization to further configure the kiosk device behavior.',
    }),
  ),
  kioskCustomization: Schema.optionalKey(
    KioskCustomizationSchema.annotate({
      description:
        'Settings controlling the behavior of a device in kiosk mode. To enable kiosk mode, set kioskCustomLauncherEnabled to true or specify an app in the policy with installType KIOSK.',
    }),
  ),
  locationMode: Schema.optionalKey(
    Schema.Literals([
      'LOCATION_MODE_UNSPECIFIED',
      'HIGH_ACCURACY',
      'SENSORS_ONLY',
      'BATTERY_SAVING',
      'OFF',
      'LOCATION_USER_CHOICE',
      'LOCATION_ENFORCED',
      'LOCATION_DISABLED',
    ]).annotate({ description: 'The degree of location detection enabled.' }),
  ),
  longSupportMessage: Schema.optionalKey(
    UserFacingMessageSchema.annotate({
      description: 'A message displayed to the user in the device administators settings screen.',
    }),
  ),
  maximumTimeToLock: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Maximum time in milliseconds for user activity until the device locks. A value of 0 means there is no restriction.',
    }),
  ),
  microphoneAccess: Schema.optionalKey(
    Schema.Literals([
      'MICROPHONE_ACCESS_UNSPECIFIED',
      'MICROPHONE_ACCESS_USER_CHOICE',
      'MICROPHONE_ACCESS_DISABLED',
      'MICROPHONE_ACCESS_ENFORCED',
    ]).annotate({
      description:
        'Controls the use of the microphone and whether the user has access to the microphone access toggle. This applies only on fully managed devices.',
    }),
  ),
  minimumApiLevel: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The minimum allowed Android API level.',
    }),
  ),
  mobileNetworksConfigDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether configuring mobile networks is disabled.' }),
  ),
  modifyAccountsDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether adding or removing accounts is disabled.' }),
  ),
  mountPhysicalMediaDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the user mounting physical external media is disabled.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the policy in the form enterprises/{enterpriseId}/policies/{policyId}.',
    }),
  ),
  networkEscapeHatchEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether the network escape hatch is enabled. If a network connection can't be made at boot time, the escape hatch prompts the user to temporarily connect to a network in order to refresh the device policy. After applying policy, the temporary network will be forgotten and the device will continue booting. This prevents being unable to connect to a network if there is no suitable network in the last policy and the device boots into an app in lock task mode, or the user is otherwise unable to reach device settings.Note: Setting wifiConfigDisabled to true will override this setting under specific circumstances. Please see wifiConfigDisabled for further details.",
    }),
  ),
  networkResetDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether resetting network settings is disabled.' }),
  ),
  oncCertificateProviders: Schema.optionalKey(
    Schema.Array(OncCertificateProviderSchema).annotate({
      description: 'This feature is not generally available.',
    }),
  ),
  openNetworkConfiguration: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        'Network configuration for the device. See configure networks for more information.',
    }),
  ),
  outgoingBeamDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether using NFC to beam data from apps is disabled.',
    }),
  ),
  outgoingCallsDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether outgoing calls are disabled.' }),
  ),
  passwordPolicies: Schema.optionalKey(
    Schema.Array(PasswordRequirementsSchema).annotate({
      description:
        'Password requirement policies. Different policies can be set for work profile or fully managed devices by setting the password_scope field in the policy.',
    }),
  ),
  passwordRequirements: Schema.optionalKey(
    PasswordRequirementsSchema.annotate({
      description:
        'Password requirements. The field password_requirements.require_password_unlock must not be set. DEPRECATED - Use passwordPolicies.Note:Complexity-based values of PasswordQuality, that is, COMPLEXITY_LOW, COMPLEXITY_MEDIUM, and COMPLEXITY_HIGH, cannot be used here. unified_lock_settings cannot be used here.',
    }),
  ),
  permissionGrants: Schema.optionalKey(
    Schema.Array(PermissionGrantSchema).annotate({
      description:
        'Explicit permission or group grants or denials for all apps. These values override the default_permission_policy.',
    }),
  ),
  permittedAccessibilityServices: Schema.optionalKey(
    PackageNameListSchema.annotate({
      description:
        "Specifies permitted accessibility services. If the field is not set, any accessibility service can be used. If the field is set, only the accessibility services in this list and the system's built-in accessibility service can be used. In particular, if the field is set to empty, only the system's built-in accessibility servicess can be used. This can be set on fully managed devices and on work profiles. When applied to a work profile, this affects both the personal profile and the work profile.",
    }),
  ),
  permittedInputMethods: Schema.optionalKey(
    PackageNameListSchema.annotate({
      description:
        'If present, only the input methods provided by packages in this list are permitted. If this field is present, but the list is empty, then only system input methods are permitted.',
    }),
  ),
  persistentPreferredActivities: Schema.optionalKey(
    Schema.Array(PersistentPreferredActivitySchema).annotate({
      description: 'Default intent handler activities.',
    }),
  ),
  personalUsagePolicies: Schema.optionalKey(
    PersonalUsagePoliciesSchema.annotate({
      description: 'Policies managing personal usage on a company-owned device.',
    }),
  ),
  playStoreMode: Schema.optionalKey(
    Schema.Literals(['PLAY_STORE_MODE_UNSPECIFIED', 'WHITELIST', 'BLACKLIST']).annotate({
      description:
        'This mode controls which apps are available to the user in the Play Store and the behavior on the device when apps are removed from the policy.',
    }),
  ),
  policyEnforcementRules: Schema.optionalKey(
    Schema.Array(PolicyEnforcementRuleSchema).annotate({
      description:
        'Rules that define the behavior when a particular policy can not be applied on device',
    }),
  ),
  preferentialNetworkService: Schema.optionalKey(
    Schema.Literals([
      'PREFERENTIAL_NETWORK_SERVICE_UNSPECIFIED',
      'PREFERENTIAL_NETWORK_SERVICE_DISABLED',
      'PREFERENTIAL_NETWORK_SERVICE_ENABLED',
    ]).annotate({
      description:
        "Controls whether preferential network service is enabled on the work profile. For example, an organization may have an agreement with a carrier that all of the work data from its employees' devices will be sent via a network service dedicated for enterprise use. An example of a supported preferential network service is the enterprise slice on 5G networks. This has no effect on fully managed devices.",
    }),
  ),
  privateKeySelectionEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Allows showing UI on a device for a user to choose a private key alias if there are no matching rules in ChoosePrivateKeyRules. For devices below Android P, setting this may leave enterprise keys vulnerable.',
    }),
  ),
  recommendedGlobalProxy: Schema.optionalKey(
    ProxyInfoSchema.annotate({
      description:
        'The network-independent global HTTP proxy. Typically proxies should be configured per-network in open_network_configuration. However for unusual configurations like general internal filtering a global HTTP proxy may be useful. If the proxy is not accessible, network access may break. The global proxy is only a recommendation and some apps may ignore it.',
    }),
  ),
  removeUserDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether removing other users is disabled.' }),
  ),
  safeBootDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether rebooting the device into safe boot is disabled.',
    }),
  ),
  screenCaptureDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether screen capture is disabled.' }),
  ),
  setUserIconDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether changing the user icon is disabled.' }),
  ),
  setWallpaperDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether changing the wallpaper is disabled.' }),
  ),
  setupActions: Schema.optionalKey(
    Schema.Array(SetupActionSchema).annotate({
      description: 'Action to take during the setup process. At most one action may be specified.',
    }),
  ),
  shareLocationDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether location sharing is disabled. share_location_disabled is supported for both fully managed devices and personally owned work profiles.',
    }),
  ),
  shortSupportMessage: Schema.optionalKey(
    UserFacingMessageSchema.annotate({
      description:
        'A message displayed to the user in the settings screen wherever functionality has been disabled by the admin. If the message is longer than 200 characters it may be truncated.',
    }),
  ),
  skipFirstUseHintsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Flag to skip hints on the first use. Enterprise admin can enable the system recommendation for apps to skip their user tutorial and other introductory hints on first start-up.',
    }),
  ),
  smsDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether sending and receiving SMS messages is disabled.',
    }),
  ),
  statusBarDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the status bar is disabled. This disables notifications, quick settings, and other screen overlays that allow escape from full-screen mode. DEPRECATED. To disable the status bar on a kiosk device, use InstallType KIOSK or kioskCustomLauncherEnabled.',
    }),
  ),
  statusReportingSettings: Schema.optionalKey(
    StatusReportingSettingsSchema.annotate({ description: 'Status reporting settings' }),
  ),
  stayOnPluggedModes: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['BATTERY_PLUGGED_MODE_UNSPECIFIED', 'AC', 'USB', 'WIRELESS']),
    ).annotate({
      description:
        "The battery plugged in modes for which the device stays on. When using this setting, it is recommended to clear maximum_time_to_lock so that the device doesn't lock itself while it stays on.",
    }),
  ),
  systemUpdate: Schema.optionalKey(
    SystemUpdateSchema.annotate({
      description:
        'The system update policy, which controls how OS updates are applied. If the update type is WINDOWED, the update window will automatically apply to Play app updates as well.',
    }),
  ),
  tetheringConfigDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether configuring tethering and portable hotspots is disabled.',
    }),
  ),
  uninstallAppsDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether user uninstallation of applications is disabled. This prevents apps from being uninstalled, even those removed using applications',
    }),
  ),
  unmuteMicrophoneDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If microphone_access is set to any value other than MICROPHONE_ACCESS_UNSPECIFIED, this has no effect. Otherwise this field controls whether microphones are disabled: If true, all microphones are disabled, otherwise they are available. This is available only on fully managed devices.',
    }),
  ),
  usageLog: Schema.optionalKey(
    UsageLogSchema.annotate({ description: 'Configuration of device activity logging.' }),
  ),
  usbFileTransferDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether transferring files over USB is disabled. This is supported only on company-owned devices.',
    }),
  ),
  usbMassStorageEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether USB storage is enabled. Deprecated.' }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The version of the policy. This is a read-only field. The version is incremented each time the policy is updated.',
    }),
  ),
  vpnConfigDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether configuring VPN is disabled.' }),
  ),
  wifiConfigDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether configuring Wi-Fi access points is disabled. Note: If a network connection can't be made at boot time and configuring Wi-Fi is disabled then network escape hatch will be shown in order to refresh the device policy (see networkEscapeHatchEnabled).",
    }),
  ),
  wifiConfigsLockdownEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'DEPRECATED - Use wifi_config_disabled.' }),
  ),
}).annotate({
  description:
    'A policy resource represents a group of settings that govern the behavior of a managed device and the apps installed on it.',
})

export type Policy = Schema.Schema.Type<typeof PolicySchema>

export const ListPoliciesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If there are more results, a token to retrieve next page of results.',
    }),
  ),
  policies: Schema.optionalKey(
    Schema.Array(PolicySchema).annotate({ description: 'The list of policies.' }),
  ),
}).annotate({ description: 'Response to a request to list policies for a given enterprise.' })

export type ListPoliciesResponse = Schema.Schema.Type<typeof ListPoliciesResponseSchema>

export const WebAppIconSchema = Schema.Struct({
  imageData: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The actual bytes of the image in a base64url encoded string (c.f. RFC4648, section 5 "Base 64 Encoding with URL and Filename Safe Alphabet"). - The image type can be png or jpg. - The image should ideally be square. - The image should ideally have a size of 512x512. ',
    }),
  ),
}).annotate({ description: 'An icon for a web app. Supported formats are: png, jpg and webp.' })

export type WebAppIcon = Schema.Schema.Type<typeof WebAppIconSchema>

export const WebAppSchema = Schema.Struct({
  displayMode: Schema.optionalKey(
    Schema.Literals([
      'DISPLAY_MODE_UNSPECIFIED',
      'MINIMAL_UI',
      'STANDALONE',
      'FULL_SCREEN',
    ]).annotate({ description: 'The display mode of the web app.' }),
  ),
  icons: Schema.optionalKey(
    Schema.Array(WebAppIconSchema).annotate({
      description: 'A list of icons for the web app. Must have at least one element.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the web app, which is generated by the server during creation in the form enterprises/{enterpriseId}/webApps/{packageName}.',
    }),
  ),
  startUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The start URL, i.e. the URL that should load when the user opens the application.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The title of the web app as displayed to the user (e.g., amongst a list of other applications, or as a label for an icon).',
    }),
  ),
  versionCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The current version of the app.Note that the version can automatically increase during the lifetime of the web app, while Google does internal housekeeping to keep the web app up-to-date.',
    }),
  ),
}).annotate({ description: 'A web app.' })

export type WebApp = Schema.Schema.Type<typeof WebAppSchema>

export const ListWebAppsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If there are more results, a token to retrieve next page of results.',
    }),
  ),
  webApps: Schema.optionalKey(
    Schema.Array(WebAppSchema).annotate({ description: 'The list of web apps.' }),
  ),
}).annotate({ description: 'Response to a request to list web apps for a given enterprise.' })

export type ListWebAppsResponse = Schema.Schema.Type<typeof ListWebAppsResponseSchema>

export const SignupUrlSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the resource. Use this value in the signupUrl field when calling enterprises.create to complete the enterprise signup flow.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A URL where an enterprise admin can register their enterprise. The page can't be rendered in an iframe.",
    }),
  ),
}).annotate({ description: 'An enterprise signup URL.' })

export type SignupUrl = Schema.Schema.Type<typeof SignupUrlSchema>

export const WebTokenSchema = Schema.Struct({
  enabledFeatures: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'FEATURE_UNSPECIFIED',
        'PLAY_SEARCH',
        'PRIVATE_APPS',
        'WEB_APPS',
        'STORE_BUILDER',
        'MANAGED_CONFIGURATIONS',
        'ZERO_TOUCH_CUSTOMER_MANAGEMENT',
      ]),
    ).annotate({
      description:
        'The features to enable. Use this if you want to control exactly which feature(s) will be activated; leave empty to allow all features.Restrictions / things to note: - If no features are listed here, all features are enabled — this is the default behavior where you give access to all features to your admins. - This must not contain any FEATURE_UNSPECIFIED values. - Repeated values are ignored ',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the web token, which is generated by the server during creation in the form enterprises/{enterpriseId}/webTokens/{webTokenId}.',
    }),
  ),
  parentFrameUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL of the parent frame hosting the iframe with the embedded UI. To prevent XSS, the iframe may not be hosted at other URLs. The URL must use the https scheme.',
    }),
  ),
  permissions: Schema.optionalKey(
    Schema.Array(Schema.Literals(['WEB_TOKEN_PERMISSION_UNSPECIFIED', 'APPROVE_APPS'])).annotate({
      description:
        'Permissions available to an admin in the embedded UI. An admin must have all of these permissions in order to view the UI. This field is deprecated.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The token value which is used in the hosting page to generate the iframe with the embedded UI. This is a read-only field generated by the server.',
    }),
  ),
}).annotate({ description: 'A web token used to access the managed Google Play iframe.' })

export type WebToken = Schema.Schema.Type<typeof WebTokenSchema>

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

export const getV1EnterprisesHandler = defineHandler({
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
      projectId: Schema.optionalKey(Schema.String),
      view: Schema.optionalKey(Schema.Literals(['ENTERPRISE_VIEW_UNSPECIFIED', 'BASIC'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListEnterprisesResponseSchema),
})

export const postV1EnterprisesHandler = defineHandler({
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
      agreementAccepted: Schema.optionalKey(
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
      enterpriseToken: Schema.optionalKey(Schema.String),
      projectId: Schema.optionalKey(Schema.String),
      signupUrlName: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(EnterpriseSchema),
  response: Schema.toStandardSchemaV1(EnterpriseSchema),
})

export const postV1SignupUrlsHandler = defineHandler({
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
      callbackUrl: Schema.optionalKey(Schema.String),
      projectId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SignupUrlSchema),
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
    }),
  ),
  response: Schema.toStandardSchemaV1(WebAppSchema),
})

export const deleteV1NameHandler = defineHandler({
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
      wipeDataFlags: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'WIPE_DATA_FLAG_UNSPECIFIED',
                'PRESERVE_RESET_PROTECTION_DATA',
                'WIPE_EXTERNAL_STORAGE',
              ]),
            ),
          ),
        ),
      ),
      wipeReasonMessage: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const patchV1NameHandler = defineHandler({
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
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(WebAppSchema),
  response: Schema.toStandardSchemaV1(WebAppSchema),
})

export const postV1NameCancelHandler = defineHandler({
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
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postV1NameIssueCommandHandler = defineHandler({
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
    }),
  ),
  json: Schema.toStandardSchemaV1(CommandSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1ParentDevicesHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(ListDevicesResponseSchema),
})

export const getV1ParentEnrollmentTokensHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(ListEnrollmentTokensResponseSchema),
})

export const postV1ParentEnrollmentTokensHandler = defineHandler({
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
    }),
  ),
  json: Schema.toStandardSchemaV1(EnrollmentTokenSchema),
  response: Schema.toStandardSchemaV1(EnrollmentTokenSchema),
})

export const getV1ParentPoliciesHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(ListPoliciesResponseSchema),
})

export const getV1ParentWebAppsHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(ListWebAppsResponseSchema),
})

export const postV1ParentWebAppsHandler = defineHandler({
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WebAppSchema),
  response: Schema.toStandardSchemaV1(WebAppSchema),
})

export const postV1ParentWebTokensHandler = defineHandler({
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
    }),
  ),
  json: Schema.toStandardSchemaV1(WebTokenSchema),
  response: Schema.toStandardSchemaV1(WebTokenSchema),
})

import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AdbShellCommandEventSchema = z
  .object({
    shellCmd: z
      .string()
      .meta({
        description:
          'Shell command that was issued over ADB via "adb shell command". Redacted to empty string on organization-owned managed profile devices.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A shell command was issued over ADB via “adb shell command”.' })

export type AdbShellCommandEvent = z.infer<typeof AdbShellCommandEventSchema>

export const AdbShellInteractiveEventSchema = z
  .object({})
  .meta({
    description: 'An ADB interactive shell was opened via “adb shell”. Intentionally empty.',
  })

export type AdbShellInteractiveEvent = z.infer<typeof AdbShellInteractiveEventSchema>

export const AdvancedSecurityOverridesSchema = z
  .object({
    commonCriteriaMode: z
      .enum([
        'COMMON_CRITERIA_MODE_UNSPECIFIED',
        'COMMON_CRITERIA_MODE_DISABLED',
        'COMMON_CRITERIA_MODE_ENABLED',
      ])
      .meta({
        description:
          'Controls Common Criteria Mode—security standards defined in the Common Criteria for Information Technology Security Evaluation (https://www.commoncriteriaportal.org/) (CC). Enabling Common Criteria Mode increases certain security components on a device, including AES-GCM encryption of Bluetooth Long Term Keys, and Wi-Fi configuration stores.Warning: Common Criteria Mode enforces a strict security model typically only required for IT products used in national security systems and other highly sensitive organizations. Standard device use may be affected. Only enabled if required.',
      })
      .exactOptional(),
    developerSettings: z
      .enum([
        'DEVELOPER_SETTINGS_UNSPECIFIED',
        'DEVELOPER_SETTINGS_DISABLED',
        'DEVELOPER_SETTINGS_ALLOWED',
      ])
      .meta({
        description:
          'Controls access to developer settings: developer options and safe boot. Replaces safeBootDisabled (deprecated) and debuggingFeaturesAllowed (deprecated).',
      })
      .exactOptional(),
    googlePlayProtectVerifyApps: z
      .enum([
        'GOOGLE_PLAY_PROTECT_VERIFY_APPS_UNSPECIFIED',
        'VERIFY_APPS_ENFORCED',
        'VERIFY_APPS_USER_CHOICE',
      ])
      .meta({
        description:
          'Whether Google Play Protect verification (https://support.google.com/accounts/answer/2812853) is enforced. Replaces ensureVerifyAppsEnabled (deprecated).',
      })
      .exactOptional(),
    personalAppsThatCanReadWorkNotifications: z
      .array(z.string())
      .meta({
        description:
          'Personal apps that can read work profile notifications using a NotificationListenerService (https://developer.android.com/reference/android/service/notification/NotificationListenerService). By default, no personal apps (aside from system apps) can read work notifications. Each value in the list must be a package name.',
      })
      .exactOptional(),
    untrustedAppsPolicy: z
      .enum([
        'UNTRUSTED_APPS_POLICY_UNSPECIFIED',
        'DISALLOW_INSTALL',
        'ALLOW_INSTALL_IN_PERSONAL_PROFILE_ONLY',
        'ALLOW_INSTALL_DEVICE_WIDE',
      ])
      .meta({
        description:
          'The policy for untrusted apps (apps from unknown sources) enforced on the device. Replaces install_unknown_sources_allowed (deprecated).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Security policies set to secure values by default. To maintain the security posture of a device, we don't recommend overriding any of the default values.",
  })

export type AdvancedSecurityOverrides = z.infer<typeof AdvancedSecurityOverridesSchema>

export const AlwaysOnVpnPackageSchema = z
  .object({
    lockdownEnabled: z
      .boolean()
      .meta({ description: 'Disallows networking when the VPN is not connected.' })
      .exactOptional(),
    packageName: z
      .string()
      .meta({ description: 'The package name of the VPN app.' })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for an always-on VPN connection.' })

export type AlwaysOnVpnPackage = z.infer<typeof AlwaysOnVpnPackageSchema>

export const ApiLevelConditionSchema = z
  .object({
    minApiLevel: z
      .int32()
      .meta({
        description:
          "The minimum desired Android Framework API level. If the device doesn't meet the minimum requirement, this condition is satisfied. Must be greater than zero.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A compliance rule condition which is satisfied if the Android Framework API level on the device doesn't meet a minimum requirement. There can only be one rule with this type of condition per policy.",
  })

export type ApiLevelCondition = z.infer<typeof ApiLevelConditionSchema>

export const AppProcessInfoSchema = z
  .object({
    apkSha256Hash: z
      .string()
      .meta({ description: 'SHA-256 hash of the base APK, in hexadecimal format.' })
      .exactOptional(),
    packageNames: z
      .array(z.string())
      .meta({
        description:
          'Package names of all packages that are associated with the particular user ID. In most cases, this will be a single package name, the package that has been assigned that user ID. If multiple application share a UID then all packages sharing UID will be included.',
      })
      .exactOptional(),
    pid: z.int32().meta({ description: 'Process ID.' }).exactOptional(),
    processName: z.string().meta({ description: 'Process name.' }).exactOptional(),
    seinfo: z.string().meta({ description: 'SELinux policy info.' }).exactOptional(),
    startTime: z.string().meta({ description: 'Process start time.' }).exactOptional(),
    uid: z.int32().meta({ description: 'UID of the package.' }).exactOptional(),
  })
  .meta({
    description:
      'Information about a process. It contains process name, start time, app Uid, app Pid, seinfo tag, hash of the base APK.',
  })

export type AppProcessInfo = z.infer<typeof AppProcessInfoSchema>

export const AppProcessStartEventSchema = z
  .object({
    processInfo: AppProcessInfoSchema.meta({
      description: 'Information about a process.',
    }).exactOptional(),
  })
  .meta({
    description:
      'An app process was started. This is available device-wide on fully managed devices and within the work profile on organization-owned devices with a work profile.',
  })

export type AppProcessStartEvent = z.infer<typeof AppProcessStartEventSchema>

export const AppTrackInfoSchema = z
  .object({
    trackAlias: z
      .string()
      .meta({
        description:
          'The track name associated with the trackId, set in the Play Console. The name is modifiable from Play Console.',
      })
      .exactOptional(),
    trackId: z
      .string()
      .meta({
        description:
          'The unmodifiable unique track identifier, taken from the releaseTrackId in the URL of the Play Console page that displays the app’s track information.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Id to name association of a app track.' })

export type AppTrackInfo = z.infer<typeof AppTrackInfoSchema>

export const AppVersionSchema = z
  .object({
    production: z
      .boolean()
      .meta({
        description: 'If the value is True, it indicates that this version is a production track.',
      })
      .exactOptional(),
    trackIds: z
      .array(z.string())
      .meta({
        description:
          'Track identifiers that the app version is published in. This does not include the production track (see production instead).',
      })
      .exactOptional(),
    versionCode: z
      .int32()
      .meta({ description: 'Unique increasing identifier for the app version.' })
      .exactOptional(),
    versionString: z
      .string()
      .meta({
        description:
          'The string used in the Play store by the app developer to identify the version. The string is not necessarily unique or localized (for example, the string could be "1.4").',
      })
      .exactOptional(),
  })
  .meta({ description: 'This represents a single version of the app.' })

export type AppVersion = z.infer<typeof AppVersionSchema>

export const ManagedPropertyEntrySchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'The human-readable name of the value. Localized.' })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'The machine-readable value of the entry, which should be used in the configuration. Not localized.',
      })
      .exactOptional(),
  })
  .meta({ description: 'An entry of a managed property.' })

export type ManagedPropertyEntry = z.infer<typeof ManagedPropertyEntrySchema>

type ManagedPropertyType = {
  defaultValue?: { [key: string]: unknown }
  description?: string
  entries?: z.infer<typeof ManagedPropertyEntrySchema>[]
  key?: string
  nestedProperties?: ManagedPropertyType[]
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

export const ManagedPropertySchema: z.ZodType<ManagedPropertyType> = z
  .object({
    defaultValue: z
      .any()
      .meta({
        description:
          "The default value of the property. BUNDLE_ARRAY properties don't have a default value.",
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'A longer description of the property, providing more detail of what it affects. Localized.',
      })
      .exactOptional(),
    entries: z
      .array(ManagedPropertyEntrySchema)
      .meta({ description: 'For CHOICE or MULTISELECT properties, the list of possible entries.' })
      .exactOptional(),
    key: z
      .string()
      .meta({
        description:
          'The unique key that the app uses to identify the property, e.g. "com.google.android.gm.fieldname".',
      })
      .exactOptional(),
    nestedProperties: z
      .array(z.lazy(() => ManagedPropertySchema))
      .meta({
        description:
          'For BUNDLE_ARRAY properties, the list of nested properties. A BUNDLE_ARRAY property is at most two levels deep.',
      })
      .exactOptional(),
    title: z.string().meta({ description: 'The name of the property. Localized.' }).exactOptional(),
    type: z
      .enum([
        'MANAGED_PROPERTY_TYPE_UNSPECIFIED',
        'BOOL',
        'STRING',
        'INTEGER',
        'CHOICE',
        'MULTISELECT',
        'HIDDEN',
        'BUNDLE',
        'BUNDLE_ARRAY',
      ])
      .meta({ description: 'The type of the property.' })
      .exactOptional(),
  })
  .meta({ description: 'Managed property.' })

export type ManagedProperty = z.infer<typeof ManagedPropertySchema>

export const ApplicationPermissionSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'A longer description of the permission, providing more detail on what it affects. Localized.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the permission. Localized.' })
      .exactOptional(),
    permissionId: z
      .string()
      .meta({ description: 'An opaque string uniquely identifying the permission. Not localized.' })
      .exactOptional(),
  })
  .meta({ description: 'A permission required by the app.' })

export type ApplicationPermission = z.infer<typeof ApplicationPermissionSchema>

export const ApplicationSchema = z
  .object({
    appPricing: z
      .enum(['APP_PRICING_UNSPECIFIED', 'FREE', 'FREE_WITH_IN_APP_PURCHASE', 'PAID'])
      .meta({
        description:
          'Whether this app is free, free with in-app purchases, or paid. If the pricing is unspecified, this means the app is not generally available anymore (even though it might still be available to people who own it).',
      })
      .exactOptional(),
    appTracks: z
      .array(AppTrackInfoSchema)
      .meta({ description: 'Application tracks visible to the enterprise.' })
      .exactOptional(),
    appVersions: z
      .array(AppVersionSchema)
      .meta({ description: 'Versions currently available for this app.' })
      .exactOptional(),
    author: z
      .string()
      .meta({ description: 'The name of the author of the apps (for example, the app developer).' })
      .exactOptional(),
    availableCountries: z
      .array(z.string())
      .meta({
        description: 'The countries which this app is available in as per ISO 3166-1 alpha-2.',
      })
      .exactOptional(),
    category: z
      .string()
      .meta({ description: 'The app category (e.g. RACING, SOCIAL, etc.)' })
      .exactOptional(),
    contentRating: z
      .enum([
        'CONTENT_RATING_UNSPECIFIED',
        'THREE_YEARS',
        'SEVEN_YEARS',
        'TWELVE_YEARS',
        'SIXTEEN_YEARS',
        'EIGHTEEN_YEARS',
      ])
      .meta({ description: 'The content rating for this app.' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'The localized promotional description, if available.' })
      .exactOptional(),
    distributionChannel: z
      .enum([
        'DISTRIBUTION_CHANNEL_UNSPECIFIED',
        'PUBLIC_GOOGLE_HOSTED',
        'PRIVATE_GOOGLE_HOSTED',
        'PRIVATE_SELF_HOSTED',
      ])
      .meta({ description: 'How and to whom the package is made available.' })
      .exactOptional(),
    features: z
      .array(z.enum(['APP_FEATURE_UNSPECIFIED', 'VPN_APP']))
      .meta({ description: 'Noteworthy features (if any) of this app.' })
      .exactOptional(),
    fullDescription: z
      .string()
      .meta({ description: 'Full app description, if available.' })
      .exactOptional(),
    iconUrl: z
      .string()
      .meta({
        description:
          'A link to an image that can be used as an icon for the app. This image is suitable for use up to a pixel size of 512 x 512.',
      })
      .exactOptional(),
    managedProperties: z
      .array(ManagedPropertySchema)
      .meta({
        description: 'The set of managed properties available to be pre-configured for the app.',
      })
      .exactOptional(),
    minAndroidSdkVersion: z
      .int32()
      .meta({ description: 'The minimum Android SDK necessary to run the app.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the app in the form enterprises/{enterprise}/applications/{package_name}.',
      })
      .exactOptional(),
    permissions: z
      .array(ApplicationPermissionSchema)
      .meta({ description: 'The permissions required by the app.' })
      .exactOptional(),
    playStoreUrl: z
      .string()
      .meta({ description: 'A link to the (consumer) Google Play details page for the app.' })
      .exactOptional(),
    recentChanges: z
      .string()
      .meta({ description: 'A localised description of the recent changes made to the app.' })
      .exactOptional(),
    screenshotUrls: z
      .array(z.string())
      .meta({ description: 'A list of screenshot links representing the app.' })
      .exactOptional(),
    smallIconUrl: z
      .string()
      .meta({
        description:
          'A link to a smaller image that can be used as an icon for the app. This image is suitable for use up to a pixel size of 128 x 128.',
      })
      .exactOptional(),
    title: z.string().meta({ description: 'The title of the app. Localized.' }).exactOptional(),
    updateTime: z
      .string()
      .meta({
        description:
          'Output only. The approximate time (within 7 days) the app was last published.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Information about an app.' })

export type Application = z.infer<typeof ApplicationSchema>

export const ApplicationEventSchema = z
  .object({
    createTime: z.string().meta({ description: 'The creation time of the event.' }).exactOptional(),
    eventType: z
      .enum([
        'APPLICATION_EVENT_TYPE_UNSPECIFIED',
        'INSTALLED',
        'CHANGED',
        'DATA_CLEARED',
        'REMOVED',
        'REPLACED',
        'RESTARTED',
        'PINNED',
        'UNPINNED',
      ])
      .meta({ description: 'App event type.' })
      .exactOptional(),
  })
  .meta({ description: 'An app-related event.' })

export type ApplicationEvent = z.infer<typeof ApplicationEventSchema>

export const ExtensionConfigSchema = z
  .object({
    notificationReceiver: z
      .string()
      .meta({
        description:
          'Fully qualified class name of the receiver service class for Android Device Policy to notify the extension app of any local command status updates.',
      })
      .exactOptional(),
    signingKeyFingerprintsSha256: z
      .array(z.string())
      .meta({
        description:
          'Hex-encoded SHA-256 hash of the signing certificate of the extension app. Only hexadecimal string representations of 64 characters are valid.If not specified, the signature for the corresponding package name is obtained from the Play Store instead.If this list is empty, the signature of the extension app on the device must match the signature obtained from the Play Store for the app to be able to communicate with Android Device Policy.If this list is not empty, the signature of the extension app on the device must match one of the entries in this list for the app to be able to communicate with Android Device Policy.In production use cases, it is recommended to leave this empty.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Configuration to enable an app as an extension app, with the capability of interacting with Android Device Policy offline. For Android versions 13 and above, extension apps are exempt from battery restrictions so will not be placed into the restricted App Standby Bucket (https://developer.android.com/topic/performance/appstandby#restricted-bucket). Extensions apps are also protected against users clearing their data or force-closing the application, although admins can continue to use the clear app data command (https://developer.android.com/management/reference/rest/v1/enterprises.devices/issueCommand#CommandType) on extension apps if needed for Android 13 and above.',
  })

export type ExtensionConfig = z.infer<typeof ExtensionConfigSchema>

export const ManagedConfigurationTemplateSchema = z
  .object({
    configurationVariables: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional, a map containing configuration variables defined for the configuration.',
      })
      .exactOptional(),
    templateId: z
      .string()
      .meta({ description: 'The ID of the managed configurations template.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The managed configurations template for the app, saved from the managed configurations iframe.',
  })

export type ManagedConfigurationTemplate = z.infer<typeof ManagedConfigurationTemplateSchema>

export const PermissionGrantSchema = z
  .object({
    permission: z
      .string()
      .meta({
        description:
          'The Android permission or group, e.g. android.permission.READ_CALENDAR or android.permission_group.CALENDAR.',
      })
      .exactOptional(),
    policy: z
      .enum(['PERMISSION_POLICY_UNSPECIFIED', 'PROMPT', 'GRANT', 'DENY'])
      .meta({ description: 'The policy for granting the permission.' })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for an Android permission and its grant state.' })

export type PermissionGrant = z.infer<typeof PermissionGrantSchema>

export const ApplicationPolicySchema = z
  .object({
    accessibleTrackIds: z
      .array(z.string())
      .meta({
        description:
          'List of the app’s track IDs that a device belonging to the enterprise can access. If the list contains multiple track IDs, devices receive the latest version among all accessible tracks. If the list contains no track IDs, devices only have access to the app’s production track. More details about each track are available in AppTrackInfo.',
      })
      .exactOptional(),
    alwaysOnVpnLockdownExemption: z
      .enum([
        'ALWAYS_ON_VPN_LOCKDOWN_EXEMPTION_UNSPECIFIED',
        'VPN_LOCKDOWN_ENFORCED',
        'VPN_LOCKDOWN_EXEMPTION',
      ])
      .meta({
        description:
          'Specifies whether the app is allowed networking when the VPN is not connected and alwaysOnVpnPackage.lockdownEnabled is enabled. If set to VPN_LOCKDOWN_ENFORCED, the app is not allowed networking, and if set to VPN_LOCKDOWN_EXEMPTION, the app is allowed networking. Only supported on devices running Android 10 and above. If this is not supported by the device, the device will contain a NonComplianceDetail with non_compliance_reason set to API_LEVEL and a fieldPath. If this is not applicable to the app, the device will contain a NonComplianceDetail with non_compliance_reason set to UNSUPPORTED and a fieldPath. The fieldPath is set to applications[i].alwaysOnVpnLockdownExemption, where i is the index of the package in the applications policy.',
      })
      .exactOptional(),
    autoUpdateMode: z
      .enum([
        'AUTO_UPDATE_MODE_UNSPECIFIED',
        'AUTO_UPDATE_DEFAULT',
        'AUTO_UPDATE_POSTPONED',
        'AUTO_UPDATE_HIGH_PRIORITY',
      ])
      .meta({ description: 'Controls the auto-update mode for the app.' })
      .exactOptional(),
    connectedWorkAndPersonalApp: z
      .enum([
        'CONNECTED_WORK_AND_PERSONAL_APP_UNSPECIFIED',
        'CONNECTED_WORK_AND_PERSONAL_APP_DISALLOWED',
        'CONNECTED_WORK_AND_PERSONAL_APP_ALLOWED',
      ])
      .meta({
        description:
          'Controls whether the app can communicate with itself across a device’s work and personal profiles, subject to user consent.',
      })
      .exactOptional(),
    defaultPermissionPolicy: z
      .enum(['PERMISSION_POLICY_UNSPECIFIED', 'PROMPT', 'GRANT', 'DENY'])
      .meta({
        description:
          'The default policy for all permissions requested by the app. If specified, this overrides the policy-level default_permission_policy which applies to all apps. It does not override the permission_grants which applies to all apps.',
      })
      .exactOptional(),
    delegatedScopes: z
      .array(
        z.enum([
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
      )
      .meta({ description: 'The scopes delegated to the app from Android Device Policy.' })
      .exactOptional(),
    disabled: z
      .boolean()
      .meta({
        description: 'Whether the app is disabled. When disabled, the app data is still preserved.',
      })
      .exactOptional(),
    extensionConfig: ExtensionConfigSchema.meta({
      description:
        'Configuration to enable this app as an extension app, with the capability of interacting with Android Device Policy offline.This field can be set for at most one app.',
    }).exactOptional(),
    installType: z
      .enum([
        'INSTALL_TYPE_UNSPECIFIED',
        'PREINSTALLED',
        'FORCE_INSTALLED',
        'BLOCKED',
        'AVAILABLE',
        'REQUIRED_FOR_SETUP',
        'KIOSK',
      ])
      .meta({ description: 'The type of installation to perform.' })
      .exactOptional(),
    lockTaskAllowed: z
      .boolean()
      .meta({
        description:
          'Whether the app is allowed to lock itself in full-screen mode. DEPRECATED. Use InstallType KIOSK or kioskCustomLauncherEnabled to configure a dedicated device.',
      })
      .exactOptional(),
    managedConfiguration: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'Managed configuration applied to the app. The format for the configuration is dictated by the ManagedProperty values supported by the app. Each field name in the managed configuration must match the key field of the ManagedProperty. The field value must be compatible with the type of the ManagedProperty: *type* *JSON value* BOOL true or false STRING string INTEGER number CHOICE string MULTISELECT array of strings HIDDEN string BUNDLE_ARRAY array of objects ',
      })
      .exactOptional(),
    managedConfigurationTemplate: ManagedConfigurationTemplateSchema.meta({
      description:
        'The managed configurations template for the app, saved from the managed configurations iframe. This field is ignored if managed_configuration is set.',
    }).exactOptional(),
    minimumVersionCode: z
      .int32()
      .meta({
        description:
          'The minimum version of the app that runs on the device. If set, the device attempts to update the app to at least this version code. If the app is not up-to-date, the device will contain a NonComplianceDetail with non_compliance_reason set to APP_NOT_UPDATED. The app must already be published to Google Play with a version code greater than or equal to this value. At most 20 apps may specify a minimum version code per policy.',
      })
      .exactOptional(),
    packageName: z
      .string()
      .meta({
        description:
          'The package name of the app. For example, com.google.android.youtube for the YouTube app.',
      })
      .exactOptional(),
    permissionGrants: z
      .array(PermissionGrantSchema)
      .meta({
        description:
          'Explicit permission grants or denials for the app. These values override the default_permission_policy and permission_grants which apply to all apps.',
      })
      .exactOptional(),
    workProfileWidgets: z
      .enum([
        'WORK_PROFILE_WIDGETS_UNSPECIFIED',
        'WORK_PROFILE_WIDGETS_ALLOWED',
        'WORK_PROFILE_WIDGETS_DISALLOWED',
      ])
      .meta({
        description:
          'Specifies whether the app installed in the work profile is allowed to add widgets to the home screen.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Policy for an individual app.' })

export type ApplicationPolicy = z.infer<typeof ApplicationPolicySchema>

export const KeyedAppStateSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'The creation time of the app state on the device.' })
      .exactOptional(),
    data: z
      .string()
      .meta({
        description:
          'Optionally, a machine-readable value to be read by the EMM. For example, setting values that the admin can choose to query against in the EMM console (e.g. “notify me if the battery_warning data < 10”).',
      })
      .exactOptional(),
    key: z
      .string()
      .meta({
        description:
          'The key for the app state. Acts as a point of reference for what the app is providing state for. For example, when providing managed configuration feedback, this key could be the managed configuration key.',
      })
      .exactOptional(),
    lastUpdateTime: z
      .string()
      .meta({ description: 'The time the app state was most recently updated.' })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'Optionally, a free-form message string to explain the app state. If the state was triggered by a particular value (e.g. a managed configuration value), it should be included in the message.',
      })
      .exactOptional(),
    severity: z
      .enum(['SEVERITY_UNSPECIFIED', 'INFO', 'ERROR'])
      .meta({ description: 'The severity of the app state.' })
      .exactOptional(),
  })
  .meta({ description: 'Keyed app state reported by the app.' })

export type KeyedAppState = z.infer<typeof KeyedAppStateSchema>

export const ApplicationReportSchema = z
  .object({
    applicationSource: z
      .enum([
        'APPLICATION_SOURCE_UNSPECIFIED',
        'SYSTEM_APP_FACTORY_VERSION',
        'SYSTEM_APP_UPDATED_VERSION',
        'INSTALLED_FROM_PLAY_STORE',
      ])
      .meta({ description: 'The source of the package.' })
      .exactOptional(),
    displayName: z.string().meta({ description: 'The display name of the app.' }).exactOptional(),
    events: z
      .array(ApplicationEventSchema)
      .meta({ description: 'The list of app events which have occurred in the last 30 hours.' })
      .exactOptional(),
    installerPackageName: z
      .string()
      .meta({ description: 'The package name of the app that installed this app.' })
      .exactOptional(),
    keyedAppStates: z
      .array(KeyedAppStateSchema)
      .meta({ description: 'List of keyed app states reported by the app.' })
      .exactOptional(),
    packageName: z.string().meta({ description: 'Package name of the app.' }).exactOptional(),
    packageSha256Hash: z
      .string()
      .meta({
        description:
          "The SHA-256 hash of the app's APK file, which can be used to verify the app hasn't been modified. Each byte of the hash value is represented as a two-digit hexadecimal number.",
      })
      .exactOptional(),
    signingKeyCertFingerprints: z
      .array(z.string())
      .meta({
        description:
          'The SHA-1 hash of each android.content.pm.Signature (https://developer.android.com/reference/android/content/pm/Signature.html) associated with the app package. Each byte of each hash value is represented as a two-digit hexadecimal number.',
      })
      .exactOptional(),
    state: z
      .enum(['APPLICATION_STATE_UNSPECIFIED', 'REMOVED', 'INSTALLED'])
      .meta({ description: 'Application state.' })
      .exactOptional(),
    versionCode: z
      .int32()
      .meta({
        description:
          'The app version code, which can be used to determine whether one version is more recent than another.',
      })
      .exactOptional(),
    versionName: z
      .string()
      .meta({ description: 'The app version as displayed to the user.' })
      .exactOptional(),
  })
  .meta({ description: 'Information reported about an installed app.' })

export type ApplicationReport = z.infer<typeof ApplicationReportSchema>

export const ApplicationReportingSettingsSchema = z
  .object({
    includeRemovedApps: z
      .boolean()
      .meta({ description: 'Whether removed apps are included in application reports.' })
      .exactOptional(),
  })
  .meta({ description: 'Settings controlling the behavior of application reports.' })

export type ApplicationReportingSettings = z.infer<typeof ApplicationReportingSettingsSchema>

export const CertAuthorityInstalledEventSchema = z
  .object({
    certificate: z.string().meta({ description: 'Subject of the certificate.' }).exactOptional(),
    success: z
      .boolean()
      .meta({ description: 'Whether the installation event succeeded.' })
      .exactOptional(),
    userId: z
      .int32()
      .meta({
        description:
          'The user in which the certificate install event happened. Only available for devices running Android 11 and above.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A new root certificate was installed into the system's trusted credential storage. This is available device-wide on fully managed devices and within the work profile on organization-owned devices with a work profile.",
  })

export type CertAuthorityInstalledEvent = z.infer<typeof CertAuthorityInstalledEventSchema>

export const CertAuthorityRemovedEventSchema = z
  .object({
    certificate: z.string().meta({ description: 'Subject of the certificate.' }).exactOptional(),
    success: z.boolean().meta({ description: 'Whether the removal succeeded.' }).exactOptional(),
    userId: z
      .int32()
      .meta({
        description:
          'The user in which the certificate removal event occurred. Only available for devices running Android 11 and above.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A root certificate was removed from the system's trusted credential storage. This is available device-wide on fully managed devices and within the work profile on organization-owned devices with a work profile.",
  })

export type CertAuthorityRemovedEvent = z.infer<typeof CertAuthorityRemovedEventSchema>

export const CertValidationFailureEventSchema = z
  .object({
    failureReason: z
      .string()
      .meta({ description: 'The reason why certification validation failed.' })
      .exactOptional(),
  })
  .meta({
    description:
      'An X.509v3 certificate failed to validate, currently this validation is performed on the Wi-FI access point and failure may be due to a mismatch upon server certificate validation. However it may in the future include other validation events of an X.509v3 certificate.',
  })

export type CertValidationFailureEvent = z.infer<typeof CertValidationFailureEventSchema>

export const ConnectEventSchema = z
  .object({
    destinationIpAddress: z
      .string()
      .meta({ description: 'The destination IP address of the connect call.' })
      .exactOptional(),
    destinationPort: z
      .int32()
      .meta({ description: 'The destination port of the connect call.' })
      .exactOptional(),
    packageName: z
      .string()
      .meta({ description: 'The package name of the UID that performed the connect call.' })
      .exactOptional(),
  })
  .meta({ description: 'A TCP connect event was initiated through the standard network stack.' })

export type ConnectEvent = z.infer<typeof ConnectEventSchema>

export const CryptoSelfTestCompletedEventSchema = z
  .object({
    success: z.boolean().meta({ description: 'Whether the test succeeded.' }).exactOptional(),
  })
  .meta({
    description:
      'Validates whether Android’s built-in cryptographic library (BoringSSL) is valid. Should always succeed on device boot, if it fails, the device should be considered untrusted.',
  })

export type CryptoSelfTestCompletedEvent = z.infer<typeof CryptoSelfTestCompletedEventSchema>

export const DnsEventSchema = z
  .object({
    hostname: z.string().meta({ description: 'The hostname that was looked up.' }).exactOptional(),
    ipAddresses: z
      .array(z.string())
      .meta({
        description:
          'The (possibly truncated) list of the IP addresses returned for DNS lookup (max 10 IPv4 or IPv6 addresses).',
      })
      .exactOptional(),
    packageName: z
      .string()
      .meta({ description: 'The package name of the UID that performed the DNS lookup.' })
      .exactOptional(),
    totalIpAddressesReturned: z
      .string()
      .meta({
        description:
          'The number of IP addresses returned from the DNS lookup event. May be higher than the amount of ip_addresses if there were too many addresses to log.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A DNS lookup event was initiated through the standard network stack.' })

export type DnsEvent = z.infer<typeof DnsEventSchema>

export const FilePulledEventSchema = z
  .object({
    filePath: z
      .string()
      .meta({ description: 'The path of the file being pulled.' })
      .exactOptional(),
  })
  .meta({ description: 'A file was downloaded from the device.' })

export type FilePulledEvent = z.infer<typeof FilePulledEventSchema>

export const FilePushedEventSchema = z
  .object({
    filePath: z
      .string()
      .meta({ description: 'The path of the file being pushed.' })
      .exactOptional(),
  })
  .meta({ description: 'A file was uploaded onto the device.' })

export type FilePushedEvent = z.infer<typeof FilePushedEventSchema>

export const KeyDestructionEventSchema = z
  .object({
    applicationUid: z
      .int32()
      .meta({ description: 'UID of the application which owns the key.' })
      .exactOptional(),
    keyAlias: z.string().meta({ description: 'Alias of the key.' }).exactOptional(),
    success: z
      .boolean()
      .meta({ description: 'Whether the operation was successful.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A cryptographic key including user installed, admin installed and system maintained private key is removed from the device either by the user or management. This is available device-wide on fully managed devices and within the work profile on organization-owned devices with a work profile.',
  })

export type KeyDestructionEvent = z.infer<typeof KeyDestructionEventSchema>

export const KeyGeneratedEventSchema = z
  .object({
    applicationUid: z
      .int32()
      .meta({ description: 'UID of the application which generated the key.' })
      .exactOptional(),
    keyAlias: z.string().meta({ description: 'Alias of the key.' }).exactOptional(),
    success: z
      .boolean()
      .meta({ description: 'Whether the operation was successful.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A cryptographic key including user installed, admin installed and system maintained private key is installed on the device either by the user or management.This is available device-wide on fully managed devices and within the work profile on organization-owned devices with a work profile.',
  })

export type KeyGeneratedEvent = z.infer<typeof KeyGeneratedEventSchema>

export const KeyImportEventSchema = z
  .object({
    applicationUid: z
      .int32()
      .meta({ description: 'UID of the application which imported the key' })
      .exactOptional(),
    keyAlias: z.string().meta({ description: 'Alias of the key.' }).exactOptional(),
    success: z
      .boolean()
      .meta({ description: 'Whether the operation was successful.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A cryptographic key including user installed, admin installed and system maintained private key is imported on the device either by the user or management. This is available device-wide on fully managed devices and within the work profile on organization-owned devices with a work profile.',
  })

export type KeyImportEvent = z.infer<typeof KeyImportEventSchema>

export const KeyIntegrityViolationEventSchema = z
  .object({
    applicationUid: z
      .int32()
      .meta({ description: 'UID of the application which owns the key' })
      .exactOptional(),
    keyAlias: z.string().meta({ description: 'Alias of the key.' }).exactOptional(),
  })
  .meta({
    description:
      'A cryptographic key including user installed, admin installed and system maintained private key is determined to be corrupted due to storage corruption, hardware failure or some OS issue. This is available device-wide on fully managed devices and within the work profile on organization-owned devices with a work profile.',
  })

export type KeyIntegrityViolationEvent = z.infer<typeof KeyIntegrityViolationEventSchema>

export const KeyguardDismissAuthAttemptEventSchema = z
  .object({
    strongAuthMethodUsed: z
      .boolean()
      .meta({
        description:
          'Whether a strong form of authentication (password, PIN, or pattern) was used to unlock device.',
      })
      .exactOptional(),
    success: z
      .boolean()
      .meta({ description: 'Whether the unlock attempt was successful.' })
      .exactOptional(),
  })
  .meta({ description: 'An attempt was made to unlock the device.' })

export type KeyguardDismissAuthAttemptEvent = z.infer<typeof KeyguardDismissAuthAttemptEventSchema>

export const KeyguardDismissedEventSchema = z
  .object({})
  .meta({ description: 'The keyguard was dismissed. Intentionally empty.' })

export type KeyguardDismissedEvent = z.infer<typeof KeyguardDismissedEventSchema>

export const KeyguardSecuredEventSchema = z
  .object({})
  .meta({ description: 'The device was locked either by user or timeout. Intentionally empty.' })

export type KeyguardSecuredEvent = z.infer<typeof KeyguardSecuredEventSchema>

export const LogBufferSizeCriticalEventSchema = z
  .object({})
  .meta({
    description:
      'The usageLog buffer on the device has reached 90% of its capacity, therefore older events may be dropped. Intentionally empty.',
  })

export type LogBufferSizeCriticalEvent = z.infer<typeof LogBufferSizeCriticalEventSchema>

export const LoggingStartedEventSchema = z
  .object({})
  .meta({ description: 'usageLog policy has been enabled. Intentionally empty.' })

export type LoggingStartedEvent = z.infer<typeof LoggingStartedEventSchema>

export const LoggingStoppedEventSchema = z
  .object({})
  .meta({ description: 'usageLog policy has been disabled. Intentionally empty.' })

export type LoggingStoppedEvent = z.infer<typeof LoggingStoppedEventSchema>

export const MediaMountEventSchema = z
  .object({
    mountPoint: z.string().meta({ description: 'Mount point.' }).exactOptional(),
    volumeLabel: z
      .string()
      .meta({
        description:
          'Volume label. Redacted to empty string on organization-owned managed profile devices.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Removable media was mounted.' })

export type MediaMountEvent = z.infer<typeof MediaMountEventSchema>

export const MediaUnmountEventSchema = z
  .object({
    mountPoint: z.string().meta({ description: 'Mount point.' }).exactOptional(),
    volumeLabel: z
      .string()
      .meta({
        description:
          'Volume label. Redacted to empty string on organization-owned managed profile devices.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Removable media was unmounted.' })

export type MediaUnmountEvent = z.infer<typeof MediaUnmountEventSchema>

export const OsShutdownEventSchema = z
  .object({})
  .meta({ description: 'Device was shutdown. Intentionally empty.' })

export type OsShutdownEvent = z.infer<typeof OsShutdownEventSchema>

export const OsStartupEventSchema = z
  .object({
    verifiedBootState: z
      .enum(['VERIFIED_BOOT_STATE_UNSPECIFIED', 'GREEN', 'YELLOW', 'ORANGE'])
      .meta({ description: 'Verified Boot state.' })
      .exactOptional(),
    verityMode: z
      .enum(['DM_VERITY_MODE_UNSPECIFIED', 'ENFORCING', 'IO_ERROR', 'DISABLED'])
      .meta({ description: 'dm-verity mode.' })
      .exactOptional(),
  })
  .meta({ description: 'Device was started.' })

export type OsStartupEvent = z.infer<typeof OsStartupEventSchema>

export const RemoteLockEventSchema = z
  .object({
    adminPackageName: z
      .string()
      .meta({ description: 'Package name of the admin app requesting the change.' })
      .exactOptional(),
    adminUserId: z
      .int32()
      .meta({ description: 'User ID of the admin app from the which the change was requested.' })
      .exactOptional(),
    targetUserId: z
      .int32()
      .meta({ description: 'User ID in which the change was requested in.' })
      .exactOptional(),
  })
  .meta({ description: 'The device or profile has been remotely locked via the LOCK command.' })

export type RemoteLockEvent = z.infer<typeof RemoteLockEventSchema>

export const WipeFailureEventSchema = z
  .object({})
  .meta({
    description:
      'The work profile or company-owned device failed to wipe when requested. This could be user initiated or admin initiated e.g. delete was received. Intentionally empty.',
  })

export type WipeFailureEvent = z.infer<typeof WipeFailureEventSchema>

export const UsageLogEventSchema = z
  .object({
    adbShellCommandEvent: AdbShellCommandEventSchema.meta({
      description:
        'A shell command was issued over ADB via “adb shell command”. Part of SECURITY_LOGS.',
    }).exactOptional(),
    adbShellInteractiveEvent: AdbShellInteractiveEventSchema.meta({
      description: 'An ADB interactive shell was opened via “adb shell”. Part of SECURITY_LOGS.',
    }).exactOptional(),
    appProcessStartEvent: AppProcessStartEventSchema.meta({
      description: 'An app process was started. Part of SECURITY_LOGS.',
    }).exactOptional(),
    certAuthorityInstalledEvent: CertAuthorityInstalledEventSchema.meta({
      description:
        "A new root certificate was installed into the system's trusted credential storage. Part of SECURITY_LOGS.",
    }).exactOptional(),
    certAuthorityRemovedEvent: CertAuthorityRemovedEventSchema.meta({
      description:
        "A root certificate was removed from the system's trusted credential storage. Part of SECURITY_LOGS.",
    }).exactOptional(),
    certValidationFailureEvent: CertValidationFailureEventSchema.meta({
      description:
        'An X.509v3 certificate failed to validate, currently this validation is performed on the Wi-FI access point and failure may be due to a mismatch upon server certificate validation. However it may in the future include other validation events of an X.509v3 certificate. Part of SECURITY_LOGS.',
    }).exactOptional(),
    connectEvent: ConnectEventSchema.meta({
      description:
        'A TCP connect event was initiated through the standard network stack. Part of NETWORK_ACTIVITY_LOGS.',
    }).exactOptional(),
    cryptoSelfTestCompletedEvent: CryptoSelfTestCompletedEventSchema.meta({
      description:
        'Validates whether Android’s built-in cryptographic library (BoringSSL) is valid. Should always succeed on device boot, if it fails, the device should be considered untrusted. Part of SECURITY_LOGS.',
    }).exactOptional(),
    dnsEvent: DnsEventSchema.meta({
      description:
        'A DNS lookup event was initiated through the standard network stack. Part of NETWORK_ACTIVITY_LOGS.',
    }).exactOptional(),
    eventId: z.string().meta({ description: 'Unique id of the event.' }).exactOptional(),
    eventTime: z
      .string()
      .meta({ description: 'Device timestamp when the event was logged.' })
      .exactOptional(),
    eventType: z
      .enum([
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
      ])
      .meta({
        description:
          'The particular usage log event type that was reported on the device. Use this to determine which event field to access.',
      })
      .exactOptional(),
    filePulledEvent: FilePulledEventSchema.meta({
      description: 'A file was downloaded from the device. Part of SECURITY_LOGS.',
    }).exactOptional(),
    filePushedEvent: FilePushedEventSchema.meta({
      description: 'A file was uploaded onto the device. Part of SECURITY_LOGS.',
    }).exactOptional(),
    keyDestructionEvent: KeyDestructionEventSchema.meta({
      description:
        'A cryptographic key including user installed, admin installed and system maintained private key is removed from the device either by the user or management. Part of SECURITY_LOGS.',
    }).exactOptional(),
    keyGeneratedEvent: KeyGeneratedEventSchema.meta({
      description:
        'A cryptographic key including user installed, admin installed and system maintained private key is installed on the device either by the user or management. Part of SECURITY_LOGS.',
    }).exactOptional(),
    keyImportEvent: KeyImportEventSchema.meta({
      description:
        'A cryptographic key including user installed, admin installed and system maintained private key is imported on the device either by the user or management. Part of SECURITY_LOGS.',
    }).exactOptional(),
    keyIntegrityViolationEvent: KeyIntegrityViolationEventSchema.meta({
      description:
        'A cryptographic key including user installed, admin installed and system maintained private key is determined to be corrupted due to storage corruption, hardware failure or some OS issue. Part of SECURITY_LOGS.',
    }).exactOptional(),
    keyguardDismissAuthAttemptEvent: KeyguardDismissAuthAttemptEventSchema.meta({
      description: 'An attempt was made to unlock the device. Part of SECURITY_LOGS.',
    }).exactOptional(),
    keyguardDismissedEvent: KeyguardDismissedEventSchema.meta({
      description: 'The keyguard was dismissed. Part of SECURITY_LOGS.',
    }).exactOptional(),
    keyguardSecuredEvent: KeyguardSecuredEventSchema.meta({
      description: 'The device was locked either by user or timeout. Part of SECURITY_LOGS.',
    }).exactOptional(),
    logBufferSizeCriticalEvent: LogBufferSizeCriticalEventSchema.meta({
      description:
        'The audit log buffer has reached 90% of its capacity, therefore older events may be dropped. Part of SECURITY_LOGS.',
    }).exactOptional(),
    loggingStartedEvent: LoggingStartedEventSchema.meta({
      description: 'usageLog policy has been enabled. Part of SECURITY_LOGS.',
    }).exactOptional(),
    loggingStoppedEvent: LoggingStoppedEventSchema.meta({
      description: 'usageLog policy has been disabled. Part of SECURITY_LOGS.',
    }).exactOptional(),
    mediaMountEvent: MediaMountEventSchema.meta({
      description: 'Removable media was mounted. Part of SECURITY_LOGS.',
    }).exactOptional(),
    mediaUnmountEvent: MediaUnmountEventSchema.meta({
      description: 'Removable media was unmounted. Part of SECURITY_LOGS.',
    }).exactOptional(),
    osShutdownEvent: OsShutdownEventSchema.meta({
      description: 'Device was shutdown. Part of SECURITY_LOGS.',
    }).exactOptional(),
    osStartupEvent: OsStartupEventSchema.meta({
      description: 'Device was started. Part of SECURITY_LOGS.',
    }).exactOptional(),
    remoteLockEvent: RemoteLockEventSchema.meta({
      description:
        'The device or profile has been remotely locked via the LOCK command. Part of SECURITY_LOGS.',
    }).exactOptional(),
    wipeFailureEvent: WipeFailureEventSchema.meta({
      description:
        'The work profile or company-owned device failed to wipe when requested. This could be user initiated or admin initiated e.g. delete was received. Part of SECURITY_LOGS.',
    }).exactOptional(),
  })
  .meta({ description: 'An event logged on the device.' })

export type UsageLogEvent = z.infer<typeof UsageLogEventSchema>

export const BatchUsageLogEventsSchema = z
  .object({
    device: z
      .string()
      .meta({
        description:
          'The name of the device in the form ‘enterprises/{enterpriseId}/devices/{deviceId}’',
      })
      .exactOptional(),
    retrievalTime: z
      .string()
      .meta({
        description:
          'The device timestamp when the batch of events were collected from the device.',
      })
      .exactOptional(),
    usageLogEvents: z
      .array(UsageLogEventSchema)
      .meta({
        description:
          'The list of UsageLogEvent that were reported by the device, sorted chronologically by the event time.',
      })
      .exactOptional(),
    user: z
      .string()
      .meta({
        description:
          'The resource name of the user that owns this device in the form ‘enterprises/{enterpriseId}/users/{userId}’.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Batched event logs of events from the device.' })

export type BatchUsageLogEvents = z.infer<typeof BatchUsageLogEventsSchema>

export const BlockActionSchema = z
  .object({
    blockAfterDays: z
      .int32()
      .meta({
        description:
          'Number of days the policy is non-compliant before the device or work profile is blocked. To block access immediately, set to 0. blockAfterDays must be less than wipeAfterDays.',
      })
      .exactOptional(),
    blockScope: z
      .enum(['BLOCK_SCOPE_UNSPECIFIED', 'BLOCK_SCOPE_WORK_PROFILE', 'BLOCK_SCOPE_DEVICE'])
      .meta({
        description:
          'Specifies the scope of this BlockAction. Only applicable to devices that are company-owned.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An action to block access to apps and data on a fully managed device or in a work profile. This action also triggers a device or work profile to displays a user-facing notification with information (where possible) on how to correct the compliance issue. Note: wipeAction must also be specified.',
  })

export type BlockAction = z.infer<typeof BlockActionSchema>

export const ChoosePrivateKeyRuleSchema = z
  .object({
    packageNames: z
      .array(z.string())
      .meta({
        description:
          'The package names to which this rule applies. The hash of the signing certificate for each app is verified against the hash provided by Play. If no package names are specified, then the alias is provided to all apps that call KeyChain.choosePrivateKeyAlias (https://developer.android.com/reference/android/security/KeyChain#choosePrivateKeyAlias%28android.app.Activity,%20android.security.KeyChainAliasCallback,%20java.lang.String[],%20java.security.Principal[],%20java.lang.String,%20int,%20java.lang.String%29) or any overloads (but not without calling KeyChain.choosePrivateKeyAlias, even on Android 11 and above). Any app with the same Android UID as a package specified here will have access when they call KeyChain.choosePrivateKeyAlias.',
      })
      .exactOptional(),
    privateKeyAlias: z
      .string()
      .meta({ description: 'The alias of the private key to be used.' })
      .exactOptional(),
    urlPattern: z
      .string()
      .meta({
        description:
          'The URL pattern to match against the URL of the request. If not set or empty, it matches all URLs. This uses the regular expression syntax of java.util.regex.Pattern.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Controls apps' access to private keys. The rule determines which private key, if any, Android Device Policy grants to the specified app. Access is granted either when the app calls KeyChain.choosePrivateKeyAlias (https://developer.android.com/reference/android/security/KeyChain#choosePrivateKeyAlias%28android.app.Activity,%20android.security.KeyChainAliasCallback,%20java.lang.String[],%20java.security.Principal[],%20java.lang.String,%20int,%20java.lang.String%29) (or any overloads) to request a private key alias for a given URL, or for rules that are not URL-specific (that is, if urlPattern is not set, or set to the empty string or .*) on Android 11 and above, directly so that the app can call KeyChain.getPrivateKey (https://developer.android.com/reference/android/security/KeyChain#getPrivateKey%28android.content.Context,%20java.lang.String%29), without first having to call KeyChain.choosePrivateKeyAlias.When an app calls KeyChain.choosePrivateKeyAlias if more than one choosePrivateKeyRules matches, the last matching rule defines which key alias to return.",
  })

export type ChoosePrivateKeyRule = z.infer<typeof ChoosePrivateKeyRuleSchema>

export const ClearAppsDataParamsSchema = z
  .object({
    packageNames: z
      .array(z.string())
      .meta({
        description:
          'The package names of the apps whose data will be cleared when the command is executed.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Parameters associated with the CLEAR_APP_DATA command to clear the data of specified apps from the device.',
  })

export type ClearAppsDataParams = z.infer<typeof ClearAppsDataParamsSchema>

export const PerAppResultSchema = z
  .object({
    clearingResult: z
      .enum([
        'CLEARING_RESULT_UNSPECIFIED',
        'SUCCESS',
        'APP_NOT_FOUND',
        'APP_PROTECTED',
        'API_LEVEL',
      ])
      .meta({ description: 'The result of an attempt to clear the data of a single app.' })
      .exactOptional(),
  })
  .meta({ description: 'The result of an attempt to clear the data of a single app.' })

export type PerAppResult = z.infer<typeof PerAppResultSchema>

export const ClearAppsDataStatusSchema = z
  .object({
    results: z
      .record(z.string(), PerAppResultSchema)
      .meta({
        description:
          'The per-app results, a mapping from package names to the respective clearing result.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Status of the CLEAR_APP_DATA command to clear the data of specified apps from the device.',
  })

export type ClearAppsDataStatus = z.infer<typeof ClearAppsDataStatusSchema>

export const CommandSchema = z
  .object({
    clearAppsDataParams: ClearAppsDataParamsSchema.meta({
      description:
        'Parameters for the CLEAR_APP_DATA command to clear the data of specified apps from the device. See ClearAppsDataParams. If this is set, then it is suggested that type should not be set. In this case, the server automatically sets it to CLEAR_APP_DATA. It is also acceptable to explicitly set type to CLEAR_APP_DATA.',
    }).exactOptional(),
    clearAppsDataStatus: ClearAppsDataStatusSchema.meta({
      description:
        'Output only. Status of the CLEAR_APP_DATA command to clear the data of specified apps from the device. See ClearAppsDataStatus.',
      readOnly: true,
    }).exactOptional(),
    createTime: z
      .string()
      .meta({
        description:
          'The timestamp at which the command was created. The timestamp is automatically generated by the server.',
      })
      .exactOptional(),
    duration: z
      .string()
      .meta({
        description:
          'The duration for which the command is valid. The command will expire if not executed by the device during this time. The default duration if unspecified is ten minutes. There is no maximum duration.',
      })
      .exactOptional(),
    errorCode: z
      .enum([
        'COMMAND_ERROR_CODE_UNSPECIFIED',
        'UNKNOWN',
        'API_LEVEL',
        'MANAGEMENT_MODE',
        'INVALID_VALUE',
        'UNSUPPORTED',
      ])
      .meta({
        description:
          'If the command failed, an error code explaining the failure. This is not set when the command is cancelled by the caller.',
      })
      .exactOptional(),
    newPassword: z
      .string()
      .meta({
        description: 'For commands of type RESET_PASSWORD, optionally specifies the new password.',
      })
      .exactOptional(),
    resetPasswordFlags: z
      .array(
        z.enum([
          'RESET_PASSWORD_FLAG_UNSPECIFIED',
          'REQUIRE_ENTRY',
          'DO_NOT_ASK_CREDENTIALS_ON_BOOT',
          'LOCK_NOW',
        ]),
      )
      .meta({ description: 'For commands of type RESET_PASSWORD, optionally specifies flags.' })
      .exactOptional(),
    type: z
      .enum([
        'COMMAND_TYPE_UNSPECIFIED',
        'LOCK',
        'RESET_PASSWORD',
        'REBOOT',
        'RELINQUISH_OWNERSHIP',
        'CLEAR_APP_DATA',
      ])
      .meta({ description: 'The type of the command.' })
      .exactOptional(),
    userName: z
      .string()
      .meta({
        description:
          'The resource name of the user that owns the device in the form enterprises/{enterpriseId}/users/{userId}. This is automatically generated by the server based on the device the command is sent to.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A command.' })

export type Command = z.infer<typeof CommandSchema>

export const CommonCriteriaModeInfoSchema = z
  .object({
    commonCriteriaModeStatus: z
      .enum([
        'COMMON_CRITERIA_MODE_STATUS_UNKNOWN',
        'COMMON_CRITERIA_MODE_DISABLED',
        'COMMON_CRITERIA_MODE_ENABLED',
      ])
      .meta({ description: 'Whether Common Criteria Mode is enabled.' })
      .exactOptional(),
  })
  .meta({
    description:
      "Information about Common Criteria Mode—security standards defined in the Common Criteria for Information Technology Security Evaluation (https://www.commoncriteriaportal.org/) (CC).This information is only available if statusReportingSettings.commonCriteriaModeEnabled is true in the device's policy.",
  })

export type CommonCriteriaModeInfo = z.infer<typeof CommonCriteriaModeInfoSchema>

export const NonComplianceDetailConditionSchema = z
  .object({
    nonComplianceReason: z
      .enum([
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
      ])
      .meta({
        description:
          'The reason the device is not in compliance with the setting. If not set, then this condition matches any reason.',
      })
      .exactOptional(),
    packageName: z
      .string()
      .meta({
        description:
          "The package name of the app that's out of compliance. If not set, then this condition matches any package name.",
      })
      .exactOptional(),
    settingName: z
      .string()
      .meta({
        description:
          'The name of the policy setting. This is the JSON field name of a top-level Policy field. If not set, then this condition matches any setting name.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A compliance rule condition which is satisfied if there exists any matching NonComplianceDetail for the device. A NonComplianceDetail matches a NonComplianceDetailCondition if all the fields which are set within the NonComplianceDetailCondition match the corresponding NonComplianceDetail fields.',
  })

export type NonComplianceDetailCondition = z.infer<typeof NonComplianceDetailConditionSchema>

export const ComplianceRuleSchema = z
  .object({
    apiLevelCondition: ApiLevelConditionSchema.meta({
      description:
        "A condition which is satisfied if the Android Framework API level on the device doesn't meet a minimum requirement.",
    }).exactOptional(),
    disableApps: z
      .boolean()
      .meta({
        description:
          'If set to true, the rule includes a mitigating action to disable apps so that the device is effectively disabled, but app data is preserved. If the device is running an app in locked task mode, the app will be closed and a UI showing the reason for non-compliance will be displayed.',
      })
      .exactOptional(),
    nonComplianceDetailCondition: NonComplianceDetailConditionSchema.meta({
      description:
        'A condition which is satisfied if there exists any matching NonComplianceDetail for the device.',
    }).exactOptional(),
    packageNamesToDisable: z
      .array(z.string())
      .meta({
        description:
          'If set, the rule includes a mitigating action to disable apps specified in the list, but app data is preserved.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A rule declaring which mitigating actions to take when a device is not compliant with its policy. For every rule, there is always an implicit mitigating action to set policy_compliant to false for the Device resource, and display a message on the device indicating that the device is not compliant with its policy. Other mitigating actions may optionally be taken as well, depending on the field values in the rule.',
  })

export type ComplianceRule = z.infer<typeof ComplianceRuleSchema>

export const ContactInfoSchema = z
  .object({
    contactEmail: z
      .string()
      .meta({
        description:
          'Email address for a point of contact, which will be used to send important announcements related to managed Google Play.',
      })
      .exactOptional(),
    dataProtectionOfficerEmail: z
      .string()
      .meta({
        description:
          'The email of the data protection officer. The email is validated but not verified.',
      })
      .exactOptional(),
    dataProtectionOfficerName: z
      .string()
      .meta({ description: 'The name of the data protection officer.' })
      .exactOptional(),
    dataProtectionOfficerPhone: z
      .string()
      .meta({
        description:
          'The phone number of the data protection officer The phone number is validated but not verified.',
      })
      .exactOptional(),
    euRepresentativeEmail: z
      .string()
      .meta({
        description: 'The email of the EU representative. The email is validated but not verified.',
      })
      .exactOptional(),
    euRepresentativeName: z
      .string()
      .meta({ description: 'The name of the EU representative.' })
      .exactOptional(),
    euRepresentativePhone: z
      .string()
      .meta({
        description:
          'The phone number of the EU representative. The phone number is validated but not verified.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Contact details for managed Google Play enterprises.' })

export type ContactInfo = z.infer<typeof ContactInfoSchema>

export const ContentProviderEndpointSchema = z
  .object({
    packageName: z
      .string()
      .meta({ description: 'This feature is not generally available.' })
      .exactOptional(),
    signingCertsSha256: z
      .array(z.string())
      .meta({ description: 'Required. This feature is not generally available.' })
      .exactOptional(),
    uri: z
      .string()
      .meta({ description: 'This feature is not generally available.' })
      .exactOptional(),
  })
  .meta({ description: 'This feature is not generally available.' })

export type ContentProviderEndpoint = z.infer<typeof ContentProviderEndpointSchema>

export const CrossProfilePoliciesSchema = z
  .object({
    crossProfileCopyPaste: z
      .enum([
        'CROSS_PROFILE_COPY_PASTE_UNSPECIFIED',
        'COPY_FROM_WORK_TO_PERSONAL_DISALLOWED',
        'CROSS_PROFILE_COPY_PASTE_ALLOWED',
      ])
      .meta({
        description:
          'Whether text copied from one profile (personal or work) can be pasted in the other profile.',
      })
      .exactOptional(),
    crossProfileDataSharing: z
      .enum([
        'CROSS_PROFILE_DATA_SHARING_UNSPECIFIED',
        'CROSS_PROFILE_DATA_SHARING_DISALLOWED',
        'DATA_SHARING_FROM_WORK_TO_PERSONAL_DISALLOWED',
        'CROSS_PROFILE_DATA_SHARING_ALLOWED',
      ])
      .meta({
        description:
          'Whether data from one profile (personal or work) can be shared with apps in the other profile. Specifically controls simple data sharing via intents. Management of other cross-profile communication channels, such as contact search, copy/paste, or connected work & personal apps, are configured separately.',
      })
      .exactOptional(),
    showWorkContactsInPersonalProfile: z
      .enum([
        'SHOW_WORK_CONTACTS_IN_PERSONAL_PROFILE_UNSPECIFIED',
        'SHOW_WORK_CONTACTS_IN_PERSONAL_PROFILE_DISALLOWED',
        'SHOW_WORK_CONTACTS_IN_PERSONAL_PROFILE_ALLOWED',
      ])
      .meta({
        description:
          'Whether contacts stored in the work profile can be shown in personal profile contact searches and incoming calls.',
      })
      .exactOptional(),
    workProfileWidgetsDefault: z
      .enum([
        'WORK_PROFILE_WIDGETS_DEFAULT_UNSPECIFIED',
        'WORK_PROFILE_WIDGETS_DEFAULT_ALLOWED',
        'WORK_PROFILE_WIDGETS_DEFAULT_DISALLOWED',
      ])
      .meta({
        description:
          'Specifies the default behaviour for work profile widgets. If the policy does not specify work_profile_widgets for a specific application, it will behave according to the value specified here.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Cross-profile policies applied on the device.' })

export type CrossProfilePolicies = z.infer<typeof CrossProfilePoliciesSchema>

export const DateSchema = z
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
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: A full date, with non-zero year, month, and day values. A month and day, with a zero year (for example, an anniversary). A year on its own, with a zero month and a zero day. A year and month, with a zero day (for example, a credit card expiration date).Related types: google.type.TimeOfDay google.type.DateTime google.protobuf.Timestamp',
  })

export type Date = z.infer<typeof DateSchema>

export const PasswordRequirementsSchema = z
  .object({
    maximumFailedPasswordsForWipe: z
      .int32()
      .meta({
        description:
          'Number of incorrect device-unlock passwords that can be entered before a device is wiped. A value of 0 means there is no restriction.',
      })
      .exactOptional(),
    passwordExpirationTimeout: z
      .string()
      .meta({ description: 'Password expiration timeout.' })
      .exactOptional(),
    passwordHistoryLength: z
      .int32()
      .meta({
        description:
          "The length of the password history. After setting this field, the user won't be able to enter a new password that is the same as any password in the history. A value of 0 means there is no restriction.",
      })
      .exactOptional(),
    passwordMinimumLength: z
      .int32()
      .meta({
        description:
          'The minimum allowed password length. A value of 0 means there is no restriction. Only enforced when password_quality is NUMERIC, NUMERIC_COMPLEX, ALPHABETIC, ALPHANUMERIC, or COMPLEX.',
      })
      .exactOptional(),
    passwordMinimumLetters: z
      .int32()
      .meta({
        description:
          'Minimum number of letters required in the password. Only enforced when password_quality is COMPLEX.',
      })
      .exactOptional(),
    passwordMinimumLowerCase: z
      .int32()
      .meta({
        description:
          'Minimum number of lower case letters required in the password. Only enforced when password_quality is COMPLEX.',
      })
      .exactOptional(),
    passwordMinimumNonLetter: z
      .int32()
      .meta({
        description:
          'Minimum number of non-letter characters (numerical digits or symbols) required in the password. Only enforced when password_quality is COMPLEX.',
      })
      .exactOptional(),
    passwordMinimumNumeric: z
      .int32()
      .meta({
        description:
          'Minimum number of numerical digits required in the password. Only enforced when password_quality is COMPLEX.',
      })
      .exactOptional(),
    passwordMinimumSymbols: z
      .int32()
      .meta({
        description:
          'Minimum number of symbols required in the password. Only enforced when password_quality is COMPLEX.',
      })
      .exactOptional(),
    passwordMinimumUpperCase: z
      .int32()
      .meta({
        description:
          'Minimum number of upper case letters required in the password. Only enforced when password_quality is COMPLEX.',
      })
      .exactOptional(),
    passwordQuality: z
      .enum([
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
      ])
      .meta({ description: 'The required password quality.' })
      .exactOptional(),
    passwordScope: z
      .enum(['SCOPE_UNSPECIFIED', 'SCOPE_DEVICE', 'SCOPE_PROFILE'])
      .meta({ description: 'The scope that the password requirement applies to.' })
      .exactOptional(),
    requirePasswordUnlock: z
      .enum([
        'REQUIRE_PASSWORD_UNLOCK_UNSPECIFIED',
        'USE_DEFAULT_DEVICE_TIMEOUT',
        'REQUIRE_EVERY_DAY',
      ])
      .meta({
        description:
          'The length of time after a device or work profile is unlocked using a strong form of authentication (password, PIN, pattern) that it can be unlocked using any other authentication method (e.g. fingerprint, trust agents, face). After the specified time period elapses, only strong forms of authentication can be used to unlock the device or work profile.',
      })
      .exactOptional(),
    unifiedLockSettings: z
      .enum([
        'UNIFIED_LOCK_SETTINGS_UNSPECIFIED',
        'ALLOW_UNIFIED_WORK_AND_PERSONAL_LOCK',
        'REQUIRE_SEPARATE_WORK_LOCK',
      ])
      .meta({
        description:
          'Controls whether a unified lock is allowed for the device and the work profile, on devices running Android 9 and above with a work profile. This can be set only if password_scope is set to SCOPE_PROFILE, the policy will be rejected otherwise. If user has not set a separate work lock and this field is set to REQUIRE_SEPARATE_WORK_LOCK, a NonComplianceDetail is reported with nonComplianceReason set to USER_ACTION.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Requirements for the password used to unlock a device.' })

export type PasswordRequirements = z.infer<typeof PasswordRequirementsSchema>

export const DeviceSettingsSchema = z
  .object({
    adbEnabled: z
      .boolean()
      .meta({
        description:
          'Whether ADB (https://developer.android.com/studio/command-line/adb.html) is enabled on the device.',
      })
      .exactOptional(),
    developmentSettingsEnabled: z
      .boolean()
      .meta({ description: 'Whether developer mode is enabled on the device.' })
      .exactOptional(),
    encryptionStatus: z
      .enum([
        'ENCRYPTION_STATUS_UNSPECIFIED',
        'UNSUPPORTED',
        'INACTIVE',
        'ACTIVATING',
        'ACTIVE',
        'ACTIVE_DEFAULT_KEY',
        'ACTIVE_PER_USER',
      ])
      .meta({ description: 'Encryption status from DevicePolicyManager.' })
      .exactOptional(),
    isDeviceSecure: z
      .boolean()
      .meta({ description: 'Whether the device is secured with PIN/password.' })
      .exactOptional(),
    isEncrypted: z
      .boolean()
      .meta({ description: 'Whether the storage encryption is enabled.' })
      .exactOptional(),
    unknownSourcesEnabled: z
      .boolean()
      .meta({ description: 'Whether installing apps from unknown sources is enabled.' })
      .exactOptional(),
    verifyAppsEnabled: z
      .boolean()
      .meta({
        description:
          'Whether Google Play Protect verification (https://support.google.com/accounts/answer/2812853) is enforced on the device.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Information about security related device settings on device.' })

export type DeviceSettings = z.infer<typeof DeviceSettingsSchema>

export const UserFacingMessageSchema = z
  .object({
    defaultMessage: z
      .string()
      .meta({
        description:
          "The default message displayed if no localized message is specified or the user's locale doesn't match with any of the localized messages. A default message must be provided if any localized messages are provided.",
      })
      .exactOptional(),
    localizedMessages: z
      .record(z.string(), z.string())
      .meta({
        description:
          'A map containing pairs, where locale is a well-formed BCP 47 language (https://www.w3.org/International/articles/language-tags/) code, such as en-US, es-ES, or fr.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Provides a user-facing message with locale info. The maximum message length is 4096 characters.',
  })

export type UserFacingMessage = z.infer<typeof UserFacingMessageSchema>

export const DisplaySchema = z
  .object({
    density: z
      .int32()
      .meta({ description: 'Display density expressed as dots-per-inch.' })
      .exactOptional(),
    displayId: z.int32().meta({ description: 'Unique display id.' }).exactOptional(),
    height: z.int32().meta({ description: 'Display height in pixels.' }).exactOptional(),
    name: z.string().meta({ description: 'Name of the display.' }).exactOptional(),
    refreshRate: z
      .int32()
      .meta({ description: 'Refresh rate of the display in frames per second.' })
      .exactOptional(),
    state: z
      .enum(['DISPLAY_STATE_UNSPECIFIED', 'OFF', 'ON', 'DOZE', 'SUSPENDED'])
      .meta({ description: 'State of the display.' })
      .exactOptional(),
    width: z.int32().meta({ description: 'Display width in pixels.' }).exactOptional(),
  })
  .meta({ description: 'Device display information.' })

export type Display = z.infer<typeof DisplaySchema>

export const HardwareInfoSchema = z
  .object({
    batteryShutdownTemperatures: z
      .array(z.float32())
      .meta({
        description:
          'Battery shutdown temperature thresholds in Celsius for each battery on the device.',
      })
      .exactOptional(),
    batteryThrottlingTemperatures: z
      .array(z.float32())
      .meta({
        description:
          'Battery throttling temperature thresholds in Celsius for each battery on the device.',
      })
      .exactOptional(),
    brand: z
      .string()
      .meta({ description: 'Brand of the device. For example, Google.' })
      .exactOptional(),
    cpuShutdownTemperatures: z
      .array(z.float32())
      .meta({
        description: 'CPU shutdown temperature thresholds in Celsius for each CPU on the device.',
      })
      .exactOptional(),
    cpuThrottlingTemperatures: z
      .array(z.float32())
      .meta({
        description: 'CPU throttling temperature thresholds in Celsius for each CPU on the device.',
      })
      .exactOptional(),
    deviceBasebandVersion: z
      .string()
      .meta({ description: 'Baseband version. For example, MDM9625_104662.22.05.34p.' })
      .exactOptional(),
    enterpriseSpecificId: z
      .string()
      .meta({
        description:
          'Output only. ID that uniquely identifies a personally-owned device in a particular organization. On the same physical device when enrolled with the same organization, this ID persists across setups and even factory resets. This ID is available on personally-owned devices with a work profile on devices running Android 12 and above.',
        readOnly: true,
      })
      .exactOptional(),
    gpuShutdownTemperatures: z
      .array(z.float32())
      .meta({
        description: 'GPU shutdown temperature thresholds in Celsius for each GPU on the device.',
      })
      .exactOptional(),
    gpuThrottlingTemperatures: z
      .array(z.float32())
      .meta({
        description: 'GPU throttling temperature thresholds in Celsius for each GPU on the device.',
      })
      .exactOptional(),
    hardware: z
      .string()
      .meta({ description: 'Name of the hardware. For example, Angler.' })
      .exactOptional(),
    manufacturer: z
      .string()
      .meta({ description: 'Manufacturer. For example, Motorola.' })
      .exactOptional(),
    model: z
      .string()
      .meta({ description: 'The model of the device. For example, Asus Nexus 7.' })
      .exactOptional(),
    serialNumber: z.string().meta({ description: 'The device serial number.' }).exactOptional(),
    skinShutdownTemperatures: z
      .array(z.float32())
      .meta({ description: 'Device skin shutdown temperature thresholds in Celsius.' })
      .exactOptional(),
    skinThrottlingTemperatures: z
      .array(z.float32())
      .meta({ description: 'Device skin throttling temperature thresholds in Celsius.' })
      .exactOptional(),
  })
  .meta({
    description:
      "Information about device hardware. The fields related to temperature thresholds are only available if hardwareStatusEnabled is true in the device's policy.",
  })

export type HardwareInfo = z.infer<typeof HardwareInfoSchema>

export const HardwareStatusSchema = z
  .object({
    batteryTemperatures: z
      .array(z.float32())
      .meta({
        description: 'Current battery temperatures in Celsius for each battery on the device.',
      })
      .exactOptional(),
    cpuTemperatures: z
      .array(z.float32())
      .meta({ description: 'Current CPU temperatures in Celsius for each CPU on the device.' })
      .exactOptional(),
    cpuUsages: z
      .array(z.float32())
      .meta({
        description:
          'CPU usages in percentage for each core available on the device. Usage is 0 for each unplugged core. Empty array implies that CPU usage is not supported in the system.',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'The time the measurements were taken.' })
      .exactOptional(),
    fanSpeeds: z
      .array(z.float32())
      .meta({
        description:
          'Fan speeds in RPM for each fan on the device. Empty array means that there are no fans or fan speed is not supported on the system.',
      })
      .exactOptional(),
    gpuTemperatures: z
      .array(z.float32())
      .meta({ description: 'Current GPU temperatures in Celsius for each GPU on the device.' })
      .exactOptional(),
    skinTemperatures: z
      .array(z.float32())
      .meta({ description: 'Current device skin temperatures in Celsius.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Hardware status. Temperatures may be compared to the temperature thresholds available in hardwareInfo to determine hardware health.',
  })

export type HardwareStatus = z.infer<typeof HardwareStatusSchema>

export const MemoryEventSchema = z
  .object({
    byteCount: z
      .string()
      .meta({
        description:
          'The number of free bytes in the medium, or for EXTERNAL_STORAGE_DETECTED, the total capacity in bytes of the storage medium.',
      })
      .exactOptional(),
    createTime: z.string().meta({ description: 'The creation time of the event.' }).exactOptional(),
    eventType: z
      .enum([
        'MEMORY_EVENT_TYPE_UNSPECIFIED',
        'RAM_MEASURED',
        'INTERNAL_STORAGE_MEASURED',
        'EXTERNAL_STORAGE_DETECTED',
        'EXTERNAL_STORAGE_REMOVED',
        'EXTERNAL_STORAGE_MEASURED',
      ])
      .meta({ description: 'Event type.' })
      .exactOptional(),
  })
  .meta({ description: 'An event related to memory and storage measurements.' })

export type MemoryEvent = z.infer<typeof MemoryEventSchema>

export const MemoryInfoSchema = z
  .object({
    totalInternalStorage: z
      .string()
      .meta({ description: 'Total internal storage on device in bytes.' })
      .exactOptional(),
    totalRam: z.string().meta({ description: 'Total RAM on device in bytes.' }).exactOptional(),
  })
  .meta({ description: 'Information about device memory and storage.' })

export type MemoryInfo = z.infer<typeof MemoryInfoSchema>

export const TelephonyInfoSchema = z
  .object({
    carrierName: z
      .string()
      .meta({ description: 'The carrier name associated with this SIM card.' })
      .exactOptional(),
    phoneNumber: z
      .string()
      .meta({ description: 'The phone number associated with this SIM card.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Telephony information associated with a given SIM card on the device. Only supported on fully managed devices starting from Android API level 23.',
  })

export type TelephonyInfo = z.infer<typeof TelephonyInfoSchema>

export const NetworkInfoSchema = z
  .object({
    imei: z
      .string()
      .meta({ description: 'IMEI number of the GSM device. For example, A1000031212.' })
      .exactOptional(),
    meid: z
      .string()
      .meta({ description: 'MEID number of the CDMA device. For example, A00000292788E1.' })
      .exactOptional(),
    networkOperatorName: z
      .string()
      .meta({
        description: 'Alphabetic name of current registered operator. For example, Vodafone.',
      })
      .exactOptional(),
    telephonyInfos: z
      .array(TelephonyInfoSchema)
      .meta({
        description:
          'Provides telephony information associated with each SIM card on the device. Only supported on fully managed devices starting from Android API level 23.',
      })
      .exactOptional(),
    wifiMacAddress: z
      .string()
      .meta({ description: 'Wi-Fi MAC address of the device. For example, 7c:11:11:11:11:11.' })
      .exactOptional(),
  })
  .meta({ description: 'Device network info.' })

export type NetworkInfo = z.infer<typeof NetworkInfoSchema>

export const OncWifiContextSchema = z
  .object({
    wifiGuid: z
      .string()
      .meta({ description: 'The GUID of non-compliant Wi-Fi configuration.' })
      .exactOptional(),
  })
  .meta({ description: 'Additional context for non-compliance related to Wi-Fi configuration.' })

export type OncWifiContext = z.infer<typeof OncWifiContextSchema>

export const PasswordPoliciesContextSchema = z
  .object({
    passwordPolicyScope: z
      .enum(['SCOPE_UNSPECIFIED', 'SCOPE_DEVICE', 'SCOPE_PROFILE'])
      .meta({ description: 'The scope of non-compliant password.' })
      .exactOptional(),
  })
  .meta({ description: 'Additional context for non-compliance related to password policies.' })

export type PasswordPoliciesContext = z.infer<typeof PasswordPoliciesContextSchema>

export const SpecificNonComplianceContextSchema = z
  .object({
    oncWifiContext: OncWifiContextSchema.meta({
      description:
        'Additional context for non-compliance related to Wi-Fi configuration. See ONC_WIFI_INVALID_VALUE and ONC_WIFI_API_LEVEL',
    }).exactOptional(),
    passwordPoliciesContext: PasswordPoliciesContextSchema.meta({
      description:
        'Additional context for non-compliance related to password policies. See PASSWORD_POLICIES_PASSWORD_EXPIRED and PASSWORD_POLICIES_PASSWORD_NOT_SUFFICIENT.',
    }).exactOptional(),
  })
  .meta({ description: 'Additional context for SpecificNonComplianceReason.' })

export type SpecificNonComplianceContext = z.infer<typeof SpecificNonComplianceContextSchema>

export const NonComplianceDetailSchema = z
  .object({
    currentValue: z
      .any()
      .meta({
        description:
          'If the policy setting could not be applied, the current value of the setting on the device.',
      })
      .exactOptional(),
    fieldPath: z
      .string()
      .meta({
        description:
          'For settings with nested fields, if a particular nested field is out of compliance, this specifies the full path to the offending field. The path is formatted in the same way the policy JSON field would be referenced in JavaScript, that is: 1) For object-typed fields, the field name is followed by a dot then by a subfield name. 2) For array-typed fields, the field name is followed by the array index enclosed in brackets. For example, to indicate a problem with the url field in the externalData field in the 3rd application, the path would be applications[2].externalData.url',
      })
      .exactOptional(),
    installationFailureReason: z
      .enum([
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
      ])
      .meta({
        description:
          "If package_name is set and the non-compliance reason is APP_NOT_INSTALLED or APP_NOT_UPDATED, the detailed reason the app can't be installed or updated.",
      })
      .exactOptional(),
    nonComplianceReason: z
      .enum([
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
      ])
      .meta({ description: 'The reason the device is not in compliance with the setting.' })
      .exactOptional(),
    packageName: z
      .string()
      .meta({
        description: 'The package name indicating which app is out of compliance, if applicable.',
      })
      .exactOptional(),
    settingName: z
      .string()
      .meta({
        description:
          'The name of the policy setting. This is the JSON field name of a top-level Policy field.',
      })
      .exactOptional(),
    specificNonComplianceContext: SpecificNonComplianceContextSchema.meta({
      description: 'Additional context for specific_non_compliance_reason.',
    }).exactOptional(),
    specificNonComplianceReason: z
      .enum([
        'SPECIFIC_NON_COMPLIANCE_REASON_UNSPECIFIED',
        'PASSWORD_POLICIES_USER_CREDENTIALS_CONFIRMATION_REQUIRED',
        'PASSWORD_POLICIES_PASSWORD_EXPIRED',
        'PASSWORD_POLICIES_PASSWORD_NOT_SUFFICIENT',
        'ONC_WIFI_INVALID_VALUE',
        'ONC_WIFI_API_LEVEL',
      ])
      .meta({
        description: 'The policy-specific reason the device is not in compliance with the setting.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Provides detail about non-compliance with a policy setting.' })

export type NonComplianceDetail = z.infer<typeof NonComplianceDetailSchema>

export const PowerManagementEventSchema = z
  .object({
    batteryLevel: z
      .float32()
      .meta({
        description: 'For BATTERY_LEVEL_COLLECTED events, the battery level as a percentage.',
      })
      .exactOptional(),
    createTime: z.string().meta({ description: 'The creation time of the event.' }).exactOptional(),
    eventType: z
      .enum([
        'POWER_MANAGEMENT_EVENT_TYPE_UNSPECIFIED',
        'BATTERY_LEVEL_COLLECTED',
        'POWER_CONNECTED',
        'POWER_DISCONNECTED',
        'BATTERY_LOW',
        'BATTERY_OKAY',
        'BOOT_COMPLETED',
        'SHUTDOWN',
      ])
      .meta({ description: 'Event type.' })
      .exactOptional(),
  })
  .meta({ description: 'A power management event.' })

export type PowerManagementEvent = z.infer<typeof PowerManagementEventSchema>

export const PostureDetailSchema = z
  .object({
    advice: z
      .array(UserFacingMessageSchema)
      .meta({
        description:
          'Corresponding admin-facing advice to mitigate this security risk and improve the security posture of the device.',
      })
      .exactOptional(),
    securityRisk: z
      .enum([
        'SECURITY_RISK_UNSPECIFIED',
        'UNKNOWN_OS',
        'COMPROMISED_OS',
        'HARDWARE_BACKED_EVALUATION_FAILED',
      ])
      .meta({
        description:
          'A specific security risk that negatively affects the security posture of the device.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Additional details regarding the security posture of the device.' })

export type PostureDetail = z.infer<typeof PostureDetailSchema>

export const SecurityPostureSchema = z
  .object({
    devicePosture: z
      .enum(['POSTURE_UNSPECIFIED', 'SECURE', 'AT_RISK', 'POTENTIALLY_COMPROMISED'])
      .meta({ description: "Device's security posture value." })
      .exactOptional(),
    postureDetails: z
      .array(PostureDetailSchema)
      .meta({ description: 'Additional details regarding the security posture of the device.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The security posture of the device, as determined by the current device state and the policies applied.',
  })

export type SecurityPosture = z.infer<typeof SecurityPostureSchema>

export const SystemUpdateInfoSchema = z
  .object({
    updateReceivedTime: z
      .string()
      .meta({
        description:
          'The time when the update was first available. A zero value indicates that this field is not set. This field is set only if an update is available (that is, updateStatus is neither UPDATE_STATUS_UNKNOWN nor UP_TO_DATE).',
      })
      .exactOptional(),
    updateStatus: z
      .enum([
        'UPDATE_STATUS_UNKNOWN',
        'UP_TO_DATE',
        'UNKNOWN_UPDATE_AVAILABLE',
        'SECURITY_UPDATE_AVAILABLE',
        'OS_UPDATE_AVAILABLE',
      ])
      .meta({
        description: 'The status of an update: whether an update exists and what type it is.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Information about a potential pending system update.' })

export type SystemUpdateInfo = z.infer<typeof SystemUpdateInfoSchema>

export const SoftwareInfoSchema = z
  .object({
    androidBuildNumber: z
      .string()
      .meta({
        description:
          'Android build ID string meant for displaying to the user. For example, shamu-userdebug 6.0.1 MOB30I 2756745 dev-keys.',
      })
      .exactOptional(),
    androidBuildTime: z.string().meta({ description: 'Build time.' }).exactOptional(),
    androidDevicePolicyVersionCode: z
      .int32()
      .meta({ description: 'The Android Device Policy app version code.' })
      .exactOptional(),
    androidDevicePolicyVersionName: z
      .string()
      .meta({ description: 'The Android Device Policy app version as displayed to the user.' })
      .exactOptional(),
    androidVersion: z
      .string()
      .meta({ description: 'The user-visible Android version string. For example, 6.0.1.' })
      .exactOptional(),
    bootloaderVersion: z
      .string()
      .meta({ description: 'The system bootloader version number, e.g. 0.6.7.' })
      .exactOptional(),
    deviceBuildSignature: z
      .string()
      .meta({
        description:
          "SHA-256 hash of android.content.pm.Signature (https://developer.android.com/reference/android/content/pm/Signature.html) associated with the system package, which can be used to verify that the system build hasn't been modified.",
      })
      .exactOptional(),
    deviceKernelVersion: z
      .string()
      .meta({ description: 'Kernel version, for example, 2.6.32.9-g103d848.' })
      .exactOptional(),
    primaryLanguageCode: z
      .string()
      .meta({ description: 'An IETF BCP 47 language code for the primary locale on the device.' })
      .exactOptional(),
    securityPatchLevel: z
      .string()
      .meta({ description: 'Security patch level, e.g. 2016-05-01.' })
      .exactOptional(),
    systemUpdateInfo: SystemUpdateInfoSchema.meta({
      description: 'Information about a potential pending system update.',
    }).exactOptional(),
  })
  .meta({ description: 'Information about device software.' })

export type SoftwareInfo = z.infer<typeof SoftwareInfoSchema>

export const UserSchema = z
  .object({
    accountIdentifier: z
      .string()
      .meta({
        description:
          "A unique identifier you create for this user, such as user342 or asset#44418. This field must be set when the user is created and can't be updated. This field must not contain personally identifiable information (PII). This identifier must be 1024 characters or less; otherwise, the update policy request will fail.",
      })
      .exactOptional(),
  })
  .meta({ description: 'A user belonging to an enterprise.' })

export type User = z.infer<typeof UserSchema>

export const DeviceSchema = z
  .object({
    apiLevel: z
      .int32()
      .meta({ description: 'The API level of the Android platform version running on the device.' })
      .exactOptional(),
    applicationReports: z
      .array(ApplicationReportSchema)
      .meta({
        description:
          "Reports for apps installed on the device. This information is only available when application_reports_enabled is true in the device's policy.",
      })
      .exactOptional(),
    appliedPasswordPolicies: z
      .array(PasswordRequirementsSchema)
      .meta({
        description:
          'The password requirements currently applied to the device. The applied requirements may be slightly different from those specified in passwordPolicies in some cases. fieldPath is set based on passwordPolicies.',
      })
      .exactOptional(),
    appliedPolicyName: z
      .string()
      .meta({ description: 'The name of the policy currently applied to the device.' })
      .exactOptional(),
    appliedPolicyVersion: z
      .string()
      .meta({ description: 'The version of the policy currently applied to the device.' })
      .exactOptional(),
    appliedState: z
      .enum(['DEVICE_STATE_UNSPECIFIED', 'ACTIVE', 'DISABLED', 'DELETED', 'PROVISIONING'])
      .meta({ description: 'The state currently applied to the device.' })
      .exactOptional(),
    commonCriteriaModeInfo: CommonCriteriaModeInfoSchema.meta({
      description:
        "Information about Common Criteria Mode—security standards defined in the Common Criteria for Information Technology Security Evaluation (https://www.commoncriteriaportal.org/) (CC).This information is only available if statusReportingSettings.commonCriteriaModeEnabled is true in the device's policy.",
    }).exactOptional(),
    deviceSettings: DeviceSettingsSchema.meta({
      description:
        "Device settings information. This information is only available if deviceSettingsEnabled is true in the device's policy.",
    }).exactOptional(),
    disabledReason: UserFacingMessageSchema.meta({
      description:
        'If the device state is DISABLED, an optional message that is displayed on the device indicating the reason the device is disabled. This field can be modified by a patch request.',
    }).exactOptional(),
    displays: z
      .array(DisplaySchema)
      .meta({
        description:
          "Detailed information about displays on the device. This information is only available if displayInfoEnabled is true in the device's policy.",
      })
      .exactOptional(),
    enrollmentTime: z
      .string()
      .meta({ description: 'The time of device enrollment.' })
      .exactOptional(),
    enrollmentTokenData: z
      .string()
      .meta({
        description:
          'If the device was enrolled with an enrollment token with additional data provided, this field contains that data.',
      })
      .exactOptional(),
    enrollmentTokenName: z
      .string()
      .meta({
        description:
          'If the device was enrolled with an enrollment token, this field contains the name of the token.',
      })
      .exactOptional(),
    hardwareInfo: HardwareInfoSchema.meta({
      description: 'Detailed information about the device hardware.',
    }).exactOptional(),
    hardwareStatusSamples: z
      .array(HardwareStatusSchema)
      .meta({
        description:
          "Hardware status samples in chronological order. This information is only available if hardwareStatusEnabled is true in the device's policy.",
      })
      .exactOptional(),
    lastPolicyComplianceReportTime: z.string().meta({ description: 'Deprecated.' }).exactOptional(),
    lastPolicySyncTime: z
      .string()
      .meta({ description: 'The last time the device fetched its policy.' })
      .exactOptional(),
    lastStatusReportTime: z
      .string()
      .meta({ description: 'The last time the device sent a status report.' })
      .exactOptional(),
    managementMode: z
      .enum(['MANAGEMENT_MODE_UNSPECIFIED', 'DEVICE_OWNER', 'PROFILE_OWNER'])
      .meta({
        description:
          'The type of management mode Android Device Policy takes on the device. This influences which policy settings are supported.',
      })
      .exactOptional(),
    memoryEvents: z
      .array(MemoryEventSchema)
      .meta({
        description:
          "Events related to memory and storage measurements in chronological order. This information is only available if memoryInfoEnabled is true in the device's policy.",
      })
      .exactOptional(),
    memoryInfo: MemoryInfoSchema.meta({
      description: 'Memory information: contains information about device memory and storage.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the device in the form enterprises/{enterpriseId}/devices/{deviceId}.',
      })
      .exactOptional(),
    networkInfo: NetworkInfoSchema.meta({
      description:
        "Device network information. This information is only available if networkInfoEnabled is true in the device's policy.",
    }).exactOptional(),
    nonComplianceDetails: z
      .array(NonComplianceDetailSchema)
      .meta({ description: 'Details about policy settings that the device is not compliant with.' })
      .exactOptional(),
    ownership: z
      .enum(['OWNERSHIP_UNSPECIFIED', 'COMPANY_OWNED', 'PERSONALLY_OWNED'])
      .meta({ description: 'Ownership of the managed device.' })
      .exactOptional(),
    policyCompliant: z
      .boolean()
      .meta({ description: 'Whether the device is compliant with its policy.' })
      .exactOptional(),
    policyName: z
      .string()
      .meta({
        description:
          "The name of the policy applied to the device, in the form enterprises/{enterpriseId}/policies/{policyId}. If not specified, the policy_name for the device's user is applied. This field can be modified by a patch request. You can specify only the policyId when calling enterprises.devices.patch, as long as the policyId doesn’t contain any slashes. The rest of the policy name is inferred.",
      })
      .exactOptional(),
    powerManagementEvents: z
      .array(PowerManagementEventSchema)
      .meta({
        description:
          "Power management events on the device in chronological order. This information is only available if powerManagementEventsEnabled is true in the device's policy.",
      })
      .exactOptional(),
    previousDeviceNames: z
      .array(z.string())
      .meta({
        description:
          'If the same physical device has been enrolled multiple times, this field contains its previous device names. The serial number is used as the unique identifier to determine if the same physical device has enrolled previously. The names are in chronological order.',
      })
      .exactOptional(),
    securityPosture: SecurityPostureSchema.meta({
      description: "Device's security posture value that reflects how secure the device is.",
    }).exactOptional(),
    softwareInfo: SoftwareInfoSchema.meta({
      description:
        "Detailed information about the device software. This information is only available if softwareInfoEnabled is true in the device's policy.",
    }).exactOptional(),
    state: z
      .enum(['DEVICE_STATE_UNSPECIFIED', 'ACTIVE', 'DISABLED', 'DELETED', 'PROVISIONING'])
      .meta({
        description:
          'The state to be applied to the device. This field can be modified by a patch request. Note that when calling enterprises.devices.patch, ACTIVE and DISABLED are the only allowable values. To enter the device into a DELETED state, call enterprises.devices.delete.',
      })
      .exactOptional(),
    systemProperties: z
      .record(z.string(), z.string())
      .meta({
        description:
          "Map of selected system properties name and value related to the device. This information is only available if systemPropertiesEnabled is true in the device's policy.",
      })
      .exactOptional(),
    user: UserSchema.meta({ description: 'The user who owns the device.' }).exactOptional(),
    userName: z
      .string()
      .meta({
        description:
          'The resource name of the user that owns this device in the form enterprises/{enterpriseId}/users/{userId}.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A device owned by an enterprise. Unless otherwise noted, all fields are read-only and can't be modified by enterprises.devices.patch.",
  })

export type Device = z.infer<typeof DeviceSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); } ',
  })

export type Empty = z.infer<typeof EmptySchema>

export const EnrollmentTokenSchema = z
  .object({
    additionalData: z
      .string()
      .meta({
        description:
          'Optional, arbitrary data associated with the enrollment token. This could contain, for example, the ID of an org unit the device is assigned to after enrollment. After a device enrolls with the token, this data will be exposed in the enrollment_token_data field of the Device resource. The data must be 1024 characters or less; otherwise, the creation request will fail.',
      })
      .exactOptional(),
    allowPersonalUsage: z
      .enum([
        'ALLOW_PERSONAL_USAGE_UNSPECIFIED',
        'PERSONAL_USAGE_ALLOWED',
        'PERSONAL_USAGE_DISALLOWED',
      ])
      .meta({
        description:
          'Controls whether personal usage is allowed on a device provisioned with this enrollment token.For company-owned devices: Enabling personal usage allows the user to set up a work profile on the device. Disabling personal usage requires the user provision the device as a fully managed device.For personally-owned devices: Enabling personal usage allows the user to set up a work profile on the device. Disabling personal usage will prevent the device from provisioning. Personal usage cannot be disabled on personally-owned device.',
      })
      .exactOptional(),
    duration: z
      .string()
      .meta({
        description:
          'The length of time the enrollment token is valid, ranging from 1 minute to Durations.MAX_VALUE (https://developers.google.com/protocol-buffers/docs/reference/java/com/google/protobuf/util/Durations.html#MAX_VALUE), approximately 10,000 years. If not specified, the default duration is 1 hour. Please note that if requested duration causes the resulting expiration_timestamp to exceed Timestamps.MAX_VALUE (https://developers.google.com/protocol-buffers/docs/reference/java/com/google/protobuf/util/Timestamps.html#MAX_VALUE), then expiration_timestamp is coerced to Timestamps.MAX_VALUE.',
      })
      .exactOptional(),
    expirationTimestamp: z
      .string()
      .meta({
        description:
          'The expiration time of the token. This is a read-only field generated by the server.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the enrollment token, which is generated by the server during creation, in the form enterprises/{enterpriseId}/enrollmentTokens/{enrollmentTokenId}.',
      })
      .exactOptional(),
    oneTimeOnly: z
      .boolean()
      .meta({
        description:
          'Whether the enrollment token is for one time use only. If the flag is set to true, only one device can use it for registration.',
      })
      .exactOptional(),
    policyName: z
      .string()
      .meta({
        description:
          'The name of the policy initially applied to the enrolled device, in the form enterprises/{enterpriseId}/policies/{policyId}. If not specified, the policy_name for the device’s user is applied. If user_name is also not specified, enterprises/{enterpriseId}/policies/default is applied by default. When updating this field, you can specify only the policyId as long as the policyId doesn’t contain any slashes. The rest of the policy name will be inferred.',
      })
      .exactOptional(),
    qrCode: z
      .string()
      .meta({
        description:
          'A JSON string whose UTF-8 representation can be used to generate a QR code to enroll a device with this enrollment token. To enroll a device using NFC, the NFC record must contain a serialized java.util.Properties representation of the properties in the JSON.',
      })
      .exactOptional(),
    user: UserSchema.meta({
      description:
        "The user associated with this enrollment token. If it's specified when the enrollment token is created and the user does not exist, the user will be created. This field must not contain personally identifiable information. Only the account_identifier field needs to be set.",
    }).exactOptional(),
    value: z
      .string()
      .meta({
        description:
          "The token value that's passed to the device and authorizes the device to enroll. This is a read-only field generated by the server.",
      })
      .exactOptional(),
  })
  .meta({ description: 'An enrollment token.' })

export type EnrollmentToken = z.infer<typeof EnrollmentTokenSchema>

export const ExternalDataSchema = z
  .object({
    sha256Hash: z
      .string()
      .meta({
        description:
          "The base-64 encoded SHA-256 hash of the content hosted at url. If the content doesn't match this hash, Android Device Policy won't use the data.",
      })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description:
          "The absolute URL to the data, which must use either the http or https scheme. Android Device Policy doesn't provide any credentials in the GET request, so the URL must be publicly accessible. Including a long, random component in the URL may be used to prevent attackers from discovering the URL.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Data hosted at an external location. The data is to be downloaded by Android Device Policy and verified against the hash.',
  })

export type ExternalData = z.infer<typeof ExternalDataSchema>

export const SigninDetailSchema = z
  .object({
    allowPersonalUsage: z
      .enum([
        'ALLOW_PERSONAL_USAGE_UNSPECIFIED',
        'PERSONAL_USAGE_ALLOWED',
        'PERSONAL_USAGE_DISALLOWED',
      ])
      .meta({
        description:
          'Controls whether personal usage is allowed on a device provisioned with this enrollment token.For company-owned devices: Enabling personal usage allows the user to set up a work profile on the device. Disabling personal usage requires the user provision the device as a fully managed device.For personally-owned devices: Enabling personal usage allows the user to set up a work profile on the device. Disabling personal usage will prevent the device from provisioning. Personal usage cannot be disabled on personally-owned device.',
      })
      .exactOptional(),
    qrCode: z
      .string()
      .meta({
        description:
          'A JSON string whose UTF-8 representation can be used to generate a QR code to enroll a device with this enrollment token. To enroll a device using NFC, the NFC record must contain a serialized java.util.Properties representation of the properties in the JSON. This is a read-only field generated by the server.',
      })
      .exactOptional(),
    signinEnrollmentToken: z
      .string()
      .meta({
        description:
          'An enterprise wide enrollment token used to trigger custom sign-in flow. This is a read-only field generated by the server.',
      })
      .exactOptional(),
    signinUrl: z
      .string()
      .meta({
        description:
          'Sign-in URL for authentication when device is provisioned with a sign-in enrollment token. The sign-in endpoint should finish authentication flow with a URL in the form of https://enterprise.google.com/android/enroll?et= for a successful login, or https://enterprise.google.com/android/enroll/invalid for a failed login.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A resource containing sign in details for an enterprise.' })

export type SigninDetail = z.infer<typeof SigninDetailSchema>

export const TermsAndConditionsSchema = z
  .object({
    content: UserFacingMessageSchema.meta({
      description:
        'A well-formatted HTML string. It will be parsed on the client with android.text.Html#fromHtml.',
    }).exactOptional(),
    header: UserFacingMessageSchema.meta({
      description: 'A short header which appears above the HTML content.',
    }).exactOptional(),
  })
  .meta({ description: 'A terms and conditions page to be accepted during provisioning.' })

export type TermsAndConditions = z.infer<typeof TermsAndConditionsSchema>

export const EnterpriseSchema = z
  .object({
    appAutoApprovalEnabled: z
      .boolean()
      .meta({ description: 'Deprecated and unused.' })
      .exactOptional(),
    contactInfo: ContactInfoSchema.meta({
      description: 'The enterprise contact info of an EMM-managed enterprise.',
    }).exactOptional(),
    enabledNotificationTypes: z
      .array(
        z.enum([
          'NOTIFICATION_TYPE_UNSPECIFIED',
          'ENROLLMENT',
          'COMPLIANCE_REPORT',
          'STATUS_REPORT',
          'COMMAND',
          'USAGE_LOGS',
        ]),
      )
      .meta({
        description: 'The types of Google Pub/Sub notifications enabled for the enterprise.',
      })
      .exactOptional(),
    enterpriseDisplayName: z
      .string()
      .meta({
        description:
          'The name of the enterprise displayed to users. This field has a maximum length of 100 characters.',
      })
      .exactOptional(),
    logo: ExternalDataSchema.meta({
      description:
        'An image displayed as a logo during device provisioning. Supported types are: image/bmp, image/gif, image/x-ico, image/jpeg, image/png, image/webp, image/vnd.wap.wbmp, image/x-adobe-dng.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the enterprise which is generated by the server during creation, in the form enterprises/{enterpriseId}.',
      })
      .exactOptional(),
    primaryColor: z
      .int32()
      .meta({
        description:
          'A color in RGB format that indicates the predominant color to display in the device management app UI. The color components are stored as follows: (red << 16) | (green << 8) | blue, where the value of each component is between 0 and 255, inclusive.',
      })
      .exactOptional(),
    pubsubTopic: z
      .string()
      .meta({
        description:
          'The topic which Pub/Sub notifications are published to, in the form projects/{project}/topics/{topic}. This field is only required if Pub/Sub notifications are enabled.',
      })
      .exactOptional(),
    signinDetails: z
      .array(SigninDetailSchema)
      .meta({ description: 'Sign-in details of the enterprise.' })
      .exactOptional(),
    termsAndConditions: z
      .array(TermsAndConditionsSchema)
      .meta({
        description:
          'Terms and conditions that must be accepted when provisioning a device for this enterprise. A page of terms is generated for each value in this list.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The configuration applied to an enterprise.' })

export type Enterprise = z.infer<typeof EnterpriseSchema>

export const FreezePeriodSchema = z
  .object({
    endDate: DateSchema.meta({
      description:
        'The end date (inclusive) of the freeze period. Must be no later than 90 days from the start date. If the end date is earlier than the start date, the freeze period is considered wrapping year-end. Note: year must not be set. For example, {"month": 1,"date": 30}.',
    }).exactOptional(),
    startDate: DateSchema.meta({
      description:
        'The start date (inclusive) of the freeze period. Note: year must not be set. For example, {"month": 1,"date": 30}.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A system freeze period. When a device’s clock is within the freeze period, all incoming system updates (including security patches) are blocked and won’t be installed. When a device is outside the freeze period, normal update behavior applies. Leap years are ignored in freeze period calculations, in particular: * If Feb. 29th is set as the start or end date of a freeze period, the freeze period will start or end on Feb. 28th instead. * When a device’s system clock reads Feb. 29th, it’s treated as Feb. 28th. * When calculating the number of days in a freeze period or the time between two freeze periods, Feb. 29th is ignored and not counted as a day.Note: For Freeze Periods to take effect, SystemUpdateType cannot be specified as SYSTEM_UPDATE_TYPE_UNSPECIFIED, because freeze periods require a defined policy to be specified.',
  })

export type FreezePeriod = z.infer<typeof FreezePeriodSchema>

export const IssueCommandResponseSchema = z
  .object({})
  .meta({ description: 'Response on issuing a command. This is currently empty as a placeholder.' })

export type IssueCommandResponse = z.infer<typeof IssueCommandResponseSchema>

export const KioskCustomizationSchema = z
  .object({
    deviceSettings: z
      .enum(['DEVICE_SETTINGS_UNSPECIFIED', 'SETTINGS_ACCESS_ALLOWED', 'SETTINGS_ACCESS_BLOCKED'])
      .meta({ description: 'Specifies whether the Settings app is allowed in kiosk mode.' })
      .exactOptional(),
    powerButtonActions: z
      .enum(['POWER_BUTTON_ACTIONS_UNSPECIFIED', 'POWER_BUTTON_AVAILABLE', 'POWER_BUTTON_BLOCKED'])
      .meta({
        description:
          'Sets the behavior of a device in kiosk mode when a user presses and holds (long-presses) the Power button.',
      })
      .exactOptional(),
    statusBar: z
      .enum([
        'STATUS_BAR_UNSPECIFIED',
        'NOTIFICATIONS_AND_SYSTEM_INFO_ENABLED',
        'NOTIFICATIONS_AND_SYSTEM_INFO_DISABLED',
        'SYSTEM_INFO_ONLY',
      ])
      .meta({
        description: 'Specifies whether system info and notifications are disabled in kiosk mode.',
      })
      .exactOptional(),
    systemErrorWarnings: z
      .enum([
        'SYSTEM_ERROR_WARNINGS_UNSPECIFIED',
        'ERROR_AND_WARNINGS_ENABLED',
        'ERROR_AND_WARNINGS_MUTED',
      ])
      .meta({
        description:
          'Specifies whether system error dialogs for crashed or unresponsive apps are blocked in kiosk mode. When blocked, the system will force-stop the app as if the user chooses the "close app" option on the UI.',
      })
      .exactOptional(),
    systemNavigation: z
      .enum([
        'SYSTEM_NAVIGATION_UNSPECIFIED',
        'NAVIGATION_ENABLED',
        'NAVIGATION_DISABLED',
        'HOME_BUTTON_ONLY',
      ])
      .meta({
        description:
          'Specifies which navigation features are enabled (e.g. Home, Overview buttons) in kiosk mode.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Settings controlling the behavior of a device in kiosk mode. To enable kiosk mode, set kioskCustomLauncherEnabled to true or specify an app in the policy with installType KIOSK.',
  })

export type KioskCustomization = z.infer<typeof KioskCustomizationSchema>

export const LaunchAppActionSchema = z
  .object({
    packageName: z
      .string()
      .meta({ description: 'Package name of app to be launched' })
      .exactOptional(),
  })
  .meta({ description: 'An action to launch an app.' })

export type LaunchAppAction = z.infer<typeof LaunchAppActionSchema>

export const ListDevicesResponseSchema = z
  .object({
    devices: z.array(DeviceSchema).meta({ description: 'The list of devices.' }).exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'If there are more results, a token to retrieve next page of results.' })
      .exactOptional(),
  })
  .meta({ description: 'Response to a request to list devices for a given enterprise.' })

export type ListDevicesResponse = z.infer<typeof ListDevicesResponseSchema>

export const ListEnrollmentTokensResponseSchema = z
  .object({
    enrollmentTokens: z
      .array(EnrollmentTokenSchema)
      .meta({ description: 'The list of enrollment tokens.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'If there are more results, a token to retrieve next page of results.' })
      .exactOptional(),
  })
  .meta({ description: 'Response to a request to list enrollment tokens for a given enterprise.' })

export type ListEnrollmentTokensResponse = z.infer<typeof ListEnrollmentTokensResponseSchema>

export const ListEnterprisesResponseSchema = z
  .object({
    enterprises: z
      .array(EnterpriseSchema)
      .meta({ description: 'The list of enterprises.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'If there are more results, a token to retrieve next page of results.' })
      .exactOptional(),
  })
  .meta({ description: 'Response to a request to list enterprises.' })

export type ListEnterprisesResponse = z.infer<typeof ListEnterprisesResponseSchema>

export const StatusSchema = z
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
      'The Status type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by gRPC (https://github.com/grpc). Each Status message contains three pieces of data: error code, error message, and error details.You can find out more about this error model and how to work with it in the API Design Guide (https://cloud.google.com/apis/design/errors).',
  })

export type Status = z.infer<typeof StatusSchema>

export const OperationSchema = z
  .object({
    done: z
      .boolean()
      .meta({
        description:
          'If the value is false, it means the operation is still in progress. If true, the operation is completed, and either error or response is available.',
      })
      .exactOptional(),
    error: StatusSchema.meta({
      description: 'The error result of the operation in case of failure or cancellation.',
    }).exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the name should be a resource name ending with operations/{unique_id}.',
      })
      .exactOptional(),
    response: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as Delete, the response is google.protobuf.Empty. If the original method is standard Get/Create/Update, the response should be the resource. For other methods, the response should have the type XxxResponse, where Xxx is the original method name. For example, if the original method name is TakeSnapshot(), the inferred response type is TakeSnapshotResponse.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  })

export type Operation = z.infer<typeof OperationSchema>

export const ListOperationsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
    operations: z
      .array(OperationSchema)
      .meta({
        description: 'A list of operations that matches the specified filter in the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Operations.ListOperations.' })

export type ListOperationsResponse = z.infer<typeof ListOperationsResponseSchema>

export const OncCertificateProviderSchema = z
  .object({
    certificateReferences: z
      .array(z.string())
      .meta({ description: 'This feature is not generally available.' })
      .exactOptional(),
    contentProviderEndpoint: ContentProviderEndpointSchema.meta({
      description: 'This feature is not generally available.',
    }).exactOptional(),
  })
  .meta({ description: 'This feature is not generally available.' })

export type OncCertificateProvider = z.infer<typeof OncCertificateProviderSchema>

export const PackageNameListSchema = z
  .object({
    packageNames: z
      .array(z.string())
      .meta({ description: 'A list of package names.' })
      .exactOptional(),
  })
  .meta({ description: 'A list of package names.' })

export type PackageNameList = z.infer<typeof PackageNameListSchema>

export const PersistentPreferredActivitySchema = z
  .object({
    actions: z
      .array(z.string())
      .meta({
        description:
          "The intent actions to match in the filter. If any actions are included in the filter, then an intent's action must be one of those values for it to match. If no actions are included, the intent action is ignored.",
      })
      .exactOptional(),
    categories: z
      .array(z.string())
      .meta({
        description:
          'The intent categories to match in the filter. An intent includes the categories that it requires, all of which must be included in the filter in order to match. In other words, adding a category to the filter has no impact on matching unless that category is specified in the intent.',
      })
      .exactOptional(),
    receiverActivity: z
      .string()
      .meta({
        description:
          'The activity that should be the default intent handler. This should be an Android component name, e.g. com.android.enterprise.app/.MainActivity. Alternatively, the value may be the package name of an app, which causes Android Device Policy to choose an appropriate activity from the app to handle the intent.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A default activity for handling intents that match a particular intent filter. Note: To set up a kiosk, use InstallType to KIOSK rather than use persistent preferred activities.',
  })

export type PersistentPreferredActivity = z.infer<typeof PersistentPreferredActivitySchema>

export const PersonalApplicationPolicySchema = z
  .object({
    installType: z
      .enum(['INSTALL_TYPE_UNSPECIFIED', 'BLOCKED', 'AVAILABLE'])
      .meta({ description: 'The type of installation to perform.' })
      .exactOptional(),
    packageName: z
      .string()
      .meta({ description: 'The package name of the application.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Policies for apps in the personal profile of a company-owned device with a work profile.',
  })

export type PersonalApplicationPolicy = z.infer<typeof PersonalApplicationPolicySchema>

export const PersonalUsagePoliciesSchema = z
  .object({
    accountTypesWithManagementDisabled: z
      .array(z.string())
      .meta({ description: "Account types that can't be managed by the user." })
      .exactOptional(),
    cameraDisabled: z
      .boolean()
      .meta({ description: 'If true, the camera is disabled on the personal profile.' })
      .exactOptional(),
    maxDaysWithWorkOff: z
      .int32()
      .meta({
        description:
          'Controls how long the work profile can stay off. The duration must be at least 3 days.',
      })
      .exactOptional(),
    personalApplications: z
      .array(PersonalApplicationPolicySchema)
      .meta({ description: 'Policy applied to applications in the personal profile.' })
      .exactOptional(),
    personalPlayStoreMode: z
      .enum(['PLAY_STORE_MODE_UNSPECIFIED', 'BLACKLIST', 'BLOCKLIST', 'ALLOWLIST'])
      .meta({
        description:
          'Used together with personalApplications to control how apps in the personal profile are allowed or blocked.',
      })
      .exactOptional(),
    screenCaptureDisabled: z
      .boolean()
      .meta({ description: 'If true, screen capture is disabled for all users.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Policies controlling personal usage on a company-owned device with a work profile.',
  })

export type PersonalUsagePolicies = z.infer<typeof PersonalUsagePoliciesSchema>

export const WipeActionSchema = z
  .object({
    preserveFrp: z
      .boolean()
      .meta({
        description:
          'Whether the factory-reset protection data is preserved on the device. This setting doesn’t apply to work profiles.',
      })
      .exactOptional(),
    wipeAfterDays: z
      .int32()
      .meta({
        description:
          'Number of days the policy is non-compliant before the device or work profile is wiped. wipeAfterDays must be greater than blockAfterDays.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An action to reset a company owned device or delete a work profile. Note: blockAction must also be specified.',
  })

export type WipeAction = z.infer<typeof WipeActionSchema>

export const PolicyEnforcementRuleSchema = z
  .object({
    blockAction: BlockActionSchema.meta({
      description:
        'An action to block access to apps and data on a company owned device or in a work profile. This action also triggers a user-facing notification with information (where possible) on how to correct the compliance issue. Note: wipeAction must also be specified.',
    }).exactOptional(),
    settingName: z
      .string()
      .meta({
        description:
          'The top-level policy to enforce. For example, applications or passwordPolicies.',
      })
      .exactOptional(),
    wipeAction: WipeActionSchema.meta({
      description:
        'An action to reset a company owned device or delete a work profile. Note: blockAction must also be specified.',
    }).exactOptional(),
  })
  .meta({
    description:
      'A rule that defines the actions to take if a device or work profile is not compliant with the policy specified in settingName.',
  })

export type PolicyEnforcementRule = z.infer<typeof PolicyEnforcementRuleSchema>

export const ProxyInfoSchema = z
  .object({
    excludedHosts: z
      .array(z.string())
      .meta({
        description:
          'For a direct proxy, the hosts for which the proxy is bypassed. The host names may contain wildcards such as *.example.com.',
      })
      .exactOptional(),
    host: z.string().meta({ description: 'The host of the direct proxy.' }).exactOptional(),
    pacUri: z
      .string()
      .meta({ description: 'The URI of the PAC script used to configure the proxy.' })
      .exactOptional(),
    port: z.int32().meta({ description: 'The port of the direct proxy.' }).exactOptional(),
  })
  .meta({
    description:
      'Configuration info for an HTTP proxy. For a direct proxy, set the host, port, and excluded_hosts fields. For a PAC script proxy, set the pac_uri field.',
  })

export type ProxyInfo = z.infer<typeof ProxyInfoSchema>

export const SetupActionSchema = z
  .object({
    description: UserFacingMessageSchema.meta({
      description: 'Description of this action.',
    }).exactOptional(),
    launchApp: LaunchAppActionSchema.meta({
      description:
        'An action to launch an app. The app will be launched with an intent containing an extra with key com.google.android.apps.work.clouddpc.EXTRA_LAUNCHED_AS_SETUP_ACTION set to the boolean value true to indicate that this is a setup action flow. If SetupAction references an app, the corresponding installType in the application policy must be set as REQUIRED_FOR_SETUP or said setup will fail.',
    }).exactOptional(),
    title: UserFacingMessageSchema.meta({ description: 'Title of this action.' }).exactOptional(),
  })
  .meta({ description: 'An action executed during setup.' })

export type SetupAction = z.infer<typeof SetupActionSchema>

export const StatusReportingSettingsSchema = z
  .object({
    applicationReportingSettings: ApplicationReportingSettingsSchema.meta({
      description:
        'Application reporting settings. Only applicable if application_reports_enabled is true.',
    }).exactOptional(),
    applicationReportsEnabled: z
      .boolean()
      .meta({ description: 'Whether app reports are enabled.' })
      .exactOptional(),
    commonCriteriaModeEnabled: z
      .boolean()
      .meta({ description: 'Whether Common Criteria Mode reporting is enabled.' })
      .exactOptional(),
    deviceSettingsEnabled: z
      .boolean()
      .meta({ description: 'Whether device settings reporting is enabled.' })
      .exactOptional(),
    displayInfoEnabled: z
      .boolean()
      .meta({
        description:
          'Whether displays reporting is enabled. Report data is not available for personally owned devices with work profiles.',
      })
      .exactOptional(),
    hardwareStatusEnabled: z
      .boolean()
      .meta({
        description:
          'Whether hardware status reporting is enabled. Report data is not available for personally owned devices with work profiles.',
      })
      .exactOptional(),
    memoryInfoEnabled: z
      .boolean()
      .meta({ description: 'Whether memory event reporting is enabled.' })
      .exactOptional(),
    networkInfoEnabled: z
      .boolean()
      .meta({ description: 'Whether network info reporting is enabled.' })
      .exactOptional(),
    powerManagementEventsEnabled: z
      .boolean()
      .meta({
        description:
          'Whether power management event reporting is enabled. Report data is not available for personally owned devices with work profiles.',
      })
      .exactOptional(),
    softwareInfoEnabled: z
      .boolean()
      .meta({ description: 'Whether software info reporting is enabled.' })
      .exactOptional(),
    systemPropertiesEnabled: z
      .boolean()
      .meta({ description: 'Whether system properties reporting is enabled.' })
      .exactOptional(),
  })
  .meta({ description: 'Settings controlling the behavior of status reports.' })

export type StatusReportingSettings = z.infer<typeof StatusReportingSettingsSchema>

export const SystemUpdateSchema = z
  .object({
    endMinutes: z
      .int32()
      .meta({
        description:
          "If the type is WINDOWED, the end of the maintenance window, measured as the number of minutes after midnight in device's local time. This value must be between 0 and 1439, inclusive. If this value is less than start_minutes, then the maintenance window spans midnight. If the maintenance window specified is smaller than 30 minutes, the actual window is extended to 30 minutes beyond the start time.",
      })
      .exactOptional(),
    freezePeriods: z
      .array(FreezePeriodSchema)
      .meta({
        description:
          'An annually repeating time period in which over-the-air (OTA) system updates are postponed to freeze the OS version running on a device. To prevent freezing the device indefinitely, each freeze period must be separated by at least 60 days.',
      })
      .exactOptional(),
    startMinutes: z
      .int32()
      .meta({
        description:
          "If the type is WINDOWED, the start of the maintenance window, measured as the number of minutes after midnight in the device's local time. This value must be between 0 and 1439, inclusive.",
      })
      .exactOptional(),
    type: z
      .enum(['SYSTEM_UPDATE_TYPE_UNSPECIFIED', 'AUTOMATIC', 'WINDOWED', 'POSTPONE'])
      .meta({ description: 'The type of system update to configure.' })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for managing system updates' })

export type SystemUpdate = z.infer<typeof SystemUpdateSchema>

export const UsageLogSchema = z
  .object({
    enabledLogTypes: z
      .array(z.enum(['LOG_TYPE_UNSPECIFIED', 'SECURITY_LOGS', 'NETWORK_ACTIVITY_LOGS']))
      .meta({
        description:
          'Specifies which log types are enabled. Note that users will receive on-device messaging when usage logging is enabled.',
      })
      .exactOptional(),
    uploadOnCellularAllowed: z
      .array(z.enum(['LOG_TYPE_UNSPECIFIED', 'SECURITY_LOGS', 'NETWORK_ACTIVITY_LOGS']))
      .meta({
        description:
          'Specifies which of the enabled log types can be uploaded over mobile data. By default logs are queued for upload when the device connects to WiFi.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Controls types of device activity logs collected from the device and reported via Pub/Sub notification (https://developers.google.com/android/management/notifications).',
  })

export type UsageLog = z.infer<typeof UsageLogSchema>

export const PolicySchema = z
  .object({
    accountTypesWithManagementDisabled: z
      .array(z.string())
      .meta({ description: "Account types that can't be managed by the user." })
      .exactOptional(),
    addUserDisabled: z
      .boolean()
      .meta({ description: 'Whether adding new users and profiles is disabled.' })
      .exactOptional(),
    adjustVolumeDisabled: z
      .boolean()
      .meta({
        description: 'Whether adjusting the master volume is disabled. Also mutes the device.',
      })
      .exactOptional(),
    advancedSecurityOverrides: AdvancedSecurityOverridesSchema.meta({
      description:
        "Security policies set to secure values by default. To maintain the security posture of a device, we don't recommend overriding any of the default values.",
    }).exactOptional(),
    alwaysOnVpnPackage: AlwaysOnVpnPackageSchema.meta({
      description:
        'Configuration for an always-on VPN connection. Use with vpn_config_disabled to prevent modification of this setting.',
    }).exactOptional(),
    androidDevicePolicyTracks: z
      .array(z.enum(['APP_TRACK_UNSPECIFIED', 'PRODUCTION', 'BETA']))
      .meta({
        description:
          'The app tracks for Android Device Policy the device can access. The device receives the latest version among all accessible tracks. If no tracks are specified, then the device only uses the production track.',
      })
      .exactOptional(),
    appAutoUpdatePolicy: z
      .enum([
        'APP_AUTO_UPDATE_POLICY_UNSPECIFIED',
        'CHOICE_TO_THE_USER',
        'NEVER',
        'WIFI_ONLY',
        'ALWAYS',
      ])
      .meta({
        description:
          'Recommended alternative: autoUpdateMode which is set per app, provides greater flexibility around update frequency.When autoUpdateMode is set to AUTO_UPDATE_POSTPONED or AUTO_UPDATE_HIGH_PRIORITY, this field has no effect.The app auto update policy, which controls when automatic app updates can be applied.',
      })
      .exactOptional(),
    applications: z
      .array(ApplicationPolicySchema)
      .meta({ description: 'Policy applied to apps.' })
      .exactOptional(),
    autoDateAndTimeZone: z
      .enum([
        'AUTO_DATE_AND_TIME_ZONE_UNSPECIFIED',
        'AUTO_DATE_AND_TIME_ZONE_USER_CHOICE',
        'AUTO_DATE_AND_TIME_ZONE_ENFORCED',
      ])
      .meta({
        description:
          'Whether auto date, time, and time zone are enabled on a company-owned device. If this is set, then autoTimeRequired is ignored.',
      })
      .exactOptional(),
    autoTimeRequired: z
      .boolean()
      .meta({
        description:
          'Whether auto time is required, which prevents the user from manually setting the date and time. If autoDateAndTimeZone is set, this field is ignored.',
      })
      .exactOptional(),
    blockApplicationsEnabled: z
      .boolean()
      .meta({
        description:
          'Whether applications other than the ones configured in applications are blocked from being installed. When set, applications that were installed under a previous policy but no longer appear in the policy are automatically uninstalled.',
      })
      .exactOptional(),
    bluetoothConfigDisabled: z
      .boolean()
      .meta({ description: 'Whether configuring bluetooth is disabled.' })
      .exactOptional(),
    bluetoothContactSharingDisabled: z
      .boolean()
      .meta({ description: 'Whether bluetooth contact sharing is disabled.' })
      .exactOptional(),
    bluetoothDisabled: z
      .boolean()
      .meta({
        description:
          'Whether bluetooth is disabled. Prefer this setting over bluetooth_config_disabled because bluetooth_config_disabled can be bypassed by the user.',
      })
      .exactOptional(),
    cameraAccess: z
      .enum([
        'CAMERA_ACCESS_UNSPECIFIED',
        'CAMERA_ACCESS_USER_CHOICE',
        'CAMERA_ACCESS_DISABLED',
        'CAMERA_ACCESS_ENFORCED',
      ])
      .meta({
        description:
          'Controls the use of the camera and whether the user has access to the camera access toggle.',
      })
      .exactOptional(),
    cameraDisabled: z
      .boolean()
      .meta({
        description:
          'If camera_access is set to any value other than CAMERA_ACCESS_UNSPECIFIED, this has no effect. Otherwise this field controls whether cameras are disabled: If true, all cameras are disabled, otherwise they are available. For fully managed devices this field applies for all apps on the device. For work profiles, this field applies only to apps in the work profile, and the camera access of apps outside the work profile is unaffected.',
      })
      .exactOptional(),
    cellBroadcastsConfigDisabled: z
      .boolean()
      .meta({ description: 'Whether configuring cell broadcast is disabled.' })
      .exactOptional(),
    choosePrivateKeyRules: z
      .array(ChoosePrivateKeyRuleSchema)
      .meta({
        description:
          "Rules for determining apps' access to private keys. See ChoosePrivateKeyRule for details.",
      })
      .exactOptional(),
    complianceRules: z
      .array(ComplianceRuleSchema)
      .meta({
        description:
          'Rules declaring which mitigating actions to take when a device is not compliant with its policy. When the conditions for multiple rules are satisfied, all of the mitigating actions for the rules are taken. There is a maximum limit of 100 rules. Use policy enforcement rules instead.',
      })
      .exactOptional(),
    createWindowsDisabled: z
      .boolean()
      .meta({ description: 'Whether creating windows besides app windows is disabled.' })
      .exactOptional(),
    credentialsConfigDisabled: z
      .boolean()
      .meta({ description: 'Whether configuring user credentials is disabled.' })
      .exactOptional(),
    crossProfilePolicies: CrossProfilePoliciesSchema.meta({
      description: 'Cross-profile policies applied on the device.',
    }).exactOptional(),
    dataRoamingDisabled: z
      .boolean()
      .meta({ description: 'Whether roaming data services are disabled.' })
      .exactOptional(),
    debuggingFeaturesAllowed: z
      .boolean()
      .meta({ description: 'Whether the user is allowed to enable debugging features.' })
      .exactOptional(),
    defaultPermissionPolicy: z
      .enum(['PERMISSION_POLICY_UNSPECIFIED', 'PROMPT', 'GRANT', 'DENY'])
      .meta({ description: 'The default permission policy for runtime permission requests.' })
      .exactOptional(),
    deviceOwnerLockScreenInfo: UserFacingMessageSchema.meta({
      description: 'The device owner information to be shown on the lock screen.',
    }).exactOptional(),
    encryptionPolicy: z
      .enum(['ENCRYPTION_POLICY_UNSPECIFIED', 'ENABLED_WITHOUT_PASSWORD', 'ENABLED_WITH_PASSWORD'])
      .meta({ description: 'Whether encryption is enabled' })
      .exactOptional(),
    ensureVerifyAppsEnabled: z
      .boolean()
      .meta({ description: 'Whether app verification is force-enabled.' })
      .exactOptional(),
    factoryResetDisabled: z
      .boolean()
      .meta({ description: 'Whether factory resetting from settings is disabled.' })
      .exactOptional(),
    frpAdminEmails: z
      .array(z.string())
      .meta({
        description:
          "Email addresses of device administrators for factory reset protection. When the device is factory reset, it will require one of these admins to log in with the Google account email and password to unlock the device. If no admins are specified, the device won't provide factory reset protection.",
      })
      .exactOptional(),
    funDisabled: z
      .boolean()
      .meta({
        description:
          'Whether the user is allowed to have fun. Controls whether the Easter egg game in Settings is disabled.',
      })
      .exactOptional(),
    installAppsDisabled: z
      .boolean()
      .meta({ description: 'Whether user installation of apps is disabled.' })
      .exactOptional(),
    installUnknownSourcesAllowed: z
      .boolean()
      .meta({ description: 'This field has no effect.' })
      .exactOptional(),
    keyguardDisabled: z
      .boolean()
      .meta({
        description:
          'If true, this disables the Lock Screen (https://source.android.com/docs/core/display/multi_display/lock-screen) for primary and/or secondary displays.',
      })
      .exactOptional(),
    keyguardDisabledFeatures: z
      .array(
        z.enum([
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
      )
      .meta({ description: 'Disabled keyguard customizations, such as widgets.' })
      .exactOptional(),
    kioskCustomLauncherEnabled: z
      .boolean()
      .meta({
        description:
          'Whether the kiosk custom launcher is enabled. This replaces the home screen with a launcher that locks down the device to the apps installed via the applications setting. Apps appear on a single page in alphabetical order. Use kioskCustomization to further configure the kiosk device behavior.',
      })
      .exactOptional(),
    kioskCustomization: KioskCustomizationSchema.meta({
      description:
        'Settings controlling the behavior of a device in kiosk mode. To enable kiosk mode, set kioskCustomLauncherEnabled to true or specify an app in the policy with installType KIOSK.',
    }).exactOptional(),
    locationMode: z
      .enum([
        'LOCATION_MODE_UNSPECIFIED',
        'HIGH_ACCURACY',
        'SENSORS_ONLY',
        'BATTERY_SAVING',
        'OFF',
        'LOCATION_USER_CHOICE',
        'LOCATION_ENFORCED',
        'LOCATION_DISABLED',
      ])
      .meta({ description: 'The degree of location detection enabled.' })
      .exactOptional(),
    longSupportMessage: UserFacingMessageSchema.meta({
      description: 'A message displayed to the user in the device administators settings screen.',
    }).exactOptional(),
    maximumTimeToLock: z
      .string()
      .meta({
        description:
          'Maximum time in milliseconds for user activity until the device locks. A value of 0 means there is no restriction.',
      })
      .exactOptional(),
    microphoneAccess: z
      .enum([
        'MICROPHONE_ACCESS_UNSPECIFIED',
        'MICROPHONE_ACCESS_USER_CHOICE',
        'MICROPHONE_ACCESS_DISABLED',
        'MICROPHONE_ACCESS_ENFORCED',
      ])
      .meta({
        description:
          'Controls the use of the microphone and whether the user has access to the microphone access toggle. This applies only on fully managed devices.',
      })
      .exactOptional(),
    minimumApiLevel: z
      .int32()
      .meta({ description: 'The minimum allowed Android API level.' })
      .exactOptional(),
    mobileNetworksConfigDisabled: z
      .boolean()
      .meta({ description: 'Whether configuring mobile networks is disabled.' })
      .exactOptional(),
    modifyAccountsDisabled: z
      .boolean()
      .meta({ description: 'Whether adding or removing accounts is disabled.' })
      .exactOptional(),
    mountPhysicalMediaDisabled: z
      .boolean()
      .meta({ description: 'Whether the user mounting physical external media is disabled.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the policy in the form enterprises/{enterpriseId}/policies/{policyId}.',
      })
      .exactOptional(),
    networkEscapeHatchEnabled: z
      .boolean()
      .meta({
        description:
          "Whether the network escape hatch is enabled. If a network connection can't be made at boot time, the escape hatch prompts the user to temporarily connect to a network in order to refresh the device policy. After applying policy, the temporary network will be forgotten and the device will continue booting. This prevents being unable to connect to a network if there is no suitable network in the last policy and the device boots into an app in lock task mode, or the user is otherwise unable to reach device settings.Note: Setting wifiConfigDisabled to true will override this setting under specific circumstances. Please see wifiConfigDisabled for further details.",
      })
      .exactOptional(),
    networkResetDisabled: z
      .boolean()
      .meta({ description: 'Whether resetting network settings is disabled.' })
      .exactOptional(),
    oncCertificateProviders: z
      .array(OncCertificateProviderSchema)
      .meta({ description: 'This feature is not generally available.' })
      .exactOptional(),
    openNetworkConfiguration: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'Network configuration for the device. See configure networks for more information.',
      })
      .exactOptional(),
    outgoingBeamDisabled: z
      .boolean()
      .meta({ description: 'Whether using NFC to beam data from apps is disabled.' })
      .exactOptional(),
    outgoingCallsDisabled: z
      .boolean()
      .meta({ description: 'Whether outgoing calls are disabled.' })
      .exactOptional(),
    passwordPolicies: z
      .array(PasswordRequirementsSchema)
      .meta({
        description:
          'Password requirement policies. Different policies can be set for work profile or fully managed devices by setting the password_scope field in the policy.',
      })
      .exactOptional(),
    passwordRequirements: PasswordRequirementsSchema.meta({
      description:
        'Password requirements. The field password_requirements.require_password_unlock must not be set. DEPRECATED - Use passwordPolicies.Note:Complexity-based values of PasswordQuality, that is, COMPLEXITY_LOW, COMPLEXITY_MEDIUM, and COMPLEXITY_HIGH, cannot be used here. unified_lock_settings cannot be used here.',
    }).exactOptional(),
    permissionGrants: z
      .array(PermissionGrantSchema)
      .meta({
        description:
          'Explicit permission or group grants or denials for all apps. These values override the default_permission_policy.',
      })
      .exactOptional(),
    permittedAccessibilityServices: PackageNameListSchema.meta({
      description:
        "Specifies permitted accessibility services. If the field is not set, any accessibility service can be used. If the field is set, only the accessibility services in this list and the system's built-in accessibility service can be used. In particular, if the field is set to empty, only the system's built-in accessibility servicess can be used. This can be set on fully managed devices and on work profiles. When applied to a work profile, this affects both the personal profile and the work profile.",
    }).exactOptional(),
    permittedInputMethods: PackageNameListSchema.meta({
      description:
        'If present, only the input methods provided by packages in this list are permitted. If this field is present, but the list is empty, then only system input methods are permitted.',
    }).exactOptional(),
    persistentPreferredActivities: z
      .array(PersistentPreferredActivitySchema)
      .meta({ description: 'Default intent handler activities.' })
      .exactOptional(),
    personalUsagePolicies: PersonalUsagePoliciesSchema.meta({
      description: 'Policies managing personal usage on a company-owned device.',
    }).exactOptional(),
    playStoreMode: z
      .enum(['PLAY_STORE_MODE_UNSPECIFIED', 'WHITELIST', 'BLACKLIST'])
      .meta({
        description:
          'This mode controls which apps are available to the user in the Play Store and the behavior on the device when apps are removed from the policy.',
      })
      .exactOptional(),
    policyEnforcementRules: z
      .array(PolicyEnforcementRuleSchema)
      .meta({
        description:
          'Rules that define the behavior when a particular policy can not be applied on device',
      })
      .exactOptional(),
    preferentialNetworkService: z
      .enum([
        'PREFERENTIAL_NETWORK_SERVICE_UNSPECIFIED',
        'PREFERENTIAL_NETWORK_SERVICE_DISABLED',
        'PREFERENTIAL_NETWORK_SERVICE_ENABLED',
      ])
      .meta({
        description:
          "Controls whether preferential network service is enabled on the work profile. For example, an organization may have an agreement with a carrier that all of the work data from its employees' devices will be sent via a network service dedicated for enterprise use. An example of a supported preferential network service is the enterprise slice on 5G networks. This has no effect on fully managed devices.",
      })
      .exactOptional(),
    privateKeySelectionEnabled: z
      .boolean()
      .meta({
        description:
          'Allows showing UI on a device for a user to choose a private key alias if there are no matching rules in ChoosePrivateKeyRules. For devices below Android P, setting this may leave enterprise keys vulnerable.',
      })
      .exactOptional(),
    recommendedGlobalProxy: ProxyInfoSchema.meta({
      description:
        'The network-independent global HTTP proxy. Typically proxies should be configured per-network in open_network_configuration. However for unusual configurations like general internal filtering a global HTTP proxy may be useful. If the proxy is not accessible, network access may break. The global proxy is only a recommendation and some apps may ignore it.',
    }).exactOptional(),
    removeUserDisabled: z
      .boolean()
      .meta({ description: 'Whether removing other users is disabled.' })
      .exactOptional(),
    safeBootDisabled: z
      .boolean()
      .meta({ description: 'Whether rebooting the device into safe boot is disabled.' })
      .exactOptional(),
    screenCaptureDisabled: z
      .boolean()
      .meta({ description: 'Whether screen capture is disabled.' })
      .exactOptional(),
    setUserIconDisabled: z
      .boolean()
      .meta({ description: 'Whether changing the user icon is disabled.' })
      .exactOptional(),
    setWallpaperDisabled: z
      .boolean()
      .meta({ description: 'Whether changing the wallpaper is disabled.' })
      .exactOptional(),
    setupActions: z
      .array(SetupActionSchema)
      .meta({
        description:
          'Action to take during the setup process. At most one action may be specified.',
      })
      .exactOptional(),
    shareLocationDisabled: z
      .boolean()
      .meta({
        description:
          'Whether location sharing is disabled. share_location_disabled is supported for both fully managed devices and personally owned work profiles.',
      })
      .exactOptional(),
    shortSupportMessage: UserFacingMessageSchema.meta({
      description:
        'A message displayed to the user in the settings screen wherever functionality has been disabled by the admin. If the message is longer than 200 characters it may be truncated.',
    }).exactOptional(),
    skipFirstUseHintsEnabled: z
      .boolean()
      .meta({
        description:
          'Flag to skip hints on the first use. Enterprise admin can enable the system recommendation for apps to skip their user tutorial and other introductory hints on first start-up.',
      })
      .exactOptional(),
    smsDisabled: z
      .boolean()
      .meta({ description: 'Whether sending and receiving SMS messages is disabled.' })
      .exactOptional(),
    statusBarDisabled: z
      .boolean()
      .meta({
        description:
          'Whether the status bar is disabled. This disables notifications, quick settings, and other screen overlays that allow escape from full-screen mode. DEPRECATED. To disable the status bar on a kiosk device, use InstallType KIOSK or kioskCustomLauncherEnabled.',
      })
      .exactOptional(),
    statusReportingSettings: StatusReportingSettingsSchema.meta({
      description: 'Status reporting settings',
    }).exactOptional(),
    stayOnPluggedModes: z
      .array(z.enum(['BATTERY_PLUGGED_MODE_UNSPECIFIED', 'AC', 'USB', 'WIRELESS']))
      .meta({
        description:
          "The battery plugged in modes for which the device stays on. When using this setting, it is recommended to clear maximum_time_to_lock so that the device doesn't lock itself while it stays on.",
      })
      .exactOptional(),
    systemUpdate: SystemUpdateSchema.meta({
      description:
        'The system update policy, which controls how OS updates are applied. If the update type is WINDOWED, the update window will automatically apply to Play app updates as well.',
    }).exactOptional(),
    tetheringConfigDisabled: z
      .boolean()
      .meta({ description: 'Whether configuring tethering and portable hotspots is disabled.' })
      .exactOptional(),
    uninstallAppsDisabled: z
      .boolean()
      .meta({
        description:
          'Whether user uninstallation of applications is disabled. This prevents apps from being uninstalled, even those removed using applications',
      })
      .exactOptional(),
    unmuteMicrophoneDisabled: z
      .boolean()
      .meta({
        description:
          'If microphone_access is set to any value other than MICROPHONE_ACCESS_UNSPECIFIED, this has no effect. Otherwise this field controls whether microphones are disabled: If true, all microphones are disabled, otherwise they are available. This is available only on fully managed devices.',
      })
      .exactOptional(),
    usageLog: UsageLogSchema.meta({
      description: 'Configuration of device activity logging.',
    }).exactOptional(),
    usbFileTransferDisabled: z
      .boolean()
      .meta({
        description:
          'Whether transferring files over USB is disabled. This is supported only on company-owned devices.',
      })
      .exactOptional(),
    usbMassStorageEnabled: z
      .boolean()
      .meta({ description: 'Whether USB storage is enabled. Deprecated.' })
      .exactOptional(),
    version: z
      .string()
      .meta({
        description:
          'The version of the policy. This is a read-only field. The version is incremented each time the policy is updated.',
      })
      .exactOptional(),
    vpnConfigDisabled: z
      .boolean()
      .meta({ description: 'Whether configuring VPN is disabled.' })
      .exactOptional(),
    wifiConfigDisabled: z
      .boolean()
      .meta({
        description:
          "Whether configuring Wi-Fi access points is disabled. Note: If a network connection can't be made at boot time and configuring Wi-Fi is disabled then network escape hatch will be shown in order to refresh the device policy (see networkEscapeHatchEnabled).",
      })
      .exactOptional(),
    wifiConfigsLockdownEnabled: z
      .boolean()
      .meta({ description: 'DEPRECATED - Use wifi_config_disabled.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A policy resource represents a group of settings that govern the behavior of a managed device and the apps installed on it.',
  })

export type Policy = z.infer<typeof PolicySchema>

export const ListPoliciesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'If there are more results, a token to retrieve next page of results.' })
      .exactOptional(),
    policies: z.array(PolicySchema).meta({ description: 'The list of policies.' }).exactOptional(),
  })
  .meta({ description: 'Response to a request to list policies for a given enterprise.' })

export type ListPoliciesResponse = z.infer<typeof ListPoliciesResponseSchema>

export const WebAppIconSchema = z
  .object({
    imageData: z
      .string()
      .meta({
        description:
          'The actual bytes of the image in a base64url encoded string (c.f. RFC4648, section 5 "Base 64 Encoding with URL and Filename Safe Alphabet"). - The image type can be png or jpg. - The image should ideally be square. - The image should ideally have a size of 512x512. ',
      })
      .exactOptional(),
  })
  .meta({ description: 'An icon for a web app. Supported formats are: png, jpg and webp.' })

export type WebAppIcon = z.infer<typeof WebAppIconSchema>

export const WebAppSchema = z
  .object({
    displayMode: z
      .enum(['DISPLAY_MODE_UNSPECIFIED', 'MINIMAL_UI', 'STANDALONE', 'FULL_SCREEN'])
      .meta({ description: 'The display mode of the web app.' })
      .exactOptional(),
    icons: z
      .array(WebAppIconSchema)
      .meta({ description: 'A list of icons for the web app. Must have at least one element.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the web app, which is generated by the server during creation in the form enterprises/{enterpriseId}/webApps/{packageName}.',
      })
      .exactOptional(),
    startUrl: z
      .string()
      .meta({
        description:
          'The start URL, i.e. the URL that should load when the user opens the application.',
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'The title of the web app as displayed to the user (e.g., amongst a list of other applications, or as a label for an icon).',
      })
      .exactOptional(),
    versionCode: z
      .string()
      .meta({
        description:
          'The current version of the app.Note that the version can automatically increase during the lifetime of the web app, while Google does internal housekeeping to keep the web app up-to-date.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A web app.' })

export type WebApp = z.infer<typeof WebAppSchema>

export const ListWebAppsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'If there are more results, a token to retrieve next page of results.' })
      .exactOptional(),
    webApps: z.array(WebAppSchema).meta({ description: 'The list of web apps.' }).exactOptional(),
  })
  .meta({ description: 'Response to a request to list web apps for a given enterprise.' })

export type ListWebAppsResponse = z.infer<typeof ListWebAppsResponseSchema>

export const SignupUrlSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'The name of the resource. Use this value in the signupUrl field when calling enterprises.create to complete the enterprise signup flow.',
      })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description:
          "A URL where an enterprise admin can register their enterprise. The page can't be rendered in an iframe.",
      })
      .exactOptional(),
  })
  .meta({ description: 'An enterprise signup URL.' })

export type SignupUrl = z.infer<typeof SignupUrlSchema>

export const WebTokenSchema = z
  .object({
    enabledFeatures: z
      .array(
        z.enum([
          'FEATURE_UNSPECIFIED',
          'PLAY_SEARCH',
          'PRIVATE_APPS',
          'WEB_APPS',
          'STORE_BUILDER',
          'MANAGED_CONFIGURATIONS',
          'ZERO_TOUCH_CUSTOMER_MANAGEMENT',
        ]),
      )
      .meta({
        description:
          'The features to enable. Use this if you want to control exactly which feature(s) will be activated; leave empty to allow all features.Restrictions / things to note: - If no features are listed here, all features are enabled — this is the default behavior where you give access to all features to your admins. - This must not contain any FEATURE_UNSPECIFIED values. - Repeated values are ignored ',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the web token, which is generated by the server during creation in the form enterprises/{enterpriseId}/webTokens/{webTokenId}.',
      })
      .exactOptional(),
    parentFrameUrl: z
      .string()
      .meta({
        description:
          'The URL of the parent frame hosting the iframe with the embedded UI. To prevent XSS, the iframe may not be hosted at other URLs. The URL must use the https scheme.',
      })
      .exactOptional(),
    permissions: z
      .array(z.enum(['WEB_TOKEN_PERMISSION_UNSPECIFIED', 'APPROVE_APPS']))
      .meta({
        description:
          'Permissions available to an admin in the embedded UI. An admin must have all of these permissions in order to view the UI. This field is deprecated.',
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'The token value which is used in the hosting page to generate the iframe with the embedded UI. This is a read-only field generated by the server.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A web token used to access the managed Google Play iframe.' })

export type WebToken = z.infer<typeof WebTokenSchema>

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
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    projectId: z.string().exactOptional(),
    view: z.enum(['ENTERPRISE_VIEW_UNSPECIFIED', 'BASIC']).exactOptional(),
  }),
  response: ListEnterprisesResponseSchema,
})

export const postV1EnterprisesHandler = defineHandler({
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
    agreementAccepted: z.stringbool().exactOptional(),
    enterpriseToken: z.string().exactOptional(),
    projectId: z.string().exactOptional(),
    signupUrlName: z.string().exactOptional(),
  }),
  json: EnterpriseSchema,
  response: EnterpriseSchema,
})

export const postV1SignupUrlsHandler = defineHandler({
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
    callbackUrl: z.string().exactOptional(),
    projectId: z.string().exactOptional(),
  }),
  response: SignupUrlSchema,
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
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: WebAppSchema,
})

export const deleteV1NameHandler = defineHandler({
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
    wipeDataFlags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'WIPE_DATA_FLAG_UNSPECIFIED',
            'PRESERVE_RESET_PROTECTION_DATA',
            'WIPE_EXTERNAL_STORAGE',
          ]),
        ),
      )
      .exactOptional(),
    wipeReasonMessage: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const patchV1NameHandler = defineHandler({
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
    updateMask: z.string().exactOptional(),
  }),
  json: WebAppSchema,
  response: WebAppSchema,
})

export const postV1NameCancelHandler = defineHandler({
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
  }),
  response: EmptySchema,
})

export const postV1NameIssueCommandHandler = defineHandler({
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
  }),
  json: CommandSchema,
  response: OperationSchema,
})

export const getV1ParentDevicesHandler = defineHandler({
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
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListDevicesResponseSchema,
})

export const getV1ParentEnrollmentTokensHandler = defineHandler({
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
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListEnrollmentTokensResponseSchema,
})

export const postV1ParentEnrollmentTokensHandler = defineHandler({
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
  }),
  json: EnrollmentTokenSchema,
  response: EnrollmentTokenSchema,
})

export const getV1ParentPoliciesHandler = defineHandler({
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
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListPoliciesResponseSchema,
})

export const getV1ParentWebAppsHandler = defineHandler({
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
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListWebAppsResponseSchema,
})

export const postV1ParentWebAppsHandler = defineHandler({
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
  }),
  json: WebAppSchema,
  response: WebAppSchema,
})

export const postV1ParentWebTokensHandler = defineHandler({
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
  }),
  json: WebTokenSchema,
  response: WebTokenSchema,
})

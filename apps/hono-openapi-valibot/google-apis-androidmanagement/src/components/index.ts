import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AdbShellCommandEventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        shellCmd: v.pipe(
          v.string(),
          v.description(
            'Shell command that was issued over ADB via "adb shell command". Redacted to empty string on organization-owned managed profile devices.',
          ),
        ),
      }),
    ),
    v.description('A shell command was issued over ADB via “adb shell command”.'),
  ),
  v.metadata({ ref: 'AdbShellCommandEvent' }),
)

export type AdbShellCommandEvent = v.InferOutput<typeof AdbShellCommandEventSchema>

export const AdbShellInteractiveEventSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('An ADB interactive shell was opened via “adb shell”. Intentionally empty.'),
  ),
  v.metadata({ ref: 'AdbShellInteractiveEvent' }),
)

export type AdbShellInteractiveEvent = v.InferOutput<typeof AdbShellInteractiveEventSchema>

export const AdvancedSecurityOverridesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        commonCriteriaMode: v.pipe(
          v.picklist([
            'COMMON_CRITERIA_MODE_UNSPECIFIED',
            'COMMON_CRITERIA_MODE_DISABLED',
            'COMMON_CRITERIA_MODE_ENABLED',
          ]),
          v.description(
            'Controls Common Criteria Mode—security standards defined in the Common Criteria for Information Technology Security Evaluation (https://www.commoncriteriaportal.org/) (CC). Enabling Common Criteria Mode increases certain security components on a device, including AES-GCM encryption of Bluetooth Long Term Keys, and Wi-Fi configuration stores.Warning: Common Criteria Mode enforces a strict security model typically only required for IT products used in national security systems and other highly sensitive organizations. Standard device use may be affected. Only enabled if required.',
          ),
        ),
        developerSettings: v.pipe(
          v.picklist([
            'DEVELOPER_SETTINGS_UNSPECIFIED',
            'DEVELOPER_SETTINGS_DISABLED',
            'DEVELOPER_SETTINGS_ALLOWED',
          ]),
          v.description(
            'Controls access to developer settings: developer options and safe boot. Replaces safeBootDisabled (deprecated) and debuggingFeaturesAllowed (deprecated).',
          ),
        ),
        googlePlayProtectVerifyApps: v.pipe(
          v.picklist([
            'GOOGLE_PLAY_PROTECT_VERIFY_APPS_UNSPECIFIED',
            'VERIFY_APPS_ENFORCED',
            'VERIFY_APPS_USER_CHOICE',
          ]),
          v.description(
            'Whether Google Play Protect verification (https://support.google.com/accounts/answer/2812853) is enforced. Replaces ensureVerifyAppsEnabled (deprecated).',
          ),
        ),
        personalAppsThatCanReadWorkNotifications: v.pipe(
          v.array(v.string()),
          v.description(
            'Personal apps that can read work profile notifications using a NotificationListenerService (https://developer.android.com/reference/android/service/notification/NotificationListenerService). By default, no personal apps (aside from system apps) can read work notifications. Each value in the list must be a package name.',
          ),
        ),
        untrustedAppsPolicy: v.pipe(
          v.picklist([
            'UNTRUSTED_APPS_POLICY_UNSPECIFIED',
            'DISALLOW_INSTALL',
            'ALLOW_INSTALL_IN_PERSONAL_PROFILE_ONLY',
            'ALLOW_INSTALL_DEVICE_WIDE',
          ]),
          v.description(
            'The policy for untrusted apps (apps from unknown sources) enforced on the device. Replaces install_unknown_sources_allowed (deprecated).',
          ),
        ),
      }),
    ),
    v.description(
      "Security policies set to secure values by default. To maintain the security posture of a device, we don't recommend overriding any of the default values.",
    ),
  ),
  v.metadata({ ref: 'AdvancedSecurityOverrides' }),
)

export type AdvancedSecurityOverrides = v.InferOutput<typeof AdvancedSecurityOverridesSchema>

export const AlwaysOnVpnPackageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        lockdownEnabled: v.pipe(
          v.boolean(),
          v.description('Disallows networking when the VPN is not connected.'),
        ),
        packageName: v.pipe(v.string(), v.description('The package name of the VPN app.')),
      }),
    ),
    v.description('Configuration for an always-on VPN connection.'),
  ),
  v.metadata({ ref: 'AlwaysOnVpnPackage' }),
)

export type AlwaysOnVpnPackage = v.InferOutput<typeof AlwaysOnVpnPackageSchema>

export const ApiLevelConditionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        minApiLevel: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            "The minimum desired Android Framework API level. If the device doesn't meet the minimum requirement, this condition is satisfied. Must be greater than zero.",
          ),
        ),
      }),
    ),
    v.description(
      "A compliance rule condition which is satisfied if the Android Framework API level on the device doesn't meet a minimum requirement. There can only be one rule with this type of condition per policy.",
    ),
  ),
  v.metadata({ ref: 'ApiLevelCondition' }),
)

export type ApiLevelCondition = v.InferOutput<typeof ApiLevelConditionSchema>

export const AppProcessInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        apkSha256Hash: v.pipe(
          v.string(),
          v.description('SHA-256 hash of the base APK, in hexadecimal format.'),
        ),
        packageNames: v.pipe(
          v.array(v.string()),
          v.description(
            'Package names of all packages that are associated with the particular user ID. In most cases, this will be a single package name, the package that has been assigned that user ID. If multiple application share a UID then all packages sharing UID will be included.',
          ),
        ),
        pid: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Process ID.'),
        ),
        processName: v.pipe(v.string(), v.description('Process name.')),
        seinfo: v.pipe(v.string(), v.description('SELinux policy info.')),
        startTime: v.pipe(v.string(), v.description('Process start time.')),
        uid: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('UID of the package.'),
        ),
      }),
    ),
    v.description(
      'Information about a process. It contains process name, start time, app Uid, app Pid, seinfo tag, hash of the base APK.',
    ),
  ),
  v.metadata({ ref: 'AppProcessInfo' }),
)

export type AppProcessInfo = v.InferOutput<typeof AppProcessInfoSchema>

export const AppProcessStartEventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        processInfo: v.pipe(AppProcessInfoSchema, v.description('Information about a process.')),
      }),
    ),
    v.description(
      'An app process was started. This is available device-wide on fully managed devices and within the work profile on organization-owned devices with a work profile.',
    ),
  ),
  v.metadata({ ref: 'AppProcessStartEvent' }),
)

export type AppProcessStartEvent = v.InferOutput<typeof AppProcessStartEventSchema>

export const AppTrackInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        trackAlias: v.pipe(
          v.string(),
          v.description(
            'The track name associated with the trackId, set in the Play Console. The name is modifiable from Play Console.',
          ),
        ),
        trackId: v.pipe(
          v.string(),
          v.description(
            'The unmodifiable unique track identifier, taken from the releaseTrackId in the URL of the Play Console page that displays the app’s track information.',
          ),
        ),
      }),
    ),
    v.description('Id to name association of a app track.'),
  ),
  v.metadata({ ref: 'AppTrackInfo' }),
)

export type AppTrackInfo = v.InferOutput<typeof AppTrackInfoSchema>

export const AppVersionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        production: v.pipe(
          v.boolean(),
          v.description(
            'If the value is True, it indicates that this version is a production track.',
          ),
        ),
        trackIds: v.pipe(
          v.array(v.string()),
          v.description(
            'Track identifiers that the app version is published in. This does not include the production track (see production instead).',
          ),
        ),
        versionCode: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Unique increasing identifier for the app version.'),
        ),
        versionString: v.pipe(
          v.string(),
          v.description(
            'The string used in the Play store by the app developer to identify the version. The string is not necessarily unique or localized (for example, the string could be "1.4").',
          ),
        ),
      }),
    ),
    v.description('This represents a single version of the app.'),
  ),
  v.metadata({ ref: 'AppVersion' }),
)

export type AppVersion = v.InferOutput<typeof AppVersionSchema>

export const ManagedPropertyEntrySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(v.string(), v.description('The human-readable name of the value. Localized.')),
        value: v.pipe(
          v.string(),
          v.description(
            'The machine-readable value of the entry, which should be used in the configuration. Not localized.',
          ),
        ),
      }),
    ),
    v.description('An entry of a managed property.'),
  ),
  v.metadata({ ref: 'ManagedPropertyEntry' }),
)

export type ManagedPropertyEntry = v.InferOutput<typeof ManagedPropertyEntrySchema>

type ManagedPropertyType = {
  defaultValue?: { [key: string]: unknown } | undefined
  description?: string | undefined
  entries?: v.InferOutput<typeof ManagedPropertyEntrySchema>[] | undefined
  key?: string | undefined
  nestedProperties?: ManagedPropertyType[] | undefined
  title?: string | undefined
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
    | undefined
}

export const ManagedPropertySchema: v.GenericSchema<ManagedPropertyType> = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        defaultValue: v.pipe(
          v.any(),
          v.description(
            "The default value of the property. BUNDLE_ARRAY properties don't have a default value.",
          ),
        ),
        description: v.pipe(
          v.string(),
          v.description(
            'A longer description of the property, providing more detail of what it affects. Localized.',
          ),
        ),
        entries: v.pipe(
          v.array(ManagedPropertyEntrySchema),
          v.description('For CHOICE or MULTISELECT properties, the list of possible entries.'),
        ),
        key: v.pipe(
          v.string(),
          v.description(
            'The unique key that the app uses to identify the property, e.g. "com.google.android.gm.fieldname".',
          ),
        ),
        nestedProperties: v.pipe(
          v.array(v.lazy(() => ManagedPropertySchema)),
          v.description(
            'For BUNDLE_ARRAY properties, the list of nested properties. A BUNDLE_ARRAY property is at most two levels deep.',
          ),
        ),
        title: v.pipe(v.string(), v.description('The name of the property. Localized.')),
        type: v.pipe(
          v.picklist([
            'MANAGED_PROPERTY_TYPE_UNSPECIFIED',
            'BOOL',
            'STRING',
            'INTEGER',
            'CHOICE',
            'MULTISELECT',
            'HIDDEN',
            'BUNDLE',
            'BUNDLE_ARRAY',
          ]),
          v.description('The type of the property.'),
        ),
      }),
    ),
    v.description('Managed property.'),
  ),
  v.metadata({ ref: 'ManagedProperty' }),
)

export type ManagedProperty = v.InferOutput<typeof ManagedPropertySchema>

export const ApplicationPermissionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description(
            'A longer description of the permission, providing more detail on what it affects. Localized.',
          ),
        ),
        name: v.pipe(v.string(), v.description('The name of the permission. Localized.')),
        permissionId: v.pipe(
          v.string(),
          v.description('An opaque string uniquely identifying the permission. Not localized.'),
        ),
      }),
    ),
    v.description('A permission required by the app.'),
  ),
  v.metadata({ ref: 'ApplicationPermission' }),
)

export type ApplicationPermission = v.InferOutput<typeof ApplicationPermissionSchema>

export const ApplicationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        appPricing: v.pipe(
          v.picklist(['APP_PRICING_UNSPECIFIED', 'FREE', 'FREE_WITH_IN_APP_PURCHASE', 'PAID']),
          v.description(
            'Whether this app is free, free with in-app purchases, or paid. If the pricing is unspecified, this means the app is not generally available anymore (even though it might still be available to people who own it).',
          ),
        ),
        appTracks: v.pipe(
          v.array(AppTrackInfoSchema),
          v.description('Application tracks visible to the enterprise.'),
        ),
        appVersions: v.pipe(
          v.array(AppVersionSchema),
          v.description('Versions currently available for this app.'),
        ),
        author: v.pipe(
          v.string(),
          v.description('The name of the author of the apps (for example, the app developer).'),
        ),
        availableCountries: v.pipe(
          v.array(v.string()),
          v.description('The countries which this app is available in as per ISO 3166-1 alpha-2.'),
        ),
        category: v.pipe(v.string(), v.description('The app category (e.g. RACING, SOCIAL, etc.)')),
        contentRating: v.pipe(
          v.picklist([
            'CONTENT_RATING_UNSPECIFIED',
            'THREE_YEARS',
            'SEVEN_YEARS',
            'TWELVE_YEARS',
            'SIXTEEN_YEARS',
            'EIGHTEEN_YEARS',
          ]),
          v.description('The content rating for this app.'),
        ),
        description: v.pipe(
          v.string(),
          v.description('The localized promotional description, if available.'),
        ),
        distributionChannel: v.pipe(
          v.picklist([
            'DISTRIBUTION_CHANNEL_UNSPECIFIED',
            'PUBLIC_GOOGLE_HOSTED',
            'PRIVATE_GOOGLE_HOSTED',
            'PRIVATE_SELF_HOSTED',
          ]),
          v.description('How and to whom the package is made available.'),
        ),
        features: v.pipe(
          v.array(v.picklist(['APP_FEATURE_UNSPECIFIED', 'VPN_APP'])),
          v.description('Noteworthy features (if any) of this app.'),
        ),
        fullDescription: v.pipe(v.string(), v.description('Full app description, if available.')),
        iconUrl: v.pipe(
          v.string(),
          v.description(
            'A link to an image that can be used as an icon for the app. This image is suitable for use up to a pixel size of 512 x 512.',
          ),
        ),
        managedProperties: v.pipe(
          v.array(ManagedPropertySchema),
          v.description(
            'The set of managed properties available to be pre-configured for the app.',
          ),
        ),
        minAndroidSdkVersion: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The minimum Android SDK necessary to run the app.'),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the app in the form enterprises/{enterprise}/applications/{package_name}.',
          ),
        ),
        permissions: v.pipe(
          v.array(ApplicationPermissionSchema),
          v.description('The permissions required by the app.'),
        ),
        playStoreUrl: v.pipe(
          v.string(),
          v.description('A link to the (consumer) Google Play details page for the app.'),
        ),
        recentChanges: v.pipe(
          v.string(),
          v.description('A localised description of the recent changes made to the app.'),
        ),
        screenshotUrls: v.pipe(
          v.array(v.string()),
          v.description('A list of screenshot links representing the app.'),
        ),
        smallIconUrl: v.pipe(
          v.string(),
          v.description(
            'A link to a smaller image that can be used as an icon for the app. This image is suitable for use up to a pixel size of 128 x 128.',
          ),
        ),
        title: v.pipe(v.string(), v.description('The title of the app. Localized.')),
        updateTime: v.pipe(
          v.string(),
          v.description(
            'Output only. The approximate time (within 7 days) the app was last published.',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('Information about an app.'),
  ),
  v.metadata({ ref: 'Application' }),
)

export type Application = v.InferOutput<typeof ApplicationSchema>

export const ApplicationEventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(v.string(), v.description('The creation time of the event.')),
        eventType: v.pipe(
          v.picklist([
            'APPLICATION_EVENT_TYPE_UNSPECIFIED',
            'INSTALLED',
            'CHANGED',
            'DATA_CLEARED',
            'REMOVED',
            'REPLACED',
            'RESTARTED',
            'PINNED',
            'UNPINNED',
          ]),
          v.description('App event type.'),
        ),
      }),
    ),
    v.description('An app-related event.'),
  ),
  v.metadata({ ref: 'ApplicationEvent' }),
)

export type ApplicationEvent = v.InferOutput<typeof ApplicationEventSchema>

export const ExtensionConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        notificationReceiver: v.pipe(
          v.string(),
          v.description(
            'Fully qualified class name of the receiver service class for Android Device Policy to notify the extension app of any local command status updates.',
          ),
        ),
        signingKeyFingerprintsSha256: v.pipe(
          v.array(v.string()),
          v.description(
            'Hex-encoded SHA-256 hash of the signing certificate of the extension app. Only hexadecimal string representations of 64 characters are valid.If not specified, the signature for the corresponding package name is obtained from the Play Store instead.If this list is empty, the signature of the extension app on the device must match the signature obtained from the Play Store for the app to be able to communicate with Android Device Policy.If this list is not empty, the signature of the extension app on the device must match one of the entries in this list for the app to be able to communicate with Android Device Policy.In production use cases, it is recommended to leave this empty.',
          ),
        ),
      }),
    ),
    v.description(
      'Configuration to enable an app as an extension app, with the capability of interacting with Android Device Policy offline. For Android versions 13 and above, extension apps are exempt from battery restrictions so will not be placed into the restricted App Standby Bucket (https://developer.android.com/topic/performance/appstandby#restricted-bucket). Extensions apps are also protected against users clearing their data or force-closing the application, although admins can continue to use the clear app data command (https://developer.android.com/management/reference/rest/v1/enterprises.devices/issueCommand#CommandType) on extension apps if needed for Android 13 and above.',
    ),
  ),
  v.metadata({ ref: 'ExtensionConfig' }),
)

export type ExtensionConfig = v.InferOutput<typeof ExtensionConfigSchema>

export const ManagedConfigurationTemplateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        configurationVariables: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'Optional, a map containing configuration variables defined for the configuration.',
          ),
        ),
        templateId: v.pipe(
          v.string(),
          v.description('The ID of the managed configurations template.'),
        ),
      }),
    ),
    v.description(
      'The managed configurations template for the app, saved from the managed configurations iframe.',
    ),
  ),
  v.metadata({ ref: 'ManagedConfigurationTemplate' }),
)

export type ManagedConfigurationTemplate = v.InferOutput<typeof ManagedConfigurationTemplateSchema>

export const PermissionGrantSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        permission: v.pipe(
          v.string(),
          v.description(
            'The Android permission or group, e.g. android.permission.READ_CALENDAR or android.permission_group.CALENDAR.',
          ),
        ),
        policy: v.pipe(
          v.picklist(['PERMISSION_POLICY_UNSPECIFIED', 'PROMPT', 'GRANT', 'DENY']),
          v.description('The policy for granting the permission.'),
        ),
      }),
    ),
    v.description('Configuration for an Android permission and its grant state.'),
  ),
  v.metadata({ ref: 'PermissionGrant' }),
)

export type PermissionGrant = v.InferOutput<typeof PermissionGrantSchema>

export const ApplicationPolicySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        accessibleTrackIds: v.pipe(
          v.array(v.string()),
          v.description(
            'List of the app’s track IDs that a device belonging to the enterprise can access. If the list contains multiple track IDs, devices receive the latest version among all accessible tracks. If the list contains no track IDs, devices only have access to the app’s production track. More details about each track are available in AppTrackInfo.',
          ),
        ),
        alwaysOnVpnLockdownExemption: v.pipe(
          v.picklist([
            'ALWAYS_ON_VPN_LOCKDOWN_EXEMPTION_UNSPECIFIED',
            'VPN_LOCKDOWN_ENFORCED',
            'VPN_LOCKDOWN_EXEMPTION',
          ]),
          v.description(
            'Specifies whether the app is allowed networking when the VPN is not connected and alwaysOnVpnPackage.lockdownEnabled is enabled. If set to VPN_LOCKDOWN_ENFORCED, the app is not allowed networking, and if set to VPN_LOCKDOWN_EXEMPTION, the app is allowed networking. Only supported on devices running Android 10 and above. If this is not supported by the device, the device will contain a NonComplianceDetail with non_compliance_reason set to API_LEVEL and a fieldPath. If this is not applicable to the app, the device will contain a NonComplianceDetail with non_compliance_reason set to UNSUPPORTED and a fieldPath. The fieldPath is set to applications[i].alwaysOnVpnLockdownExemption, where i is the index of the package in the applications policy.',
          ),
        ),
        autoUpdateMode: v.pipe(
          v.picklist([
            'AUTO_UPDATE_MODE_UNSPECIFIED',
            'AUTO_UPDATE_DEFAULT',
            'AUTO_UPDATE_POSTPONED',
            'AUTO_UPDATE_HIGH_PRIORITY',
          ]),
          v.description('Controls the auto-update mode for the app.'),
        ),
        connectedWorkAndPersonalApp: v.pipe(
          v.picklist([
            'CONNECTED_WORK_AND_PERSONAL_APP_UNSPECIFIED',
            'CONNECTED_WORK_AND_PERSONAL_APP_DISALLOWED',
            'CONNECTED_WORK_AND_PERSONAL_APP_ALLOWED',
          ]),
          v.description(
            'Controls whether the app can communicate with itself across a device’s work and personal profiles, subject to user consent.',
          ),
        ),
        defaultPermissionPolicy: v.pipe(
          v.picklist(['PERMISSION_POLICY_UNSPECIFIED', 'PROMPT', 'GRANT', 'DENY']),
          v.description(
            'The default policy for all permissions requested by the app. If specified, this overrides the policy-level default_permission_policy which applies to all apps. It does not override the permission_grants which applies to all apps.',
          ),
        ),
        delegatedScopes: v.pipe(
          v.array(
            v.picklist([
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
          ),
          v.description('The scopes delegated to the app from Android Device Policy.'),
        ),
        disabled: v.pipe(
          v.boolean(),
          v.description(
            'Whether the app is disabled. When disabled, the app data is still preserved.',
          ),
        ),
        extensionConfig: v.pipe(
          ExtensionConfigSchema,
          v.description(
            'Configuration to enable this app as an extension app, with the capability of interacting with Android Device Policy offline.This field can be set for at most one app.',
          ),
        ),
        installType: v.pipe(
          v.picklist([
            'INSTALL_TYPE_UNSPECIFIED',
            'PREINSTALLED',
            'FORCE_INSTALLED',
            'BLOCKED',
            'AVAILABLE',
            'REQUIRED_FOR_SETUP',
            'KIOSK',
          ]),
          v.description('The type of installation to perform.'),
        ),
        lockTaskAllowed: v.pipe(
          v.boolean(),
          v.description(
            'Whether the app is allowed to lock itself in full-screen mode. DEPRECATED. Use InstallType KIOSK or kioskCustomLauncherEnabled to configure a dedicated device.',
          ),
        ),
        managedConfiguration: v.pipe(
          v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
          v.description(
            'Managed configuration applied to the app. The format for the configuration is dictated by the ManagedProperty values supported by the app. Each field name in the managed configuration must match the key field of the ManagedProperty. The field value must be compatible with the type of the ManagedProperty: *type* *JSON value* BOOL true or false STRING string INTEGER number CHOICE string MULTISELECT array of strings HIDDEN string BUNDLE_ARRAY array of objects ',
          ),
        ),
        managedConfigurationTemplate: v.pipe(
          ManagedConfigurationTemplateSchema,
          v.description(
            'The managed configurations template for the app, saved from the managed configurations iframe. This field is ignored if managed_configuration is set.',
          ),
        ),
        minimumVersionCode: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The minimum version of the app that runs on the device. If set, the device attempts to update the app to at least this version code. If the app is not up-to-date, the device will contain a NonComplianceDetail with non_compliance_reason set to APP_NOT_UPDATED. The app must already be published to Google Play with a version code greater than or equal to this value. At most 20 apps may specify a minimum version code per policy.',
          ),
        ),
        packageName: v.pipe(
          v.string(),
          v.description(
            'The package name of the app. For example, com.google.android.youtube for the YouTube app.',
          ),
        ),
        permissionGrants: v.pipe(
          v.array(PermissionGrantSchema),
          v.description(
            'Explicit permission grants or denials for the app. These values override the default_permission_policy and permission_grants which apply to all apps.',
          ),
        ),
        workProfileWidgets: v.pipe(
          v.picklist([
            'WORK_PROFILE_WIDGETS_UNSPECIFIED',
            'WORK_PROFILE_WIDGETS_ALLOWED',
            'WORK_PROFILE_WIDGETS_DISALLOWED',
          ]),
          v.description(
            'Specifies whether the app installed in the work profile is allowed to add widgets to the home screen.',
          ),
        ),
      }),
    ),
    v.description('Policy for an individual app.'),
  ),
  v.metadata({ ref: 'ApplicationPolicy' }),
)

export type ApplicationPolicy = v.InferOutput<typeof ApplicationPolicySchema>

export const KeyedAppStateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(
          v.string(),
          v.description('The creation time of the app state on the device.'),
        ),
        data: v.pipe(
          v.string(),
          v.description(
            'Optionally, a machine-readable value to be read by the EMM. For example, setting values that the admin can choose to query against in the EMM console (e.g. “notify me if the battery_warning data < 10”).',
          ),
        ),
        key: v.pipe(
          v.string(),
          v.description(
            'The key for the app state. Acts as a point of reference for what the app is providing state for. For example, when providing managed configuration feedback, this key could be the managed configuration key.',
          ),
        ),
        lastUpdateTime: v.pipe(
          v.string(),
          v.description('The time the app state was most recently updated.'),
        ),
        message: v.pipe(
          v.string(),
          v.description(
            'Optionally, a free-form message string to explain the app state. If the state was triggered by a particular value (e.g. a managed configuration value), it should be included in the message.',
          ),
        ),
        severity: v.pipe(
          v.picklist(['SEVERITY_UNSPECIFIED', 'INFO', 'ERROR']),
          v.description('The severity of the app state.'),
        ),
      }),
    ),
    v.description('Keyed app state reported by the app.'),
  ),
  v.metadata({ ref: 'KeyedAppState' }),
)

export type KeyedAppState = v.InferOutput<typeof KeyedAppStateSchema>

export const ApplicationReportSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        applicationSource: v.pipe(
          v.picklist([
            'APPLICATION_SOURCE_UNSPECIFIED',
            'SYSTEM_APP_FACTORY_VERSION',
            'SYSTEM_APP_UPDATED_VERSION',
            'INSTALLED_FROM_PLAY_STORE',
          ]),
          v.description('The source of the package.'),
        ),
        displayName: v.pipe(v.string(), v.description('The display name of the app.')),
        events: v.pipe(
          v.array(ApplicationEventSchema),
          v.description('The list of app events which have occurred in the last 30 hours.'),
        ),
        installerPackageName: v.pipe(
          v.string(),
          v.description('The package name of the app that installed this app.'),
        ),
        keyedAppStates: v.pipe(
          v.array(KeyedAppStateSchema),
          v.description('List of keyed app states reported by the app.'),
        ),
        packageName: v.pipe(v.string(), v.description('Package name of the app.')),
        packageSha256Hash: v.pipe(
          v.string(),
          v.description(
            "The SHA-256 hash of the app's APK file, which can be used to verify the app hasn't been modified. Each byte of the hash value is represented as a two-digit hexadecimal number.",
          ),
        ),
        signingKeyCertFingerprints: v.pipe(
          v.array(v.string()),
          v.description(
            'The SHA-1 hash of each android.content.pm.Signature (https://developer.android.com/reference/android/content/pm/Signature.html) associated with the app package. Each byte of each hash value is represented as a two-digit hexadecimal number.',
          ),
        ),
        state: v.pipe(
          v.picklist(['APPLICATION_STATE_UNSPECIFIED', 'REMOVED', 'INSTALLED']),
          v.description('Application state.'),
        ),
        versionCode: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The app version code, which can be used to determine whether one version is more recent than another.',
          ),
        ),
        versionName: v.pipe(v.string(), v.description('The app version as displayed to the user.')),
      }),
    ),
    v.description('Information reported about an installed app.'),
  ),
  v.metadata({ ref: 'ApplicationReport' }),
)

export type ApplicationReport = v.InferOutput<typeof ApplicationReportSchema>

export const ApplicationReportingSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        includeRemovedApps: v.pipe(
          v.boolean(),
          v.description('Whether removed apps are included in application reports.'),
        ),
      }),
    ),
    v.description('Settings controlling the behavior of application reports.'),
  ),
  v.metadata({ ref: 'ApplicationReportingSettings' }),
)

export type ApplicationReportingSettings = v.InferOutput<typeof ApplicationReportingSettingsSchema>

export const CertAuthorityInstalledEventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        certificate: v.pipe(v.string(), v.description('Subject of the certificate.')),
        success: v.pipe(v.boolean(), v.description('Whether the installation event succeeded.')),
        userId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The user in which the certificate install event happened. Only available for devices running Android 11 and above.',
          ),
        ),
      }),
    ),
    v.description(
      "A new root certificate was installed into the system's trusted credential storage. This is available device-wide on fully managed devices and within the work profile on organization-owned devices with a work profile.",
    ),
  ),
  v.metadata({ ref: 'CertAuthorityInstalledEvent' }),
)

export type CertAuthorityInstalledEvent = v.InferOutput<typeof CertAuthorityInstalledEventSchema>

export const CertAuthorityRemovedEventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        certificate: v.pipe(v.string(), v.description('Subject of the certificate.')),
        success: v.pipe(v.boolean(), v.description('Whether the removal succeeded.')),
        userId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The user in which the certificate removal event occurred. Only available for devices running Android 11 and above.',
          ),
        ),
      }),
    ),
    v.description(
      "A root certificate was removed from the system's trusted credential storage. This is available device-wide on fully managed devices and within the work profile on organization-owned devices with a work profile.",
    ),
  ),
  v.metadata({ ref: 'CertAuthorityRemovedEvent' }),
)

export type CertAuthorityRemovedEvent = v.InferOutput<typeof CertAuthorityRemovedEventSchema>

export const CertValidationFailureEventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        failureReason: v.pipe(
          v.string(),
          v.description('The reason why certification validation failed.'),
        ),
      }),
    ),
    v.description(
      'An X.509v3 certificate failed to validate, currently this validation is performed on the Wi-FI access point and failure may be due to a mismatch upon server certificate validation. However it may in the future include other validation events of an X.509v3 certificate.',
    ),
  ),
  v.metadata({ ref: 'CertValidationFailureEvent' }),
)

export type CertValidationFailureEvent = v.InferOutput<typeof CertValidationFailureEventSchema>

export const ConnectEventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        destinationIpAddress: v.pipe(
          v.string(),
          v.description('The destination IP address of the connect call.'),
        ),
        destinationPort: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The destination port of the connect call.'),
        ),
        packageName: v.pipe(
          v.string(),
          v.description('The package name of the UID that performed the connect call.'),
        ),
      }),
    ),
    v.description('A TCP connect event was initiated through the standard network stack.'),
  ),
  v.metadata({ ref: 'ConnectEvent' }),
)

export type ConnectEvent = v.InferOutput<typeof ConnectEventSchema>

export const CryptoSelfTestCompletedEventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ success: v.pipe(v.boolean(), v.description('Whether the test succeeded.')) }),
    ),
    v.description(
      'Validates whether Android’s built-in cryptographic library (BoringSSL) is valid. Should always succeed on device boot, if it fails, the device should be considered untrusted.',
    ),
  ),
  v.metadata({ ref: 'CryptoSelfTestCompletedEvent' }),
)

export type CryptoSelfTestCompletedEvent = v.InferOutput<typeof CryptoSelfTestCompletedEventSchema>

export const DnsEventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        hostname: v.pipe(v.string(), v.description('The hostname that was looked up.')),
        ipAddresses: v.pipe(
          v.array(v.string()),
          v.description(
            'The (possibly truncated) list of the IP addresses returned for DNS lookup (max 10 IPv4 or IPv6 addresses).',
          ),
        ),
        packageName: v.pipe(
          v.string(),
          v.description('The package name of the UID that performed the DNS lookup.'),
        ),
        totalIpAddressesReturned: v.pipe(
          v.string(),
          v.description(
            'The number of IP addresses returned from the DNS lookup event. May be higher than the amount of ip_addresses if there were too many addresses to log.',
          ),
        ),
      }),
    ),
    v.description('A DNS lookup event was initiated through the standard network stack.'),
  ),
  v.metadata({ ref: 'DnsEvent' }),
)

export type DnsEvent = v.InferOutput<typeof DnsEventSchema>

export const FilePulledEventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        filePath: v.pipe(v.string(), v.description('The path of the file being pulled.')),
      }),
    ),
    v.description('A file was downloaded from the device.'),
  ),
  v.metadata({ ref: 'FilePulledEvent' }),
)

export type FilePulledEvent = v.InferOutput<typeof FilePulledEventSchema>

export const FilePushedEventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        filePath: v.pipe(v.string(), v.description('The path of the file being pushed.')),
      }),
    ),
    v.description('A file was uploaded onto the device.'),
  ),
  v.metadata({ ref: 'FilePushedEvent' }),
)

export type FilePushedEvent = v.InferOutput<typeof FilePushedEventSchema>

export const KeyDestructionEventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        applicationUid: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('UID of the application which owns the key.'),
        ),
        keyAlias: v.pipe(v.string(), v.description('Alias of the key.')),
        success: v.pipe(v.boolean(), v.description('Whether the operation was successful.')),
      }),
    ),
    v.description(
      'A cryptographic key including user installed, admin installed and system maintained private key is removed from the device either by the user or management. This is available device-wide on fully managed devices and within the work profile on organization-owned devices with a work profile.',
    ),
  ),
  v.metadata({ ref: 'KeyDestructionEvent' }),
)

export type KeyDestructionEvent = v.InferOutput<typeof KeyDestructionEventSchema>

export const KeyGeneratedEventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        applicationUid: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('UID of the application which generated the key.'),
        ),
        keyAlias: v.pipe(v.string(), v.description('Alias of the key.')),
        success: v.pipe(v.boolean(), v.description('Whether the operation was successful.')),
      }),
    ),
    v.description(
      'A cryptographic key including user installed, admin installed and system maintained private key is installed on the device either by the user or management.This is available device-wide on fully managed devices and within the work profile on organization-owned devices with a work profile.',
    ),
  ),
  v.metadata({ ref: 'KeyGeneratedEvent' }),
)

export type KeyGeneratedEvent = v.InferOutput<typeof KeyGeneratedEventSchema>

export const KeyImportEventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        applicationUid: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('UID of the application which imported the key'),
        ),
        keyAlias: v.pipe(v.string(), v.description('Alias of the key.')),
        success: v.pipe(v.boolean(), v.description('Whether the operation was successful.')),
      }),
    ),
    v.description(
      'A cryptographic key including user installed, admin installed and system maintained private key is imported on the device either by the user or management. This is available device-wide on fully managed devices and within the work profile on organization-owned devices with a work profile.',
    ),
  ),
  v.metadata({ ref: 'KeyImportEvent' }),
)

export type KeyImportEvent = v.InferOutput<typeof KeyImportEventSchema>

export const KeyIntegrityViolationEventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        applicationUid: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('UID of the application which owns the key'),
        ),
        keyAlias: v.pipe(v.string(), v.description('Alias of the key.')),
      }),
    ),
    v.description(
      'A cryptographic key including user installed, admin installed and system maintained private key is determined to be corrupted due to storage corruption, hardware failure or some OS issue. This is available device-wide on fully managed devices and within the work profile on organization-owned devices with a work profile.',
    ),
  ),
  v.metadata({ ref: 'KeyIntegrityViolationEvent' }),
)

export type KeyIntegrityViolationEvent = v.InferOutput<typeof KeyIntegrityViolationEventSchema>

export const KeyguardDismissAuthAttemptEventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        strongAuthMethodUsed: v.pipe(
          v.boolean(),
          v.description(
            'Whether a strong form of authentication (password, PIN, or pattern) was used to unlock device.',
          ),
        ),
        success: v.pipe(v.boolean(), v.description('Whether the unlock attempt was successful.')),
      }),
    ),
    v.description('An attempt was made to unlock the device.'),
  ),
  v.metadata({ ref: 'KeyguardDismissAuthAttemptEvent' }),
)

export type KeyguardDismissAuthAttemptEvent = v.InferOutput<
  typeof KeyguardDismissAuthAttemptEventSchema
>

export const KeyguardDismissedEventSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('The keyguard was dismissed. Intentionally empty.'),
  ),
  v.metadata({ ref: 'KeyguardDismissedEvent' }),
)

export type KeyguardDismissedEvent = v.InferOutput<typeof KeyguardDismissedEventSchema>

export const KeyguardSecuredEventSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('The device was locked either by user or timeout. Intentionally empty.'),
  ),
  v.metadata({ ref: 'KeyguardSecuredEvent' }),
)

export type KeyguardSecuredEvent = v.InferOutput<typeof KeyguardSecuredEventSchema>

export const LogBufferSizeCriticalEventSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'The usageLog buffer on the device has reached 90% of its capacity, therefore older events may be dropped. Intentionally empty.',
    ),
  ),
  v.metadata({ ref: 'LogBufferSizeCriticalEvent' }),
)

export type LogBufferSizeCriticalEvent = v.InferOutput<typeof LogBufferSizeCriticalEventSchema>

export const LoggingStartedEventSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('usageLog policy has been enabled. Intentionally empty.'),
  ),
  v.metadata({ ref: 'LoggingStartedEvent' }),
)

export type LoggingStartedEvent = v.InferOutput<typeof LoggingStartedEventSchema>

export const LoggingStoppedEventSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('usageLog policy has been disabled. Intentionally empty.'),
  ),
  v.metadata({ ref: 'LoggingStoppedEvent' }),
)

export type LoggingStoppedEvent = v.InferOutput<typeof LoggingStoppedEventSchema>

export const MediaMountEventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        mountPoint: v.pipe(v.string(), v.description('Mount point.')),
        volumeLabel: v.pipe(
          v.string(),
          v.description(
            'Volume label. Redacted to empty string on organization-owned managed profile devices.',
          ),
        ),
      }),
    ),
    v.description('Removable media was mounted.'),
  ),
  v.metadata({ ref: 'MediaMountEvent' }),
)

export type MediaMountEvent = v.InferOutput<typeof MediaMountEventSchema>

export const MediaUnmountEventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        mountPoint: v.pipe(v.string(), v.description('Mount point.')),
        volumeLabel: v.pipe(
          v.string(),
          v.description(
            'Volume label. Redacted to empty string on organization-owned managed profile devices.',
          ),
        ),
      }),
    ),
    v.description('Removable media was unmounted.'),
  ),
  v.metadata({ ref: 'MediaUnmountEvent' }),
)

export type MediaUnmountEvent = v.InferOutput<typeof MediaUnmountEventSchema>

export const OsShutdownEventSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('Device was shutdown. Intentionally empty.')),
  v.metadata({ ref: 'OsShutdownEvent' }),
)

export type OsShutdownEvent = v.InferOutput<typeof OsShutdownEventSchema>

export const OsStartupEventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        verifiedBootState: v.pipe(
          v.picklist(['VERIFIED_BOOT_STATE_UNSPECIFIED', 'GREEN', 'YELLOW', 'ORANGE']),
          v.description('Verified Boot state.'),
        ),
        verityMode: v.pipe(
          v.picklist(['DM_VERITY_MODE_UNSPECIFIED', 'ENFORCING', 'IO_ERROR', 'DISABLED']),
          v.description('dm-verity mode.'),
        ),
      }),
    ),
    v.description('Device was started.'),
  ),
  v.metadata({ ref: 'OsStartupEvent' }),
)

export type OsStartupEvent = v.InferOutput<typeof OsStartupEventSchema>

export const RemoteLockEventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        adminPackageName: v.pipe(
          v.string(),
          v.description('Package name of the admin app requesting the change.'),
        ),
        adminUserId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('User ID of the admin app from the which the change was requested.'),
        ),
        targetUserId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('User ID in which the change was requested in.'),
        ),
      }),
    ),
    v.description('The device or profile has been remotely locked via the LOCK command.'),
  ),
  v.metadata({ ref: 'RemoteLockEvent' }),
)

export type RemoteLockEvent = v.InferOutput<typeof RemoteLockEventSchema>

export const WipeFailureEventSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'The work profile or company-owned device failed to wipe when requested. This could be user initiated or admin initiated e.g. delete was received. Intentionally empty.',
    ),
  ),
  v.metadata({ ref: 'WipeFailureEvent' }),
)

export type WipeFailureEvent = v.InferOutput<typeof WipeFailureEventSchema>

export const UsageLogEventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        adbShellCommandEvent: v.pipe(
          AdbShellCommandEventSchema,
          v.description(
            'A shell command was issued over ADB via “adb shell command”. Part of SECURITY_LOGS.',
          ),
        ),
        adbShellInteractiveEvent: v.pipe(
          AdbShellInteractiveEventSchema,
          v.description(
            'An ADB interactive shell was opened via “adb shell”. Part of SECURITY_LOGS.',
          ),
        ),
        appProcessStartEvent: v.pipe(
          AppProcessStartEventSchema,
          v.description('An app process was started. Part of SECURITY_LOGS.'),
        ),
        certAuthorityInstalledEvent: v.pipe(
          CertAuthorityInstalledEventSchema,
          v.description(
            "A new root certificate was installed into the system's trusted credential storage. Part of SECURITY_LOGS.",
          ),
        ),
        certAuthorityRemovedEvent: v.pipe(
          CertAuthorityRemovedEventSchema,
          v.description(
            "A root certificate was removed from the system's trusted credential storage. Part of SECURITY_LOGS.",
          ),
        ),
        certValidationFailureEvent: v.pipe(
          CertValidationFailureEventSchema,
          v.description(
            'An X.509v3 certificate failed to validate, currently this validation is performed on the Wi-FI access point and failure may be due to a mismatch upon server certificate validation. However it may in the future include other validation events of an X.509v3 certificate. Part of SECURITY_LOGS.',
          ),
        ),
        connectEvent: v.pipe(
          ConnectEventSchema,
          v.description(
            'A TCP connect event was initiated through the standard network stack. Part of NETWORK_ACTIVITY_LOGS.',
          ),
        ),
        cryptoSelfTestCompletedEvent: v.pipe(
          CryptoSelfTestCompletedEventSchema,
          v.description(
            'Validates whether Android’s built-in cryptographic library (BoringSSL) is valid. Should always succeed on device boot, if it fails, the device should be considered untrusted. Part of SECURITY_LOGS.',
          ),
        ),
        dnsEvent: v.pipe(
          DnsEventSchema,
          v.description(
            'A DNS lookup event was initiated through the standard network stack. Part of NETWORK_ACTIVITY_LOGS.',
          ),
        ),
        eventId: v.pipe(v.string(), v.description('Unique id of the event.')),
        eventTime: v.pipe(v.string(), v.description('Device timestamp when the event was logged.')),
        eventType: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'The particular usage log event type that was reported on the device. Use this to determine which event field to access.',
          ),
        ),
        filePulledEvent: v.pipe(
          FilePulledEventSchema,
          v.description('A file was downloaded from the device. Part of SECURITY_LOGS.'),
        ),
        filePushedEvent: v.pipe(
          FilePushedEventSchema,
          v.description('A file was uploaded onto the device. Part of SECURITY_LOGS.'),
        ),
        keyDestructionEvent: v.pipe(
          KeyDestructionEventSchema,
          v.description(
            'A cryptographic key including user installed, admin installed and system maintained private key is removed from the device either by the user or management. Part of SECURITY_LOGS.',
          ),
        ),
        keyGeneratedEvent: v.pipe(
          KeyGeneratedEventSchema,
          v.description(
            'A cryptographic key including user installed, admin installed and system maintained private key is installed on the device either by the user or management. Part of SECURITY_LOGS.',
          ),
        ),
        keyImportEvent: v.pipe(
          KeyImportEventSchema,
          v.description(
            'A cryptographic key including user installed, admin installed and system maintained private key is imported on the device either by the user or management. Part of SECURITY_LOGS.',
          ),
        ),
        keyIntegrityViolationEvent: v.pipe(
          KeyIntegrityViolationEventSchema,
          v.description(
            'A cryptographic key including user installed, admin installed and system maintained private key is determined to be corrupted due to storage corruption, hardware failure or some OS issue. Part of SECURITY_LOGS.',
          ),
        ),
        keyguardDismissAuthAttemptEvent: v.pipe(
          KeyguardDismissAuthAttemptEventSchema,
          v.description('An attempt was made to unlock the device. Part of SECURITY_LOGS.'),
        ),
        keyguardDismissedEvent: v.pipe(
          KeyguardDismissedEventSchema,
          v.description('The keyguard was dismissed. Part of SECURITY_LOGS.'),
        ),
        keyguardSecuredEvent: v.pipe(
          KeyguardSecuredEventSchema,
          v.description('The device was locked either by user or timeout. Part of SECURITY_LOGS.'),
        ),
        logBufferSizeCriticalEvent: v.pipe(
          LogBufferSizeCriticalEventSchema,
          v.description(
            'The audit log buffer has reached 90% of its capacity, therefore older events may be dropped. Part of SECURITY_LOGS.',
          ),
        ),
        loggingStartedEvent: v.pipe(
          LoggingStartedEventSchema,
          v.description('usageLog policy has been enabled. Part of SECURITY_LOGS.'),
        ),
        loggingStoppedEvent: v.pipe(
          LoggingStoppedEventSchema,
          v.description('usageLog policy has been disabled. Part of SECURITY_LOGS.'),
        ),
        mediaMountEvent: v.pipe(
          MediaMountEventSchema,
          v.description('Removable media was mounted. Part of SECURITY_LOGS.'),
        ),
        mediaUnmountEvent: v.pipe(
          MediaUnmountEventSchema,
          v.description('Removable media was unmounted. Part of SECURITY_LOGS.'),
        ),
        osShutdownEvent: v.pipe(
          OsShutdownEventSchema,
          v.description('Device was shutdown. Part of SECURITY_LOGS.'),
        ),
        osStartupEvent: v.pipe(
          OsStartupEventSchema,
          v.description('Device was started. Part of SECURITY_LOGS.'),
        ),
        remoteLockEvent: v.pipe(
          RemoteLockEventSchema,
          v.description(
            'The device or profile has been remotely locked via the LOCK command. Part of SECURITY_LOGS.',
          ),
        ),
        wipeFailureEvent: v.pipe(
          WipeFailureEventSchema,
          v.description(
            'The work profile or company-owned device failed to wipe when requested. This could be user initiated or admin initiated e.g. delete was received. Part of SECURITY_LOGS.',
          ),
        ),
      }),
    ),
    v.description('An event logged on the device.'),
  ),
  v.metadata({ ref: 'UsageLogEvent' }),
)

export type UsageLogEvent = v.InferOutput<typeof UsageLogEventSchema>

export const BatchUsageLogEventsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        device: v.pipe(
          v.string(),
          v.description(
            'The name of the device in the form ‘enterprises/{enterpriseId}/devices/{deviceId}’',
          ),
        ),
        retrievalTime: v.pipe(
          v.string(),
          v.description(
            'The device timestamp when the batch of events were collected from the device.',
          ),
        ),
        usageLogEvents: v.pipe(
          v.array(UsageLogEventSchema),
          v.description(
            'The list of UsageLogEvent that were reported by the device, sorted chronologically by the event time.',
          ),
        ),
        user: v.pipe(
          v.string(),
          v.description(
            'The resource name of the user that owns this device in the form ‘enterprises/{enterpriseId}/users/{userId}’.',
          ),
        ),
      }),
    ),
    v.description('Batched event logs of events from the device.'),
  ),
  v.metadata({ ref: 'BatchUsageLogEvents' }),
)

export type BatchUsageLogEvents = v.InferOutput<typeof BatchUsageLogEventsSchema>

export const BlockActionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        blockAfterDays: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Number of days the policy is non-compliant before the device or work profile is blocked. To block access immediately, set to 0. blockAfterDays must be less than wipeAfterDays.',
          ),
        ),
        blockScope: v.pipe(
          v.picklist(['BLOCK_SCOPE_UNSPECIFIED', 'BLOCK_SCOPE_WORK_PROFILE', 'BLOCK_SCOPE_DEVICE']),
          v.description(
            'Specifies the scope of this BlockAction. Only applicable to devices that are company-owned.',
          ),
        ),
      }),
    ),
    v.description(
      'An action to block access to apps and data on a fully managed device or in a work profile. This action also triggers a device or work profile to displays a user-facing notification with information (where possible) on how to correct the compliance issue. Note: wipeAction must also be specified.',
    ),
  ),
  v.metadata({ ref: 'BlockAction' }),
)

export type BlockAction = v.InferOutput<typeof BlockActionSchema>

export const ChoosePrivateKeyRuleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        packageNames: v.pipe(
          v.array(v.string()),
          v.description(
            'The package names to which this rule applies. The hash of the signing certificate for each app is verified against the hash provided by Play. If no package names are specified, then the alias is provided to all apps that call KeyChain.choosePrivateKeyAlias (https://developer.android.com/reference/android/security/KeyChain#choosePrivateKeyAlias%28android.app.Activity,%20android.security.KeyChainAliasCallback,%20java.lang.String[],%20java.security.Principal[],%20java.lang.String,%20int,%20java.lang.String%29) or any overloads (but not without calling KeyChain.choosePrivateKeyAlias, even on Android 11 and above). Any app with the same Android UID as a package specified here will have access when they call KeyChain.choosePrivateKeyAlias.',
          ),
        ),
        privateKeyAlias: v.pipe(
          v.string(),
          v.description('The alias of the private key to be used.'),
        ),
        urlPattern: v.pipe(
          v.string(),
          v.description(
            'The URL pattern to match against the URL of the request. If not set or empty, it matches all URLs. This uses the regular expression syntax of java.util.regex.Pattern.',
          ),
        ),
      }),
    ),
    v.description(
      "Controls apps' access to private keys. The rule determines which private key, if any, Android Device Policy grants to the specified app. Access is granted either when the app calls KeyChain.choosePrivateKeyAlias (https://developer.android.com/reference/android/security/KeyChain#choosePrivateKeyAlias%28android.app.Activity,%20android.security.KeyChainAliasCallback,%20java.lang.String[],%20java.security.Principal[],%20java.lang.String,%20int,%20java.lang.String%29) (or any overloads) to request a private key alias for a given URL, or for rules that are not URL-specific (that is, if urlPattern is not set, or set to the empty string or .*) on Android 11 and above, directly so that the app can call KeyChain.getPrivateKey (https://developer.android.com/reference/android/security/KeyChain#getPrivateKey%28android.content.Context,%20java.lang.String%29), without first having to call KeyChain.choosePrivateKeyAlias.When an app calls KeyChain.choosePrivateKeyAlias if more than one choosePrivateKeyRules matches, the last matching rule defines which key alias to return.",
    ),
  ),
  v.metadata({ ref: 'ChoosePrivateKeyRule' }),
)

export type ChoosePrivateKeyRule = v.InferOutput<typeof ChoosePrivateKeyRuleSchema>

export const ClearAppsDataParamsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        packageNames: v.pipe(
          v.array(v.string()),
          v.description(
            'The package names of the apps whose data will be cleared when the command is executed.',
          ),
        ),
      }),
    ),
    v.description(
      'Parameters associated with the CLEAR_APP_DATA command to clear the data of specified apps from the device.',
    ),
  ),
  v.metadata({ ref: 'ClearAppsDataParams' }),
)

export type ClearAppsDataParams = v.InferOutput<typeof ClearAppsDataParamsSchema>

export const PerAppResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        clearingResult: v.pipe(
          v.picklist([
            'CLEARING_RESULT_UNSPECIFIED',
            'SUCCESS',
            'APP_NOT_FOUND',
            'APP_PROTECTED',
            'API_LEVEL',
          ]),
          v.description('The result of an attempt to clear the data of a single app.'),
        ),
      }),
    ),
    v.description('The result of an attempt to clear the data of a single app.'),
  ),
  v.metadata({ ref: 'PerAppResult' }),
)

export type PerAppResult = v.InferOutput<typeof PerAppResultSchema>

export const ClearAppsDataStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        results: v.pipe(
          v.record(v.string(), PerAppResultSchema),
          v.description(
            'The per-app results, a mapping from package names to the respective clearing result.',
          ),
        ),
      }),
    ),
    v.description(
      'Status of the CLEAR_APP_DATA command to clear the data of specified apps from the device.',
    ),
  ),
  v.metadata({ ref: 'ClearAppsDataStatus' }),
)

export type ClearAppsDataStatus = v.InferOutput<typeof ClearAppsDataStatusSchema>

export const CommandSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        clearAppsDataParams: v.pipe(
          ClearAppsDataParamsSchema,
          v.description(
            'Parameters for the CLEAR_APP_DATA command to clear the data of specified apps from the device. See ClearAppsDataParams. If this is set, then it is suggested that type should not be set. In this case, the server automatically sets it to CLEAR_APP_DATA. It is also acceptable to explicitly set type to CLEAR_APP_DATA.',
          ),
        ),
        clearAppsDataStatus: v.pipe(
          ClearAppsDataStatusSchema,
          v.description(
            'Output only. Status of the CLEAR_APP_DATA command to clear the data of specified apps from the device. See ClearAppsDataStatus.',
          ),
          v.metadata({ readOnly: true }),
        ),
        createTime: v.pipe(
          v.string(),
          v.description(
            'The timestamp at which the command was created. The timestamp is automatically generated by the server.',
          ),
        ),
        duration: v.pipe(
          v.string(),
          v.description(
            'The duration for which the command is valid. The command will expire if not executed by the device during this time. The default duration if unspecified is ten minutes. There is no maximum duration.',
          ),
        ),
        errorCode: v.pipe(
          v.picklist([
            'COMMAND_ERROR_CODE_UNSPECIFIED',
            'UNKNOWN',
            'API_LEVEL',
            'MANAGEMENT_MODE',
            'INVALID_VALUE',
            'UNSUPPORTED',
          ]),
          v.description(
            'If the command failed, an error code explaining the failure. This is not set when the command is cancelled by the caller.',
          ),
        ),
        newPassword: v.pipe(
          v.string(),
          v.description(
            'For commands of type RESET_PASSWORD, optionally specifies the new password.',
          ),
        ),
        resetPasswordFlags: v.pipe(
          v.array(
            v.picklist([
              'RESET_PASSWORD_FLAG_UNSPECIFIED',
              'REQUIRE_ENTRY',
              'DO_NOT_ASK_CREDENTIALS_ON_BOOT',
              'LOCK_NOW',
            ]),
          ),
          v.description('For commands of type RESET_PASSWORD, optionally specifies flags.'),
        ),
        type: v.pipe(
          v.picklist([
            'COMMAND_TYPE_UNSPECIFIED',
            'LOCK',
            'RESET_PASSWORD',
            'REBOOT',
            'RELINQUISH_OWNERSHIP',
            'CLEAR_APP_DATA',
          ]),
          v.description('The type of the command.'),
        ),
        userName: v.pipe(
          v.string(),
          v.description(
            'The resource name of the user that owns the device in the form enterprises/{enterpriseId}/users/{userId}. This is automatically generated by the server based on the device the command is sent to.',
          ),
        ),
      }),
    ),
    v.description('A command.'),
  ),
  v.metadata({ ref: 'Command' }),
)

export type Command = v.InferOutput<typeof CommandSchema>

export const CommonCriteriaModeInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        commonCriteriaModeStatus: v.pipe(
          v.picklist([
            'COMMON_CRITERIA_MODE_STATUS_UNKNOWN',
            'COMMON_CRITERIA_MODE_DISABLED',
            'COMMON_CRITERIA_MODE_ENABLED',
          ]),
          v.description('Whether Common Criteria Mode is enabled.'),
        ),
      }),
    ),
    v.description(
      "Information about Common Criteria Mode—security standards defined in the Common Criteria for Information Technology Security Evaluation (https://www.commoncriteriaportal.org/) (CC).This information is only available if statusReportingSettings.commonCriteriaModeEnabled is true in the device's policy.",
    ),
  ),
  v.metadata({ ref: 'CommonCriteriaModeInfo' }),
)

export type CommonCriteriaModeInfo = v.InferOutput<typeof CommonCriteriaModeInfoSchema>

export const NonComplianceDetailConditionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nonComplianceReason: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'The reason the device is not in compliance with the setting. If not set, then this condition matches any reason.',
          ),
        ),
        packageName: v.pipe(
          v.string(),
          v.description(
            "The package name of the app that's out of compliance. If not set, then this condition matches any package name.",
          ),
        ),
        settingName: v.pipe(
          v.string(),
          v.description(
            'The name of the policy setting. This is the JSON field name of a top-level Policy field. If not set, then this condition matches any setting name.',
          ),
        ),
      }),
    ),
    v.description(
      'A compliance rule condition which is satisfied if there exists any matching NonComplianceDetail for the device. A NonComplianceDetail matches a NonComplianceDetailCondition if all the fields which are set within the NonComplianceDetailCondition match the corresponding NonComplianceDetail fields.',
    ),
  ),
  v.metadata({ ref: 'NonComplianceDetailCondition' }),
)

export type NonComplianceDetailCondition = v.InferOutput<typeof NonComplianceDetailConditionSchema>

export const ComplianceRuleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        apiLevelCondition: v.pipe(
          ApiLevelConditionSchema,
          v.description(
            "A condition which is satisfied if the Android Framework API level on the device doesn't meet a minimum requirement.",
          ),
        ),
        disableApps: v.pipe(
          v.boolean(),
          v.description(
            'If set to true, the rule includes a mitigating action to disable apps so that the device is effectively disabled, but app data is preserved. If the device is running an app in locked task mode, the app will be closed and a UI showing the reason for non-compliance will be displayed.',
          ),
        ),
        nonComplianceDetailCondition: v.pipe(
          NonComplianceDetailConditionSchema,
          v.description(
            'A condition which is satisfied if there exists any matching NonComplianceDetail for the device.',
          ),
        ),
        packageNamesToDisable: v.pipe(
          v.array(v.string()),
          v.description(
            'If set, the rule includes a mitigating action to disable apps specified in the list, but app data is preserved.',
          ),
        ),
      }),
    ),
    v.description(
      'A rule declaring which mitigating actions to take when a device is not compliant with its policy. For every rule, there is always an implicit mitigating action to set policy_compliant to false for the Device resource, and display a message on the device indicating that the device is not compliant with its policy. Other mitigating actions may optionally be taken as well, depending on the field values in the rule.',
    ),
  ),
  v.metadata({ ref: 'ComplianceRule' }),
)

export type ComplianceRule = v.InferOutput<typeof ComplianceRuleSchema>

export const ContactInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        contactEmail: v.pipe(
          v.string(),
          v.description(
            'Email address for a point of contact, which will be used to send important announcements related to managed Google Play.',
          ),
        ),
        dataProtectionOfficerEmail: v.pipe(
          v.string(),
          v.description(
            'The email of the data protection officer. The email is validated but not verified.',
          ),
        ),
        dataProtectionOfficerName: v.pipe(
          v.string(),
          v.description('The name of the data protection officer.'),
        ),
        dataProtectionOfficerPhone: v.pipe(
          v.string(),
          v.description(
            'The phone number of the data protection officer The phone number is validated but not verified.',
          ),
        ),
        euRepresentativeEmail: v.pipe(
          v.string(),
          v.description(
            'The email of the EU representative. The email is validated but not verified.',
          ),
        ),
        euRepresentativeName: v.pipe(
          v.string(),
          v.description('The name of the EU representative.'),
        ),
        euRepresentativePhone: v.pipe(
          v.string(),
          v.description(
            'The phone number of the EU representative. The phone number is validated but not verified.',
          ),
        ),
      }),
    ),
    v.description('Contact details for managed Google Play enterprises.'),
  ),
  v.metadata({ ref: 'ContactInfo' }),
)

export type ContactInfo = v.InferOutput<typeof ContactInfoSchema>

export const ContentProviderEndpointSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        packageName: v.pipe(v.string(), v.description('This feature is not generally available.')),
        signingCertsSha256: v.pipe(
          v.array(v.string()),
          v.description('Required. This feature is not generally available.'),
        ),
        uri: v.pipe(v.string(), v.description('This feature is not generally available.')),
      }),
    ),
    v.description('This feature is not generally available.'),
  ),
  v.metadata({ ref: 'ContentProviderEndpoint' }),
)

export type ContentProviderEndpoint = v.InferOutput<typeof ContentProviderEndpointSchema>

export const CrossProfilePoliciesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        crossProfileCopyPaste: v.pipe(
          v.picklist([
            'CROSS_PROFILE_COPY_PASTE_UNSPECIFIED',
            'COPY_FROM_WORK_TO_PERSONAL_DISALLOWED',
            'CROSS_PROFILE_COPY_PASTE_ALLOWED',
          ]),
          v.description(
            'Whether text copied from one profile (personal or work) can be pasted in the other profile.',
          ),
        ),
        crossProfileDataSharing: v.pipe(
          v.picklist([
            'CROSS_PROFILE_DATA_SHARING_UNSPECIFIED',
            'CROSS_PROFILE_DATA_SHARING_DISALLOWED',
            'DATA_SHARING_FROM_WORK_TO_PERSONAL_DISALLOWED',
            'CROSS_PROFILE_DATA_SHARING_ALLOWED',
          ]),
          v.description(
            'Whether data from one profile (personal or work) can be shared with apps in the other profile. Specifically controls simple data sharing via intents. Management of other cross-profile communication channels, such as contact search, copy/paste, or connected work & personal apps, are configured separately.',
          ),
        ),
        showWorkContactsInPersonalProfile: v.pipe(
          v.picklist([
            'SHOW_WORK_CONTACTS_IN_PERSONAL_PROFILE_UNSPECIFIED',
            'SHOW_WORK_CONTACTS_IN_PERSONAL_PROFILE_DISALLOWED',
            'SHOW_WORK_CONTACTS_IN_PERSONAL_PROFILE_ALLOWED',
          ]),
          v.description(
            'Whether contacts stored in the work profile can be shown in personal profile contact searches and incoming calls.',
          ),
        ),
        workProfileWidgetsDefault: v.pipe(
          v.picklist([
            'WORK_PROFILE_WIDGETS_DEFAULT_UNSPECIFIED',
            'WORK_PROFILE_WIDGETS_DEFAULT_ALLOWED',
            'WORK_PROFILE_WIDGETS_DEFAULT_DISALLOWED',
          ]),
          v.description(
            'Specifies the default behaviour for work profile widgets. If the policy does not specify work_profile_widgets for a specific application, it will behave according to the value specified here.',
          ),
        ),
      }),
    ),
    v.description('Cross-profile policies applied on the device.'),
  ),
  v.metadata({ ref: 'CrossProfilePolicies' }),
)

export type CrossProfilePolicies = v.InferOutput<typeof CrossProfilePoliciesSchema>

export const DateSchema = v.pipe(
  v.pipe(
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
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: A full date, with non-zero year, month, and day values. A month and day, with a zero year (for example, an anniversary). A year on its own, with a zero month and a zero day. A year and month, with a zero day (for example, a credit card expiration date).Related types: google.type.TimeOfDay google.type.DateTime google.protobuf.Timestamp',
    ),
  ),
  v.metadata({ ref: 'Date' }),
)

export type Date = v.InferOutput<typeof DateSchema>

export const PasswordRequirementsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        maximumFailedPasswordsForWipe: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Number of incorrect device-unlock passwords that can be entered before a device is wiped. A value of 0 means there is no restriction.',
          ),
        ),
        passwordExpirationTimeout: v.pipe(
          v.string(),
          v.description('Password expiration timeout.'),
        ),
        passwordHistoryLength: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            "The length of the password history. After setting this field, the user won't be able to enter a new password that is the same as any password in the history. A value of 0 means there is no restriction.",
          ),
        ),
        passwordMinimumLength: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The minimum allowed password length. A value of 0 means there is no restriction. Only enforced when password_quality is NUMERIC, NUMERIC_COMPLEX, ALPHABETIC, ALPHANUMERIC, or COMPLEX.',
          ),
        ),
        passwordMinimumLetters: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Minimum number of letters required in the password. Only enforced when password_quality is COMPLEX.',
          ),
        ),
        passwordMinimumLowerCase: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Minimum number of lower case letters required in the password. Only enforced when password_quality is COMPLEX.',
          ),
        ),
        passwordMinimumNonLetter: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Minimum number of non-letter characters (numerical digits or symbols) required in the password. Only enforced when password_quality is COMPLEX.',
          ),
        ),
        passwordMinimumNumeric: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Minimum number of numerical digits required in the password. Only enforced when password_quality is COMPLEX.',
          ),
        ),
        passwordMinimumSymbols: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Minimum number of symbols required in the password. Only enforced when password_quality is COMPLEX.',
          ),
        ),
        passwordMinimumUpperCase: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Minimum number of upper case letters required in the password. Only enforced when password_quality is COMPLEX.',
          ),
        ),
        passwordQuality: v.pipe(
          v.picklist([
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
          ]),
          v.description('The required password quality.'),
        ),
        passwordScope: v.pipe(
          v.picklist(['SCOPE_UNSPECIFIED', 'SCOPE_DEVICE', 'SCOPE_PROFILE']),
          v.description('The scope that the password requirement applies to.'),
        ),
        requirePasswordUnlock: v.pipe(
          v.picklist([
            'REQUIRE_PASSWORD_UNLOCK_UNSPECIFIED',
            'USE_DEFAULT_DEVICE_TIMEOUT',
            'REQUIRE_EVERY_DAY',
          ]),
          v.description(
            'The length of time after a device or work profile is unlocked using a strong form of authentication (password, PIN, pattern) that it can be unlocked using any other authentication method (e.g. fingerprint, trust agents, face). After the specified time period elapses, only strong forms of authentication can be used to unlock the device or work profile.',
          ),
        ),
        unifiedLockSettings: v.pipe(
          v.picklist([
            'UNIFIED_LOCK_SETTINGS_UNSPECIFIED',
            'ALLOW_UNIFIED_WORK_AND_PERSONAL_LOCK',
            'REQUIRE_SEPARATE_WORK_LOCK',
          ]),
          v.description(
            'Controls whether a unified lock is allowed for the device and the work profile, on devices running Android 9 and above with a work profile. This can be set only if password_scope is set to SCOPE_PROFILE, the policy will be rejected otherwise. If user has not set a separate work lock and this field is set to REQUIRE_SEPARATE_WORK_LOCK, a NonComplianceDetail is reported with nonComplianceReason set to USER_ACTION.',
          ),
        ),
      }),
    ),
    v.description('Requirements for the password used to unlock a device.'),
  ),
  v.metadata({ ref: 'PasswordRequirements' }),
)

export type PasswordRequirements = v.InferOutput<typeof PasswordRequirementsSchema>

export const DeviceSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        adbEnabled: v.pipe(
          v.boolean(),
          v.description(
            'Whether ADB (https://developer.android.com/studio/command-line/adb.html) is enabled on the device.',
          ),
        ),
        developmentSettingsEnabled: v.pipe(
          v.boolean(),
          v.description('Whether developer mode is enabled on the device.'),
        ),
        encryptionStatus: v.pipe(
          v.picklist([
            'ENCRYPTION_STATUS_UNSPECIFIED',
            'UNSUPPORTED',
            'INACTIVE',
            'ACTIVATING',
            'ACTIVE',
            'ACTIVE_DEFAULT_KEY',
            'ACTIVE_PER_USER',
          ]),
          v.description('Encryption status from DevicePolicyManager.'),
        ),
        isDeviceSecure: v.pipe(
          v.boolean(),
          v.description('Whether the device is secured with PIN/password.'),
        ),
        isEncrypted: v.pipe(
          v.boolean(),
          v.description('Whether the storage encryption is enabled.'),
        ),
        unknownSourcesEnabled: v.pipe(
          v.boolean(),
          v.description('Whether installing apps from unknown sources is enabled.'),
        ),
        verifyAppsEnabled: v.pipe(
          v.boolean(),
          v.description(
            'Whether Google Play Protect verification (https://support.google.com/accounts/answer/2812853) is enforced on the device.',
          ),
        ),
      }),
    ),
    v.description('Information about security related device settings on device.'),
  ),
  v.metadata({ ref: 'DeviceSettings' }),
)

export type DeviceSettings = v.InferOutput<typeof DeviceSettingsSchema>

export const UserFacingMessageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        defaultMessage: v.pipe(
          v.string(),
          v.description(
            "The default message displayed if no localized message is specified or the user's locale doesn't match with any of the localized messages. A default message must be provided if any localized messages are provided.",
          ),
        ),
        localizedMessages: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'A map containing pairs, where locale is a well-formed BCP 47 language (https://www.w3.org/International/articles/language-tags/) code, such as en-US, es-ES, or fr.',
          ),
        ),
      }),
    ),
    v.description(
      'Provides a user-facing message with locale info. The maximum message length is 4096 characters.',
    ),
  ),
  v.metadata({ ref: 'UserFacingMessage' }),
)

export type UserFacingMessage = v.InferOutput<typeof UserFacingMessageSchema>

export const DisplaySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        density: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Display density expressed as dots-per-inch.'),
        ),
        displayId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Unique display id.'),
        ),
        height: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Display height in pixels.'),
        ),
        name: v.pipe(v.string(), v.description('Name of the display.')),
        refreshRate: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Refresh rate of the display in frames per second.'),
        ),
        state: v.pipe(
          v.picklist(['DISPLAY_STATE_UNSPECIFIED', 'OFF', 'ON', 'DOZE', 'SUSPENDED']),
          v.description('State of the display.'),
        ),
        width: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Display width in pixels.'),
        ),
      }),
    ),
    v.description('Device display information.'),
  ),
  v.metadata({ ref: 'Display' }),
)

export type Display = v.InferOutput<typeof DisplaySchema>

export const HardwareInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        batteryShutdownTemperatures: v.pipe(
          v.array(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
          ),
          v.description(
            'Battery shutdown temperature thresholds in Celsius for each battery on the device.',
          ),
        ),
        batteryThrottlingTemperatures: v.pipe(
          v.array(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
          ),
          v.description(
            'Battery throttling temperature thresholds in Celsius for each battery on the device.',
          ),
        ),
        brand: v.pipe(v.string(), v.description('Brand of the device. For example, Google.')),
        cpuShutdownTemperatures: v.pipe(
          v.array(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
          ),
          v.description(
            'CPU shutdown temperature thresholds in Celsius for each CPU on the device.',
          ),
        ),
        cpuThrottlingTemperatures: v.pipe(
          v.array(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
          ),
          v.description(
            'CPU throttling temperature thresholds in Celsius for each CPU on the device.',
          ),
        ),
        deviceBasebandVersion: v.pipe(
          v.string(),
          v.description('Baseband version. For example, MDM9625_104662.22.05.34p.'),
        ),
        enterpriseSpecificId: v.pipe(
          v.string(),
          v.description(
            'Output only. ID that uniquely identifies a personally-owned device in a particular organization. On the same physical device when enrolled with the same organization, this ID persists across setups and even factory resets. This ID is available on personally-owned devices with a work profile on devices running Android 12 and above.',
          ),
          v.metadata({ readOnly: true }),
        ),
        gpuShutdownTemperatures: v.pipe(
          v.array(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
          ),
          v.description(
            'GPU shutdown temperature thresholds in Celsius for each GPU on the device.',
          ),
        ),
        gpuThrottlingTemperatures: v.pipe(
          v.array(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
          ),
          v.description(
            'GPU throttling temperature thresholds in Celsius for each GPU on the device.',
          ),
        ),
        hardware: v.pipe(v.string(), v.description('Name of the hardware. For example, Angler.')),
        manufacturer: v.pipe(v.string(), v.description('Manufacturer. For example, Motorola.')),
        model: v.pipe(
          v.string(),
          v.description('The model of the device. For example, Asus Nexus 7.'),
        ),
        serialNumber: v.pipe(v.string(), v.description('The device serial number.')),
        skinShutdownTemperatures: v.pipe(
          v.array(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
          ),
          v.description('Device skin shutdown temperature thresholds in Celsius.'),
        ),
        skinThrottlingTemperatures: v.pipe(
          v.array(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
          ),
          v.description('Device skin throttling temperature thresholds in Celsius.'),
        ),
      }),
    ),
    v.description(
      "Information about device hardware. The fields related to temperature thresholds are only available if hardwareStatusEnabled is true in the device's policy.",
    ),
  ),
  v.metadata({ ref: 'HardwareInfo' }),
)

export type HardwareInfo = v.InferOutput<typeof HardwareInfoSchema>

export const HardwareStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        batteryTemperatures: v.pipe(
          v.array(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
          ),
          v.description('Current battery temperatures in Celsius for each battery on the device.'),
        ),
        cpuTemperatures: v.pipe(
          v.array(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
          ),
          v.description('Current CPU temperatures in Celsius for each CPU on the device.'),
        ),
        cpuUsages: v.pipe(
          v.array(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
          ),
          v.description(
            'CPU usages in percentage for each core available on the device. Usage is 0 for each unplugged core. Empty array implies that CPU usage is not supported in the system.',
          ),
        ),
        createTime: v.pipe(v.string(), v.description('The time the measurements were taken.')),
        fanSpeeds: v.pipe(
          v.array(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
          ),
          v.description(
            'Fan speeds in RPM for each fan on the device. Empty array means that there are no fans or fan speed is not supported on the system.',
          ),
        ),
        gpuTemperatures: v.pipe(
          v.array(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
          ),
          v.description('Current GPU temperatures in Celsius for each GPU on the device.'),
        ),
        skinTemperatures: v.pipe(
          v.array(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
          ),
          v.description('Current device skin temperatures in Celsius.'),
        ),
      }),
    ),
    v.description(
      'Hardware status. Temperatures may be compared to the temperature thresholds available in hardwareInfo to determine hardware health.',
    ),
  ),
  v.metadata({ ref: 'HardwareStatus' }),
)

export type HardwareStatus = v.InferOutput<typeof HardwareStatusSchema>

export const MemoryEventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        byteCount: v.pipe(
          v.string(),
          v.description(
            'The number of free bytes in the medium, or for EXTERNAL_STORAGE_DETECTED, the total capacity in bytes of the storage medium.',
          ),
        ),
        createTime: v.pipe(v.string(), v.description('The creation time of the event.')),
        eventType: v.pipe(
          v.picklist([
            'MEMORY_EVENT_TYPE_UNSPECIFIED',
            'RAM_MEASURED',
            'INTERNAL_STORAGE_MEASURED',
            'EXTERNAL_STORAGE_DETECTED',
            'EXTERNAL_STORAGE_REMOVED',
            'EXTERNAL_STORAGE_MEASURED',
          ]),
          v.description('Event type.'),
        ),
      }),
    ),
    v.description('An event related to memory and storage measurements.'),
  ),
  v.metadata({ ref: 'MemoryEvent' }),
)

export type MemoryEvent = v.InferOutput<typeof MemoryEventSchema>

export const MemoryInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        totalInternalStorage: v.pipe(
          v.string(),
          v.description('Total internal storage on device in bytes.'),
        ),
        totalRam: v.pipe(v.string(), v.description('Total RAM on device in bytes.')),
      }),
    ),
    v.description('Information about device memory and storage.'),
  ),
  v.metadata({ ref: 'MemoryInfo' }),
)

export type MemoryInfo = v.InferOutput<typeof MemoryInfoSchema>

export const TelephonyInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        carrierName: v.pipe(
          v.string(),
          v.description('The carrier name associated with this SIM card.'),
        ),
        phoneNumber: v.pipe(
          v.string(),
          v.description('The phone number associated with this SIM card.'),
        ),
      }),
    ),
    v.description(
      'Telephony information associated with a given SIM card on the device. Only supported on fully managed devices starting from Android API level 23.',
    ),
  ),
  v.metadata({ ref: 'TelephonyInfo' }),
)

export type TelephonyInfo = v.InferOutput<typeof TelephonyInfoSchema>

export const NetworkInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        imei: v.pipe(
          v.string(),
          v.description('IMEI number of the GSM device. For example, A1000031212.'),
        ),
        meid: v.pipe(
          v.string(),
          v.description('MEID number of the CDMA device. For example, A00000292788E1.'),
        ),
        networkOperatorName: v.pipe(
          v.string(),
          v.description('Alphabetic name of current registered operator. For example, Vodafone.'),
        ),
        telephonyInfos: v.pipe(
          v.array(TelephonyInfoSchema),
          v.description(
            'Provides telephony information associated with each SIM card on the device. Only supported on fully managed devices starting from Android API level 23.',
          ),
        ),
        wifiMacAddress: v.pipe(
          v.string(),
          v.description('Wi-Fi MAC address of the device. For example, 7c:11:11:11:11:11.'),
        ),
      }),
    ),
    v.description('Device network info.'),
  ),
  v.metadata({ ref: 'NetworkInfo' }),
)

export type NetworkInfo = v.InferOutput<typeof NetworkInfoSchema>

export const OncWifiContextSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        wifiGuid: v.pipe(
          v.string(),
          v.description('The GUID of non-compliant Wi-Fi configuration.'),
        ),
      }),
    ),
    v.description('Additional context for non-compliance related to Wi-Fi configuration.'),
  ),
  v.metadata({ ref: 'OncWifiContext' }),
)

export type OncWifiContext = v.InferOutput<typeof OncWifiContextSchema>

export const PasswordPoliciesContextSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        passwordPolicyScope: v.pipe(
          v.picklist(['SCOPE_UNSPECIFIED', 'SCOPE_DEVICE', 'SCOPE_PROFILE']),
          v.description('The scope of non-compliant password.'),
        ),
      }),
    ),
    v.description('Additional context for non-compliance related to password policies.'),
  ),
  v.metadata({ ref: 'PasswordPoliciesContext' }),
)

export type PasswordPoliciesContext = v.InferOutput<typeof PasswordPoliciesContextSchema>

export const SpecificNonComplianceContextSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        oncWifiContext: v.pipe(
          OncWifiContextSchema,
          v.description(
            'Additional context for non-compliance related to Wi-Fi configuration. See ONC_WIFI_INVALID_VALUE and ONC_WIFI_API_LEVEL',
          ),
        ),
        passwordPoliciesContext: v.pipe(
          PasswordPoliciesContextSchema,
          v.description(
            'Additional context for non-compliance related to password policies. See PASSWORD_POLICIES_PASSWORD_EXPIRED and PASSWORD_POLICIES_PASSWORD_NOT_SUFFICIENT.',
          ),
        ),
      }),
    ),
    v.description('Additional context for SpecificNonComplianceReason.'),
  ),
  v.metadata({ ref: 'SpecificNonComplianceContext' }),
)

export type SpecificNonComplianceContext = v.InferOutput<typeof SpecificNonComplianceContextSchema>

export const NonComplianceDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        currentValue: v.pipe(
          v.any(),
          v.description(
            'If the policy setting could not be applied, the current value of the setting on the device.',
          ),
        ),
        fieldPath: v.pipe(
          v.string(),
          v.description(
            'For settings with nested fields, if a particular nested field is out of compliance, this specifies the full path to the offending field. The path is formatted in the same way the policy JSON field would be referenced in JavaScript, that is: 1) For object-typed fields, the field name is followed by a dot then by a subfield name. 2) For array-typed fields, the field name is followed by the array index enclosed in brackets. For example, to indicate a problem with the url field in the externalData field in the 3rd application, the path would be applications[2].externalData.url',
          ),
        ),
        installationFailureReason: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            "If package_name is set and the non-compliance reason is APP_NOT_INSTALLED or APP_NOT_UPDATED, the detailed reason the app can't be installed or updated.",
          ),
        ),
        nonComplianceReason: v.pipe(
          v.picklist([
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
          ]),
          v.description('The reason the device is not in compliance with the setting.'),
        ),
        packageName: v.pipe(
          v.string(),
          v.description(
            'The package name indicating which app is out of compliance, if applicable.',
          ),
        ),
        settingName: v.pipe(
          v.string(),
          v.description(
            'The name of the policy setting. This is the JSON field name of a top-level Policy field.',
          ),
        ),
        specificNonComplianceContext: v.pipe(
          SpecificNonComplianceContextSchema,
          v.description('Additional context for specific_non_compliance_reason.'),
        ),
        specificNonComplianceReason: v.pipe(
          v.picklist([
            'SPECIFIC_NON_COMPLIANCE_REASON_UNSPECIFIED',
            'PASSWORD_POLICIES_USER_CREDENTIALS_CONFIRMATION_REQUIRED',
            'PASSWORD_POLICIES_PASSWORD_EXPIRED',
            'PASSWORD_POLICIES_PASSWORD_NOT_SUFFICIENT',
            'ONC_WIFI_INVALID_VALUE',
            'ONC_WIFI_API_LEVEL',
          ]),
          v.description(
            'The policy-specific reason the device is not in compliance with the setting.',
          ),
        ),
      }),
    ),
    v.description('Provides detail about non-compliance with a policy setting.'),
  ),
  v.metadata({ ref: 'NonComplianceDetail' }),
)

export type NonComplianceDetail = v.InferOutput<typeof NonComplianceDetailSchema>

export const PowerManagementEventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        batteryLevel: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('For BATTERY_LEVEL_COLLECTED events, the battery level as a percentage.'),
        ),
        createTime: v.pipe(v.string(), v.description('The creation time of the event.')),
        eventType: v.pipe(
          v.picklist([
            'POWER_MANAGEMENT_EVENT_TYPE_UNSPECIFIED',
            'BATTERY_LEVEL_COLLECTED',
            'POWER_CONNECTED',
            'POWER_DISCONNECTED',
            'BATTERY_LOW',
            'BATTERY_OKAY',
            'BOOT_COMPLETED',
            'SHUTDOWN',
          ]),
          v.description('Event type.'),
        ),
      }),
    ),
    v.description('A power management event.'),
  ),
  v.metadata({ ref: 'PowerManagementEvent' }),
)

export type PowerManagementEvent = v.InferOutput<typeof PowerManagementEventSchema>

export const PostureDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        advice: v.pipe(
          v.array(UserFacingMessageSchema),
          v.description(
            'Corresponding admin-facing advice to mitigate this security risk and improve the security posture of the device.',
          ),
        ),
        securityRisk: v.pipe(
          v.picklist([
            'SECURITY_RISK_UNSPECIFIED',
            'UNKNOWN_OS',
            'COMPROMISED_OS',
            'HARDWARE_BACKED_EVALUATION_FAILED',
          ]),
          v.description(
            'A specific security risk that negatively affects the security posture of the device.',
          ),
        ),
      }),
    ),
    v.description('Additional details regarding the security posture of the device.'),
  ),
  v.metadata({ ref: 'PostureDetail' }),
)

export type PostureDetail = v.InferOutput<typeof PostureDetailSchema>

export const SecurityPostureSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        devicePosture: v.pipe(
          v.picklist(['POSTURE_UNSPECIFIED', 'SECURE', 'AT_RISK', 'POTENTIALLY_COMPROMISED']),
          v.description("Device's security posture value."),
        ),
        postureDetails: v.pipe(
          v.array(PostureDetailSchema),
          v.description('Additional details regarding the security posture of the device.'),
        ),
      }),
    ),
    v.description(
      'The security posture of the device, as determined by the current device state and the policies applied.',
    ),
  ),
  v.metadata({ ref: 'SecurityPosture' }),
)

export type SecurityPosture = v.InferOutput<typeof SecurityPostureSchema>

export const SystemUpdateInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        updateReceivedTime: v.pipe(
          v.string(),
          v.description(
            'The time when the update was first available. A zero value indicates that this field is not set. This field is set only if an update is available (that is, updateStatus is neither UPDATE_STATUS_UNKNOWN nor UP_TO_DATE).',
          ),
        ),
        updateStatus: v.pipe(
          v.picklist([
            'UPDATE_STATUS_UNKNOWN',
            'UP_TO_DATE',
            'UNKNOWN_UPDATE_AVAILABLE',
            'SECURITY_UPDATE_AVAILABLE',
            'OS_UPDATE_AVAILABLE',
          ]),
          v.description('The status of an update: whether an update exists and what type it is.'),
        ),
      }),
    ),
    v.description('Information about a potential pending system update.'),
  ),
  v.metadata({ ref: 'SystemUpdateInfo' }),
)

export type SystemUpdateInfo = v.InferOutput<typeof SystemUpdateInfoSchema>

export const SoftwareInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        androidBuildNumber: v.pipe(
          v.string(),
          v.description(
            'Android build ID string meant for displaying to the user. For example, shamu-userdebug 6.0.1 MOB30I 2756745 dev-keys.',
          ),
        ),
        androidBuildTime: v.pipe(v.string(), v.description('Build time.')),
        androidDevicePolicyVersionCode: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The Android Device Policy app version code.'),
        ),
        androidDevicePolicyVersionName: v.pipe(
          v.string(),
          v.description('The Android Device Policy app version as displayed to the user.'),
        ),
        androidVersion: v.pipe(
          v.string(),
          v.description('The user-visible Android version string. For example, 6.0.1.'),
        ),
        bootloaderVersion: v.pipe(
          v.string(),
          v.description('The system bootloader version number, e.g. 0.6.7.'),
        ),
        deviceBuildSignature: v.pipe(
          v.string(),
          v.description(
            "SHA-256 hash of android.content.pm.Signature (https://developer.android.com/reference/android/content/pm/Signature.html) associated with the system package, which can be used to verify that the system build hasn't been modified.",
          ),
        ),
        deviceKernelVersion: v.pipe(
          v.string(),
          v.description('Kernel version, for example, 2.6.32.9-g103d848.'),
        ),
        primaryLanguageCode: v.pipe(
          v.string(),
          v.description('An IETF BCP 47 language code for the primary locale on the device.'),
        ),
        securityPatchLevel: v.pipe(
          v.string(),
          v.description('Security patch level, e.g. 2016-05-01.'),
        ),
        systemUpdateInfo: v.pipe(
          SystemUpdateInfoSchema,
          v.description('Information about a potential pending system update.'),
        ),
      }),
    ),
    v.description('Information about device software.'),
  ),
  v.metadata({ ref: 'SoftwareInfo' }),
)

export type SoftwareInfo = v.InferOutput<typeof SoftwareInfoSchema>

export const UserSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        accountIdentifier: v.pipe(
          v.string(),
          v.description(
            "A unique identifier you create for this user, such as user342 or asset#44418. This field must be set when the user is created and can't be updated. This field must not contain personally identifiable information (PII). This identifier must be 1024 characters or less; otherwise, the update policy request will fail.",
          ),
        ),
      }),
    ),
    v.description('A user belonging to an enterprise.'),
  ),
  v.metadata({ ref: 'User' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const DeviceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        apiLevel: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The API level of the Android platform version running on the device.'),
        ),
        applicationReports: v.pipe(
          v.array(ApplicationReportSchema),
          v.description(
            "Reports for apps installed on the device. This information is only available when application_reports_enabled is true in the device's policy.",
          ),
        ),
        appliedPasswordPolicies: v.pipe(
          v.array(PasswordRequirementsSchema),
          v.description(
            'The password requirements currently applied to the device. The applied requirements may be slightly different from those specified in passwordPolicies in some cases. fieldPath is set based on passwordPolicies.',
          ),
        ),
        appliedPolicyName: v.pipe(
          v.string(),
          v.description('The name of the policy currently applied to the device.'),
        ),
        appliedPolicyVersion: v.pipe(
          v.string(),
          v.description('The version of the policy currently applied to the device.'),
        ),
        appliedState: v.pipe(
          v.picklist(['DEVICE_STATE_UNSPECIFIED', 'ACTIVE', 'DISABLED', 'DELETED', 'PROVISIONING']),
          v.description('The state currently applied to the device.'),
        ),
        commonCriteriaModeInfo: v.pipe(
          CommonCriteriaModeInfoSchema,
          v.description(
            "Information about Common Criteria Mode—security standards defined in the Common Criteria for Information Technology Security Evaluation (https://www.commoncriteriaportal.org/) (CC).This information is only available if statusReportingSettings.commonCriteriaModeEnabled is true in the device's policy.",
          ),
        ),
        deviceSettings: v.pipe(
          DeviceSettingsSchema,
          v.description(
            "Device settings information. This information is only available if deviceSettingsEnabled is true in the device's policy.",
          ),
        ),
        disabledReason: v.pipe(
          UserFacingMessageSchema,
          v.description(
            'If the device state is DISABLED, an optional message that is displayed on the device indicating the reason the device is disabled. This field can be modified by a patch request.',
          ),
        ),
        displays: v.pipe(
          v.array(DisplaySchema),
          v.description(
            "Detailed information about displays on the device. This information is only available if displayInfoEnabled is true in the device's policy.",
          ),
        ),
        enrollmentTime: v.pipe(v.string(), v.description('The time of device enrollment.')),
        enrollmentTokenData: v.pipe(
          v.string(),
          v.description(
            'If the device was enrolled with an enrollment token with additional data provided, this field contains that data.',
          ),
        ),
        enrollmentTokenName: v.pipe(
          v.string(),
          v.description(
            'If the device was enrolled with an enrollment token, this field contains the name of the token.',
          ),
        ),
        hardwareInfo: v.pipe(
          HardwareInfoSchema,
          v.description('Detailed information about the device hardware.'),
        ),
        hardwareStatusSamples: v.pipe(
          v.array(HardwareStatusSchema),
          v.description(
            "Hardware status samples in chronological order. This information is only available if hardwareStatusEnabled is true in the device's policy.",
          ),
        ),
        lastPolicyComplianceReportTime: v.pipe(v.string(), v.description('Deprecated.')),
        lastPolicySyncTime: v.pipe(
          v.string(),
          v.description('The last time the device fetched its policy.'),
        ),
        lastStatusReportTime: v.pipe(
          v.string(),
          v.description('The last time the device sent a status report.'),
        ),
        managementMode: v.pipe(
          v.picklist(['MANAGEMENT_MODE_UNSPECIFIED', 'DEVICE_OWNER', 'PROFILE_OWNER']),
          v.description(
            'The type of management mode Android Device Policy takes on the device. This influences which policy settings are supported.',
          ),
        ),
        memoryEvents: v.pipe(
          v.array(MemoryEventSchema),
          v.description(
            "Events related to memory and storage measurements in chronological order. This information is only available if memoryInfoEnabled is true in the device's policy.",
          ),
        ),
        memoryInfo: v.pipe(
          MemoryInfoSchema,
          v.description(
            'Memory information: contains information about device memory and storage.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the device in the form enterprises/{enterpriseId}/devices/{deviceId}.',
          ),
        ),
        networkInfo: v.pipe(
          NetworkInfoSchema,
          v.description(
            "Device network information. This information is only available if networkInfoEnabled is true in the device's policy.",
          ),
        ),
        nonComplianceDetails: v.pipe(
          v.array(NonComplianceDetailSchema),
          v.description('Details about policy settings that the device is not compliant with.'),
        ),
        ownership: v.pipe(
          v.picklist(['OWNERSHIP_UNSPECIFIED', 'COMPANY_OWNED', 'PERSONALLY_OWNED']),
          v.description('Ownership of the managed device.'),
        ),
        policyCompliant: v.pipe(
          v.boolean(),
          v.description('Whether the device is compliant with its policy.'),
        ),
        policyName: v.pipe(
          v.string(),
          v.description(
            "The name of the policy applied to the device, in the form enterprises/{enterpriseId}/policies/{policyId}. If not specified, the policy_name for the device's user is applied. This field can be modified by a patch request. You can specify only the policyId when calling enterprises.devices.patch, as long as the policyId doesn’t contain any slashes. The rest of the policy name is inferred.",
          ),
        ),
        powerManagementEvents: v.pipe(
          v.array(PowerManagementEventSchema),
          v.description(
            "Power management events on the device in chronological order. This information is only available if powerManagementEventsEnabled is true in the device's policy.",
          ),
        ),
        previousDeviceNames: v.pipe(
          v.array(v.string()),
          v.description(
            'If the same physical device has been enrolled multiple times, this field contains its previous device names. The serial number is used as the unique identifier to determine if the same physical device has enrolled previously. The names are in chronological order.',
          ),
        ),
        securityPosture: v.pipe(
          SecurityPostureSchema,
          v.description("Device's security posture value that reflects how secure the device is."),
        ),
        softwareInfo: v.pipe(
          SoftwareInfoSchema,
          v.description(
            "Detailed information about the device software. This information is only available if softwareInfoEnabled is true in the device's policy.",
          ),
        ),
        state: v.pipe(
          v.picklist(['DEVICE_STATE_UNSPECIFIED', 'ACTIVE', 'DISABLED', 'DELETED', 'PROVISIONING']),
          v.description(
            'The state to be applied to the device. This field can be modified by a patch request. Note that when calling enterprises.devices.patch, ACTIVE and DISABLED are the only allowable values. To enter the device into a DELETED state, call enterprises.devices.delete.',
          ),
        ),
        systemProperties: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            "Map of selected system properties name and value related to the device. This information is only available if systemPropertiesEnabled is true in the device's policy.",
          ),
        ),
        user: v.pipe(UserSchema, v.description('The user who owns the device.')),
        userName: v.pipe(
          v.string(),
          v.description(
            'The resource name of the user that owns this device in the form enterprises/{enterpriseId}/users/{userId}.',
          ),
        ),
      }),
    ),
    v.description(
      "A device owned by an enterprise. Unless otherwise noted, all fields are read-only and can't be modified by enterprises.devices.patch.",
    ),
  ),
  v.metadata({ ref: 'Device' }),
)

export type Device = v.InferOutput<typeof DeviceSchema>

export const EmptySchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); } ',
    ),
  ),
  v.metadata({ ref: 'Empty' }),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const EnrollmentTokenSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        additionalData: v.pipe(
          v.string(),
          v.description(
            'Optional, arbitrary data associated with the enrollment token. This could contain, for example, the ID of an org unit the device is assigned to after enrollment. After a device enrolls with the token, this data will be exposed in the enrollment_token_data field of the Device resource. The data must be 1024 characters or less; otherwise, the creation request will fail.',
          ),
        ),
        allowPersonalUsage: v.pipe(
          v.picklist([
            'ALLOW_PERSONAL_USAGE_UNSPECIFIED',
            'PERSONAL_USAGE_ALLOWED',
            'PERSONAL_USAGE_DISALLOWED',
          ]),
          v.description(
            'Controls whether personal usage is allowed on a device provisioned with this enrollment token.For company-owned devices: Enabling personal usage allows the user to set up a work profile on the device. Disabling personal usage requires the user provision the device as a fully managed device.For personally-owned devices: Enabling personal usage allows the user to set up a work profile on the device. Disabling personal usage will prevent the device from provisioning. Personal usage cannot be disabled on personally-owned device.',
          ),
        ),
        duration: v.pipe(
          v.string(),
          v.description(
            'The length of time the enrollment token is valid, ranging from 1 minute to Durations.MAX_VALUE (https://developers.google.com/protocol-buffers/docs/reference/java/com/google/protobuf/util/Durations.html#MAX_VALUE), approximately 10,000 years. If not specified, the default duration is 1 hour. Please note that if requested duration causes the resulting expiration_timestamp to exceed Timestamps.MAX_VALUE (https://developers.google.com/protocol-buffers/docs/reference/java/com/google/protobuf/util/Timestamps.html#MAX_VALUE), then expiration_timestamp is coerced to Timestamps.MAX_VALUE.',
          ),
        ),
        expirationTimestamp: v.pipe(
          v.string(),
          v.description(
            'The expiration time of the token. This is a read-only field generated by the server.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the enrollment token, which is generated by the server during creation, in the form enterprises/{enterpriseId}/enrollmentTokens/{enrollmentTokenId}.',
          ),
        ),
        oneTimeOnly: v.pipe(
          v.boolean(),
          v.description(
            'Whether the enrollment token is for one time use only. If the flag is set to true, only one device can use it for registration.',
          ),
        ),
        policyName: v.pipe(
          v.string(),
          v.description(
            'The name of the policy initially applied to the enrolled device, in the form enterprises/{enterpriseId}/policies/{policyId}. If not specified, the policy_name for the device’s user is applied. If user_name is also not specified, enterprises/{enterpriseId}/policies/default is applied by default. When updating this field, you can specify only the policyId as long as the policyId doesn’t contain any slashes. The rest of the policy name will be inferred.',
          ),
        ),
        qrCode: v.pipe(
          v.string(),
          v.description(
            'A JSON string whose UTF-8 representation can be used to generate a QR code to enroll a device with this enrollment token. To enroll a device using NFC, the NFC record must contain a serialized java.util.Properties representation of the properties in the JSON.',
          ),
        ),
        user: v.pipe(
          UserSchema,
          v.description(
            "The user associated with this enrollment token. If it's specified when the enrollment token is created and the user does not exist, the user will be created. This field must not contain personally identifiable information. Only the account_identifier field needs to be set.",
          ),
        ),
        value: v.pipe(
          v.string(),
          v.description(
            "The token value that's passed to the device and authorizes the device to enroll. This is a read-only field generated by the server.",
          ),
        ),
      }),
    ),
    v.description('An enrollment token.'),
  ),
  v.metadata({ ref: 'EnrollmentToken' }),
)

export type EnrollmentToken = v.InferOutput<typeof EnrollmentTokenSchema>

export const ExternalDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        sha256Hash: v.pipe(
          v.string(),
          v.description(
            "The base-64 encoded SHA-256 hash of the content hosted at url. If the content doesn't match this hash, Android Device Policy won't use the data.",
          ),
        ),
        url: v.pipe(
          v.string(),
          v.description(
            "The absolute URL to the data, which must use either the http or https scheme. Android Device Policy doesn't provide any credentials in the GET request, so the URL must be publicly accessible. Including a long, random component in the URL may be used to prevent attackers from discovering the URL.",
          ),
        ),
      }),
    ),
    v.description(
      'Data hosted at an external location. The data is to be downloaded by Android Device Policy and verified against the hash.',
    ),
  ),
  v.metadata({ ref: 'ExternalData' }),
)

export type ExternalData = v.InferOutput<typeof ExternalDataSchema>

export const SigninDetailSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        allowPersonalUsage: v.pipe(
          v.picklist([
            'ALLOW_PERSONAL_USAGE_UNSPECIFIED',
            'PERSONAL_USAGE_ALLOWED',
            'PERSONAL_USAGE_DISALLOWED',
          ]),
          v.description(
            'Controls whether personal usage is allowed on a device provisioned with this enrollment token.For company-owned devices: Enabling personal usage allows the user to set up a work profile on the device. Disabling personal usage requires the user provision the device as a fully managed device.For personally-owned devices: Enabling personal usage allows the user to set up a work profile on the device. Disabling personal usage will prevent the device from provisioning. Personal usage cannot be disabled on personally-owned device.',
          ),
        ),
        qrCode: v.pipe(
          v.string(),
          v.description(
            'A JSON string whose UTF-8 representation can be used to generate a QR code to enroll a device with this enrollment token. To enroll a device using NFC, the NFC record must contain a serialized java.util.Properties representation of the properties in the JSON. This is a read-only field generated by the server.',
          ),
        ),
        signinEnrollmentToken: v.pipe(
          v.string(),
          v.description(
            'An enterprise wide enrollment token used to trigger custom sign-in flow. This is a read-only field generated by the server.',
          ),
        ),
        signinUrl: v.pipe(
          v.string(),
          v.description(
            'Sign-in URL for authentication when device is provisioned with a sign-in enrollment token. The sign-in endpoint should finish authentication flow with a URL in the form of https://enterprise.google.com/android/enroll?et= for a successful login, or https://enterprise.google.com/android/enroll/invalid for a failed login.',
          ),
        ),
      }),
    ),
    v.description('A resource containing sign in details for an enterprise.'),
  ),
  v.metadata({ ref: 'SigninDetail' }),
)

export type SigninDetail = v.InferOutput<typeof SigninDetailSchema>

export const TermsAndConditionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        content: v.pipe(
          UserFacingMessageSchema,
          v.description(
            'A well-formatted HTML string. It will be parsed on the client with android.text.Html#fromHtml.',
          ),
        ),
        header: v.pipe(
          UserFacingMessageSchema,
          v.description('A short header which appears above the HTML content.'),
        ),
      }),
    ),
    v.description('A terms and conditions page to be accepted during provisioning.'),
  ),
  v.metadata({ ref: 'TermsAndConditions' }),
)

export type TermsAndConditions = v.InferOutput<typeof TermsAndConditionsSchema>

export const EnterpriseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        appAutoApprovalEnabled: v.pipe(v.boolean(), v.description('Deprecated and unused.')),
        contactInfo: v.pipe(
          ContactInfoSchema,
          v.description('The enterprise contact info of an EMM-managed enterprise.'),
        ),
        enabledNotificationTypes: v.pipe(
          v.array(
            v.picklist([
              'NOTIFICATION_TYPE_UNSPECIFIED',
              'ENROLLMENT',
              'COMPLIANCE_REPORT',
              'STATUS_REPORT',
              'COMMAND',
              'USAGE_LOGS',
            ]),
          ),
          v.description('The types of Google Pub/Sub notifications enabled for the enterprise.'),
        ),
        enterpriseDisplayName: v.pipe(
          v.string(),
          v.description(
            'The name of the enterprise displayed to users. This field has a maximum length of 100 characters.',
          ),
        ),
        logo: v.pipe(
          ExternalDataSchema,
          v.description(
            'An image displayed as a logo during device provisioning. Supported types are: image/bmp, image/gif, image/x-ico, image/jpeg, image/png, image/webp, image/vnd.wap.wbmp, image/x-adobe-dng.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the enterprise which is generated by the server during creation, in the form enterprises/{enterpriseId}.',
          ),
        ),
        primaryColor: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'A color in RGB format that indicates the predominant color to display in the device management app UI. The color components are stored as follows: (red << 16) | (green << 8) | blue, where the value of each component is between 0 and 255, inclusive.',
          ),
        ),
        pubsubTopic: v.pipe(
          v.string(),
          v.description(
            'The topic which Pub/Sub notifications are published to, in the form projects/{project}/topics/{topic}. This field is only required if Pub/Sub notifications are enabled.',
          ),
        ),
        signinDetails: v.pipe(
          v.array(SigninDetailSchema),
          v.description('Sign-in details of the enterprise.'),
        ),
        termsAndConditions: v.pipe(
          v.array(TermsAndConditionsSchema),
          v.description(
            'Terms and conditions that must be accepted when provisioning a device for this enterprise. A page of terms is generated for each value in this list.',
          ),
        ),
      }),
    ),
    v.description('The configuration applied to an enterprise.'),
  ),
  v.metadata({ ref: 'Enterprise' }),
)

export type Enterprise = v.InferOutput<typeof EnterpriseSchema>

export const FreezePeriodSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        endDate: v.pipe(
          DateSchema,
          v.description(
            'The end date (inclusive) of the freeze period. Must be no later than 90 days from the start date. If the end date is earlier than the start date, the freeze period is considered wrapping year-end. Note: year must not be set. For example, {"month": 1,"date": 30}.',
          ),
        ),
        startDate: v.pipe(
          DateSchema,
          v.description(
            'The start date (inclusive) of the freeze period. Note: year must not be set. For example, {"month": 1,"date": 30}.',
          ),
        ),
      }),
    ),
    v.description(
      'A system freeze period. When a device’s clock is within the freeze period, all incoming system updates (including security patches) are blocked and won’t be installed. When a device is outside the freeze period, normal update behavior applies. Leap years are ignored in freeze period calculations, in particular: * If Feb. 29th is set as the start or end date of a freeze period, the freeze period will start or end on Feb. 28th instead. * When a device’s system clock reads Feb. 29th, it’s treated as Feb. 28th. * When calculating the number of days in a freeze period or the time between two freeze periods, Feb. 29th is ignored and not counted as a day.Note: For Freeze Periods to take effect, SystemUpdateType cannot be specified as SYSTEM_UPDATE_TYPE_UNSPECIFIED, because freeze periods require a defined policy to be specified.',
    ),
  ),
  v.metadata({ ref: 'FreezePeriod' }),
)

export type FreezePeriod = v.InferOutput<typeof FreezePeriodSchema>

export const IssueCommandResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('Response on issuing a command. This is currently empty as a placeholder.'),
  ),
  v.metadata({ ref: 'IssueCommandResponse' }),
)

export type IssueCommandResponse = v.InferOutput<typeof IssueCommandResponseSchema>

export const KioskCustomizationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deviceSettings: v.pipe(
          v.picklist([
            'DEVICE_SETTINGS_UNSPECIFIED',
            'SETTINGS_ACCESS_ALLOWED',
            'SETTINGS_ACCESS_BLOCKED',
          ]),
          v.description('Specifies whether the Settings app is allowed in kiosk mode.'),
        ),
        powerButtonActions: v.pipe(
          v.picklist([
            'POWER_BUTTON_ACTIONS_UNSPECIFIED',
            'POWER_BUTTON_AVAILABLE',
            'POWER_BUTTON_BLOCKED',
          ]),
          v.description(
            'Sets the behavior of a device in kiosk mode when a user presses and holds (long-presses) the Power button.',
          ),
        ),
        statusBar: v.pipe(
          v.picklist([
            'STATUS_BAR_UNSPECIFIED',
            'NOTIFICATIONS_AND_SYSTEM_INFO_ENABLED',
            'NOTIFICATIONS_AND_SYSTEM_INFO_DISABLED',
            'SYSTEM_INFO_ONLY',
          ]),
          v.description(
            'Specifies whether system info and notifications are disabled in kiosk mode.',
          ),
        ),
        systemErrorWarnings: v.pipe(
          v.picklist([
            'SYSTEM_ERROR_WARNINGS_UNSPECIFIED',
            'ERROR_AND_WARNINGS_ENABLED',
            'ERROR_AND_WARNINGS_MUTED',
          ]),
          v.description(
            'Specifies whether system error dialogs for crashed or unresponsive apps are blocked in kiosk mode. When blocked, the system will force-stop the app as if the user chooses the "close app" option on the UI.',
          ),
        ),
        systemNavigation: v.pipe(
          v.picklist([
            'SYSTEM_NAVIGATION_UNSPECIFIED',
            'NAVIGATION_ENABLED',
            'NAVIGATION_DISABLED',
            'HOME_BUTTON_ONLY',
          ]),
          v.description(
            'Specifies which navigation features are enabled (e.g. Home, Overview buttons) in kiosk mode.',
          ),
        ),
      }),
    ),
    v.description(
      'Settings controlling the behavior of a device in kiosk mode. To enable kiosk mode, set kioskCustomLauncherEnabled to true or specify an app in the policy with installType KIOSK.',
    ),
  ),
  v.metadata({ ref: 'KioskCustomization' }),
)

export type KioskCustomization = v.InferOutput<typeof KioskCustomizationSchema>

export const LaunchAppActionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        packageName: v.pipe(v.string(), v.description('Package name of app to be launched')),
      }),
    ),
    v.description('An action to launch an app.'),
  ),
  v.metadata({ ref: 'LaunchAppAction' }),
)

export type LaunchAppAction = v.InferOutput<typeof LaunchAppActionSchema>

export const ListDevicesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        devices: v.pipe(v.array(DeviceSchema), v.description('The list of devices.')),
        nextPageToken: v.pipe(
          v.string(),
          v.description('If there are more results, a token to retrieve next page of results.'),
        ),
      }),
    ),
    v.description('Response to a request to list devices for a given enterprise.'),
  ),
  v.metadata({ ref: 'ListDevicesResponse' }),
)

export type ListDevicesResponse = v.InferOutput<typeof ListDevicesResponseSchema>

export const ListEnrollmentTokensResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        enrollmentTokens: v.pipe(
          v.array(EnrollmentTokenSchema),
          v.description('The list of enrollment tokens.'),
        ),
        nextPageToken: v.pipe(
          v.string(),
          v.description('If there are more results, a token to retrieve next page of results.'),
        ),
      }),
    ),
    v.description('Response to a request to list enrollment tokens for a given enterprise.'),
  ),
  v.metadata({ ref: 'ListEnrollmentTokensResponse' }),
)

export type ListEnrollmentTokensResponse = v.InferOutput<typeof ListEnrollmentTokensResponseSchema>

export const ListEnterprisesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        enterprises: v.pipe(v.array(EnterpriseSchema), v.description('The list of enterprises.')),
        nextPageToken: v.pipe(
          v.string(),
          v.description('If there are more results, a token to retrieve next page of results.'),
        ),
      }),
    ),
    v.description('Response to a request to list enterprises.'),
  ),
  v.metadata({ ref: 'ListEnterprisesResponse' }),
)

export type ListEnterprisesResponse = v.InferOutput<typeof ListEnterprisesResponseSchema>

export const StatusSchema = v.pipe(
  v.pipe(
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
      'The Status type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by gRPC (https://github.com/grpc). Each Status message contains three pieces of data: error code, error message, and error details.You can find out more about this error model and how to work with it in the API Design Guide (https://cloud.google.com/apis/design/errors).',
    ),
  ),
  v.metadata({ ref: 'Status' }),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const OperationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        done: v.pipe(
          v.boolean(),
          v.description(
            'If the value is false, it means the operation is still in progress. If true, the operation is completed, and either error or response is available.',
          ),
        ),
        error: v.pipe(
          StatusSchema,
          v.description('The error result of the operation in case of failure or cancellation.'),
        ),
        metadata: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
          v.description(
            'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the name should be a resource name ending with operations/{unique_id}.',
          ),
        ),
        response: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
          v.description(
            'The normal response of the operation in case of success. If the original method returns no data on success, such as Delete, the response is google.protobuf.Empty. If the original method is standard Get/Create/Update, the response should be the resource. For other methods, the response should have the type XxxResponse, where Xxx is the original method name. For example, if the original method name is TakeSnapshot(), the inferred response type is TakeSnapshotResponse.',
          ),
        ),
      }),
    ),
    v.description(
      'This resource represents a long-running operation that is the result of a network API call.',
    ),
  ),
  v.metadata({ ref: 'Operation' }),
)

export type Operation = v.InferOutput<typeof OperationSchema>

export const ListOperationsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nextPageToken: v.pipe(v.string(), v.description('The standard List next-page token.')),
        operations: v.pipe(
          v.array(OperationSchema),
          v.description('A list of operations that matches the specified filter in the request.'),
        ),
      }),
    ),
    v.description('The response message for Operations.ListOperations.'),
  ),
  v.metadata({ ref: 'ListOperationsResponse' }),
)

export type ListOperationsResponse = v.InferOutput<typeof ListOperationsResponseSchema>

export const OncCertificateProviderSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        certificateReferences: v.pipe(
          v.array(v.string()),
          v.description('This feature is not generally available.'),
        ),
        contentProviderEndpoint: v.pipe(
          ContentProviderEndpointSchema,
          v.description('This feature is not generally available.'),
        ),
      }),
    ),
    v.description('This feature is not generally available.'),
  ),
  v.metadata({ ref: 'OncCertificateProvider' }),
)

export type OncCertificateProvider = v.InferOutput<typeof OncCertificateProviderSchema>

export const PackageNameListSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        packageNames: v.pipe(v.array(v.string()), v.description('A list of package names.')),
      }),
    ),
    v.description('A list of package names.'),
  ),
  v.metadata({ ref: 'PackageNameList' }),
)

export type PackageNameList = v.InferOutput<typeof PackageNameListSchema>

export const PersistentPreferredActivitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        actions: v.pipe(
          v.array(v.string()),
          v.description(
            "The intent actions to match in the filter. If any actions are included in the filter, then an intent's action must be one of those values for it to match. If no actions are included, the intent action is ignored.",
          ),
        ),
        categories: v.pipe(
          v.array(v.string()),
          v.description(
            'The intent categories to match in the filter. An intent includes the categories that it requires, all of which must be included in the filter in order to match. In other words, adding a category to the filter has no impact on matching unless that category is specified in the intent.',
          ),
        ),
        receiverActivity: v.pipe(
          v.string(),
          v.description(
            'The activity that should be the default intent handler. This should be an Android component name, e.g. com.android.enterprise.app/.MainActivity. Alternatively, the value may be the package name of an app, which causes Android Device Policy to choose an appropriate activity from the app to handle the intent.',
          ),
        ),
      }),
    ),
    v.description(
      'A default activity for handling intents that match a particular intent filter. Note: To set up a kiosk, use InstallType to KIOSK rather than use persistent preferred activities.',
    ),
  ),
  v.metadata({ ref: 'PersistentPreferredActivity' }),
)

export type PersistentPreferredActivity = v.InferOutput<typeof PersistentPreferredActivitySchema>

export const PersonalApplicationPolicySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        installType: v.pipe(
          v.picklist(['INSTALL_TYPE_UNSPECIFIED', 'BLOCKED', 'AVAILABLE']),
          v.description('The type of installation to perform.'),
        ),
        packageName: v.pipe(v.string(), v.description('The package name of the application.')),
      }),
    ),
    v.description(
      'Policies for apps in the personal profile of a company-owned device with a work profile.',
    ),
  ),
  v.metadata({ ref: 'PersonalApplicationPolicy' }),
)

export type PersonalApplicationPolicy = v.InferOutput<typeof PersonalApplicationPolicySchema>

export const PersonalUsagePoliciesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        accountTypesWithManagementDisabled: v.pipe(
          v.array(v.string()),
          v.description("Account types that can't be managed by the user."),
        ),
        cameraDisabled: v.pipe(
          v.boolean(),
          v.description('If true, the camera is disabled on the personal profile.'),
        ),
        maxDaysWithWorkOff: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Controls how long the work profile can stay off. The duration must be at least 3 days.',
          ),
        ),
        personalApplications: v.pipe(
          v.array(PersonalApplicationPolicySchema),
          v.description('Policy applied to applications in the personal profile.'),
        ),
        personalPlayStoreMode: v.pipe(
          v.picklist(['PLAY_STORE_MODE_UNSPECIFIED', 'BLACKLIST', 'BLOCKLIST', 'ALLOWLIST']),
          v.description(
            'Used together with personalApplications to control how apps in the personal profile are allowed or blocked.',
          ),
        ),
        screenCaptureDisabled: v.pipe(
          v.boolean(),
          v.description('If true, screen capture is disabled for all users.'),
        ),
      }),
    ),
    v.description(
      'Policies controlling personal usage on a company-owned device with a work profile.',
    ),
  ),
  v.metadata({ ref: 'PersonalUsagePolicies' }),
)

export type PersonalUsagePolicies = v.InferOutput<typeof PersonalUsagePoliciesSchema>

export const WipeActionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        preserveFrp: v.pipe(
          v.boolean(),
          v.description(
            'Whether the factory-reset protection data is preserved on the device. This setting doesn’t apply to work profiles.',
          ),
        ),
        wipeAfterDays: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Number of days the policy is non-compliant before the device or work profile is wiped. wipeAfterDays must be greater than blockAfterDays.',
          ),
        ),
      }),
    ),
    v.description(
      'An action to reset a company owned device or delete a work profile. Note: blockAction must also be specified.',
    ),
  ),
  v.metadata({ ref: 'WipeAction' }),
)

export type WipeAction = v.InferOutput<typeof WipeActionSchema>

export const PolicyEnforcementRuleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        blockAction: v.pipe(
          BlockActionSchema,
          v.description(
            'An action to block access to apps and data on a company owned device or in a work profile. This action also triggers a user-facing notification with information (where possible) on how to correct the compliance issue. Note: wipeAction must also be specified.',
          ),
        ),
        settingName: v.pipe(
          v.string(),
          v.description(
            'The top-level policy to enforce. For example, applications or passwordPolicies.',
          ),
        ),
        wipeAction: v.pipe(
          WipeActionSchema,
          v.description(
            'An action to reset a company owned device or delete a work profile. Note: blockAction must also be specified.',
          ),
        ),
      }),
    ),
    v.description(
      'A rule that defines the actions to take if a device or work profile is not compliant with the policy specified in settingName.',
    ),
  ),
  v.metadata({ ref: 'PolicyEnforcementRule' }),
)

export type PolicyEnforcementRule = v.InferOutput<typeof PolicyEnforcementRuleSchema>

export const ProxyInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        excludedHosts: v.pipe(
          v.array(v.string()),
          v.description(
            'For a direct proxy, the hosts for which the proxy is bypassed. The host names may contain wildcards such as *.example.com.',
          ),
        ),
        host: v.pipe(v.string(), v.description('The host of the direct proxy.')),
        pacUri: v.pipe(
          v.string(),
          v.description('The URI of the PAC script used to configure the proxy.'),
        ),
        port: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The port of the direct proxy.'),
        ),
      }),
    ),
    v.description(
      'Configuration info for an HTTP proxy. For a direct proxy, set the host, port, and excluded_hosts fields. For a PAC script proxy, set the pac_uri field.',
    ),
  ),
  v.metadata({ ref: 'ProxyInfo' }),
)

export type ProxyInfo = v.InferOutput<typeof ProxyInfoSchema>

export const SetupActionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(UserFacingMessageSchema, v.description('Description of this action.')),
        launchApp: v.pipe(
          LaunchAppActionSchema,
          v.description(
            'An action to launch an app. The app will be launched with an intent containing an extra with key com.google.android.apps.work.clouddpc.EXTRA_LAUNCHED_AS_SETUP_ACTION set to the boolean value true to indicate that this is a setup action flow. If SetupAction references an app, the corresponding installType in the application policy must be set as REQUIRED_FOR_SETUP or said setup will fail.',
          ),
        ),
        title: v.pipe(UserFacingMessageSchema, v.description('Title of this action.')),
      }),
    ),
    v.description('An action executed during setup.'),
  ),
  v.metadata({ ref: 'SetupAction' }),
)

export type SetupAction = v.InferOutput<typeof SetupActionSchema>

export const StatusReportingSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        applicationReportingSettings: v.pipe(
          ApplicationReportingSettingsSchema,
          v.description(
            'Application reporting settings. Only applicable if application_reports_enabled is true.',
          ),
        ),
        applicationReportsEnabled: v.pipe(
          v.boolean(),
          v.description('Whether app reports are enabled.'),
        ),
        commonCriteriaModeEnabled: v.pipe(
          v.boolean(),
          v.description('Whether Common Criteria Mode reporting is enabled.'),
        ),
        deviceSettingsEnabled: v.pipe(
          v.boolean(),
          v.description('Whether device settings reporting is enabled.'),
        ),
        displayInfoEnabled: v.pipe(
          v.boolean(),
          v.description(
            'Whether displays reporting is enabled. Report data is not available for personally owned devices with work profiles.',
          ),
        ),
        hardwareStatusEnabled: v.pipe(
          v.boolean(),
          v.description(
            'Whether hardware status reporting is enabled. Report data is not available for personally owned devices with work profiles.',
          ),
        ),
        memoryInfoEnabled: v.pipe(
          v.boolean(),
          v.description('Whether memory event reporting is enabled.'),
        ),
        networkInfoEnabled: v.pipe(
          v.boolean(),
          v.description('Whether network info reporting is enabled.'),
        ),
        powerManagementEventsEnabled: v.pipe(
          v.boolean(),
          v.description(
            'Whether power management event reporting is enabled. Report data is not available for personally owned devices with work profiles.',
          ),
        ),
        softwareInfoEnabled: v.pipe(
          v.boolean(),
          v.description('Whether software info reporting is enabled.'),
        ),
        systemPropertiesEnabled: v.pipe(
          v.boolean(),
          v.description('Whether system properties reporting is enabled.'),
        ),
      }),
    ),
    v.description('Settings controlling the behavior of status reports.'),
  ),
  v.metadata({ ref: 'StatusReportingSettings' }),
)

export type StatusReportingSettings = v.InferOutput<typeof StatusReportingSettingsSchema>

export const SystemUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        endMinutes: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            "If the type is WINDOWED, the end of the maintenance window, measured as the number of minutes after midnight in device's local time. This value must be between 0 and 1439, inclusive. If this value is less than start_minutes, then the maintenance window spans midnight. If the maintenance window specified is smaller than 30 minutes, the actual window is extended to 30 minutes beyond the start time.",
          ),
        ),
        freezePeriods: v.pipe(
          v.array(FreezePeriodSchema),
          v.description(
            'An annually repeating time period in which over-the-air (OTA) system updates are postponed to freeze the OS version running on a device. To prevent freezing the device indefinitely, each freeze period must be separated by at least 60 days.',
          ),
        ),
        startMinutes: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            "If the type is WINDOWED, the start of the maintenance window, measured as the number of minutes after midnight in the device's local time. This value must be between 0 and 1439, inclusive.",
          ),
        ),
        type: v.pipe(
          v.picklist(['SYSTEM_UPDATE_TYPE_UNSPECIFIED', 'AUTOMATIC', 'WINDOWED', 'POSTPONE']),
          v.description('The type of system update to configure.'),
        ),
      }),
    ),
    v.description('Configuration for managing system updates'),
  ),
  v.metadata({ ref: 'SystemUpdate' }),
)

export type SystemUpdate = v.InferOutput<typeof SystemUpdateSchema>

export const UsageLogSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        enabledLogTypes: v.pipe(
          v.array(v.picklist(['LOG_TYPE_UNSPECIFIED', 'SECURITY_LOGS', 'NETWORK_ACTIVITY_LOGS'])),
          v.description(
            'Specifies which log types are enabled. Note that users will receive on-device messaging when usage logging is enabled.',
          ),
        ),
        uploadOnCellularAllowed: v.pipe(
          v.array(v.picklist(['LOG_TYPE_UNSPECIFIED', 'SECURITY_LOGS', 'NETWORK_ACTIVITY_LOGS'])),
          v.description(
            'Specifies which of the enabled log types can be uploaded over mobile data. By default logs are queued for upload when the device connects to WiFi.',
          ),
        ),
      }),
    ),
    v.description(
      'Controls types of device activity logs collected from the device and reported via Pub/Sub notification (https://developers.google.com/android/management/notifications).',
    ),
  ),
  v.metadata({ ref: 'UsageLog' }),
)

export type UsageLog = v.InferOutput<typeof UsageLogSchema>

export const PolicySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        accountTypesWithManagementDisabled: v.pipe(
          v.array(v.string()),
          v.description("Account types that can't be managed by the user."),
        ),
        addUserDisabled: v.pipe(
          v.boolean(),
          v.description('Whether adding new users and profiles is disabled.'),
        ),
        adjustVolumeDisabled: v.pipe(
          v.boolean(),
          v.description('Whether adjusting the master volume is disabled. Also mutes the device.'),
        ),
        advancedSecurityOverrides: v.pipe(
          AdvancedSecurityOverridesSchema,
          v.description(
            "Security policies set to secure values by default. To maintain the security posture of a device, we don't recommend overriding any of the default values.",
          ),
        ),
        alwaysOnVpnPackage: v.pipe(
          AlwaysOnVpnPackageSchema,
          v.description(
            'Configuration for an always-on VPN connection. Use with vpn_config_disabled to prevent modification of this setting.',
          ),
        ),
        androidDevicePolicyTracks: v.pipe(
          v.array(v.picklist(['APP_TRACK_UNSPECIFIED', 'PRODUCTION', 'BETA'])),
          v.description(
            'The app tracks for Android Device Policy the device can access. The device receives the latest version among all accessible tracks. If no tracks are specified, then the device only uses the production track.',
          ),
        ),
        appAutoUpdatePolicy: v.pipe(
          v.picklist([
            'APP_AUTO_UPDATE_POLICY_UNSPECIFIED',
            'CHOICE_TO_THE_USER',
            'NEVER',
            'WIFI_ONLY',
            'ALWAYS',
          ]),
          v.description(
            'Recommended alternative: autoUpdateMode which is set per app, provides greater flexibility around update frequency.When autoUpdateMode is set to AUTO_UPDATE_POSTPONED or AUTO_UPDATE_HIGH_PRIORITY, this field has no effect.The app auto update policy, which controls when automatic app updates can be applied.',
          ),
        ),
        applications: v.pipe(
          v.array(ApplicationPolicySchema),
          v.description('Policy applied to apps.'),
        ),
        autoDateAndTimeZone: v.pipe(
          v.picklist([
            'AUTO_DATE_AND_TIME_ZONE_UNSPECIFIED',
            'AUTO_DATE_AND_TIME_ZONE_USER_CHOICE',
            'AUTO_DATE_AND_TIME_ZONE_ENFORCED',
          ]),
          v.description(
            'Whether auto date, time, and time zone are enabled on a company-owned device. If this is set, then autoTimeRequired is ignored.',
          ),
        ),
        autoTimeRequired: v.pipe(
          v.boolean(),
          v.description(
            'Whether auto time is required, which prevents the user from manually setting the date and time. If autoDateAndTimeZone is set, this field is ignored.',
          ),
        ),
        blockApplicationsEnabled: v.pipe(
          v.boolean(),
          v.description(
            'Whether applications other than the ones configured in applications are blocked from being installed. When set, applications that were installed under a previous policy but no longer appear in the policy are automatically uninstalled.',
          ),
        ),
        bluetoothConfigDisabled: v.pipe(
          v.boolean(),
          v.description('Whether configuring bluetooth is disabled.'),
        ),
        bluetoothContactSharingDisabled: v.pipe(
          v.boolean(),
          v.description('Whether bluetooth contact sharing is disabled.'),
        ),
        bluetoothDisabled: v.pipe(
          v.boolean(),
          v.description(
            'Whether bluetooth is disabled. Prefer this setting over bluetooth_config_disabled because bluetooth_config_disabled can be bypassed by the user.',
          ),
        ),
        cameraAccess: v.pipe(
          v.picklist([
            'CAMERA_ACCESS_UNSPECIFIED',
            'CAMERA_ACCESS_USER_CHOICE',
            'CAMERA_ACCESS_DISABLED',
            'CAMERA_ACCESS_ENFORCED',
          ]),
          v.description(
            'Controls the use of the camera and whether the user has access to the camera access toggle.',
          ),
        ),
        cameraDisabled: v.pipe(
          v.boolean(),
          v.description(
            'If camera_access is set to any value other than CAMERA_ACCESS_UNSPECIFIED, this has no effect. Otherwise this field controls whether cameras are disabled: If true, all cameras are disabled, otherwise they are available. For fully managed devices this field applies for all apps on the device. For work profiles, this field applies only to apps in the work profile, and the camera access of apps outside the work profile is unaffected.',
          ),
        ),
        cellBroadcastsConfigDisabled: v.pipe(
          v.boolean(),
          v.description('Whether configuring cell broadcast is disabled.'),
        ),
        choosePrivateKeyRules: v.pipe(
          v.array(ChoosePrivateKeyRuleSchema),
          v.description(
            "Rules for determining apps' access to private keys. See ChoosePrivateKeyRule for details.",
          ),
        ),
        complianceRules: v.pipe(
          v.array(ComplianceRuleSchema),
          v.description(
            'Rules declaring which mitigating actions to take when a device is not compliant with its policy. When the conditions for multiple rules are satisfied, all of the mitigating actions for the rules are taken. There is a maximum limit of 100 rules. Use policy enforcement rules instead.',
          ),
        ),
        createWindowsDisabled: v.pipe(
          v.boolean(),
          v.description('Whether creating windows besides app windows is disabled.'),
        ),
        credentialsConfigDisabled: v.pipe(
          v.boolean(),
          v.description('Whether configuring user credentials is disabled.'),
        ),
        crossProfilePolicies: v.pipe(
          CrossProfilePoliciesSchema,
          v.description('Cross-profile policies applied on the device.'),
        ),
        dataRoamingDisabled: v.pipe(
          v.boolean(),
          v.description('Whether roaming data services are disabled.'),
        ),
        debuggingFeaturesAllowed: v.pipe(
          v.boolean(),
          v.description('Whether the user is allowed to enable debugging features.'),
        ),
        defaultPermissionPolicy: v.pipe(
          v.picklist(['PERMISSION_POLICY_UNSPECIFIED', 'PROMPT', 'GRANT', 'DENY']),
          v.description('The default permission policy for runtime permission requests.'),
        ),
        deviceOwnerLockScreenInfo: v.pipe(
          UserFacingMessageSchema,
          v.description('The device owner information to be shown on the lock screen.'),
        ),
        encryptionPolicy: v.pipe(
          v.picklist([
            'ENCRYPTION_POLICY_UNSPECIFIED',
            'ENABLED_WITHOUT_PASSWORD',
            'ENABLED_WITH_PASSWORD',
          ]),
          v.description('Whether encryption is enabled'),
        ),
        ensureVerifyAppsEnabled: v.pipe(
          v.boolean(),
          v.description('Whether app verification is force-enabled.'),
        ),
        factoryResetDisabled: v.pipe(
          v.boolean(),
          v.description('Whether factory resetting from settings is disabled.'),
        ),
        frpAdminEmails: v.pipe(
          v.array(v.string()),
          v.description(
            "Email addresses of device administrators for factory reset protection. When the device is factory reset, it will require one of these admins to log in with the Google account email and password to unlock the device. If no admins are specified, the device won't provide factory reset protection.",
          ),
        ),
        funDisabled: v.pipe(
          v.boolean(),
          v.description(
            'Whether the user is allowed to have fun. Controls whether the Easter egg game in Settings is disabled.',
          ),
        ),
        installAppsDisabled: v.pipe(
          v.boolean(),
          v.description('Whether user installation of apps is disabled.'),
        ),
        installUnknownSourcesAllowed: v.pipe(
          v.boolean(),
          v.description('This field has no effect.'),
        ),
        keyguardDisabled: v.pipe(
          v.boolean(),
          v.description(
            'If true, this disables the Lock Screen (https://source.android.com/docs/core/display/multi_display/lock-screen) for primary and/or secondary displays.',
          ),
        ),
        keyguardDisabledFeatures: v.pipe(
          v.array(
            v.picklist([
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
          ),
          v.description('Disabled keyguard customizations, such as widgets.'),
        ),
        kioskCustomLauncherEnabled: v.pipe(
          v.boolean(),
          v.description(
            'Whether the kiosk custom launcher is enabled. This replaces the home screen with a launcher that locks down the device to the apps installed via the applications setting. Apps appear on a single page in alphabetical order. Use kioskCustomization to further configure the kiosk device behavior.',
          ),
        ),
        kioskCustomization: v.pipe(
          KioskCustomizationSchema,
          v.description(
            'Settings controlling the behavior of a device in kiosk mode. To enable kiosk mode, set kioskCustomLauncherEnabled to true or specify an app in the policy with installType KIOSK.',
          ),
        ),
        locationMode: v.pipe(
          v.picklist([
            'LOCATION_MODE_UNSPECIFIED',
            'HIGH_ACCURACY',
            'SENSORS_ONLY',
            'BATTERY_SAVING',
            'OFF',
            'LOCATION_USER_CHOICE',
            'LOCATION_ENFORCED',
            'LOCATION_DISABLED',
          ]),
          v.description('The degree of location detection enabled.'),
        ),
        longSupportMessage: v.pipe(
          UserFacingMessageSchema,
          v.description(
            'A message displayed to the user in the device administators settings screen.',
          ),
        ),
        maximumTimeToLock: v.pipe(
          v.string(),
          v.description(
            'Maximum time in milliseconds for user activity until the device locks. A value of 0 means there is no restriction.',
          ),
        ),
        microphoneAccess: v.pipe(
          v.picklist([
            'MICROPHONE_ACCESS_UNSPECIFIED',
            'MICROPHONE_ACCESS_USER_CHOICE',
            'MICROPHONE_ACCESS_DISABLED',
            'MICROPHONE_ACCESS_ENFORCED',
          ]),
          v.description(
            'Controls the use of the microphone and whether the user has access to the microphone access toggle. This applies only on fully managed devices.',
          ),
        ),
        minimumApiLevel: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The minimum allowed Android API level.'),
        ),
        mobileNetworksConfigDisabled: v.pipe(
          v.boolean(),
          v.description('Whether configuring mobile networks is disabled.'),
        ),
        modifyAccountsDisabled: v.pipe(
          v.boolean(),
          v.description('Whether adding or removing accounts is disabled.'),
        ),
        mountPhysicalMediaDisabled: v.pipe(
          v.boolean(),
          v.description('Whether the user mounting physical external media is disabled.'),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the policy in the form enterprises/{enterpriseId}/policies/{policyId}.',
          ),
        ),
        networkEscapeHatchEnabled: v.pipe(
          v.boolean(),
          v.description(
            "Whether the network escape hatch is enabled. If a network connection can't be made at boot time, the escape hatch prompts the user to temporarily connect to a network in order to refresh the device policy. After applying policy, the temporary network will be forgotten and the device will continue booting. This prevents being unable to connect to a network if there is no suitable network in the last policy and the device boots into an app in lock task mode, or the user is otherwise unable to reach device settings.Note: Setting wifiConfigDisabled to true will override this setting under specific circumstances. Please see wifiConfigDisabled for further details.",
          ),
        ),
        networkResetDisabled: v.pipe(
          v.boolean(),
          v.description('Whether resetting network settings is disabled.'),
        ),
        oncCertificateProviders: v.pipe(
          v.array(OncCertificateProviderSchema),
          v.description('This feature is not generally available.'),
        ),
        openNetworkConfiguration: v.pipe(
          v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
          v.description(
            'Network configuration for the device. See configure networks for more information.',
          ),
        ),
        outgoingBeamDisabled: v.pipe(
          v.boolean(),
          v.description('Whether using NFC to beam data from apps is disabled.'),
        ),
        outgoingCallsDisabled: v.pipe(
          v.boolean(),
          v.description('Whether outgoing calls are disabled.'),
        ),
        passwordPolicies: v.pipe(
          v.array(PasswordRequirementsSchema),
          v.description(
            'Password requirement policies. Different policies can be set for work profile or fully managed devices by setting the password_scope field in the policy.',
          ),
        ),
        passwordRequirements: v.pipe(
          PasswordRequirementsSchema,
          v.description(
            'Password requirements. The field password_requirements.require_password_unlock must not be set. DEPRECATED - Use passwordPolicies.Note:Complexity-based values of PasswordQuality, that is, COMPLEXITY_LOW, COMPLEXITY_MEDIUM, and COMPLEXITY_HIGH, cannot be used here. unified_lock_settings cannot be used here.',
          ),
        ),
        permissionGrants: v.pipe(
          v.array(PermissionGrantSchema),
          v.description(
            'Explicit permission or group grants or denials for all apps. These values override the default_permission_policy.',
          ),
        ),
        permittedAccessibilityServices: v.pipe(
          PackageNameListSchema,
          v.description(
            "Specifies permitted accessibility services. If the field is not set, any accessibility service can be used. If the field is set, only the accessibility services in this list and the system's built-in accessibility service can be used. In particular, if the field is set to empty, only the system's built-in accessibility servicess can be used. This can be set on fully managed devices and on work profiles. When applied to a work profile, this affects both the personal profile and the work profile.",
          ),
        ),
        permittedInputMethods: v.pipe(
          PackageNameListSchema,
          v.description(
            'If present, only the input methods provided by packages in this list are permitted. If this field is present, but the list is empty, then only system input methods are permitted.',
          ),
        ),
        persistentPreferredActivities: v.pipe(
          v.array(PersistentPreferredActivitySchema),
          v.description('Default intent handler activities.'),
        ),
        personalUsagePolicies: v.pipe(
          PersonalUsagePoliciesSchema,
          v.description('Policies managing personal usage on a company-owned device.'),
        ),
        playStoreMode: v.pipe(
          v.picklist(['PLAY_STORE_MODE_UNSPECIFIED', 'WHITELIST', 'BLACKLIST']),
          v.description(
            'This mode controls which apps are available to the user in the Play Store and the behavior on the device when apps are removed from the policy.',
          ),
        ),
        policyEnforcementRules: v.pipe(
          v.array(PolicyEnforcementRuleSchema),
          v.description(
            'Rules that define the behavior when a particular policy can not be applied on device',
          ),
        ),
        preferentialNetworkService: v.pipe(
          v.picklist([
            'PREFERENTIAL_NETWORK_SERVICE_UNSPECIFIED',
            'PREFERENTIAL_NETWORK_SERVICE_DISABLED',
            'PREFERENTIAL_NETWORK_SERVICE_ENABLED',
          ]),
          v.description(
            "Controls whether preferential network service is enabled on the work profile. For example, an organization may have an agreement with a carrier that all of the work data from its employees' devices will be sent via a network service dedicated for enterprise use. An example of a supported preferential network service is the enterprise slice on 5G networks. This has no effect on fully managed devices.",
          ),
        ),
        privateKeySelectionEnabled: v.pipe(
          v.boolean(),
          v.description(
            'Allows showing UI on a device for a user to choose a private key alias if there are no matching rules in ChoosePrivateKeyRules. For devices below Android P, setting this may leave enterprise keys vulnerable.',
          ),
        ),
        recommendedGlobalProxy: v.pipe(
          ProxyInfoSchema,
          v.description(
            'The network-independent global HTTP proxy. Typically proxies should be configured per-network in open_network_configuration. However for unusual configurations like general internal filtering a global HTTP proxy may be useful. If the proxy is not accessible, network access may break. The global proxy is only a recommendation and some apps may ignore it.',
          ),
        ),
        removeUserDisabled: v.pipe(
          v.boolean(),
          v.description('Whether removing other users is disabled.'),
        ),
        safeBootDisabled: v.pipe(
          v.boolean(),
          v.description('Whether rebooting the device into safe boot is disabled.'),
        ),
        screenCaptureDisabled: v.pipe(
          v.boolean(),
          v.description('Whether screen capture is disabled.'),
        ),
        setUserIconDisabled: v.pipe(
          v.boolean(),
          v.description('Whether changing the user icon is disabled.'),
        ),
        setWallpaperDisabled: v.pipe(
          v.boolean(),
          v.description('Whether changing the wallpaper is disabled.'),
        ),
        setupActions: v.pipe(
          v.array(SetupActionSchema),
          v.description(
            'Action to take during the setup process. At most one action may be specified.',
          ),
        ),
        shareLocationDisabled: v.pipe(
          v.boolean(),
          v.description(
            'Whether location sharing is disabled. share_location_disabled is supported for both fully managed devices and personally owned work profiles.',
          ),
        ),
        shortSupportMessage: v.pipe(
          UserFacingMessageSchema,
          v.description(
            'A message displayed to the user in the settings screen wherever functionality has been disabled by the admin. If the message is longer than 200 characters it may be truncated.',
          ),
        ),
        skipFirstUseHintsEnabled: v.pipe(
          v.boolean(),
          v.description(
            'Flag to skip hints on the first use. Enterprise admin can enable the system recommendation for apps to skip their user tutorial and other introductory hints on first start-up.',
          ),
        ),
        smsDisabled: v.pipe(
          v.boolean(),
          v.description('Whether sending and receiving SMS messages is disabled.'),
        ),
        statusBarDisabled: v.pipe(
          v.boolean(),
          v.description(
            'Whether the status bar is disabled. This disables notifications, quick settings, and other screen overlays that allow escape from full-screen mode. DEPRECATED. To disable the status bar on a kiosk device, use InstallType KIOSK or kioskCustomLauncherEnabled.',
          ),
        ),
        statusReportingSettings: v.pipe(
          StatusReportingSettingsSchema,
          v.description('Status reporting settings'),
        ),
        stayOnPluggedModes: v.pipe(
          v.array(v.picklist(['BATTERY_PLUGGED_MODE_UNSPECIFIED', 'AC', 'USB', 'WIRELESS'])),
          v.description(
            "The battery plugged in modes for which the device stays on. When using this setting, it is recommended to clear maximum_time_to_lock so that the device doesn't lock itself while it stays on.",
          ),
        ),
        systemUpdate: v.pipe(
          SystemUpdateSchema,
          v.description(
            'The system update policy, which controls how OS updates are applied. If the update type is WINDOWED, the update window will automatically apply to Play app updates as well.',
          ),
        ),
        tetheringConfigDisabled: v.pipe(
          v.boolean(),
          v.description('Whether configuring tethering and portable hotspots is disabled.'),
        ),
        uninstallAppsDisabled: v.pipe(
          v.boolean(),
          v.description(
            'Whether user uninstallation of applications is disabled. This prevents apps from being uninstalled, even those removed using applications',
          ),
        ),
        unmuteMicrophoneDisabled: v.pipe(
          v.boolean(),
          v.description(
            'If microphone_access is set to any value other than MICROPHONE_ACCESS_UNSPECIFIED, this has no effect. Otherwise this field controls whether microphones are disabled: If true, all microphones are disabled, otherwise they are available. This is available only on fully managed devices.',
          ),
        ),
        usageLog: v.pipe(
          UsageLogSchema,
          v.description('Configuration of device activity logging.'),
        ),
        usbFileTransferDisabled: v.pipe(
          v.boolean(),
          v.description(
            'Whether transferring files over USB is disabled. This is supported only on company-owned devices.',
          ),
        ),
        usbMassStorageEnabled: v.pipe(
          v.boolean(),
          v.description('Whether USB storage is enabled. Deprecated.'),
        ),
        version: v.pipe(
          v.string(),
          v.description(
            'The version of the policy. This is a read-only field. The version is incremented each time the policy is updated.',
          ),
        ),
        vpnConfigDisabled: v.pipe(
          v.boolean(),
          v.description('Whether configuring VPN is disabled.'),
        ),
        wifiConfigDisabled: v.pipe(
          v.boolean(),
          v.description(
            "Whether configuring Wi-Fi access points is disabled. Note: If a network connection can't be made at boot time and configuring Wi-Fi is disabled then network escape hatch will be shown in order to refresh the device policy (see networkEscapeHatchEnabled).",
          ),
        ),
        wifiConfigsLockdownEnabled: v.pipe(
          v.boolean(),
          v.description('DEPRECATED - Use wifi_config_disabled.'),
        ),
      }),
    ),
    v.description(
      'A policy resource represents a group of settings that govern the behavior of a managed device and the apps installed on it.',
    ),
  ),
  v.metadata({ ref: 'Policy' }),
)

export type Policy = v.InferOutput<typeof PolicySchema>

export const ListPoliciesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nextPageToken: v.pipe(
          v.string(),
          v.description('If there are more results, a token to retrieve next page of results.'),
        ),
        policies: v.pipe(v.array(PolicySchema), v.description('The list of policies.')),
      }),
    ),
    v.description('Response to a request to list policies for a given enterprise.'),
  ),
  v.metadata({ ref: 'ListPoliciesResponse' }),
)

export type ListPoliciesResponse = v.InferOutput<typeof ListPoliciesResponseSchema>

export const WebAppIconSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        imageData: v.pipe(
          v.string(),
          v.description(
            'The actual bytes of the image in a base64url encoded string (c.f. RFC4648, section 5 "Base 64 Encoding with URL and Filename Safe Alphabet"). - The image type can be png or jpg. - The image should ideally be square. - The image should ideally have a size of 512x512. ',
          ),
        ),
      }),
    ),
    v.description('An icon for a web app. Supported formats are: png, jpg and webp.'),
  ),
  v.metadata({ ref: 'WebAppIcon' }),
)

export type WebAppIcon = v.InferOutput<typeof WebAppIconSchema>

export const WebAppSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        displayMode: v.pipe(
          v.picklist(['DISPLAY_MODE_UNSPECIFIED', 'MINIMAL_UI', 'STANDALONE', 'FULL_SCREEN']),
          v.description('The display mode of the web app.'),
        ),
        icons: v.pipe(
          v.array(WebAppIconSchema),
          v.description('A list of icons for the web app. Must have at least one element.'),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the web app, which is generated by the server during creation in the form enterprises/{enterpriseId}/webApps/{packageName}.',
          ),
        ),
        startUrl: v.pipe(
          v.string(),
          v.description(
            'The start URL, i.e. the URL that should load when the user opens the application.',
          ),
        ),
        title: v.pipe(
          v.string(),
          v.description(
            'The title of the web app as displayed to the user (e.g., amongst a list of other applications, or as a label for an icon).',
          ),
        ),
        versionCode: v.pipe(
          v.string(),
          v.description(
            'The current version of the app.Note that the version can automatically increase during the lifetime of the web app, while Google does internal housekeeping to keep the web app up-to-date.',
          ),
        ),
      }),
    ),
    v.description('A web app.'),
  ),
  v.metadata({ ref: 'WebApp' }),
)

export type WebApp = v.InferOutput<typeof WebAppSchema>

export const ListWebAppsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nextPageToken: v.pipe(
          v.string(),
          v.description('If there are more results, a token to retrieve next page of results.'),
        ),
        webApps: v.pipe(v.array(WebAppSchema), v.description('The list of web apps.')),
      }),
    ),
    v.description('Response to a request to list web apps for a given enterprise.'),
  ),
  v.metadata({ ref: 'ListWebAppsResponse' }),
)

export type ListWebAppsResponse = v.InferOutput<typeof ListWebAppsResponseSchema>

export const SignupUrlSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the resource. Use this value in the signupUrl field when calling enterprises.create to complete the enterprise signup flow.',
          ),
        ),
        url: v.pipe(
          v.string(),
          v.description(
            "A URL where an enterprise admin can register their enterprise. The page can't be rendered in an iframe.",
          ),
        ),
      }),
    ),
    v.description('An enterprise signup URL.'),
  ),
  v.metadata({ ref: 'SignupUrl' }),
)

export type SignupUrl = v.InferOutput<typeof SignupUrlSchema>

export const WebTokenSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        enabledFeatures: v.pipe(
          v.array(
            v.picklist([
              'FEATURE_UNSPECIFIED',
              'PLAY_SEARCH',
              'PRIVATE_APPS',
              'WEB_APPS',
              'STORE_BUILDER',
              'MANAGED_CONFIGURATIONS',
              'ZERO_TOUCH_CUSTOMER_MANAGEMENT',
            ]),
          ),
          v.description(
            'The features to enable. Use this if you want to control exactly which feature(s) will be activated; leave empty to allow all features.Restrictions / things to note: - If no features are listed here, all features are enabled — this is the default behavior where you give access to all features to your admins. - This must not contain any FEATURE_UNSPECIFIED values. - Repeated values are ignored ',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the web token, which is generated by the server during creation in the form enterprises/{enterpriseId}/webTokens/{webTokenId}.',
          ),
        ),
        parentFrameUrl: v.pipe(
          v.string(),
          v.description(
            'The URL of the parent frame hosting the iframe with the embedded UI. To prevent XSS, the iframe may not be hosted at other URLs. The URL must use the https scheme.',
          ),
        ),
        permissions: v.pipe(
          v.array(v.picklist(['WEB_TOKEN_PERMISSION_UNSPECIFIED', 'APPROVE_APPS'])),
          v.description(
            'Permissions available to an admin in the embedded UI. An admin must have all of these permissions in order to view the UI. This field is deprecated.',
          ),
        ),
        value: v.pipe(
          v.string(),
          v.description(
            'The token value which is used in the hosting page to generate the iframe with the embedded UI. This is a read-only field generated by the server.',
          ),
        ),
      }),
    ),
    v.description('A web token used to access the managed Google Play iframe.'),
  ),
  v.metadata({ ref: 'WebToken' }),
)

export type WebToken = v.InferOutput<typeof WebTokenSchema>

export const XgafvParamsSchema = resolver(v.picklist(['1', '2']))
export const AccessTokenParamsSchema = resolver(v.string())
export const AltParamsSchema = resolver(v.picklist(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(v.string())
export const FieldsParamsSchema = resolver(v.string())
export const KeyParamsSchema = resolver(v.string())
export const OauthTokenParamsSchema = resolver(v.string())
export const PrettyPrintParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const QuotaUserParamsSchema = resolver(v.string())
export const UploadTypeParamsSchema = resolver(v.string())
export const UploadProtocolParamsSchema = resolver(v.string())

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

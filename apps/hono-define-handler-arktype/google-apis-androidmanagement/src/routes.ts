import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const AdbShellCommandEventSchema = type({
  'shellCmd?': type('string').describe(
    'Shell command that was issued over ADB via "adb shell command". Redacted to empty string on organization-owned managed profile devices.',
  ),
}).describe('A shell command was issued over ADB via “adb shell command”.')

export type AdbShellCommandEvent = typeof AdbShellCommandEventSchema.infer

export const AdbShellInteractiveEventSchema = type({}).describe(
  'An ADB interactive shell was opened via “adb shell”. Intentionally empty.',
)

export type AdbShellInteractiveEvent = typeof AdbShellInteractiveEventSchema.infer

export const AdvancedSecurityOverridesSchema = type({
  'commonCriteriaMode?': type(
    "'COMMON_CRITERIA_MODE_UNSPECIFIED' | 'COMMON_CRITERIA_MODE_DISABLED' | 'COMMON_CRITERIA_MODE_ENABLED'",
  ).describe(
    'Controls Common Criteria Mode—security standards defined in the Common Criteria for Information Technology Security Evaluation (https://www.commoncriteriaportal.org/) (CC). Enabling Common Criteria Mode increases certain security components on a device, including AES-GCM encryption of Bluetooth Long Term Keys, and Wi-Fi configuration stores.Warning: Common Criteria Mode enforces a strict security model typically only required for IT products used in national security systems and other highly sensitive organizations. Standard device use may be affected. Only enabled if required.',
  ),
  'developerSettings?': type(
    "'DEVELOPER_SETTINGS_UNSPECIFIED' | 'DEVELOPER_SETTINGS_DISABLED' | 'DEVELOPER_SETTINGS_ALLOWED'",
  ).describe(
    'Controls access to developer settings: developer options and safe boot. Replaces safeBootDisabled (deprecated) and debuggingFeaturesAllowed (deprecated).',
  ),
  'googlePlayProtectVerifyApps?': type(
    "'GOOGLE_PLAY_PROTECT_VERIFY_APPS_UNSPECIFIED' | 'VERIFY_APPS_ENFORCED' | 'VERIFY_APPS_USER_CHOICE'",
  ).describe(
    'Whether Google Play Protect verification (https://support.google.com/accounts/answer/2812853) is enforced. Replaces ensureVerifyAppsEnabled (deprecated).',
  ),
  'personalAppsThatCanReadWorkNotifications?': type('string[]').describe(
    'Personal apps that can read work profile notifications using a NotificationListenerService (https://developer.android.com/reference/android/service/notification/NotificationListenerService). By default, no personal apps (aside from system apps) can read work notifications. Each value in the list must be a package name.',
  ),
  'untrustedAppsPolicy?': type(
    "'UNTRUSTED_APPS_POLICY_UNSPECIFIED' | 'DISALLOW_INSTALL' | 'ALLOW_INSTALL_IN_PERSONAL_PROFILE_ONLY' | 'ALLOW_INSTALL_DEVICE_WIDE'",
  ).describe(
    'The policy for untrusted apps (apps from unknown sources) enforced on the device. Replaces install_unknown_sources_allowed (deprecated).',
  ),
}).describe(
  "Security policies set to secure values by default. To maintain the security posture of a device, we don't recommend overriding any of the default values.",
)

export type AdvancedSecurityOverrides = typeof AdvancedSecurityOverridesSchema.infer

export const AlwaysOnVpnPackageSchema = type({
  'lockdownEnabled?': type('boolean').describe(
    'Disallows networking when the VPN is not connected.',
  ),
  'packageName?': type('string').describe('The package name of the VPN app.'),
}).describe('Configuration for an always-on VPN connection.')

export type AlwaysOnVpnPackage = typeof AlwaysOnVpnPackageSchema.infer

export const ApiLevelConditionSchema = type({
  'minApiLevel?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "The minimum desired Android Framework API level. If the device doesn't meet the minimum requirement, this condition is satisfied. Must be greater than zero.",
  ),
}).describe(
  "A compliance rule condition which is satisfied if the Android Framework API level on the device doesn't meet a minimum requirement. There can only be one rule with this type of condition per policy.",
)

export type ApiLevelCondition = typeof ApiLevelConditionSchema.infer

export const AppProcessInfoSchema = type({
  'apkSha256Hash?': type('string').describe('SHA-256 hash of the base APK, in hexadecimal format.'),
  'packageNames?': type('string[]').describe(
    'Package names of all packages that are associated with the particular user ID. In most cases, this will be a single package name, the package that has been assigned that user ID. If multiple application share a UID then all packages sharing UID will be included.',
  ),
  'pid?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Process ID.',
  ),
  'processName?': type('string').describe('Process name.'),
  'seinfo?': type('string').describe('SELinux policy info.'),
  'startTime?': type('string').describe('Process start time.'),
  'uid?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'UID of the package.',
  ),
}).describe(
  'Information about a process. It contains process name, start time, app Uid, app Pid, seinfo tag, hash of the base APK.',
)

export type AppProcessInfo = typeof AppProcessInfoSchema.infer

export const AppProcessStartEventSchema = type({
  'processInfo?': AppProcessInfoSchema.describe('Information about a process.'),
}).describe(
  'An app process was started. This is available device-wide on fully managed devices and within the work profile on organization-owned devices with a work profile.',
)

export type AppProcessStartEvent = typeof AppProcessStartEventSchema.infer

export const AppTrackInfoSchema = type({
  'trackAlias?': type('string').describe(
    'The track name associated with the trackId, set in the Play Console. The name is modifiable from Play Console.',
  ),
  'trackId?': type('string').describe(
    'The unmodifiable unique track identifier, taken from the releaseTrackId in the URL of the Play Console page that displays the app’s track information.',
  ),
}).describe('Id to name association of a app track.')

export type AppTrackInfo = typeof AppTrackInfoSchema.infer

export const AppVersionSchema = type({
  'production?': type('boolean').describe(
    'If the value is True, it indicates that this version is a production track.',
  ),
  'trackIds?': type('string[]').describe(
    'Track identifiers that the app version is published in. This does not include the production track (see production instead).',
  ),
  'versionCode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Unique increasing identifier for the app version.',
  ),
  'versionString?': type('string').describe(
    'The string used in the Play store by the app developer to identify the version. The string is not necessarily unique or localized (for example, the string could be "1.4").',
  ),
}).describe('This represents a single version of the app.')

export type AppVersion = typeof AppVersionSchema.infer

export const ManagedPropertyEntrySchema = type({
  'name?': type('string').describe('The human-readable name of the value. Localized.'),
  'value?': type('string').describe(
    'The machine-readable value of the entry, which should be used in the configuration. Not localized.',
  ),
}).describe('An entry of a managed property.')

export type ManagedPropertyEntry = typeof ManagedPropertyEntrySchema.infer

export const ManagedPropertySchema = scope({
  ManagedPropertyEntrySchema: ManagedPropertyEntrySchema,
  ManagedPropertySchema: [
    {
      'defaultValue?': [
        'unknown',
        '@',
        "The default value of the property. BUNDLE_ARRAY properties don't have a default value.",
      ],
      'description?': [
        'string',
        '@',
        'A longer description of the property, providing more detail of what it affects. Localized.',
      ],
      'entries?': [
        'ManagedPropertyEntrySchema[]',
        '@',
        'For CHOICE or MULTISELECT properties, the list of possible entries.',
      ],
      'key?': [
        'string',
        '@',
        'The unique key that the app uses to identify the property, e.g. "com.google.android.gm.fieldname".',
      ],
      'nestedProperties?': [
        'ManagedPropertySchema[]',
        '@',
        'For BUNDLE_ARRAY properties, the list of nested properties. A BUNDLE_ARRAY property is at most two levels deep.',
      ],
      'title?': ['string', '@', 'The name of the property. Localized.'],
      'type?': [
        "'MANAGED_PROPERTY_TYPE_UNSPECIFIED' | 'BOOL' | 'STRING' | 'INTEGER' | 'CHOICE' | 'MULTISELECT' | 'HIDDEN' | 'BUNDLE' | 'BUNDLE_ARRAY'",
        '@',
        'The type of the property.',
      ],
    },
    '@',
    'Managed property.',
  ],
}).export().ManagedPropertySchema

export type ManagedProperty = typeof ManagedPropertySchema.infer

export const ApplicationPermissionSchema = type({
  'description?': type('string').describe(
    'A longer description of the permission, providing more detail on what it affects. Localized.',
  ),
  'name?': type('string').describe('The name of the permission. Localized.'),
  'permissionId?': type('string').describe(
    'An opaque string uniquely identifying the permission. Not localized.',
  ),
}).describe('A permission required by the app.')

export type ApplicationPermission = typeof ApplicationPermissionSchema.infer

export const ApplicationSchema = type({
  'appPricing?': type(
    "'APP_PRICING_UNSPECIFIED' | 'FREE' | 'FREE_WITH_IN_APP_PURCHASE' | 'PAID'",
  ).describe(
    'Whether this app is free, free with in-app purchases, or paid. If the pricing is unspecified, this means the app is not generally available anymore (even though it might still be available to people who own it).',
  ),
  'appTracks?': type(AppTrackInfoSchema)
    .array()
    .describe('Application tracks visible to the enterprise.'),
  'appVersions?': type(AppVersionSchema)
    .array()
    .describe('Versions currently available for this app.'),
  'author?': type('string').describe(
    'The name of the author of the apps (for example, the app developer).',
  ),
  'availableCountries?': type('string[]').describe(
    'The countries which this app is available in as per ISO 3166-1 alpha-2.',
  ),
  'category?': type('string').describe('The app category (e.g. RACING, SOCIAL, etc.)'),
  'contentRating?': type(
    "'CONTENT_RATING_UNSPECIFIED' | 'THREE_YEARS' | 'SEVEN_YEARS' | 'TWELVE_YEARS' | 'SIXTEEN_YEARS' | 'EIGHTEEN_YEARS'",
  ).describe('The content rating for this app.'),
  'description?': type('string').describe('The localized promotional description, if available.'),
  'distributionChannel?': type(
    "'DISTRIBUTION_CHANNEL_UNSPECIFIED' | 'PUBLIC_GOOGLE_HOSTED' | 'PRIVATE_GOOGLE_HOSTED' | 'PRIVATE_SELF_HOSTED'",
  ).describe('How and to whom the package is made available.'),
  'features?': type("'APP_FEATURE_UNSPECIFIED' | 'VPN_APP'")
    .array()
    .describe('Noteworthy features (if any) of this app.'),
  'fullDescription?': type('string').describe('Full app description, if available.'),
  'iconUrl?': type('string').describe(
    'A link to an image that can be used as an icon for the app. This image is suitable for use up to a pixel size of 512 x 512.',
  ),
  'managedProperties?': type(ManagedPropertySchema)
    .array()
    .describe('The set of managed properties available to be pre-configured for the app.'),
  'minAndroidSdkVersion?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The minimum Android SDK necessary to run the app.'),
  'name?': type('string').describe(
    'The name of the app in the form enterprises/{enterprise}/applications/{package_name}.',
  ),
  'permissions?': type(ApplicationPermissionSchema)
    .array()
    .describe('The permissions required by the app.'),
  'playStoreUrl?': type('string').describe(
    'A link to the (consumer) Google Play details page for the app.',
  ),
  'recentChanges?': type('string').describe(
    'A localised description of the recent changes made to the app.',
  ),
  'screenshotUrls?': type('string[]').describe('A list of screenshot links representing the app.'),
  'smallIconUrl?': type('string').describe(
    'A link to a smaller image that can be used as an icon for the app. This image is suitable for use up to a pixel size of 128 x 128.',
  ),
  'title?': type('string').describe('The title of the app. Localized.'),
  'updateTime?': type('string').describe(
    'Output only. The approximate time (within 7 days) the app was last published.',
  ),
}).describe('Information about an app.')

export type Application = typeof ApplicationSchema.infer

export const ApplicationEventSchema = type({
  'createTime?': type('string').describe('The creation time of the event.'),
  'eventType?': type(
    "'APPLICATION_EVENT_TYPE_UNSPECIFIED' | 'INSTALLED' | 'CHANGED' | 'DATA_CLEARED' | 'REMOVED' | 'REPLACED' | 'RESTARTED' | 'PINNED' | 'UNPINNED'",
  ).describe('App event type.'),
}).describe('An app-related event.')

export type ApplicationEvent = typeof ApplicationEventSchema.infer

export const ExtensionConfigSchema = type({
  'notificationReceiver?': type('string').describe(
    'Fully qualified class name of the receiver service class for Android Device Policy to notify the extension app of any local command status updates.',
  ),
  'signingKeyFingerprintsSha256?': type('string[]').describe(
    'Hex-encoded SHA-256 hash of the signing certificate of the extension app. Only hexadecimal string representations of 64 characters are valid.If not specified, the signature for the corresponding package name is obtained from the Play Store instead.If this list is empty, the signature of the extension app on the device must match the signature obtained from the Play Store for the app to be able to communicate with Android Device Policy.If this list is not empty, the signature of the extension app on the device must match one of the entries in this list for the app to be able to communicate with Android Device Policy.In production use cases, it is recommended to leave this empty.',
  ),
}).describe(
  'Configuration to enable an app as an extension app, with the capability of interacting with Android Device Policy offline. For Android versions 13 and above, extension apps are exempt from battery restrictions so will not be placed into the restricted App Standby Bucket (https://developer.android.com/topic/performance/appstandby#restricted-bucket). Extensions apps are also protected against users clearing their data or force-closing the application, although admins can continue to use the clear app data command (https://developer.android.com/management/reference/rest/v1/enterprises.devices/issueCommand#CommandType) on extension apps if needed for Android 13 and above.',
)

export type ExtensionConfig = typeof ExtensionConfigSchema.infer

export const ManagedConfigurationTemplateSchema = type({
  'configurationVariables?': type({ '[string]': 'string' }).describe(
    'Optional, a map containing configuration variables defined for the configuration.',
  ),
  'templateId?': type('string').describe('The ID of the managed configurations template.'),
}).describe(
  'The managed configurations template for the app, saved from the managed configurations iframe.',
)

export type ManagedConfigurationTemplate = typeof ManagedConfigurationTemplateSchema.infer

export const PermissionGrantSchema = type({
  'permission?': type('string').describe(
    'The Android permission or group, e.g. android.permission.READ_CALENDAR or android.permission_group.CALENDAR.',
  ),
  'policy?': type("'PERMISSION_POLICY_UNSPECIFIED' | 'PROMPT' | 'GRANT' | 'DENY'").describe(
    'The policy for granting the permission.',
  ),
}).describe('Configuration for an Android permission and its grant state.')

export type PermissionGrant = typeof PermissionGrantSchema.infer

export const ApplicationPolicySchema = type({
  'accessibleTrackIds?': type('string[]').describe(
    'List of the app’s track IDs that a device belonging to the enterprise can access. If the list contains multiple track IDs, devices receive the latest version among all accessible tracks. If the list contains no track IDs, devices only have access to the app’s production track. More details about each track are available in AppTrackInfo.',
  ),
  'alwaysOnVpnLockdownExemption?': type(
    "'ALWAYS_ON_VPN_LOCKDOWN_EXEMPTION_UNSPECIFIED' | 'VPN_LOCKDOWN_ENFORCED' | 'VPN_LOCKDOWN_EXEMPTION'",
  ).describe(
    'Specifies whether the app is allowed networking when the VPN is not connected and alwaysOnVpnPackage.lockdownEnabled is enabled. If set to VPN_LOCKDOWN_ENFORCED, the app is not allowed networking, and if set to VPN_LOCKDOWN_EXEMPTION, the app is allowed networking. Only supported on devices running Android 10 and above. If this is not supported by the device, the device will contain a NonComplianceDetail with non_compliance_reason set to API_LEVEL and a fieldPath. If this is not applicable to the app, the device will contain a NonComplianceDetail with non_compliance_reason set to UNSUPPORTED and a fieldPath. The fieldPath is set to applications[i].alwaysOnVpnLockdownExemption, where i is the index of the package in the applications policy.',
  ),
  'autoUpdateMode?': type(
    "'AUTO_UPDATE_MODE_UNSPECIFIED' | 'AUTO_UPDATE_DEFAULT' | 'AUTO_UPDATE_POSTPONED' | 'AUTO_UPDATE_HIGH_PRIORITY'",
  ).describe('Controls the auto-update mode for the app.'),
  'connectedWorkAndPersonalApp?': type(
    "'CONNECTED_WORK_AND_PERSONAL_APP_UNSPECIFIED' | 'CONNECTED_WORK_AND_PERSONAL_APP_DISALLOWED' | 'CONNECTED_WORK_AND_PERSONAL_APP_ALLOWED'",
  ).describe(
    'Controls whether the app can communicate with itself across a device’s work and personal profiles, subject to user consent.',
  ),
  'defaultPermissionPolicy?': type(
    "'PERMISSION_POLICY_UNSPECIFIED' | 'PROMPT' | 'GRANT' | 'DENY'",
  ).describe(
    'The default policy for all permissions requested by the app. If specified, this overrides the policy-level default_permission_policy which applies to all apps. It does not override the permission_grants which applies to all apps.',
  ),
  'delegatedScopes?': type(
    "'DELEGATED_SCOPE_UNSPECIFIED' | 'CERT_INSTALL' | 'MANAGED_CONFIGURATIONS' | 'BLOCK_UNINSTALL' | 'PERMISSION_GRANT' | 'PACKAGE_ACCESS' | 'ENABLE_SYSTEM_APP' | 'NETWORK_ACTIVITY_LOGS' | 'SECURITY_LOGS'",
  )
    .array()
    .describe('The scopes delegated to the app from Android Device Policy.'),
  'disabled?': type('boolean').describe(
    'Whether the app is disabled. When disabled, the app data is still preserved.',
  ),
  'extensionConfig?': ExtensionConfigSchema.describe(
    'Configuration to enable this app as an extension app, with the capability of interacting with Android Device Policy offline.This field can be set for at most one app.',
  ),
  'installType?': type(
    "'INSTALL_TYPE_UNSPECIFIED' | 'PREINSTALLED' | 'FORCE_INSTALLED' | 'BLOCKED' | 'AVAILABLE' | 'REQUIRED_FOR_SETUP' | 'KIOSK'",
  ).describe('The type of installation to perform.'),
  'lockTaskAllowed?': type('boolean').describe(
    'Whether the app is allowed to lock itself in full-screen mode. DEPRECATED. Use InstallType KIOSK or kioskCustomLauncherEnabled to configure a dedicated device.',
  ),
  'managedConfiguration?': type({
    '[string]': type('unknown').describe('Properties of the object.'),
  }).describe(
    'Managed configuration applied to the app. The format for the configuration is dictated by the ManagedProperty values supported by the app. Each field name in the managed configuration must match the key field of the ManagedProperty. The field value must be compatible with the type of the ManagedProperty: *type* *JSON value* BOOL true or false STRING string INTEGER number CHOICE string MULTISELECT array of strings HIDDEN string BUNDLE_ARRAY array of objects ',
  ),
  'managedConfigurationTemplate?': ManagedConfigurationTemplateSchema.describe(
    'The managed configurations template for the app, saved from the managed configurations iframe. This field is ignored if managed_configuration is set.',
  ),
  'minimumVersionCode?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The minimum version of the app that runs on the device. If set, the device attempts to update the app to at least this version code. If the app is not up-to-date, the device will contain a NonComplianceDetail with non_compliance_reason set to APP_NOT_UPDATED. The app must already be published to Google Play with a version code greater than or equal to this value. At most 20 apps may specify a minimum version code per policy.',
  ),
  'packageName?': type('string').describe(
    'The package name of the app. For example, com.google.android.youtube for the YouTube app.',
  ),
  'permissionGrants?': type(PermissionGrantSchema)
    .array()
    .describe(
      'Explicit permission grants or denials for the app. These values override the default_permission_policy and permission_grants which apply to all apps.',
    ),
  'workProfileWidgets?': type(
    "'WORK_PROFILE_WIDGETS_UNSPECIFIED' | 'WORK_PROFILE_WIDGETS_ALLOWED' | 'WORK_PROFILE_WIDGETS_DISALLOWED'",
  ).describe(
    'Specifies whether the app installed in the work profile is allowed to add widgets to the home screen.',
  ),
}).describe('Policy for an individual app.')

export type ApplicationPolicy = typeof ApplicationPolicySchema.infer

export const KeyedAppStateSchema = type({
  'createTime?': type('string').describe('The creation time of the app state on the device.'),
  'data?': type('string').describe(
    'Optionally, a machine-readable value to be read by the EMM. For example, setting values that the admin can choose to query against in the EMM console (e.g. “notify me if the battery_warning data < 10”).',
  ),
  'key?': type('string').describe(
    'The key for the app state. Acts as a point of reference for what the app is providing state for. For example, when providing managed configuration feedback, this key could be the managed configuration key.',
  ),
  'lastUpdateTime?': type('string').describe('The time the app state was most recently updated.'),
  'message?': type('string').describe(
    'Optionally, a free-form message string to explain the app state. If the state was triggered by a particular value (e.g. a managed configuration value), it should be included in the message.',
  ),
  'severity?': type("'SEVERITY_UNSPECIFIED' | 'INFO' | 'ERROR'").describe(
    'The severity of the app state.',
  ),
}).describe('Keyed app state reported by the app.')

export type KeyedAppState = typeof KeyedAppStateSchema.infer

export const ApplicationReportSchema = type({
  'applicationSource?': type(
    "'APPLICATION_SOURCE_UNSPECIFIED' | 'SYSTEM_APP_FACTORY_VERSION' | 'SYSTEM_APP_UPDATED_VERSION' | 'INSTALLED_FROM_PLAY_STORE'",
  ).describe('The source of the package.'),
  'displayName?': type('string').describe('The display name of the app.'),
  'events?': type(ApplicationEventSchema)
    .array()
    .describe('The list of app events which have occurred in the last 30 hours.'),
  'installerPackageName?': type('string').describe(
    'The package name of the app that installed this app.',
  ),
  'keyedAppStates?': type(KeyedAppStateSchema)
    .array()
    .describe('List of keyed app states reported by the app.'),
  'packageName?': type('string').describe('Package name of the app.'),
  'packageSha256Hash?': type('string').describe(
    "The SHA-256 hash of the app's APK file, which can be used to verify the app hasn't been modified. Each byte of the hash value is represented as a two-digit hexadecimal number.",
  ),
  'signingKeyCertFingerprints?': type('string[]').describe(
    'The SHA-1 hash of each android.content.pm.Signature (https://developer.android.com/reference/android/content/pm/Signature.html) associated with the app package. Each byte of each hash value is represented as a two-digit hexadecimal number.',
  ),
  'state?': type("'APPLICATION_STATE_UNSPECIFIED' | 'REMOVED' | 'INSTALLED'").describe(
    'Application state.',
  ),
  'versionCode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The app version code, which can be used to determine whether one version is more recent than another.',
  ),
  'versionName?': type('string').describe('The app version as displayed to the user.'),
}).describe('Information reported about an installed app.')

export type ApplicationReport = typeof ApplicationReportSchema.infer

export const ApplicationReportingSettingsSchema = type({
  'includeRemovedApps?': type('boolean').describe(
    'Whether removed apps are included in application reports.',
  ),
}).describe('Settings controlling the behavior of application reports.')

export type ApplicationReportingSettings = typeof ApplicationReportingSettingsSchema.infer

export const CertAuthorityInstalledEventSchema = type({
  'certificate?': type('string').describe('Subject of the certificate.'),
  'success?': type('boolean').describe('Whether the installation event succeeded.'),
  'userId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The user in which the certificate install event happened. Only available for devices running Android 11 and above.',
  ),
}).describe(
  "A new root certificate was installed into the system's trusted credential storage. This is available device-wide on fully managed devices and within the work profile on organization-owned devices with a work profile.",
)

export type CertAuthorityInstalledEvent = typeof CertAuthorityInstalledEventSchema.infer

export const CertAuthorityRemovedEventSchema = type({
  'certificate?': type('string').describe('Subject of the certificate.'),
  'success?': type('boolean').describe('Whether the removal succeeded.'),
  'userId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The user in which the certificate removal event occurred. Only available for devices running Android 11 and above.',
  ),
}).describe(
  "A root certificate was removed from the system's trusted credential storage. This is available device-wide on fully managed devices and within the work profile on organization-owned devices with a work profile.",
)

export type CertAuthorityRemovedEvent = typeof CertAuthorityRemovedEventSchema.infer

export const CertValidationFailureEventSchema = type({
  'failureReason?': type('string').describe('The reason why certification validation failed.'),
}).describe(
  'An X.509v3 certificate failed to validate, currently this validation is performed on the Wi-FI access point and failure may be due to a mismatch upon server certificate validation. However it may in the future include other validation events of an X.509v3 certificate.',
)

export type CertValidationFailureEvent = typeof CertValidationFailureEventSchema.infer

export const ConnectEventSchema = type({
  'destinationIpAddress?': type('string').describe(
    'The destination IP address of the connect call.',
  ),
  'destinationPort?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The destination port of the connect call.',
  ),
  'packageName?': type('string').describe(
    'The package name of the UID that performed the connect call.',
  ),
}).describe('A TCP connect event was initiated through the standard network stack.')

export type ConnectEvent = typeof ConnectEventSchema.infer

export const CryptoSelfTestCompletedEventSchema = type({
  'success?': type('boolean').describe('Whether the test succeeded.'),
}).describe(
  'Validates whether Android’s built-in cryptographic library (BoringSSL) is valid. Should always succeed on device boot, if it fails, the device should be considered untrusted.',
)

export type CryptoSelfTestCompletedEvent = typeof CryptoSelfTestCompletedEventSchema.infer

export const DnsEventSchema = type({
  'hostname?': type('string').describe('The hostname that was looked up.'),
  'ipAddresses?': type('string[]').describe(
    'The (possibly truncated) list of the IP addresses returned for DNS lookup (max 10 IPv4 or IPv6 addresses).',
  ),
  'packageName?': type('string').describe(
    'The package name of the UID that performed the DNS lookup.',
  ),
  'totalIpAddressesReturned?': type('string').describe(
    'The number of IP addresses returned from the DNS lookup event. May be higher than the amount of ip_addresses if there were too many addresses to log.',
  ),
}).describe('A DNS lookup event was initiated through the standard network stack.')

export type DnsEvent = typeof DnsEventSchema.infer

export const FilePulledEventSchema = type({
  'filePath?': type('string').describe('The path of the file being pulled.'),
}).describe('A file was downloaded from the device.')

export type FilePulledEvent = typeof FilePulledEventSchema.infer

export const FilePushedEventSchema = type({
  'filePath?': type('string').describe('The path of the file being pushed.'),
}).describe('A file was uploaded onto the device.')

export type FilePushedEvent = typeof FilePushedEventSchema.infer

export const KeyDestructionEventSchema = type({
  'applicationUid?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'UID of the application which owns the key.',
  ),
  'keyAlias?': type('string').describe('Alias of the key.'),
  'success?': type('boolean').describe('Whether the operation was successful.'),
}).describe(
  'A cryptographic key including user installed, admin installed and system maintained private key is removed from the device either by the user or management. This is available device-wide on fully managed devices and within the work profile on organization-owned devices with a work profile.',
)

export type KeyDestructionEvent = typeof KeyDestructionEventSchema.infer

export const KeyGeneratedEventSchema = type({
  'applicationUid?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'UID of the application which generated the key.',
  ),
  'keyAlias?': type('string').describe('Alias of the key.'),
  'success?': type('boolean').describe('Whether the operation was successful.'),
}).describe(
  'A cryptographic key including user installed, admin installed and system maintained private key is installed on the device either by the user or management.This is available device-wide on fully managed devices and within the work profile on organization-owned devices with a work profile.',
)

export type KeyGeneratedEvent = typeof KeyGeneratedEventSchema.infer

export const KeyImportEventSchema = type({
  'applicationUid?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'UID of the application which imported the key',
  ),
  'keyAlias?': type('string').describe('Alias of the key.'),
  'success?': type('boolean').describe('Whether the operation was successful.'),
}).describe(
  'A cryptographic key including user installed, admin installed and system maintained private key is imported on the device either by the user or management. This is available device-wide on fully managed devices and within the work profile on organization-owned devices with a work profile.',
)

export type KeyImportEvent = typeof KeyImportEventSchema.infer

export const KeyIntegrityViolationEventSchema = type({
  'applicationUid?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'UID of the application which owns the key',
  ),
  'keyAlias?': type('string').describe('Alias of the key.'),
}).describe(
  'A cryptographic key including user installed, admin installed and system maintained private key is determined to be corrupted due to storage corruption, hardware failure or some OS issue. This is available device-wide on fully managed devices and within the work profile on organization-owned devices with a work profile.',
)

export type KeyIntegrityViolationEvent = typeof KeyIntegrityViolationEventSchema.infer

export const KeyguardDismissAuthAttemptEventSchema = type({
  'strongAuthMethodUsed?': type('boolean').describe(
    'Whether a strong form of authentication (password, PIN, or pattern) was used to unlock device.',
  ),
  'success?': type('boolean').describe('Whether the unlock attempt was successful.'),
}).describe('An attempt was made to unlock the device.')

export type KeyguardDismissAuthAttemptEvent = typeof KeyguardDismissAuthAttemptEventSchema.infer

export const KeyguardDismissedEventSchema = type({}).describe(
  'The keyguard was dismissed. Intentionally empty.',
)

export type KeyguardDismissedEvent = typeof KeyguardDismissedEventSchema.infer

export const KeyguardSecuredEventSchema = type({}).describe(
  'The device was locked either by user or timeout. Intentionally empty.',
)

export type KeyguardSecuredEvent = typeof KeyguardSecuredEventSchema.infer

export const LogBufferSizeCriticalEventSchema = type({}).describe(
  'The usageLog buffer on the device has reached 90% of its capacity, therefore older events may be dropped. Intentionally empty.',
)

export type LogBufferSizeCriticalEvent = typeof LogBufferSizeCriticalEventSchema.infer

export const LoggingStartedEventSchema = type({}).describe(
  'usageLog policy has been enabled. Intentionally empty.',
)

export type LoggingStartedEvent = typeof LoggingStartedEventSchema.infer

export const LoggingStoppedEventSchema = type({}).describe(
  'usageLog policy has been disabled. Intentionally empty.',
)

export type LoggingStoppedEvent = typeof LoggingStoppedEventSchema.infer

export const MediaMountEventSchema = type({
  'mountPoint?': type('string').describe('Mount point.'),
  'volumeLabel?': type('string').describe(
    'Volume label. Redacted to empty string on organization-owned managed profile devices.',
  ),
}).describe('Removable media was mounted.')

export type MediaMountEvent = typeof MediaMountEventSchema.infer

export const MediaUnmountEventSchema = type({
  'mountPoint?': type('string').describe('Mount point.'),
  'volumeLabel?': type('string').describe(
    'Volume label. Redacted to empty string on organization-owned managed profile devices.',
  ),
}).describe('Removable media was unmounted.')

export type MediaUnmountEvent = typeof MediaUnmountEventSchema.infer

export const OsShutdownEventSchema = type({}).describe('Device was shutdown. Intentionally empty.')

export type OsShutdownEvent = typeof OsShutdownEventSchema.infer

export const OsStartupEventSchema = type({
  'verifiedBootState?': type(
    "'VERIFIED_BOOT_STATE_UNSPECIFIED' | 'GREEN' | 'YELLOW' | 'ORANGE'",
  ).describe('Verified Boot state.'),
  'verityMode?': type(
    "'DM_VERITY_MODE_UNSPECIFIED' | 'ENFORCING' | 'IO_ERROR' | 'DISABLED'",
  ).describe('dm-verity mode.'),
}).describe('Device was started.')

export type OsStartupEvent = typeof OsStartupEventSchema.infer

export const RemoteLockEventSchema = type({
  'adminPackageName?': type('string').describe(
    'Package name of the admin app requesting the change.',
  ),
  'adminUserId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'User ID of the admin app from the which the change was requested.',
  ),
  'targetUserId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'User ID in which the change was requested in.',
  ),
}).describe('The device or profile has been remotely locked via the LOCK command.')

export type RemoteLockEvent = typeof RemoteLockEventSchema.infer

export const WipeFailureEventSchema = type({}).describe(
  'The work profile or company-owned device failed to wipe when requested. This could be user initiated or admin initiated e.g. delete was received. Intentionally empty.',
)

export type WipeFailureEvent = typeof WipeFailureEventSchema.infer

export const UsageLogEventSchema = type({
  'adbShellCommandEvent?': AdbShellCommandEventSchema.describe(
    'A shell command was issued over ADB via “adb shell command”. Part of SECURITY_LOGS.',
  ),
  'adbShellInteractiveEvent?': AdbShellInteractiveEventSchema.describe(
    'An ADB interactive shell was opened via “adb shell”. Part of SECURITY_LOGS.',
  ),
  'appProcessStartEvent?': AppProcessStartEventSchema.describe(
    'An app process was started. Part of SECURITY_LOGS.',
  ),
  'certAuthorityInstalledEvent?': CertAuthorityInstalledEventSchema.describe(
    "A new root certificate was installed into the system's trusted credential storage. Part of SECURITY_LOGS.",
  ),
  'certAuthorityRemovedEvent?': CertAuthorityRemovedEventSchema.describe(
    "A root certificate was removed from the system's trusted credential storage. Part of SECURITY_LOGS.",
  ),
  'certValidationFailureEvent?': CertValidationFailureEventSchema.describe(
    'An X.509v3 certificate failed to validate, currently this validation is performed on the Wi-FI access point and failure may be due to a mismatch upon server certificate validation. However it may in the future include other validation events of an X.509v3 certificate. Part of SECURITY_LOGS.',
  ),
  'connectEvent?': ConnectEventSchema.describe(
    'A TCP connect event was initiated through the standard network stack. Part of NETWORK_ACTIVITY_LOGS.',
  ),
  'cryptoSelfTestCompletedEvent?': CryptoSelfTestCompletedEventSchema.describe(
    'Validates whether Android’s built-in cryptographic library (BoringSSL) is valid. Should always succeed on device boot, if it fails, the device should be considered untrusted. Part of SECURITY_LOGS.',
  ),
  'dnsEvent?': DnsEventSchema.describe(
    'A DNS lookup event was initiated through the standard network stack. Part of NETWORK_ACTIVITY_LOGS.',
  ),
  'eventId?': type('string').describe('Unique id of the event.'),
  'eventTime?': type('string').describe('Device timestamp when the event was logged.'),
  'eventType?': type
    .enumerated(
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
    )
    .describe(
      'The particular usage log event type that was reported on the device. Use this to determine which event field to access.',
    ),
  'filePulledEvent?': FilePulledEventSchema.describe(
    'A file was downloaded from the device. Part of SECURITY_LOGS.',
  ),
  'filePushedEvent?': FilePushedEventSchema.describe(
    'A file was uploaded onto the device. Part of SECURITY_LOGS.',
  ),
  'keyDestructionEvent?': KeyDestructionEventSchema.describe(
    'A cryptographic key including user installed, admin installed and system maintained private key is removed from the device either by the user or management. Part of SECURITY_LOGS.',
  ),
  'keyGeneratedEvent?': KeyGeneratedEventSchema.describe(
    'A cryptographic key including user installed, admin installed and system maintained private key is installed on the device either by the user or management. Part of SECURITY_LOGS.',
  ),
  'keyImportEvent?': KeyImportEventSchema.describe(
    'A cryptographic key including user installed, admin installed and system maintained private key is imported on the device either by the user or management. Part of SECURITY_LOGS.',
  ),
  'keyIntegrityViolationEvent?': KeyIntegrityViolationEventSchema.describe(
    'A cryptographic key including user installed, admin installed and system maintained private key is determined to be corrupted due to storage corruption, hardware failure or some OS issue. Part of SECURITY_LOGS.',
  ),
  'keyguardDismissAuthAttemptEvent?': KeyguardDismissAuthAttemptEventSchema.describe(
    'An attempt was made to unlock the device. Part of SECURITY_LOGS.',
  ),
  'keyguardDismissedEvent?': KeyguardDismissedEventSchema.describe(
    'The keyguard was dismissed. Part of SECURITY_LOGS.',
  ),
  'keyguardSecuredEvent?': KeyguardSecuredEventSchema.describe(
    'The device was locked either by user or timeout. Part of SECURITY_LOGS.',
  ),
  'logBufferSizeCriticalEvent?': LogBufferSizeCriticalEventSchema.describe(
    'The audit log buffer has reached 90% of its capacity, therefore older events may be dropped. Part of SECURITY_LOGS.',
  ),
  'loggingStartedEvent?': LoggingStartedEventSchema.describe(
    'usageLog policy has been enabled. Part of SECURITY_LOGS.',
  ),
  'loggingStoppedEvent?': LoggingStoppedEventSchema.describe(
    'usageLog policy has been disabled. Part of SECURITY_LOGS.',
  ),
  'mediaMountEvent?': MediaMountEventSchema.describe(
    'Removable media was mounted. Part of SECURITY_LOGS.',
  ),
  'mediaUnmountEvent?': MediaUnmountEventSchema.describe(
    'Removable media was unmounted. Part of SECURITY_LOGS.',
  ),
  'osShutdownEvent?': OsShutdownEventSchema.describe('Device was shutdown. Part of SECURITY_LOGS.'),
  'osStartupEvent?': OsStartupEventSchema.describe('Device was started. Part of SECURITY_LOGS.'),
  'remoteLockEvent?': RemoteLockEventSchema.describe(
    'The device or profile has been remotely locked via the LOCK command. Part of SECURITY_LOGS.',
  ),
  'wipeFailureEvent?': WipeFailureEventSchema.describe(
    'The work profile or company-owned device failed to wipe when requested. This could be user initiated or admin initiated e.g. delete was received. Part of SECURITY_LOGS.',
  ),
}).describe('An event logged on the device.')

export type UsageLogEvent = typeof UsageLogEventSchema.infer

export const BatchUsageLogEventsSchema = type({
  'device?': type('string').describe(
    'The name of the device in the form ‘enterprises/{enterpriseId}/devices/{deviceId}’',
  ),
  'retrievalTime?': type('string').describe(
    'The device timestamp when the batch of events were collected from the device.',
  ),
  'usageLogEvents?': type(UsageLogEventSchema)
    .array()
    .describe(
      'The list of UsageLogEvent that were reported by the device, sorted chronologically by the event time.',
    ),
  'user?': type('string').describe(
    'The resource name of the user that owns this device in the form ‘enterprises/{enterpriseId}/users/{userId}’.',
  ),
}).describe('Batched event logs of events from the device.')

export type BatchUsageLogEvents = typeof BatchUsageLogEventsSchema.infer

export const BlockActionSchema = type({
  'blockAfterDays?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of days the policy is non-compliant before the device or work profile is blocked. To block access immediately, set to 0. blockAfterDays must be less than wipeAfterDays.',
  ),
  'blockScope?': type(
    "'BLOCK_SCOPE_UNSPECIFIED' | 'BLOCK_SCOPE_WORK_PROFILE' | 'BLOCK_SCOPE_DEVICE'",
  ).describe(
    'Specifies the scope of this BlockAction. Only applicable to devices that are company-owned.',
  ),
}).describe(
  'An action to block access to apps and data on a fully managed device or in a work profile. This action also triggers a device or work profile to displays a user-facing notification with information (where possible) on how to correct the compliance issue. Note: wipeAction must also be specified.',
)

export type BlockAction = typeof BlockActionSchema.infer

export const ChoosePrivateKeyRuleSchema = type({
  'packageNames?': type('string[]').describe(
    'The package names to which this rule applies. The hash of the signing certificate for each app is verified against the hash provided by Play. If no package names are specified, then the alias is provided to all apps that call KeyChain.choosePrivateKeyAlias (https://developer.android.com/reference/android/security/KeyChain#choosePrivateKeyAlias%28android.app.Activity,%20android.security.KeyChainAliasCallback,%20java.lang.String[],%20java.security.Principal[],%20java.lang.String,%20int,%20java.lang.String%29) or any overloads (but not without calling KeyChain.choosePrivateKeyAlias, even on Android 11 and above). Any app with the same Android UID as a package specified here will have access when they call KeyChain.choosePrivateKeyAlias.',
  ),
  'privateKeyAlias?': type('string').describe('The alias of the private key to be used.'),
  'urlPattern?': type('string').describe(
    'The URL pattern to match against the URL of the request. If not set or empty, it matches all URLs. This uses the regular expression syntax of java.util.regex.Pattern.',
  ),
}).describe(
  "Controls apps' access to private keys. The rule determines which private key, if any, Android Device Policy grants to the specified app. Access is granted either when the app calls KeyChain.choosePrivateKeyAlias (https://developer.android.com/reference/android/security/KeyChain#choosePrivateKeyAlias%28android.app.Activity,%20android.security.KeyChainAliasCallback,%20java.lang.String[],%20java.security.Principal[],%20java.lang.String,%20int,%20java.lang.String%29) (or any overloads) to request a private key alias for a given URL, or for rules that are not URL-specific (that is, if urlPattern is not set, or set to the empty string or .*) on Android 11 and above, directly so that the app can call KeyChain.getPrivateKey (https://developer.android.com/reference/android/security/KeyChain#getPrivateKey%28android.content.Context,%20java.lang.String%29), without first having to call KeyChain.choosePrivateKeyAlias.When an app calls KeyChain.choosePrivateKeyAlias if more than one choosePrivateKeyRules matches, the last matching rule defines which key alias to return.",
)

export type ChoosePrivateKeyRule = typeof ChoosePrivateKeyRuleSchema.infer

export const ClearAppsDataParamsSchema = type({
  'packageNames?': type('string[]').describe(
    'The package names of the apps whose data will be cleared when the command is executed.',
  ),
}).describe(
  'Parameters associated with the CLEAR_APP_DATA command to clear the data of specified apps from the device.',
)

export type ClearAppsDataParams = typeof ClearAppsDataParamsSchema.infer

export const PerAppResultSchema = type({
  'clearingResult?': type(
    "'CLEARING_RESULT_UNSPECIFIED' | 'SUCCESS' | 'APP_NOT_FOUND' | 'APP_PROTECTED' | 'API_LEVEL'",
  ).describe('The result of an attempt to clear the data of a single app.'),
}).describe('The result of an attempt to clear the data of a single app.')

export type PerAppResult = typeof PerAppResultSchema.infer

export const ClearAppsDataStatusSchema = type({
  'results?': type({ '[string]': PerAppResultSchema }).describe(
    'The per-app results, a mapping from package names to the respective clearing result.',
  ),
}).describe(
  'Status of the CLEAR_APP_DATA command to clear the data of specified apps from the device.',
)

export type ClearAppsDataStatus = typeof ClearAppsDataStatusSchema.infer

export const CommandSchema = type({
  'clearAppsDataParams?': ClearAppsDataParamsSchema.describe(
    'Parameters for the CLEAR_APP_DATA command to clear the data of specified apps from the device. See ClearAppsDataParams. If this is set, then it is suggested that type should not be set. In this case, the server automatically sets it to CLEAR_APP_DATA. It is also acceptable to explicitly set type to CLEAR_APP_DATA.',
  ),
  'clearAppsDataStatus?': ClearAppsDataStatusSchema.describe(
    'Output only. Status of the CLEAR_APP_DATA command to clear the data of specified apps from the device. See ClearAppsDataStatus.',
  ),
  'createTime?': type('string').describe(
    'The timestamp at which the command was created. The timestamp is automatically generated by the server.',
  ),
  'duration?': type('string').describe(
    'The duration for which the command is valid. The command will expire if not executed by the device during this time. The default duration if unspecified is ten minutes. There is no maximum duration.',
  ),
  'errorCode?': type(
    "'COMMAND_ERROR_CODE_UNSPECIFIED' | 'UNKNOWN' | 'API_LEVEL' | 'MANAGEMENT_MODE' | 'INVALID_VALUE' | 'UNSUPPORTED'",
  ).describe(
    'If the command failed, an error code explaining the failure. This is not set when the command is cancelled by the caller.',
  ),
  'newPassword?': type('string').describe(
    'For commands of type RESET_PASSWORD, optionally specifies the new password.',
  ),
  'resetPasswordFlags?': type(
    "'RESET_PASSWORD_FLAG_UNSPECIFIED' | 'REQUIRE_ENTRY' | 'DO_NOT_ASK_CREDENTIALS_ON_BOOT' | 'LOCK_NOW'",
  )
    .array()
    .describe('For commands of type RESET_PASSWORD, optionally specifies flags.'),
  'type?': type(
    "'COMMAND_TYPE_UNSPECIFIED' | 'LOCK' | 'RESET_PASSWORD' | 'REBOOT' | 'RELINQUISH_OWNERSHIP' | 'CLEAR_APP_DATA'",
  ).describe('The type of the command.'),
  'userName?': type('string').describe(
    'The resource name of the user that owns the device in the form enterprises/{enterpriseId}/users/{userId}. This is automatically generated by the server based on the device the command is sent to.',
  ),
}).describe('A command.')

export type Command = typeof CommandSchema.infer

export const CommonCriteriaModeInfoSchema = type({
  'commonCriteriaModeStatus?': type(
    "'COMMON_CRITERIA_MODE_STATUS_UNKNOWN' | 'COMMON_CRITERIA_MODE_DISABLED' | 'COMMON_CRITERIA_MODE_ENABLED'",
  ).describe('Whether Common Criteria Mode is enabled.'),
}).describe(
  "Information about Common Criteria Mode—security standards defined in the Common Criteria for Information Technology Security Evaluation (https://www.commoncriteriaportal.org/) (CC).This information is only available if statusReportingSettings.commonCriteriaModeEnabled is true in the device's policy.",
)

export type CommonCriteriaModeInfo = typeof CommonCriteriaModeInfoSchema.infer

export const NonComplianceDetailConditionSchema = type({
  'nonComplianceReason?': type(
    "'NON_COMPLIANCE_REASON_UNSPECIFIED' | 'API_LEVEL' | 'MANAGEMENT_MODE' | 'USER_ACTION' | 'INVALID_VALUE' | 'APP_NOT_INSTALLED' | 'UNSUPPORTED' | 'APP_INSTALLED' | 'PENDING' | 'APP_INCOMPATIBLE' | 'APP_NOT_UPDATED'",
  ).describe(
    'The reason the device is not in compliance with the setting. If not set, then this condition matches any reason.',
  ),
  'packageName?': type('string').describe(
    "The package name of the app that's out of compliance. If not set, then this condition matches any package name.",
  ),
  'settingName?': type('string').describe(
    'The name of the policy setting. This is the JSON field name of a top-level Policy field. If not set, then this condition matches any setting name.',
  ),
}).describe(
  'A compliance rule condition which is satisfied if there exists any matching NonComplianceDetail for the device. A NonComplianceDetail matches a NonComplianceDetailCondition if all the fields which are set within the NonComplianceDetailCondition match the corresponding NonComplianceDetail fields.',
)

export type NonComplianceDetailCondition = typeof NonComplianceDetailConditionSchema.infer

export const ComplianceRuleSchema = type({
  'apiLevelCondition?': ApiLevelConditionSchema.describe(
    "A condition which is satisfied if the Android Framework API level on the device doesn't meet a minimum requirement.",
  ),
  'disableApps?': type('boolean').describe(
    'If set to true, the rule includes a mitigating action to disable apps so that the device is effectively disabled, but app data is preserved. If the device is running an app in locked task mode, the app will be closed and a UI showing the reason for non-compliance will be displayed.',
  ),
  'nonComplianceDetailCondition?': NonComplianceDetailConditionSchema.describe(
    'A condition which is satisfied if there exists any matching NonComplianceDetail for the device.',
  ),
  'packageNamesToDisable?': type('string[]').describe(
    'If set, the rule includes a mitigating action to disable apps specified in the list, but app data is preserved.',
  ),
}).describe(
  'A rule declaring which mitigating actions to take when a device is not compliant with its policy. For every rule, there is always an implicit mitigating action to set policy_compliant to false for the Device resource, and display a message on the device indicating that the device is not compliant with its policy. Other mitigating actions may optionally be taken as well, depending on the field values in the rule.',
)

export type ComplianceRule = typeof ComplianceRuleSchema.infer

export const ContactInfoSchema = type({
  'contactEmail?': type('string').describe(
    'Email address for a point of contact, which will be used to send important announcements related to managed Google Play.',
  ),
  'dataProtectionOfficerEmail?': type('string').describe(
    'The email of the data protection officer. The email is validated but not verified.',
  ),
  'dataProtectionOfficerName?': type('string').describe('The name of the data protection officer.'),
  'dataProtectionOfficerPhone?': type('string').describe(
    'The phone number of the data protection officer The phone number is validated but not verified.',
  ),
  'euRepresentativeEmail?': type('string').describe(
    'The email of the EU representative. The email is validated but not verified.',
  ),
  'euRepresentativeName?': type('string').describe('The name of the EU representative.'),
  'euRepresentativePhone?': type('string').describe(
    'The phone number of the EU representative. The phone number is validated but not verified.',
  ),
}).describe('Contact details for managed Google Play enterprises.')

export type ContactInfo = typeof ContactInfoSchema.infer

export const ContentProviderEndpointSchema = type({
  'packageName?': type('string').describe('This feature is not generally available.'),
  'signingCertsSha256?': type('string[]').describe(
    'Required. This feature is not generally available.',
  ),
  'uri?': type('string').describe('This feature is not generally available.'),
}).describe('This feature is not generally available.')

export type ContentProviderEndpoint = typeof ContentProviderEndpointSchema.infer

export const CrossProfilePoliciesSchema = type({
  'crossProfileCopyPaste?': type(
    "'CROSS_PROFILE_COPY_PASTE_UNSPECIFIED' | 'COPY_FROM_WORK_TO_PERSONAL_DISALLOWED' | 'CROSS_PROFILE_COPY_PASTE_ALLOWED'",
  ).describe(
    'Whether text copied from one profile (personal or work) can be pasted in the other profile.',
  ),
  'crossProfileDataSharing?': type(
    "'CROSS_PROFILE_DATA_SHARING_UNSPECIFIED' | 'CROSS_PROFILE_DATA_SHARING_DISALLOWED' | 'DATA_SHARING_FROM_WORK_TO_PERSONAL_DISALLOWED' | 'CROSS_PROFILE_DATA_SHARING_ALLOWED'",
  ).describe(
    'Whether data from one profile (personal or work) can be shared with apps in the other profile. Specifically controls simple data sharing via intents. Management of other cross-profile communication channels, such as contact search, copy/paste, or connected work & personal apps, are configured separately.',
  ),
  'showWorkContactsInPersonalProfile?': type(
    "'SHOW_WORK_CONTACTS_IN_PERSONAL_PROFILE_UNSPECIFIED' | 'SHOW_WORK_CONTACTS_IN_PERSONAL_PROFILE_DISALLOWED' | 'SHOW_WORK_CONTACTS_IN_PERSONAL_PROFILE_ALLOWED'",
  ).describe(
    'Whether contacts stored in the work profile can be shown in personal profile contact searches and incoming calls.',
  ),
  'workProfileWidgetsDefault?': type(
    "'WORK_PROFILE_WIDGETS_DEFAULT_UNSPECIFIED' | 'WORK_PROFILE_WIDGETS_DEFAULT_ALLOWED' | 'WORK_PROFILE_WIDGETS_DEFAULT_DISALLOWED'",
  ).describe(
    'Specifies the default behaviour for work profile widgets. If the policy does not specify work_profile_widgets for a specific application, it will behave according to the value specified here.',
  ),
}).describe('Cross-profile policies applied on the device.')

export type CrossProfilePolicies = typeof CrossProfilePoliciesSchema.infer

export const DateSchema = type({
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
  'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: A full date, with non-zero year, month, and day values. A month and day, with a zero year (for example, an anniversary). A year on its own, with a zero month and a zero day. A year and month, with a zero day (for example, a credit card expiration date).Related types: google.type.TimeOfDay google.type.DateTime google.protobuf.Timestamp',
)

export type Date = typeof DateSchema.infer

export const PasswordRequirementsSchema = type({
  'maximumFailedPasswordsForWipe?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Number of incorrect device-unlock passwords that can be entered before a device is wiped. A value of 0 means there is no restriction.',
  ),
  'passwordExpirationTimeout?': type('string').describe('Password expiration timeout.'),
  'passwordHistoryLength?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    "The length of the password history. After setting this field, the user won't be able to enter a new password that is the same as any password in the history. A value of 0 means there is no restriction.",
  ),
  'passwordMinimumLength?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The minimum allowed password length. A value of 0 means there is no restriction. Only enforced when password_quality is NUMERIC, NUMERIC_COMPLEX, ALPHABETIC, ALPHANUMERIC, or COMPLEX.',
  ),
  'passwordMinimumLetters?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Minimum number of letters required in the password. Only enforced when password_quality is COMPLEX.',
  ),
  'passwordMinimumLowerCase?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Minimum number of lower case letters required in the password. Only enforced when password_quality is COMPLEX.',
  ),
  'passwordMinimumNonLetter?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Minimum number of non-letter characters (numerical digits or symbols) required in the password. Only enforced when password_quality is COMPLEX.',
  ),
  'passwordMinimumNumeric?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Minimum number of numerical digits required in the password. Only enforced when password_quality is COMPLEX.',
  ),
  'passwordMinimumSymbols?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Minimum number of symbols required in the password. Only enforced when password_quality is COMPLEX.',
  ),
  'passwordMinimumUpperCase?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Minimum number of upper case letters required in the password. Only enforced when password_quality is COMPLEX.',
  ),
  'passwordQuality?': type(
    "'PASSWORD_QUALITY_UNSPECIFIED' | 'BIOMETRIC_WEAK' | 'SOMETHING' | 'NUMERIC' | 'NUMERIC_COMPLEX' | 'ALPHABETIC' | 'ALPHANUMERIC' | 'COMPLEX' | 'COMPLEXITY_LOW' | 'COMPLEXITY_MEDIUM' | 'COMPLEXITY_HIGH'",
  ).describe('The required password quality.'),
  'passwordScope?': type("'SCOPE_UNSPECIFIED' | 'SCOPE_DEVICE' | 'SCOPE_PROFILE'").describe(
    'The scope that the password requirement applies to.',
  ),
  'requirePasswordUnlock?': type(
    "'REQUIRE_PASSWORD_UNLOCK_UNSPECIFIED' | 'USE_DEFAULT_DEVICE_TIMEOUT' | 'REQUIRE_EVERY_DAY'",
  ).describe(
    'The length of time after a device or work profile is unlocked using a strong form of authentication (password, PIN, pattern) that it can be unlocked using any other authentication method (e.g. fingerprint, trust agents, face). After the specified time period elapses, only strong forms of authentication can be used to unlock the device or work profile.',
  ),
  'unifiedLockSettings?': type(
    "'UNIFIED_LOCK_SETTINGS_UNSPECIFIED' | 'ALLOW_UNIFIED_WORK_AND_PERSONAL_LOCK' | 'REQUIRE_SEPARATE_WORK_LOCK'",
  ).describe(
    'Controls whether a unified lock is allowed for the device and the work profile, on devices running Android 9 and above with a work profile. This can be set only if password_scope is set to SCOPE_PROFILE, the policy will be rejected otherwise. If user has not set a separate work lock and this field is set to REQUIRE_SEPARATE_WORK_LOCK, a NonComplianceDetail is reported with nonComplianceReason set to USER_ACTION.',
  ),
}).describe('Requirements for the password used to unlock a device.')

export type PasswordRequirements = typeof PasswordRequirementsSchema.infer

export const DeviceSettingsSchema = type({
  'adbEnabled?': type('boolean').describe(
    'Whether ADB (https://developer.android.com/studio/command-line/adb.html) is enabled on the device.',
  ),
  'developmentSettingsEnabled?': type('boolean').describe(
    'Whether developer mode is enabled on the device.',
  ),
  'encryptionStatus?': type(
    "'ENCRYPTION_STATUS_UNSPECIFIED' | 'UNSUPPORTED' | 'INACTIVE' | 'ACTIVATING' | 'ACTIVE' | 'ACTIVE_DEFAULT_KEY' | 'ACTIVE_PER_USER'",
  ).describe('Encryption status from DevicePolicyManager.'),
  'isDeviceSecure?': type('boolean').describe('Whether the device is secured with PIN/password.'),
  'isEncrypted?': type('boolean').describe('Whether the storage encryption is enabled.'),
  'unknownSourcesEnabled?': type('boolean').describe(
    'Whether installing apps from unknown sources is enabled.',
  ),
  'verifyAppsEnabled?': type('boolean').describe(
    'Whether Google Play Protect verification (https://support.google.com/accounts/answer/2812853) is enforced on the device.',
  ),
}).describe('Information about security related device settings on device.')

export type DeviceSettings = typeof DeviceSettingsSchema.infer

export const UserFacingMessageSchema = type({
  'defaultMessage?': type('string').describe(
    "The default message displayed if no localized message is specified or the user's locale doesn't match with any of the localized messages. A default message must be provided if any localized messages are provided.",
  ),
  'localizedMessages?': type({ '[string]': 'string' }).describe(
    'A map containing pairs, where locale is a well-formed BCP 47 language (https://www.w3.org/International/articles/language-tags/) code, such as en-US, es-ES, or fr.',
  ),
}).describe(
  'Provides a user-facing message with locale info. The maximum message length is 4096 characters.',
)

export type UserFacingMessage = typeof UserFacingMessageSchema.infer

export const DisplaySchema = type({
  'density?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Display density expressed as dots-per-inch.',
  ),
  'displayId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Unique display id.',
  ),
  'height?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Display height in pixels.',
  ),
  'name?': type('string').describe('Name of the display.'),
  'refreshRate?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Refresh rate of the display in frames per second.',
  ),
  'state?': type("'DISPLAY_STATE_UNSPECIFIED' | 'OFF' | 'ON' | 'DOZE' | 'SUSPENDED'").describe(
    'State of the display.',
  ),
  'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Display width in pixels.',
  ),
}).describe('Device display information.')

export type Display = typeof DisplaySchema.infer

export const HardwareInfoSchema = type({
  'batteryShutdownTemperatures?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  )
    .array()
    .describe('Battery shutdown temperature thresholds in Celsius for each battery on the device.'),
  'batteryThrottlingTemperatures?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  )
    .array()
    .describe(
      'Battery throttling temperature thresholds in Celsius for each battery on the device.',
    ),
  'brand?': type('string').describe('Brand of the device. For example, Google.'),
  'cpuShutdownTemperatures?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  )
    .array()
    .describe('CPU shutdown temperature thresholds in Celsius for each CPU on the device.'),
  'cpuThrottlingTemperatures?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  )
    .array()
    .describe('CPU throttling temperature thresholds in Celsius for each CPU on the device.'),
  'deviceBasebandVersion?': type('string').describe(
    'Baseband version. For example, MDM9625_104662.22.05.34p.',
  ),
  'enterpriseSpecificId?': type('string').describe(
    'Output only. ID that uniquely identifies a personally-owned device in a particular organization. On the same physical device when enrolled with the same organization, this ID persists across setups and even factory resets. This ID is available on personally-owned devices with a work profile on devices running Android 12 and above.',
  ),
  'gpuShutdownTemperatures?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  )
    .array()
    .describe('GPU shutdown temperature thresholds in Celsius for each GPU on the device.'),
  'gpuThrottlingTemperatures?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  )
    .array()
    .describe('GPU throttling temperature thresholds in Celsius for each GPU on the device.'),
  'hardware?': type('string').describe('Name of the hardware. For example, Angler.'),
  'manufacturer?': type('string').describe('Manufacturer. For example, Motorola.'),
  'model?': type('string').describe('The model of the device. For example, Asus Nexus 7.'),
  'serialNumber?': type('string').describe('The device serial number.'),
  'skinShutdownTemperatures?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  )
    .array()
    .describe('Device skin shutdown temperature thresholds in Celsius.'),
  'skinThrottlingTemperatures?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  )
    .array()
    .describe('Device skin throttling temperature thresholds in Celsius.'),
}).describe(
  "Information about device hardware. The fields related to temperature thresholds are only available if hardwareStatusEnabled is true in the device's policy.",
)

export type HardwareInfo = typeof HardwareInfoSchema.infer

export const HardwareStatusSchema = type({
  'batteryTemperatures?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  )
    .array()
    .describe('Current battery temperatures in Celsius for each battery on the device.'),
  'cpuTemperatures?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  )
    .array()
    .describe('Current CPU temperatures in Celsius for each CPU on the device.'),
  'cpuUsages?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
    .array()
    .describe(
      'CPU usages in percentage for each core available on the device. Usage is 0 for each unplugged core. Empty array implies that CPU usage is not supported in the system.',
    ),
  'createTime?': type('string').describe('The time the measurements were taken.'),
  'fanSpeeds?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
    .array()
    .describe(
      'Fan speeds in RPM for each fan on the device. Empty array means that there are no fans or fan speed is not supported on the system.',
    ),
  'gpuTemperatures?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  )
    .array()
    .describe('Current GPU temperatures in Celsius for each GPU on the device.'),
  'skinTemperatures?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  )
    .array()
    .describe('Current device skin temperatures in Celsius.'),
}).describe(
  'Hardware status. Temperatures may be compared to the temperature thresholds available in hardwareInfo to determine hardware health.',
)

export type HardwareStatus = typeof HardwareStatusSchema.infer

export const MemoryEventSchema = type({
  'byteCount?': type('string').describe(
    'The number of free bytes in the medium, or for EXTERNAL_STORAGE_DETECTED, the total capacity in bytes of the storage medium.',
  ),
  'createTime?': type('string').describe('The creation time of the event.'),
  'eventType?': type(
    "'MEMORY_EVENT_TYPE_UNSPECIFIED' | 'RAM_MEASURED' | 'INTERNAL_STORAGE_MEASURED' | 'EXTERNAL_STORAGE_DETECTED' | 'EXTERNAL_STORAGE_REMOVED' | 'EXTERNAL_STORAGE_MEASURED'",
  ).describe('Event type.'),
}).describe('An event related to memory and storage measurements.')

export type MemoryEvent = typeof MemoryEventSchema.infer

export const MemoryInfoSchema = type({
  'totalInternalStorage?': type('string').describe('Total internal storage on device in bytes.'),
  'totalRam?': type('string').describe('Total RAM on device in bytes.'),
}).describe('Information about device memory and storage.')

export type MemoryInfo = typeof MemoryInfoSchema.infer

export const TelephonyInfoSchema = type({
  'carrierName?': type('string').describe('The carrier name associated with this SIM card.'),
  'phoneNumber?': type('string').describe('The phone number associated with this SIM card.'),
}).describe(
  'Telephony information associated with a given SIM card on the device. Only supported on fully managed devices starting from Android API level 23.',
)

export type TelephonyInfo = typeof TelephonyInfoSchema.infer

export const NetworkInfoSchema = type({
  'imei?': type('string').describe('IMEI number of the GSM device. For example, A1000031212.'),
  'meid?': type('string').describe('MEID number of the CDMA device. For example, A00000292788E1.'),
  'networkOperatorName?': type('string').describe(
    'Alphabetic name of current registered operator. For example, Vodafone.',
  ),
  'telephonyInfos?': type(TelephonyInfoSchema)
    .array()
    .describe(
      'Provides telephony information associated with each SIM card on the device. Only supported on fully managed devices starting from Android API level 23.',
    ),
  'wifiMacAddress?': type('string').describe(
    'Wi-Fi MAC address of the device. For example, 7c:11:11:11:11:11.',
  ),
}).describe('Device network info.')

export type NetworkInfo = typeof NetworkInfoSchema.infer

export const OncWifiContextSchema = type({
  'wifiGuid?': type('string').describe('The GUID of non-compliant Wi-Fi configuration.'),
}).describe('Additional context for non-compliance related to Wi-Fi configuration.')

export type OncWifiContext = typeof OncWifiContextSchema.infer

export const PasswordPoliciesContextSchema = type({
  'passwordPolicyScope?': type("'SCOPE_UNSPECIFIED' | 'SCOPE_DEVICE' | 'SCOPE_PROFILE'").describe(
    'The scope of non-compliant password.',
  ),
}).describe('Additional context for non-compliance related to password policies.')

export type PasswordPoliciesContext = typeof PasswordPoliciesContextSchema.infer

export const SpecificNonComplianceContextSchema = type({
  'oncWifiContext?': OncWifiContextSchema.describe(
    'Additional context for non-compliance related to Wi-Fi configuration. See ONC_WIFI_INVALID_VALUE and ONC_WIFI_API_LEVEL',
  ),
  'passwordPoliciesContext?': PasswordPoliciesContextSchema.describe(
    'Additional context for non-compliance related to password policies. See PASSWORD_POLICIES_PASSWORD_EXPIRED and PASSWORD_POLICIES_PASSWORD_NOT_SUFFICIENT.',
  ),
}).describe('Additional context for SpecificNonComplianceReason.')

export type SpecificNonComplianceContext = typeof SpecificNonComplianceContextSchema.infer

export const NonComplianceDetailSchema = type({
  'currentValue?': type('unknown').describe(
    'If the policy setting could not be applied, the current value of the setting on the device.',
  ),
  'fieldPath?': type('string').describe(
    'For settings with nested fields, if a particular nested field is out of compliance, this specifies the full path to the offending field. The path is formatted in the same way the policy JSON field would be referenced in JavaScript, that is: 1) For object-typed fields, the field name is followed by a dot then by a subfield name. 2) For array-typed fields, the field name is followed by the array index enclosed in brackets. For example, to indicate a problem with the url field in the externalData field in the 3rd application, the path would be applications[2].externalData.url',
  ),
  'installationFailureReason?': type(
    "'INSTALLATION_FAILURE_REASON_UNSPECIFIED' | 'INSTALLATION_FAILURE_REASON_UNKNOWN' | 'IN_PROGRESS' | 'NOT_FOUND' | 'NOT_COMPATIBLE_WITH_DEVICE' | 'NOT_APPROVED' | 'PERMISSIONS_NOT_ACCEPTED' | 'NOT_AVAILABLE_IN_COUNTRY' | 'NO_LICENSES_REMAINING' | 'NOT_ENROLLED' | 'USER_INVALID'",
  ).describe(
    "If package_name is set and the non-compliance reason is APP_NOT_INSTALLED or APP_NOT_UPDATED, the detailed reason the app can't be installed or updated.",
  ),
  'nonComplianceReason?': type(
    "'NON_COMPLIANCE_REASON_UNSPECIFIED' | 'API_LEVEL' | 'MANAGEMENT_MODE' | 'USER_ACTION' | 'INVALID_VALUE' | 'APP_NOT_INSTALLED' | 'UNSUPPORTED' | 'APP_INSTALLED' | 'PENDING' | 'APP_INCOMPATIBLE' | 'APP_NOT_UPDATED'",
  ).describe('The reason the device is not in compliance with the setting.'),
  'packageName?': type('string').describe(
    'The package name indicating which app is out of compliance, if applicable.',
  ),
  'settingName?': type('string').describe(
    'The name of the policy setting. This is the JSON field name of a top-level Policy field.',
  ),
  'specificNonComplianceContext?': SpecificNonComplianceContextSchema.describe(
    'Additional context for specific_non_compliance_reason.',
  ),
  'specificNonComplianceReason?': type(
    "'SPECIFIC_NON_COMPLIANCE_REASON_UNSPECIFIED' | 'PASSWORD_POLICIES_USER_CREDENTIALS_CONFIRMATION_REQUIRED' | 'PASSWORD_POLICIES_PASSWORD_EXPIRED' | 'PASSWORD_POLICIES_PASSWORD_NOT_SUFFICIENT' | 'ONC_WIFI_INVALID_VALUE' | 'ONC_WIFI_API_LEVEL'",
  ).describe('The policy-specific reason the device is not in compliance with the setting.'),
}).describe('Provides detail about non-compliance with a policy setting.')

export type NonComplianceDetail = typeof NonComplianceDetailSchema.infer

export const PowerManagementEventSchema = type({
  'batteryLevel?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('For BATTERY_LEVEL_COLLECTED events, the battery level as a percentage.'),
  'createTime?': type('string').describe('The creation time of the event.'),
  'eventType?': type(
    "'POWER_MANAGEMENT_EVENT_TYPE_UNSPECIFIED' | 'BATTERY_LEVEL_COLLECTED' | 'POWER_CONNECTED' | 'POWER_DISCONNECTED' | 'BATTERY_LOW' | 'BATTERY_OKAY' | 'BOOT_COMPLETED' | 'SHUTDOWN'",
  ).describe('Event type.'),
}).describe('A power management event.')

export type PowerManagementEvent = typeof PowerManagementEventSchema.infer

export const PostureDetailSchema = type({
  'advice?': type(UserFacingMessageSchema)
    .array()
    .describe(
      'Corresponding admin-facing advice to mitigate this security risk and improve the security posture of the device.',
    ),
  'securityRisk?': type(
    "'SECURITY_RISK_UNSPECIFIED' | 'UNKNOWN_OS' | 'COMPROMISED_OS' | 'HARDWARE_BACKED_EVALUATION_FAILED'",
  ).describe(
    'A specific security risk that negatively affects the security posture of the device.',
  ),
}).describe('Additional details regarding the security posture of the device.')

export type PostureDetail = typeof PostureDetailSchema.infer

export const SecurityPostureSchema = type({
  'devicePosture?': type(
    "'POSTURE_UNSPECIFIED' | 'SECURE' | 'AT_RISK' | 'POTENTIALLY_COMPROMISED'",
  ).describe("Device's security posture value."),
  'postureDetails?': type(PostureDetailSchema)
    .array()
    .describe('Additional details regarding the security posture of the device.'),
}).describe(
  'The security posture of the device, as determined by the current device state and the policies applied.',
)

export type SecurityPosture = typeof SecurityPostureSchema.infer

export const SystemUpdateInfoSchema = type({
  'updateReceivedTime?': type('string').describe(
    'The time when the update was first available. A zero value indicates that this field is not set. This field is set only if an update is available (that is, updateStatus is neither UPDATE_STATUS_UNKNOWN nor UP_TO_DATE).',
  ),
  'updateStatus?': type(
    "'UPDATE_STATUS_UNKNOWN' | 'UP_TO_DATE' | 'UNKNOWN_UPDATE_AVAILABLE' | 'SECURITY_UPDATE_AVAILABLE' | 'OS_UPDATE_AVAILABLE'",
  ).describe('The status of an update: whether an update exists and what type it is.'),
}).describe('Information about a potential pending system update.')

export type SystemUpdateInfo = typeof SystemUpdateInfoSchema.infer

export const SoftwareInfoSchema = type({
  'androidBuildNumber?': type('string').describe(
    'Android build ID string meant for displaying to the user. For example, shamu-userdebug 6.0.1 MOB30I 2756745 dev-keys.',
  ),
  'androidBuildTime?': type('string').describe('Build time.'),
  'androidDevicePolicyVersionCode?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The Android Device Policy app version code.'),
  'androidDevicePolicyVersionName?': type('string').describe(
    'The Android Device Policy app version as displayed to the user.',
  ),
  'androidVersion?': type('string').describe(
    'The user-visible Android version string. For example, 6.0.1.',
  ),
  'bootloaderVersion?': type('string').describe(
    'The system bootloader version number, e.g. 0.6.7.',
  ),
  'deviceBuildSignature?': type('string').describe(
    "SHA-256 hash of android.content.pm.Signature (https://developer.android.com/reference/android/content/pm/Signature.html) associated with the system package, which can be used to verify that the system build hasn't been modified.",
  ),
  'deviceKernelVersion?': type('string').describe(
    'Kernel version, for example, 2.6.32.9-g103d848.',
  ),
  'primaryLanguageCode?': type('string').describe(
    'An IETF BCP 47 language code for the primary locale on the device.',
  ),
  'securityPatchLevel?': type('string').describe('Security patch level, e.g. 2016-05-01.'),
  'systemUpdateInfo?': SystemUpdateInfoSchema.describe(
    'Information about a potential pending system update.',
  ),
}).describe('Information about device software.')

export type SoftwareInfo = typeof SoftwareInfoSchema.infer

export const UserSchema = type({
  'accountIdentifier?': type('string').describe(
    "A unique identifier you create for this user, such as user342 or asset#44418. This field must be set when the user is created and can't be updated. This field must not contain personally identifiable information (PII). This identifier must be 1024 characters or less; otherwise, the update policy request will fail.",
  ),
}).describe('A user belonging to an enterprise.')

export type User = typeof UserSchema.infer

export const DeviceSchema = type({
  'apiLevel?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The API level of the Android platform version running on the device.',
  ),
  'applicationReports?': type(ApplicationReportSchema)
    .array()
    .describe(
      "Reports for apps installed on the device. This information is only available when application_reports_enabled is true in the device's policy.",
    ),
  'appliedPasswordPolicies?': type(PasswordRequirementsSchema)
    .array()
    .describe(
      'The password requirements currently applied to the device. The applied requirements may be slightly different from those specified in passwordPolicies in some cases. fieldPath is set based on passwordPolicies.',
    ),
  'appliedPolicyName?': type('string').describe(
    'The name of the policy currently applied to the device.',
  ),
  'appliedPolicyVersion?': type('string').describe(
    'The version of the policy currently applied to the device.',
  ),
  'appliedState?': type(
    "'DEVICE_STATE_UNSPECIFIED' | 'ACTIVE' | 'DISABLED' | 'DELETED' | 'PROVISIONING'",
  ).describe('The state currently applied to the device.'),
  'commonCriteriaModeInfo?': CommonCriteriaModeInfoSchema.describe(
    "Information about Common Criteria Mode—security standards defined in the Common Criteria for Information Technology Security Evaluation (https://www.commoncriteriaportal.org/) (CC).This information is only available if statusReportingSettings.commonCriteriaModeEnabled is true in the device's policy.",
  ),
  'deviceSettings?': DeviceSettingsSchema.describe(
    "Device settings information. This information is only available if deviceSettingsEnabled is true in the device's policy.",
  ),
  'disabledReason?': UserFacingMessageSchema.describe(
    'If the device state is DISABLED, an optional message that is displayed on the device indicating the reason the device is disabled. This field can be modified by a patch request.',
  ),
  'displays?': type(DisplaySchema)
    .array()
    .describe(
      "Detailed information about displays on the device. This information is only available if displayInfoEnabled is true in the device's policy.",
    ),
  'enrollmentTime?': type('string').describe('The time of device enrollment.'),
  'enrollmentTokenData?': type('string').describe(
    'If the device was enrolled with an enrollment token with additional data provided, this field contains that data.',
  ),
  'enrollmentTokenName?': type('string').describe(
    'If the device was enrolled with an enrollment token, this field contains the name of the token.',
  ),
  'hardwareInfo?': HardwareInfoSchema.describe('Detailed information about the device hardware.'),
  'hardwareStatusSamples?': type(HardwareStatusSchema)
    .array()
    .describe(
      "Hardware status samples in chronological order. This information is only available if hardwareStatusEnabled is true in the device's policy.",
    ),
  'lastPolicyComplianceReportTime?': type('string').describe('Deprecated.'),
  'lastPolicySyncTime?': type('string').describe('The last time the device fetched its policy.'),
  'lastStatusReportTime?': type('string').describe(
    'The last time the device sent a status report.',
  ),
  'managementMode?': type(
    "'MANAGEMENT_MODE_UNSPECIFIED' | 'DEVICE_OWNER' | 'PROFILE_OWNER'",
  ).describe(
    'The type of management mode Android Device Policy takes on the device. This influences which policy settings are supported.',
  ),
  'memoryEvents?': type(MemoryEventSchema)
    .array()
    .describe(
      "Events related to memory and storage measurements in chronological order. This information is only available if memoryInfoEnabled is true in the device's policy.",
    ),
  'memoryInfo?': MemoryInfoSchema.describe(
    'Memory information: contains information about device memory and storage.',
  ),
  'name?': type('string').describe(
    'The name of the device in the form enterprises/{enterpriseId}/devices/{deviceId}.',
  ),
  'networkInfo?': NetworkInfoSchema.describe(
    "Device network information. This information is only available if networkInfoEnabled is true in the device's policy.",
  ),
  'nonComplianceDetails?': type(NonComplianceDetailSchema)
    .array()
    .describe('Details about policy settings that the device is not compliant with.'),
  'ownership?': type("'OWNERSHIP_UNSPECIFIED' | 'COMPANY_OWNED' | 'PERSONALLY_OWNED'").describe(
    'Ownership of the managed device.',
  ),
  'policyCompliant?': type('boolean').describe('Whether the device is compliant with its policy.'),
  'policyName?': type('string').describe(
    "The name of the policy applied to the device, in the form enterprises/{enterpriseId}/policies/{policyId}. If not specified, the policy_name for the device's user is applied. This field can be modified by a patch request. You can specify only the policyId when calling enterprises.devices.patch, as long as the policyId doesn’t contain any slashes. The rest of the policy name is inferred.",
  ),
  'powerManagementEvents?': type(PowerManagementEventSchema)
    .array()
    .describe(
      "Power management events on the device in chronological order. This information is only available if powerManagementEventsEnabled is true in the device's policy.",
    ),
  'previousDeviceNames?': type('string[]').describe(
    'If the same physical device has been enrolled multiple times, this field contains its previous device names. The serial number is used as the unique identifier to determine if the same physical device has enrolled previously. The names are in chronological order.',
  ),
  'securityPosture?': SecurityPostureSchema.describe(
    "Device's security posture value that reflects how secure the device is.",
  ),
  'softwareInfo?': SoftwareInfoSchema.describe(
    "Detailed information about the device software. This information is only available if softwareInfoEnabled is true in the device's policy.",
  ),
  'state?': type(
    "'DEVICE_STATE_UNSPECIFIED' | 'ACTIVE' | 'DISABLED' | 'DELETED' | 'PROVISIONING'",
  ).describe(
    'The state to be applied to the device. This field can be modified by a patch request. Note that when calling enterprises.devices.patch, ACTIVE and DISABLED are the only allowable values. To enter the device into a DELETED state, call enterprises.devices.delete.',
  ),
  'systemProperties?': type({ '[string]': 'string' }).describe(
    "Map of selected system properties name and value related to the device. This information is only available if systemPropertiesEnabled is true in the device's policy.",
  ),
  'user?': UserSchema.describe('The user who owns the device.'),
  'userName?': type('string').describe(
    'The resource name of the user that owns this device in the form enterprises/{enterpriseId}/users/{userId}.',
  ),
}).describe(
  "A device owned by an enterprise. Unless otherwise noted, all fields are read-only and can't be modified by enterprises.devices.patch.",
)

export type Device = typeof DeviceSchema.infer

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); } ',
)

export type Empty = typeof EmptySchema.infer

export const EnrollmentTokenSchema = type({
  'additionalData?': type('string').describe(
    'Optional, arbitrary data associated with the enrollment token. This could contain, for example, the ID of an org unit the device is assigned to after enrollment. After a device enrolls with the token, this data will be exposed in the enrollment_token_data field of the Device resource. The data must be 1024 characters or less; otherwise, the creation request will fail.',
  ),
  'allowPersonalUsage?': type(
    "'ALLOW_PERSONAL_USAGE_UNSPECIFIED' | 'PERSONAL_USAGE_ALLOWED' | 'PERSONAL_USAGE_DISALLOWED'",
  ).describe(
    'Controls whether personal usage is allowed on a device provisioned with this enrollment token.For company-owned devices: Enabling personal usage allows the user to set up a work profile on the device. Disabling personal usage requires the user provision the device as a fully managed device.For personally-owned devices: Enabling personal usage allows the user to set up a work profile on the device. Disabling personal usage will prevent the device from provisioning. Personal usage cannot be disabled on personally-owned device.',
  ),
  'duration?': type('string').describe(
    'The length of time the enrollment token is valid, ranging from 1 minute to Durations.MAX_VALUE (https://developers.google.com/protocol-buffers/docs/reference/java/com/google/protobuf/util/Durations.html#MAX_VALUE), approximately 10,000 years. If not specified, the default duration is 1 hour. Please note that if requested duration causes the resulting expiration_timestamp to exceed Timestamps.MAX_VALUE (https://developers.google.com/protocol-buffers/docs/reference/java/com/google/protobuf/util/Timestamps.html#MAX_VALUE), then expiration_timestamp is coerced to Timestamps.MAX_VALUE.',
  ),
  'expirationTimestamp?': type('string').describe(
    'The expiration time of the token. This is a read-only field generated by the server.',
  ),
  'name?': type('string').describe(
    'The name of the enrollment token, which is generated by the server during creation, in the form enterprises/{enterpriseId}/enrollmentTokens/{enrollmentTokenId}.',
  ),
  'oneTimeOnly?': type('boolean').describe(
    'Whether the enrollment token is for one time use only. If the flag is set to true, only one device can use it for registration.',
  ),
  'policyName?': type('string').describe(
    'The name of the policy initially applied to the enrolled device, in the form enterprises/{enterpriseId}/policies/{policyId}. If not specified, the policy_name for the device’s user is applied. If user_name is also not specified, enterprises/{enterpriseId}/policies/default is applied by default. When updating this field, you can specify only the policyId as long as the policyId doesn’t contain any slashes. The rest of the policy name will be inferred.',
  ),
  'qrCode?': type('string').describe(
    'A JSON string whose UTF-8 representation can be used to generate a QR code to enroll a device with this enrollment token. To enroll a device using NFC, the NFC record must contain a serialized java.util.Properties representation of the properties in the JSON.',
  ),
  'user?': UserSchema.describe(
    "The user associated with this enrollment token. If it's specified when the enrollment token is created and the user does not exist, the user will be created. This field must not contain personally identifiable information. Only the account_identifier field needs to be set.",
  ),
  'value?': type('string').describe(
    "The token value that's passed to the device and authorizes the device to enroll. This is a read-only field generated by the server.",
  ),
}).describe('An enrollment token.')

export type EnrollmentToken = typeof EnrollmentTokenSchema.infer

export const ExternalDataSchema = type({
  'sha256Hash?': type('string').describe(
    "The base-64 encoded SHA-256 hash of the content hosted at url. If the content doesn't match this hash, Android Device Policy won't use the data.",
  ),
  'url?': type('string').describe(
    "The absolute URL to the data, which must use either the http or https scheme. Android Device Policy doesn't provide any credentials in the GET request, so the URL must be publicly accessible. Including a long, random component in the URL may be used to prevent attackers from discovering the URL.",
  ),
}).describe(
  'Data hosted at an external location. The data is to be downloaded by Android Device Policy and verified against the hash.',
)

export type ExternalData = typeof ExternalDataSchema.infer

export const SigninDetailSchema = type({
  'allowPersonalUsage?': type(
    "'ALLOW_PERSONAL_USAGE_UNSPECIFIED' | 'PERSONAL_USAGE_ALLOWED' | 'PERSONAL_USAGE_DISALLOWED'",
  ).describe(
    'Controls whether personal usage is allowed on a device provisioned with this enrollment token.For company-owned devices: Enabling personal usage allows the user to set up a work profile on the device. Disabling personal usage requires the user provision the device as a fully managed device.For personally-owned devices: Enabling personal usage allows the user to set up a work profile on the device. Disabling personal usage will prevent the device from provisioning. Personal usage cannot be disabled on personally-owned device.',
  ),
  'qrCode?': type('string').describe(
    'A JSON string whose UTF-8 representation can be used to generate a QR code to enroll a device with this enrollment token. To enroll a device using NFC, the NFC record must contain a serialized java.util.Properties representation of the properties in the JSON. This is a read-only field generated by the server.',
  ),
  'signinEnrollmentToken?': type('string').describe(
    'An enterprise wide enrollment token used to trigger custom sign-in flow. This is a read-only field generated by the server.',
  ),
  'signinUrl?': type('string').describe(
    'Sign-in URL for authentication when device is provisioned with a sign-in enrollment token. The sign-in endpoint should finish authentication flow with a URL in the form of https://enterprise.google.com/android/enroll?et= for a successful login, or https://enterprise.google.com/android/enroll/invalid for a failed login.',
  ),
}).describe('A resource containing sign in details for an enterprise.')

export type SigninDetail = typeof SigninDetailSchema.infer

export const TermsAndConditionsSchema = type({
  'content?': UserFacingMessageSchema.describe(
    'A well-formatted HTML string. It will be parsed on the client with android.text.Html#fromHtml.',
  ),
  'header?': UserFacingMessageSchema.describe(
    'A short header which appears above the HTML content.',
  ),
}).describe('A terms and conditions page to be accepted during provisioning.')

export type TermsAndConditions = typeof TermsAndConditionsSchema.infer

export const EnterpriseSchema = type({
  'appAutoApprovalEnabled?': type('boolean').describe('Deprecated and unused.'),
  'contactInfo?': ContactInfoSchema.describe(
    'The enterprise contact info of an EMM-managed enterprise.',
  ),
  'enabledNotificationTypes?': type(
    "'NOTIFICATION_TYPE_UNSPECIFIED' | 'ENROLLMENT' | 'COMPLIANCE_REPORT' | 'STATUS_REPORT' | 'COMMAND' | 'USAGE_LOGS'",
  )
    .array()
    .describe('The types of Google Pub/Sub notifications enabled for the enterprise.'),
  'enterpriseDisplayName?': type('string').describe(
    'The name of the enterprise displayed to users. This field has a maximum length of 100 characters.',
  ),
  'logo?': ExternalDataSchema.describe(
    'An image displayed as a logo during device provisioning. Supported types are: image/bmp, image/gif, image/x-ico, image/jpeg, image/png, image/webp, image/vnd.wap.wbmp, image/x-adobe-dng.',
  ),
  'name?': type('string').describe(
    'The name of the enterprise which is generated by the server during creation, in the form enterprises/{enterpriseId}.',
  ),
  'primaryColor?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'A color in RGB format that indicates the predominant color to display in the device management app UI. The color components are stored as follows: (red << 16) | (green << 8) | blue, where the value of each component is between 0 and 255, inclusive.',
  ),
  'pubsubTopic?': type('string').describe(
    'The topic which Pub/Sub notifications are published to, in the form projects/{project}/topics/{topic}. This field is only required if Pub/Sub notifications are enabled.',
  ),
  'signinDetails?': type(SigninDetailSchema).array().describe('Sign-in details of the enterprise.'),
  'termsAndConditions?': type(TermsAndConditionsSchema)
    .array()
    .describe(
      'Terms and conditions that must be accepted when provisioning a device for this enterprise. A page of terms is generated for each value in this list.',
    ),
}).describe('The configuration applied to an enterprise.')

export type Enterprise = typeof EnterpriseSchema.infer

export const FreezePeriodSchema = type({
  'endDate?': DateSchema.describe(
    'The end date (inclusive) of the freeze period. Must be no later than 90 days from the start date. If the end date is earlier than the start date, the freeze period is considered wrapping year-end. Note: year must not be set. For example, {"month": 1,"date": 30}.',
  ),
  'startDate?': DateSchema.describe(
    'The start date (inclusive) of the freeze period. Note: year must not be set. For example, {"month": 1,"date": 30}.',
  ),
}).describe(
  'A system freeze period. When a device’s clock is within the freeze period, all incoming system updates (including security patches) are blocked and won’t be installed. When a device is outside the freeze period, normal update behavior applies. Leap years are ignored in freeze period calculations, in particular: * If Feb. 29th is set as the start or end date of a freeze period, the freeze period will start or end on Feb. 28th instead. * When a device’s system clock reads Feb. 29th, it’s treated as Feb. 28th. * When calculating the number of days in a freeze period or the time between two freeze periods, Feb. 29th is ignored and not counted as a day.Note: For Freeze Periods to take effect, SystemUpdateType cannot be specified as SYSTEM_UPDATE_TYPE_UNSPECIFIED, because freeze periods require a defined policy to be specified.',
)

export type FreezePeriod = typeof FreezePeriodSchema.infer

export const IssueCommandResponseSchema = type({}).describe(
  'Response on issuing a command. This is currently empty as a placeholder.',
)

export type IssueCommandResponse = typeof IssueCommandResponseSchema.infer

export const KioskCustomizationSchema = type({
  'deviceSettings?': type(
    "'DEVICE_SETTINGS_UNSPECIFIED' | 'SETTINGS_ACCESS_ALLOWED' | 'SETTINGS_ACCESS_BLOCKED'",
  ).describe('Specifies whether the Settings app is allowed in kiosk mode.'),
  'powerButtonActions?': type(
    "'POWER_BUTTON_ACTIONS_UNSPECIFIED' | 'POWER_BUTTON_AVAILABLE' | 'POWER_BUTTON_BLOCKED'",
  ).describe(
    'Sets the behavior of a device in kiosk mode when a user presses and holds (long-presses) the Power button.',
  ),
  'statusBar?': type(
    "'STATUS_BAR_UNSPECIFIED' | 'NOTIFICATIONS_AND_SYSTEM_INFO_ENABLED' | 'NOTIFICATIONS_AND_SYSTEM_INFO_DISABLED' | 'SYSTEM_INFO_ONLY'",
  ).describe('Specifies whether system info and notifications are disabled in kiosk mode.'),
  'systemErrorWarnings?': type(
    "'SYSTEM_ERROR_WARNINGS_UNSPECIFIED' | 'ERROR_AND_WARNINGS_ENABLED' | 'ERROR_AND_WARNINGS_MUTED'",
  ).describe(
    'Specifies whether system error dialogs for crashed or unresponsive apps are blocked in kiosk mode. When blocked, the system will force-stop the app as if the user chooses the "close app" option on the UI.',
  ),
  'systemNavigation?': type(
    "'SYSTEM_NAVIGATION_UNSPECIFIED' | 'NAVIGATION_ENABLED' | 'NAVIGATION_DISABLED' | 'HOME_BUTTON_ONLY'",
  ).describe(
    'Specifies which navigation features are enabled (e.g. Home, Overview buttons) in kiosk mode.',
  ),
}).describe(
  'Settings controlling the behavior of a device in kiosk mode. To enable kiosk mode, set kioskCustomLauncherEnabled to true or specify an app in the policy with installType KIOSK.',
)

export type KioskCustomization = typeof KioskCustomizationSchema.infer

export const LaunchAppActionSchema = type({
  'packageName?': type('string').describe('Package name of app to be launched'),
}).describe('An action to launch an app.')

export type LaunchAppAction = typeof LaunchAppActionSchema.infer

export const ListDevicesResponseSchema = type({
  'devices?': type(DeviceSchema).array().describe('The list of devices.'),
  'nextPageToken?': type('string').describe(
    'If there are more results, a token to retrieve next page of results.',
  ),
}).describe('Response to a request to list devices for a given enterprise.')

export type ListDevicesResponse = typeof ListDevicesResponseSchema.infer

export const ListEnrollmentTokensResponseSchema = type({
  'enrollmentTokens?': type(EnrollmentTokenSchema)
    .array()
    .describe('The list of enrollment tokens.'),
  'nextPageToken?': type('string').describe(
    'If there are more results, a token to retrieve next page of results.',
  ),
}).describe('Response to a request to list enrollment tokens for a given enterprise.')

export type ListEnrollmentTokensResponse = typeof ListEnrollmentTokensResponseSchema.infer

export const ListEnterprisesResponseSchema = type({
  'enterprises?': type(EnterpriseSchema).array().describe('The list of enterprises.'),
  'nextPageToken?': type('string').describe(
    'If there are more results, a token to retrieve next page of results.',
  ),
}).describe('Response to a request to list enterprises.')

export type ListEnterprisesResponse = typeof ListEnterprisesResponseSchema.infer

export const StatusSchema = type({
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
  'The Status type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by gRPC (https://github.com/grpc). Each Status message contains three pieces of data: error code, error message, and error details.You can find out more about this error model and how to work with it in the API Design Guide (https://cloud.google.com/apis/design/errors).',
)

export type Status = typeof StatusSchema.infer

export const OperationSchema = type({
  'done?': type('boolean').describe(
    'If the value is false, it means the operation is still in progress. If true, the operation is completed, and either error or response is available.',
  ),
  'error?': StatusSchema.describe(
    'The error result of the operation in case of failure or cancellation.',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
  ),
  'name?': type('string').describe(
    'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the name should be a resource name ending with operations/{unique_id}.',
  ),
  'response?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'The normal response of the operation in case of success. If the original method returns no data on success, such as Delete, the response is google.protobuf.Empty. If the original method is standard Get/Create/Update, the response should be the resource. For other methods, the response should have the type XxxResponse, where Xxx is the original method name. For example, if the original method name is TakeSnapshot(), the inferred response type is TakeSnapshotResponse.',
  ),
}).describe(
  'This resource represents a long-running operation that is the result of a network API call.',
)

export type Operation = typeof OperationSchema.infer

export const ListOperationsResponseSchema = type({
  'nextPageToken?': type('string').describe('The standard List next-page token.'),
  'operations?': type(OperationSchema)
    .array()
    .describe('A list of operations that matches the specified filter in the request.'),
}).describe('The response message for Operations.ListOperations.')

export type ListOperationsResponse = typeof ListOperationsResponseSchema.infer

export const OncCertificateProviderSchema = type({
  'certificateReferences?': type('string[]').describe('This feature is not generally available.'),
  'contentProviderEndpoint?': ContentProviderEndpointSchema.describe(
    'This feature is not generally available.',
  ),
}).describe('This feature is not generally available.')

export type OncCertificateProvider = typeof OncCertificateProviderSchema.infer

export const PackageNameListSchema = type({
  'packageNames?': type('string[]').describe('A list of package names.'),
}).describe('A list of package names.')

export type PackageNameList = typeof PackageNameListSchema.infer

export const PersistentPreferredActivitySchema = type({
  'actions?': type('string[]').describe(
    "The intent actions to match in the filter. If any actions are included in the filter, then an intent's action must be one of those values for it to match. If no actions are included, the intent action is ignored.",
  ),
  'categories?': type('string[]').describe(
    'The intent categories to match in the filter. An intent includes the categories that it requires, all of which must be included in the filter in order to match. In other words, adding a category to the filter has no impact on matching unless that category is specified in the intent.',
  ),
  'receiverActivity?': type('string').describe(
    'The activity that should be the default intent handler. This should be an Android component name, e.g. com.android.enterprise.app/.MainActivity. Alternatively, the value may be the package name of an app, which causes Android Device Policy to choose an appropriate activity from the app to handle the intent.',
  ),
}).describe(
  'A default activity for handling intents that match a particular intent filter. Note: To set up a kiosk, use InstallType to KIOSK rather than use persistent preferred activities.',
)

export type PersistentPreferredActivity = typeof PersistentPreferredActivitySchema.infer

export const PersonalApplicationPolicySchema = type({
  'installType?': type("'INSTALL_TYPE_UNSPECIFIED' | 'BLOCKED' | 'AVAILABLE'").describe(
    'The type of installation to perform.',
  ),
  'packageName?': type('string').describe('The package name of the application.'),
}).describe(
  'Policies for apps in the personal profile of a company-owned device with a work profile.',
)

export type PersonalApplicationPolicy = typeof PersonalApplicationPolicySchema.infer

export const PersonalUsagePoliciesSchema = type({
  'accountTypesWithManagementDisabled?': type('string[]').describe(
    "Account types that can't be managed by the user.",
  ),
  'cameraDisabled?': type('boolean').describe(
    'If true, the camera is disabled on the personal profile.',
  ),
  'maxDaysWithWorkOff?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Controls how long the work profile can stay off. The duration must be at least 3 days.',
  ),
  'personalApplications?': type(PersonalApplicationPolicySchema)
    .array()
    .describe('Policy applied to applications in the personal profile.'),
  'personalPlayStoreMode?': type(
    "'PLAY_STORE_MODE_UNSPECIFIED' | 'BLACKLIST' | 'BLOCKLIST' | 'ALLOWLIST'",
  ).describe(
    'Used together with personalApplications to control how apps in the personal profile are allowed or blocked.',
  ),
  'screenCaptureDisabled?': type('boolean').describe(
    'If true, screen capture is disabled for all users.',
  ),
}).describe('Policies controlling personal usage on a company-owned device with a work profile.')

export type PersonalUsagePolicies = typeof PersonalUsagePoliciesSchema.infer

export const WipeActionSchema = type({
  'preserveFrp?': type('boolean').describe(
    'Whether the factory-reset protection data is preserved on the device. This setting doesn’t apply to work profiles.',
  ),
  'wipeAfterDays?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of days the policy is non-compliant before the device or work profile is wiped. wipeAfterDays must be greater than blockAfterDays.',
  ),
}).describe(
  'An action to reset a company owned device or delete a work profile. Note: blockAction must also be specified.',
)

export type WipeAction = typeof WipeActionSchema.infer

export const PolicyEnforcementRuleSchema = type({
  'blockAction?': BlockActionSchema.describe(
    'An action to block access to apps and data on a company owned device or in a work profile. This action also triggers a user-facing notification with information (where possible) on how to correct the compliance issue. Note: wipeAction must also be specified.',
  ),
  'settingName?': type('string').describe(
    'The top-level policy to enforce. For example, applications or passwordPolicies.',
  ),
  'wipeAction?': WipeActionSchema.describe(
    'An action to reset a company owned device or delete a work profile. Note: blockAction must also be specified.',
  ),
}).describe(
  'A rule that defines the actions to take if a device or work profile is not compliant with the policy specified in settingName.',
)

export type PolicyEnforcementRule = typeof PolicyEnforcementRuleSchema.infer

export const ProxyInfoSchema = type({
  'excludedHosts?': type('string[]').describe(
    'For a direct proxy, the hosts for which the proxy is bypassed. The host names may contain wildcards such as *.example.com.',
  ),
  'host?': type('string').describe('The host of the direct proxy.'),
  'pacUri?': type('string').describe('The URI of the PAC script used to configure the proxy.'),
  'port?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The port of the direct proxy.',
  ),
}).describe(
  'Configuration info for an HTTP proxy. For a direct proxy, set the host, port, and excluded_hosts fields. For a PAC script proxy, set the pac_uri field.',
)

export type ProxyInfo = typeof ProxyInfoSchema.infer

export const SetupActionSchema = type({
  'description?': UserFacingMessageSchema.describe('Description of this action.'),
  'launchApp?': LaunchAppActionSchema.describe(
    'An action to launch an app. The app will be launched with an intent containing an extra with key com.google.android.apps.work.clouddpc.EXTRA_LAUNCHED_AS_SETUP_ACTION set to the boolean value true to indicate that this is a setup action flow. If SetupAction references an app, the corresponding installType in the application policy must be set as REQUIRED_FOR_SETUP or said setup will fail.',
  ),
  'title?': UserFacingMessageSchema.describe('Title of this action.'),
}).describe('An action executed during setup.')

export type SetupAction = typeof SetupActionSchema.infer

export const StatusReportingSettingsSchema = type({
  'applicationReportingSettings?': ApplicationReportingSettingsSchema.describe(
    'Application reporting settings. Only applicable if application_reports_enabled is true.',
  ),
  'applicationReportsEnabled?': type('boolean').describe('Whether app reports are enabled.'),
  'commonCriteriaModeEnabled?': type('boolean').describe(
    'Whether Common Criteria Mode reporting is enabled.',
  ),
  'deviceSettingsEnabled?': type('boolean').describe(
    'Whether device settings reporting is enabled.',
  ),
  'displayInfoEnabled?': type('boolean').describe(
    'Whether displays reporting is enabled. Report data is not available for personally owned devices with work profiles.',
  ),
  'hardwareStatusEnabled?': type('boolean').describe(
    'Whether hardware status reporting is enabled. Report data is not available for personally owned devices with work profiles.',
  ),
  'memoryInfoEnabled?': type('boolean').describe('Whether memory event reporting is enabled.'),
  'networkInfoEnabled?': type('boolean').describe('Whether network info reporting is enabled.'),
  'powerManagementEventsEnabled?': type('boolean').describe(
    'Whether power management event reporting is enabled. Report data is not available for personally owned devices with work profiles.',
  ),
  'softwareInfoEnabled?': type('boolean').describe('Whether software info reporting is enabled.'),
  'systemPropertiesEnabled?': type('boolean').describe(
    'Whether system properties reporting is enabled.',
  ),
}).describe('Settings controlling the behavior of status reports.')

export type StatusReportingSettings = typeof StatusReportingSettingsSchema.infer

export const SystemUpdateSchema = type({
  'endMinutes?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "If the type is WINDOWED, the end of the maintenance window, measured as the number of minutes after midnight in device's local time. This value must be between 0 and 1439, inclusive. If this value is less than start_minutes, then the maintenance window spans midnight. If the maintenance window specified is smaller than 30 minutes, the actual window is extended to 30 minutes beyond the start time.",
  ),
  'freezePeriods?': type(FreezePeriodSchema)
    .array()
    .describe(
      'An annually repeating time period in which over-the-air (OTA) system updates are postponed to freeze the OS version running on a device. To prevent freezing the device indefinitely, each freeze period must be separated by at least 60 days.',
    ),
  'startMinutes?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "If the type is WINDOWED, the start of the maintenance window, measured as the number of minutes after midnight in the device's local time. This value must be between 0 and 1439, inclusive.",
  ),
  'type?': type(
    "'SYSTEM_UPDATE_TYPE_UNSPECIFIED' | 'AUTOMATIC' | 'WINDOWED' | 'POSTPONE'",
  ).describe('The type of system update to configure.'),
}).describe('Configuration for managing system updates')

export type SystemUpdate = typeof SystemUpdateSchema.infer

export const UsageLogSchema = type({
  'enabledLogTypes?': type("'LOG_TYPE_UNSPECIFIED' | 'SECURITY_LOGS' | 'NETWORK_ACTIVITY_LOGS'")
    .array()
    .describe(
      'Specifies which log types are enabled. Note that users will receive on-device messaging when usage logging is enabled.',
    ),
  'uploadOnCellularAllowed?': type(
    "'LOG_TYPE_UNSPECIFIED' | 'SECURITY_LOGS' | 'NETWORK_ACTIVITY_LOGS'",
  )
    .array()
    .describe(
      'Specifies which of the enabled log types can be uploaded over mobile data. By default logs are queued for upload when the device connects to WiFi.',
    ),
}).describe(
  'Controls types of device activity logs collected from the device and reported via Pub/Sub notification (https://developers.google.com/android/management/notifications).',
)

export type UsageLog = typeof UsageLogSchema.infer

export const PolicySchema = type({
  'accountTypesWithManagementDisabled?': type('string[]').describe(
    "Account types that can't be managed by the user.",
  ),
  'addUserDisabled?': type('boolean').describe(
    'Whether adding new users and profiles is disabled.',
  ),
  'adjustVolumeDisabled?': type('boolean').describe(
    'Whether adjusting the master volume is disabled. Also mutes the device.',
  ),
  'advancedSecurityOverrides?': AdvancedSecurityOverridesSchema.describe(
    "Security policies set to secure values by default. To maintain the security posture of a device, we don't recommend overriding any of the default values.",
  ),
  'alwaysOnVpnPackage?': AlwaysOnVpnPackageSchema.describe(
    'Configuration for an always-on VPN connection. Use with vpn_config_disabled to prevent modification of this setting.',
  ),
  'androidDevicePolicyTracks?': type("'APP_TRACK_UNSPECIFIED' | 'PRODUCTION' | 'BETA'")
    .array()
    .describe(
      'The app tracks for Android Device Policy the device can access. The device receives the latest version among all accessible tracks. If no tracks are specified, then the device only uses the production track.',
    ),
  'appAutoUpdatePolicy?': type(
    "'APP_AUTO_UPDATE_POLICY_UNSPECIFIED' | 'CHOICE_TO_THE_USER' | 'NEVER' | 'WIFI_ONLY' | 'ALWAYS'",
  ).describe(
    'Recommended alternative: autoUpdateMode which is set per app, provides greater flexibility around update frequency.When autoUpdateMode is set to AUTO_UPDATE_POSTPONED or AUTO_UPDATE_HIGH_PRIORITY, this field has no effect.The app auto update policy, which controls when automatic app updates can be applied.',
  ),
  'applications?': type(ApplicationPolicySchema).array().describe('Policy applied to apps.'),
  'autoDateAndTimeZone?': type(
    "'AUTO_DATE_AND_TIME_ZONE_UNSPECIFIED' | 'AUTO_DATE_AND_TIME_ZONE_USER_CHOICE' | 'AUTO_DATE_AND_TIME_ZONE_ENFORCED'",
  ).describe(
    'Whether auto date, time, and time zone are enabled on a company-owned device. If this is set, then autoTimeRequired is ignored.',
  ),
  'autoTimeRequired?': type('boolean').describe(
    'Whether auto time is required, which prevents the user from manually setting the date and time. If autoDateAndTimeZone is set, this field is ignored.',
  ),
  'blockApplicationsEnabled?': type('boolean').describe(
    'Whether applications other than the ones configured in applications are blocked from being installed. When set, applications that were installed under a previous policy but no longer appear in the policy are automatically uninstalled.',
  ),
  'bluetoothConfigDisabled?': type('boolean').describe(
    'Whether configuring bluetooth is disabled.',
  ),
  'bluetoothContactSharingDisabled?': type('boolean').describe(
    'Whether bluetooth contact sharing is disabled.',
  ),
  'bluetoothDisabled?': type('boolean').describe(
    'Whether bluetooth is disabled. Prefer this setting over bluetooth_config_disabled because bluetooth_config_disabled can be bypassed by the user.',
  ),
  'cameraAccess?': type(
    "'CAMERA_ACCESS_UNSPECIFIED' | 'CAMERA_ACCESS_USER_CHOICE' | 'CAMERA_ACCESS_DISABLED' | 'CAMERA_ACCESS_ENFORCED'",
  ).describe(
    'Controls the use of the camera and whether the user has access to the camera access toggle.',
  ),
  'cameraDisabled?': type('boolean').describe(
    'If camera_access is set to any value other than CAMERA_ACCESS_UNSPECIFIED, this has no effect. Otherwise this field controls whether cameras are disabled: If true, all cameras are disabled, otherwise they are available. For fully managed devices this field applies for all apps on the device. For work profiles, this field applies only to apps in the work profile, and the camera access of apps outside the work profile is unaffected.',
  ),
  'cellBroadcastsConfigDisabled?': type('boolean').describe(
    'Whether configuring cell broadcast is disabled.',
  ),
  'choosePrivateKeyRules?': type(ChoosePrivateKeyRuleSchema)
    .array()
    .describe(
      "Rules for determining apps' access to private keys. See ChoosePrivateKeyRule for details.",
    ),
  'complianceRules?': type(ComplianceRuleSchema)
    .array()
    .describe(
      'Rules declaring which mitigating actions to take when a device is not compliant with its policy. When the conditions for multiple rules are satisfied, all of the mitigating actions for the rules are taken. There is a maximum limit of 100 rules. Use policy enforcement rules instead.',
    ),
  'createWindowsDisabled?': type('boolean').describe(
    'Whether creating windows besides app windows is disabled.',
  ),
  'credentialsConfigDisabled?': type('boolean').describe(
    'Whether configuring user credentials is disabled.',
  ),
  'crossProfilePolicies?': CrossProfilePoliciesSchema.describe(
    'Cross-profile policies applied on the device.',
  ),
  'dataRoamingDisabled?': type('boolean').describe('Whether roaming data services are disabled.'),
  'debuggingFeaturesAllowed?': type('boolean').describe(
    'Whether the user is allowed to enable debugging features.',
  ),
  'defaultPermissionPolicy?': type(
    "'PERMISSION_POLICY_UNSPECIFIED' | 'PROMPT' | 'GRANT' | 'DENY'",
  ).describe('The default permission policy for runtime permission requests.'),
  'deviceOwnerLockScreenInfo?': UserFacingMessageSchema.describe(
    'The device owner information to be shown on the lock screen.',
  ),
  'encryptionPolicy?': type(
    "'ENCRYPTION_POLICY_UNSPECIFIED' | 'ENABLED_WITHOUT_PASSWORD' | 'ENABLED_WITH_PASSWORD'",
  ).describe('Whether encryption is enabled'),
  'ensureVerifyAppsEnabled?': type('boolean').describe(
    'Whether app verification is force-enabled.',
  ),
  'factoryResetDisabled?': type('boolean').describe(
    'Whether factory resetting from settings is disabled.',
  ),
  'frpAdminEmails?': type('string[]').describe(
    "Email addresses of device administrators for factory reset protection. When the device is factory reset, it will require one of these admins to log in with the Google account email and password to unlock the device. If no admins are specified, the device won't provide factory reset protection.",
  ),
  'funDisabled?': type('boolean').describe(
    'Whether the user is allowed to have fun. Controls whether the Easter egg game in Settings is disabled.',
  ),
  'installAppsDisabled?': type('boolean').describe(
    'Whether user installation of apps is disabled.',
  ),
  'installUnknownSourcesAllowed?': type('boolean').describe('This field has no effect.'),
  'keyguardDisabled?': type('boolean').describe(
    'If true, this disables the Lock Screen (https://source.android.com/docs/core/display/multi_display/lock-screen) for primary and/or secondary displays.',
  ),
  'keyguardDisabledFeatures?': type(
    "'KEYGUARD_DISABLED_FEATURE_UNSPECIFIED' | 'CAMERA' | 'NOTIFICATIONS' | 'UNREDACTED_NOTIFICATIONS' | 'TRUST_AGENTS' | 'DISABLE_FINGERPRINT' | 'DISABLE_REMOTE_INPUT' | 'FACE' | 'IRIS' | 'BIOMETRICS' | 'ALL_FEATURES'",
  )
    .array()
    .describe('Disabled keyguard customizations, such as widgets.'),
  'kioskCustomLauncherEnabled?': type('boolean').describe(
    'Whether the kiosk custom launcher is enabled. This replaces the home screen with a launcher that locks down the device to the apps installed via the applications setting. Apps appear on a single page in alphabetical order. Use kioskCustomization to further configure the kiosk device behavior.',
  ),
  'kioskCustomization?': KioskCustomizationSchema.describe(
    'Settings controlling the behavior of a device in kiosk mode. To enable kiosk mode, set kioskCustomLauncherEnabled to true or specify an app in the policy with installType KIOSK.',
  ),
  'locationMode?': type(
    "'LOCATION_MODE_UNSPECIFIED' | 'HIGH_ACCURACY' | 'SENSORS_ONLY' | 'BATTERY_SAVING' | 'OFF' | 'LOCATION_USER_CHOICE' | 'LOCATION_ENFORCED' | 'LOCATION_DISABLED'",
  ).describe('The degree of location detection enabled.'),
  'longSupportMessage?': UserFacingMessageSchema.describe(
    'A message displayed to the user in the device administators settings screen.',
  ),
  'maximumTimeToLock?': type('string').describe(
    'Maximum time in milliseconds for user activity until the device locks. A value of 0 means there is no restriction.',
  ),
  'microphoneAccess?': type(
    "'MICROPHONE_ACCESS_UNSPECIFIED' | 'MICROPHONE_ACCESS_USER_CHOICE' | 'MICROPHONE_ACCESS_DISABLED' | 'MICROPHONE_ACCESS_ENFORCED'",
  ).describe(
    'Controls the use of the microphone and whether the user has access to the microphone access toggle. This applies only on fully managed devices.',
  ),
  'minimumApiLevel?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The minimum allowed Android API level.',
  ),
  'mobileNetworksConfigDisabled?': type('boolean').describe(
    'Whether configuring mobile networks is disabled.',
  ),
  'modifyAccountsDisabled?': type('boolean').describe(
    'Whether adding or removing accounts is disabled.',
  ),
  'mountPhysicalMediaDisabled?': type('boolean').describe(
    'Whether the user mounting physical external media is disabled.',
  ),
  'name?': type('string').describe(
    'The name of the policy in the form enterprises/{enterpriseId}/policies/{policyId}.',
  ),
  'networkEscapeHatchEnabled?': type('boolean').describe(
    "Whether the network escape hatch is enabled. If a network connection can't be made at boot time, the escape hatch prompts the user to temporarily connect to a network in order to refresh the device policy. After applying policy, the temporary network will be forgotten and the device will continue booting. This prevents being unable to connect to a network if there is no suitable network in the last policy and the device boots into an app in lock task mode, or the user is otherwise unable to reach device settings.Note: Setting wifiConfigDisabled to true will override this setting under specific circumstances. Please see wifiConfigDisabled for further details.",
  ),
  'networkResetDisabled?': type('boolean').describe(
    'Whether resetting network settings is disabled.',
  ),
  'oncCertificateProviders?': type(OncCertificateProviderSchema)
    .array()
    .describe('This feature is not generally available.'),
  'openNetworkConfiguration?': type({
    '[string]': type('unknown').describe('Properties of the object.'),
  }).describe('Network configuration for the device. See configure networks for more information.'),
  'outgoingBeamDisabled?': type('boolean').describe(
    'Whether using NFC to beam data from apps is disabled.',
  ),
  'outgoingCallsDisabled?': type('boolean').describe('Whether outgoing calls are disabled.'),
  'passwordPolicies?': type(PasswordRequirementsSchema)
    .array()
    .describe(
      'Password requirement policies. Different policies can be set for work profile or fully managed devices by setting the password_scope field in the policy.',
    ),
  'passwordRequirements?': PasswordRequirementsSchema.describe(
    'Password requirements. The field password_requirements.require_password_unlock must not be set. DEPRECATED - Use passwordPolicies.Note:Complexity-based values of PasswordQuality, that is, COMPLEXITY_LOW, COMPLEXITY_MEDIUM, and COMPLEXITY_HIGH, cannot be used here. unified_lock_settings cannot be used here.',
  ),
  'permissionGrants?': type(PermissionGrantSchema)
    .array()
    .describe(
      'Explicit permission or group grants or denials for all apps. These values override the default_permission_policy.',
    ),
  'permittedAccessibilityServices?': PackageNameListSchema.describe(
    "Specifies permitted accessibility services. If the field is not set, any accessibility service can be used. If the field is set, only the accessibility services in this list and the system's built-in accessibility service can be used. In particular, if the field is set to empty, only the system's built-in accessibility servicess can be used. This can be set on fully managed devices and on work profiles. When applied to a work profile, this affects both the personal profile and the work profile.",
  ),
  'permittedInputMethods?': PackageNameListSchema.describe(
    'If present, only the input methods provided by packages in this list are permitted. If this field is present, but the list is empty, then only system input methods are permitted.',
  ),
  'persistentPreferredActivities?': type(PersistentPreferredActivitySchema)
    .array()
    .describe('Default intent handler activities.'),
  'personalUsagePolicies?': PersonalUsagePoliciesSchema.describe(
    'Policies managing personal usage on a company-owned device.',
  ),
  'playStoreMode?': type("'PLAY_STORE_MODE_UNSPECIFIED' | 'WHITELIST' | 'BLACKLIST'").describe(
    'This mode controls which apps are available to the user in the Play Store and the behavior on the device when apps are removed from the policy.',
  ),
  'policyEnforcementRules?': type(PolicyEnforcementRuleSchema)
    .array()
    .describe(
      'Rules that define the behavior when a particular policy can not be applied on device',
    ),
  'preferentialNetworkService?': type(
    "'PREFERENTIAL_NETWORK_SERVICE_UNSPECIFIED' | 'PREFERENTIAL_NETWORK_SERVICE_DISABLED' | 'PREFERENTIAL_NETWORK_SERVICE_ENABLED'",
  ).describe(
    "Controls whether preferential network service is enabled on the work profile. For example, an organization may have an agreement with a carrier that all of the work data from its employees' devices will be sent via a network service dedicated for enterprise use. An example of a supported preferential network service is the enterprise slice on 5G networks. This has no effect on fully managed devices.",
  ),
  'privateKeySelectionEnabled?': type('boolean').describe(
    'Allows showing UI on a device for a user to choose a private key alias if there are no matching rules in ChoosePrivateKeyRules. For devices below Android P, setting this may leave enterprise keys vulnerable.',
  ),
  'recommendedGlobalProxy?': ProxyInfoSchema.describe(
    'The network-independent global HTTP proxy. Typically proxies should be configured per-network in open_network_configuration. However for unusual configurations like general internal filtering a global HTTP proxy may be useful. If the proxy is not accessible, network access may break. The global proxy is only a recommendation and some apps may ignore it.',
  ),
  'removeUserDisabled?': type('boolean').describe('Whether removing other users is disabled.'),
  'safeBootDisabled?': type('boolean').describe(
    'Whether rebooting the device into safe boot is disabled.',
  ),
  'screenCaptureDisabled?': type('boolean').describe('Whether screen capture is disabled.'),
  'setUserIconDisabled?': type('boolean').describe('Whether changing the user icon is disabled.'),
  'setWallpaperDisabled?': type('boolean').describe('Whether changing the wallpaper is disabled.'),
  'setupActions?': type(SetupActionSchema)
    .array()
    .describe('Action to take during the setup process. At most one action may be specified.'),
  'shareLocationDisabled?': type('boolean').describe(
    'Whether location sharing is disabled. share_location_disabled is supported for both fully managed devices and personally owned work profiles.',
  ),
  'shortSupportMessage?': UserFacingMessageSchema.describe(
    'A message displayed to the user in the settings screen wherever functionality has been disabled by the admin. If the message is longer than 200 characters it may be truncated.',
  ),
  'skipFirstUseHintsEnabled?': type('boolean').describe(
    'Flag to skip hints on the first use. Enterprise admin can enable the system recommendation for apps to skip their user tutorial and other introductory hints on first start-up.',
  ),
  'smsDisabled?': type('boolean').describe(
    'Whether sending and receiving SMS messages is disabled.',
  ),
  'statusBarDisabled?': type('boolean').describe(
    'Whether the status bar is disabled. This disables notifications, quick settings, and other screen overlays that allow escape from full-screen mode. DEPRECATED. To disable the status bar on a kiosk device, use InstallType KIOSK or kioskCustomLauncherEnabled.',
  ),
  'statusReportingSettings?': StatusReportingSettingsSchema.describe('Status reporting settings'),
  'stayOnPluggedModes?': type("'BATTERY_PLUGGED_MODE_UNSPECIFIED' | 'AC' | 'USB' | 'WIRELESS'")
    .array()
    .describe(
      "The battery plugged in modes for which the device stays on. When using this setting, it is recommended to clear maximum_time_to_lock so that the device doesn't lock itself while it stays on.",
    ),
  'systemUpdate?': SystemUpdateSchema.describe(
    'The system update policy, which controls how OS updates are applied. If the update type is WINDOWED, the update window will automatically apply to Play app updates as well.',
  ),
  'tetheringConfigDisabled?': type('boolean').describe(
    'Whether configuring tethering and portable hotspots is disabled.',
  ),
  'uninstallAppsDisabled?': type('boolean').describe(
    'Whether user uninstallation of applications is disabled. This prevents apps from being uninstalled, even those removed using applications',
  ),
  'unmuteMicrophoneDisabled?': type('boolean').describe(
    'If microphone_access is set to any value other than MICROPHONE_ACCESS_UNSPECIFIED, this has no effect. Otherwise this field controls whether microphones are disabled: If true, all microphones are disabled, otherwise they are available. This is available only on fully managed devices.',
  ),
  'usageLog?': UsageLogSchema.describe('Configuration of device activity logging.'),
  'usbFileTransferDisabled?': type('boolean').describe(
    'Whether transferring files over USB is disabled. This is supported only on company-owned devices.',
  ),
  'usbMassStorageEnabled?': type('boolean').describe('Whether USB storage is enabled. Deprecated.'),
  'version?': type('string').describe(
    'The version of the policy. This is a read-only field. The version is incremented each time the policy is updated.',
  ),
  'vpnConfigDisabled?': type('boolean').describe('Whether configuring VPN is disabled.'),
  'wifiConfigDisabled?': type('boolean').describe(
    "Whether configuring Wi-Fi access points is disabled. Note: If a network connection can't be made at boot time and configuring Wi-Fi is disabled then network escape hatch will be shown in order to refresh the device policy (see networkEscapeHatchEnabled).",
  ),
  'wifiConfigsLockdownEnabled?': type('boolean').describe('DEPRECATED - Use wifi_config_disabled.'),
}).describe(
  'A policy resource represents a group of settings that govern the behavior of a managed device and the apps installed on it.',
)

export type Policy = typeof PolicySchema.infer

export const ListPoliciesResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'If there are more results, a token to retrieve next page of results.',
  ),
  'policies?': type(PolicySchema).array().describe('The list of policies.'),
}).describe('Response to a request to list policies for a given enterprise.')

export type ListPoliciesResponse = typeof ListPoliciesResponseSchema.infer

export const WebAppIconSchema = type({
  'imageData?': type('string').describe(
    'The actual bytes of the image in a base64url encoded string (c.f. RFC4648, section 5 "Base 64 Encoding with URL and Filename Safe Alphabet"). - The image type can be png or jpg. - The image should ideally be square. - The image should ideally have a size of 512x512. ',
  ),
}).describe('An icon for a web app. Supported formats are: png, jpg and webp.')

export type WebAppIcon = typeof WebAppIconSchema.infer

export const WebAppSchema = type({
  'displayMode?': type(
    "'DISPLAY_MODE_UNSPECIFIED' | 'MINIMAL_UI' | 'STANDALONE' | 'FULL_SCREEN'",
  ).describe('The display mode of the web app.'),
  'icons?': type(WebAppIconSchema)
    .array()
    .describe('A list of icons for the web app. Must have at least one element.'),
  'name?': type('string').describe(
    'The name of the web app, which is generated by the server during creation in the form enterprises/{enterpriseId}/webApps/{packageName}.',
  ),
  'startUrl?': type('string').describe(
    'The start URL, i.e. the URL that should load when the user opens the application.',
  ),
  'title?': type('string').describe(
    'The title of the web app as displayed to the user (e.g., amongst a list of other applications, or as a label for an icon).',
  ),
  'versionCode?': type('string').describe(
    'The current version of the app.Note that the version can automatically increase during the lifetime of the web app, while Google does internal housekeeping to keep the web app up-to-date.',
  ),
}).describe('A web app.')

export type WebApp = typeof WebAppSchema.infer

export const ListWebAppsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'If there are more results, a token to retrieve next page of results.',
  ),
  'webApps?': type(WebAppSchema).array().describe('The list of web apps.'),
}).describe('Response to a request to list web apps for a given enterprise.')

export type ListWebAppsResponse = typeof ListWebAppsResponseSchema.infer

export const SignupUrlSchema = type({
  'name?': type('string').describe(
    'The name of the resource. Use this value in the signupUrl field when calling enterprises.create to complete the enterprise signup flow.',
  ),
  'url?': type('string').describe(
    "A URL where an enterprise admin can register their enterprise. The page can't be rendered in an iframe.",
  ),
}).describe('An enterprise signup URL.')

export type SignupUrl = typeof SignupUrlSchema.infer

export const WebTokenSchema = type({
  'enabledFeatures?': type(
    "'FEATURE_UNSPECIFIED' | 'PLAY_SEARCH' | 'PRIVATE_APPS' | 'WEB_APPS' | 'STORE_BUILDER' | 'MANAGED_CONFIGURATIONS' | 'ZERO_TOUCH_CUSTOMER_MANAGEMENT'",
  )
    .array()
    .describe(
      'The features to enable. Use this if you want to control exactly which feature(s) will be activated; leave empty to allow all features.Restrictions / things to note: - If no features are listed here, all features are enabled — this is the default behavior where you give access to all features to your admins. - This must not contain any FEATURE_UNSPECIFIED values. - Repeated values are ignored ',
    ),
  'name?': type('string').describe(
    'The name of the web token, which is generated by the server during creation in the form enterprises/{enterpriseId}/webTokens/{webTokenId}.',
  ),
  'parentFrameUrl?': type('string').describe(
    'The URL of the parent frame hosting the iframe with the embedded UI. To prevent XSS, the iframe may not be hosted at other URLs. The URL must use the https scheme.',
  ),
  'permissions?': type("'WEB_TOKEN_PERMISSION_UNSPECIFIED' | 'APPROVE_APPS'")
    .array()
    .describe(
      'Permissions available to an admin in the embedded UI. An admin must have all of these permissions in order to view the UI. This field is deprecated.',
    ),
  'value?': type('string').describe(
    'The token value which is used in the hosting page to generate the iframe with the embedded UI. This is a read-only field generated by the server.',
  ),
}).describe('A web token used to access the managed Google Play iframe.')

export type WebToken = typeof WebTokenSchema.infer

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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'projectId?': 'string',
      'view?': "'ENTERPRISE_VIEW_UNSPECIFIED' | 'BASIC'",
    })['~standard'],
  },
  response: { '~standard': ListEnterprisesResponseSchema['~standard'] },
})

export const postV1EnterprisesHandler = defineHandler({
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
      'agreementAccepted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'enterpriseToken?': 'string',
      'projectId?': 'string',
      'signupUrlName?': 'string',
    })['~standard'],
  },
  json: { '~standard': EnterpriseSchema['~standard'] },
  response: { '~standard': EnterpriseSchema['~standard'] },
})

export const postV1SignupUrlsHandler = defineHandler({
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
      'callbackUrl?': 'string',
      'projectId?': 'string',
    })['~standard'],
  },
  response: { '~standard': SignupUrlSchema['~standard'] },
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
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': WebAppSchema['~standard'] },
})

export const deleteV1NameHandler = defineHandler({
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
      'wipeDataFlags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'WIPE_DATA_FLAG_UNSPECIFIED' | 'PRESERVE_RESET_PROTECTION_DATA' | 'WIPE_EXTERNAL_STORAGE'",
        ).array(),
      ),
      'wipeReasonMessage?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchV1NameHandler = defineHandler({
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
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': WebAppSchema['~standard'] },
  response: { '~standard': WebAppSchema['~standard'] },
})

export const postV1NameCancelHandler = defineHandler({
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
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const postV1NameIssueCommandHandler = defineHandler({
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
    })['~standard'],
  },
  json: { '~standard': CommandSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV1ParentDevicesHandler = defineHandler({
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListDevicesResponseSchema['~standard'] },
})

export const getV1ParentEnrollmentTokensHandler = defineHandler({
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListEnrollmentTokensResponseSchema['~standard'] },
})

export const postV1ParentEnrollmentTokensHandler = defineHandler({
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
    })['~standard'],
  },
  json: { '~standard': EnrollmentTokenSchema['~standard'] },
  response: { '~standard': EnrollmentTokenSchema['~standard'] },
})

export const getV1ParentPoliciesHandler = defineHandler({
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListPoliciesResponseSchema['~standard'] },
})

export const getV1ParentWebAppsHandler = defineHandler({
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListWebAppsResponseSchema['~standard'] },
})

export const postV1ParentWebAppsHandler = defineHandler({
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
    })['~standard'],
  },
  json: { '~standard': WebAppSchema['~standard'] },
  response: { '~standard': WebAppSchema['~standard'] },
})

export const postV1ParentWebTokensHandler = defineHandler({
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
    })['~standard'],
  },
  json: { '~standard': WebTokenSchema['~standard'] },
  response: { '~standard': WebTokenSchema['~standard'] },
})

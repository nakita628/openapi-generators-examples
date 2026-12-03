import { t } from 'elysia'

export const AdbShellCommandEventSchema = t.Object(
  {
    shellCmd: t.Optional(
      t.String({
        description:
          'Shell command that was issued over ADB via "adb shell command". Redacted to empty string on organization-owned managed profile devices.',
      }),
    ),
  },
  { description: 'A shell command was issued over ADB via “adb shell command”.' },
)

export const AdbShellInteractiveEventSchema = t.Object(
  {},
  { description: 'An ADB interactive shell was opened via “adb shell”. Intentionally empty.' },
)

export const AdvancedSecurityOverridesSchema = t.Object(
  {
    commonCriteriaMode: t.Optional(
      t.UnionEnum(
        [
          'COMMON_CRITERIA_MODE_UNSPECIFIED',
          'COMMON_CRITERIA_MODE_DISABLED',
          'COMMON_CRITERIA_MODE_ENABLED',
        ],
        {
          description:
            'Controls Common Criteria Mode—security standards defined in the Common Criteria for Information Technology Security Evaluation (https://www.commoncriteriaportal.org/) (CC). Enabling Common Criteria Mode increases certain security components on a device, including AES-GCM encryption of Bluetooth Long Term Keys, and Wi-Fi configuration stores.Warning: Common Criteria Mode enforces a strict security model typically only required for IT products used in national security systems and other highly sensitive organizations. Standard device use may be affected. Only enabled if required.',
          default: undefined,
        },
      ),
    ),
    developerSettings: t.Optional(
      t.UnionEnum(
        [
          'DEVELOPER_SETTINGS_UNSPECIFIED',
          'DEVELOPER_SETTINGS_DISABLED',
          'DEVELOPER_SETTINGS_ALLOWED',
        ],
        {
          description:
            'Controls access to developer settings: developer options and safe boot. Replaces safeBootDisabled (deprecated) and debuggingFeaturesAllowed (deprecated).',
          default: undefined,
        },
      ),
    ),
    googlePlayProtectVerifyApps: t.Optional(
      t.UnionEnum(
        [
          'GOOGLE_PLAY_PROTECT_VERIFY_APPS_UNSPECIFIED',
          'VERIFY_APPS_ENFORCED',
          'VERIFY_APPS_USER_CHOICE',
        ],
        {
          description:
            'Whether Google Play Protect verification (https://support.google.com/accounts/answer/2812853) is enforced. Replaces ensureVerifyAppsEnabled (deprecated).',
          default: undefined,
        },
      ),
    ),
    personalAppsThatCanReadWorkNotifications: t.Optional(
      t.Array(t.String(), {
        description:
          'Personal apps that can read work profile notifications using a NotificationListenerService (https://developer.android.com/reference/android/service/notification/NotificationListenerService). By default, no personal apps (aside from system apps) can read work notifications. Each value in the list must be a package name.',
      }),
    ),
    untrustedAppsPolicy: t.Optional(
      t.UnionEnum(
        [
          'UNTRUSTED_APPS_POLICY_UNSPECIFIED',
          'DISALLOW_INSTALL',
          'ALLOW_INSTALL_IN_PERSONAL_PROFILE_ONLY',
          'ALLOW_INSTALL_DEVICE_WIDE',
        ],
        {
          description:
            'The policy for untrusted apps (apps from unknown sources) enforced on the device. Replaces install_unknown_sources_allowed (deprecated).',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      "Security policies set to secure values by default. To maintain the security posture of a device, we don't recommend overriding any of the default values.",
  },
)

export const AlwaysOnVpnPackageSchema = t.Object(
  {
    lockdownEnabled: t.Optional(
      t.Boolean({ description: 'Disallows networking when the VPN is not connected.' }),
    ),
    packageName: t.Optional(t.String({ description: 'The package name of the VPN app.' })),
  },
  { description: 'Configuration for an always-on VPN connection.' },
)

export const ApiLevelConditionSchema = t.Object(
  {
    minApiLevel: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "The minimum desired Android Framework API level. If the device doesn't meet the minimum requirement, this condition is satisfied. Must be greater than zero.",
      }),
    ),
  },
  {
    description:
      "A compliance rule condition which is satisfied if the Android Framework API level on the device doesn't meet a minimum requirement. There can only be one rule with this type of condition per policy.",
  },
)

export const AppProcessInfoSchema = t.Object(
  {
    apkSha256Hash: t.Optional(
      t.String({ description: 'SHA-256 hash of the base APK, in hexadecimal format.' }),
    ),
    packageNames: t.Optional(
      t.Array(t.String(), {
        description:
          'Package names of all packages that are associated with the particular user ID. In most cases, this will be a single package name, the package that has been assigned that user ID. If multiple application share a UID then all packages sharing UID will be included.',
      }),
    ),
    pid: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Process ID.',
      }),
    ),
    processName: t.Optional(t.String({ description: 'Process name.' })),
    seinfo: t.Optional(t.String({ description: 'SELinux policy info.' })),
    startTime: t.Optional(t.String({ description: 'Process start time.' })),
    uid: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'UID of the package.',
      }),
    ),
  },
  {
    description:
      'Information about a process. It contains process name, start time, app Uid, app Pid, seinfo tag, hash of the base APK.',
  },
)

export const AppProcessStartEventSchema = t.Object(
  { processInfo: t.Optional(AppProcessInfoSchema) },
  {
    description:
      'An app process was started. This is available device-wide on fully managed devices and within the work profile on organization-owned devices with a work profile.',
  },
)

export const AppTrackInfoSchema = t.Object(
  {
    trackAlias: t.Optional(
      t.String({
        description:
          'The track name associated with the trackId, set in the Play Console. The name is modifiable from Play Console.',
      }),
    ),
    trackId: t.Optional(
      t.String({
        description:
          'The unmodifiable unique track identifier, taken from the releaseTrackId in the URL of the Play Console page that displays the app’s track information.',
      }),
    ),
  },
  { description: 'Id to name association of a app track.' },
)

export const AppVersionSchema = t.Object(
  {
    production: t.Optional(
      t.Boolean({
        description: 'If the value is True, it indicates that this version is a production track.',
      }),
    ),
    trackIds: t.Optional(
      t.Array(t.String(), {
        description:
          'Track identifiers that the app version is published in. This does not include the production track (see production instead).',
      }),
    ),
    versionCode: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Unique increasing identifier for the app version.',
      }),
    ),
    versionString: t.Optional(
      t.String({
        description:
          'The string used in the Play store by the app developer to identify the version. The string is not necessarily unique or localized (for example, the string could be "1.4").',
      }),
    ),
  },
  { description: 'This represents a single version of the app.' },
)

export const ManagedPropertyEntrySchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'The human-readable name of the value. Localized.' })),
    value: t.Optional(
      t.String({
        description:
          'The machine-readable value of the entry, which should be used in the configuration. Not localized.',
      }),
    ),
  },
  { description: 'An entry of a managed property.' },
)

export const ManagedPropertySchema = t.Recursive((Self) =>
  t.Object(
    {
      defaultValue: t.Optional(t.Unknown()),
      description: t.Optional(
        t.String({
          description:
            'A longer description of the property, providing more detail of what it affects. Localized.',
        }),
      ),
      entries: t.Optional(
        t.Array(ManagedPropertyEntrySchema, {
          description: 'For CHOICE or MULTISELECT properties, the list of possible entries.',
        }),
      ),
      key: t.Optional(
        t.String({
          description:
            'The unique key that the app uses to identify the property, e.g. "com.google.android.gm.fieldname".',
        }),
      ),
      nestedProperties: t.Optional(
        t.Array(Self, {
          description:
            'For BUNDLE_ARRAY properties, the list of nested properties. A BUNDLE_ARRAY property is at most two levels deep.',
        }),
      ),
      title: t.Optional(t.String({ description: 'The name of the property. Localized.' })),
      type: t.Optional(
        t.UnionEnum(
          [
            'MANAGED_PROPERTY_TYPE_UNSPECIFIED',
            'BOOL',
            'STRING',
            'INTEGER',
            'CHOICE',
            'MULTISELECT',
            'HIDDEN',
            'BUNDLE',
            'BUNDLE_ARRAY',
          ],
          { description: 'The type of the property.', default: undefined },
        ),
      ),
    },
    { description: 'Managed property.' },
  ),
)

export const ApplicationPermissionSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'A longer description of the permission, providing more detail on what it affects. Localized.',
      }),
    ),
    name: t.Optional(t.String({ description: 'The name of the permission. Localized.' })),
    permissionId: t.Optional(
      t.String({
        description: 'An opaque string uniquely identifying the permission. Not localized.',
      }),
    ),
  },
  { description: 'A permission required by the app.' },
)

export const ApplicationSchema = t.Object(
  {
    appPricing: t.Optional(
      t.UnionEnum(['APP_PRICING_UNSPECIFIED', 'FREE', 'FREE_WITH_IN_APP_PURCHASE', 'PAID'], {
        description:
          'Whether this app is free, free with in-app purchases, or paid. If the pricing is unspecified, this means the app is not generally available anymore (even though it might still be available to people who own it).',
        default: undefined,
      }),
    ),
    appTracks: t.Optional(
      t.Array(AppTrackInfoSchema, { description: 'Application tracks visible to the enterprise.' }),
    ),
    appVersions: t.Optional(
      t.Array(AppVersionSchema, { description: 'Versions currently available for this app.' }),
    ),
    author: t.Optional(
      t.String({
        description: 'The name of the author of the apps (for example, the app developer).',
      }),
    ),
    availableCountries: t.Optional(
      t.Array(t.String(), {
        description: 'The countries which this app is available in as per ISO 3166-1 alpha-2.',
      }),
    ),
    category: t.Optional(t.String({ description: 'The app category (e.g. RACING, SOCIAL, etc.)' })),
    contentRating: t.Optional(
      t.UnionEnum(
        [
          'CONTENT_RATING_UNSPECIFIED',
          'THREE_YEARS',
          'SEVEN_YEARS',
          'TWELVE_YEARS',
          'SIXTEEN_YEARS',
          'EIGHTEEN_YEARS',
        ],
        { description: 'The content rating for this app.', default: undefined },
      ),
    ),
    description: t.Optional(
      t.String({ description: 'The localized promotional description, if available.' }),
    ),
    distributionChannel: t.Optional(
      t.UnionEnum(
        [
          'DISTRIBUTION_CHANNEL_UNSPECIFIED',
          'PUBLIC_GOOGLE_HOSTED',
          'PRIVATE_GOOGLE_HOSTED',
          'PRIVATE_SELF_HOSTED',
        ],
        { description: 'How and to whom the package is made available.', default: undefined },
      ),
    ),
    features: t.Optional(
      t.Array(t.UnionEnum(['APP_FEATURE_UNSPECIFIED', 'VPN_APP'], { default: undefined }), {
        description: 'Noteworthy features (if any) of this app.',
      }),
    ),
    fullDescription: t.Optional(t.String({ description: 'Full app description, if available.' })),
    iconUrl: t.Optional(
      t.String({
        description:
          'A link to an image that can be used as an icon for the app. This image is suitable for use up to a pixel size of 512 x 512.',
      }),
    ),
    managedProperties: t.Optional(
      t.Array(ManagedPropertySchema, {
        description: 'The set of managed properties available to be pre-configured for the app.',
      }),
    ),
    minAndroidSdkVersion: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The minimum Android SDK necessary to run the app.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name of the app in the form enterprises/{enterprise}/applications/{package_name}.',
      }),
    ),
    permissions: t.Optional(
      t.Array(ApplicationPermissionSchema, { description: 'The permissions required by the app.' }),
    ),
    playStoreUrl: t.Optional(
      t.String({ description: 'A link to the (consumer) Google Play details page for the app.' }),
    ),
    recentChanges: t.Optional(
      t.String({ description: 'A localised description of the recent changes made to the app.' }),
    ),
    screenshotUrls: t.Optional(
      t.Array(t.String(), { description: 'A list of screenshot links representing the app.' }),
    ),
    smallIconUrl: t.Optional(
      t.String({
        description:
          'A link to a smaller image that can be used as an icon for the app. This image is suitable for use up to a pixel size of 128 x 128.',
      }),
    ),
    title: t.Optional(t.String({ description: 'The title of the app. Localized.' })),
    updateTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The approximate time (within 7 days) the app was last published.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Information about an app.' },
)

export const ApplicationEventSchema = t.Object(
  {
    createTime: t.Optional(t.String({ description: 'The creation time of the event.' })),
    eventType: t.Optional(
      t.UnionEnum(
        [
          'APPLICATION_EVENT_TYPE_UNSPECIFIED',
          'INSTALLED',
          'CHANGED',
          'DATA_CLEARED',
          'REMOVED',
          'REPLACED',
          'RESTARTED',
          'PINNED',
          'UNPINNED',
        ],
        { description: 'App event type.', default: undefined },
      ),
    ),
  },
  { description: 'An app-related event.' },
)

export const ExtensionConfigSchema = t.Object(
  {
    notificationReceiver: t.Optional(
      t.String({
        description:
          'Fully qualified class name of the receiver service class for Android Device Policy to notify the extension app of any local command status updates.',
      }),
    ),
    signingKeyFingerprintsSha256: t.Optional(
      t.Array(t.String(), {
        description:
          'Hex-encoded SHA-256 hash of the signing certificate of the extension app. Only hexadecimal string representations of 64 characters are valid.If not specified, the signature for the corresponding package name is obtained from the Play Store instead.If this list is empty, the signature of the extension app on the device must match the signature obtained from the Play Store for the app to be able to communicate with Android Device Policy.If this list is not empty, the signature of the extension app on the device must match one of the entries in this list for the app to be able to communicate with Android Device Policy.In production use cases, it is recommended to leave this empty.',
      }),
    ),
  },
  {
    description:
      'Configuration to enable an app as an extension app, with the capability of interacting with Android Device Policy offline. For Android versions 13 and above, extension apps are exempt from battery restrictions so will not be placed into the restricted App Standby Bucket (https://developer.android.com/topic/performance/appstandby#restricted-bucket). Extensions apps are also protected against users clearing their data or force-closing the application, although admins can continue to use the clear app data command (https://developer.android.com/management/reference/rest/v1/enterprises.devices/issueCommand#CommandType) on extension apps if needed for Android 13 and above.',
  },
)

export const ManagedConfigurationTemplateSchema = t.Object(
  {
    configurationVariables: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Optional, a map containing configuration variables defined for the configuration.',
      }),
    ),
    templateId: t.Optional(
      t.String({ description: 'The ID of the managed configurations template.' }),
    ),
  },
  {
    description:
      'The managed configurations template for the app, saved from the managed configurations iframe.',
  },
)

export const PermissionGrantSchema = t.Object(
  {
    permission: t.Optional(
      t.String({
        description:
          'The Android permission or group, e.g. android.permission.READ_CALENDAR or android.permission_group.CALENDAR.',
      }),
    ),
    policy: t.Optional(
      t.UnionEnum(['PERMISSION_POLICY_UNSPECIFIED', 'PROMPT', 'GRANT', 'DENY'], {
        description: 'The policy for granting the permission.',
        default: undefined,
      }),
    ),
  },
  { description: 'Configuration for an Android permission and its grant state.' },
)

export const ApplicationPolicySchema = t.Object(
  {
    accessibleTrackIds: t.Optional(
      t.Array(t.String(), {
        description:
          'List of the app’s track IDs that a device belonging to the enterprise can access. If the list contains multiple track IDs, devices receive the latest version among all accessible tracks. If the list contains no track IDs, devices only have access to the app’s production track. More details about each track are available in AppTrackInfo.',
      }),
    ),
    alwaysOnVpnLockdownExemption: t.Optional(
      t.UnionEnum(
        [
          'ALWAYS_ON_VPN_LOCKDOWN_EXEMPTION_UNSPECIFIED',
          'VPN_LOCKDOWN_ENFORCED',
          'VPN_LOCKDOWN_EXEMPTION',
        ],
        {
          description:
            'Specifies whether the app is allowed networking when the VPN is not connected and alwaysOnVpnPackage.lockdownEnabled is enabled. If set to VPN_LOCKDOWN_ENFORCED, the app is not allowed networking, and if set to VPN_LOCKDOWN_EXEMPTION, the app is allowed networking. Only supported on devices running Android 10 and above. If this is not supported by the device, the device will contain a NonComplianceDetail with non_compliance_reason set to API_LEVEL and a fieldPath. If this is not applicable to the app, the device will contain a NonComplianceDetail with non_compliance_reason set to UNSUPPORTED and a fieldPath. The fieldPath is set to applications[i].alwaysOnVpnLockdownExemption, where i is the index of the package in the applications policy.',
          default: undefined,
        },
      ),
    ),
    autoUpdateMode: t.Optional(
      t.UnionEnum(
        [
          'AUTO_UPDATE_MODE_UNSPECIFIED',
          'AUTO_UPDATE_DEFAULT',
          'AUTO_UPDATE_POSTPONED',
          'AUTO_UPDATE_HIGH_PRIORITY',
        ],
        { description: 'Controls the auto-update mode for the app.', default: undefined },
      ),
    ),
    connectedWorkAndPersonalApp: t.Optional(
      t.UnionEnum(
        [
          'CONNECTED_WORK_AND_PERSONAL_APP_UNSPECIFIED',
          'CONNECTED_WORK_AND_PERSONAL_APP_DISALLOWED',
          'CONNECTED_WORK_AND_PERSONAL_APP_ALLOWED',
        ],
        {
          description:
            'Controls whether the app can communicate with itself across a device’s work and personal profiles, subject to user consent.',
          default: undefined,
        },
      ),
    ),
    defaultPermissionPolicy: t.Optional(
      t.UnionEnum(['PERMISSION_POLICY_UNSPECIFIED', 'PROMPT', 'GRANT', 'DENY'], {
        description:
          'The default policy for all permissions requested by the app. If specified, this overrides the policy-level default_permission_policy which applies to all apps. It does not override the permission_grants which applies to all apps.',
        default: undefined,
      }),
    ),
    delegatedScopes: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'DELEGATED_SCOPE_UNSPECIFIED',
            'CERT_INSTALL',
            'MANAGED_CONFIGURATIONS',
            'BLOCK_UNINSTALL',
            'PERMISSION_GRANT',
            'PACKAGE_ACCESS',
            'ENABLE_SYSTEM_APP',
            'NETWORK_ACTIVITY_LOGS',
            'SECURITY_LOGS',
          ],
          { default: undefined },
        ),
        { description: 'The scopes delegated to the app from Android Device Policy.' },
      ),
    ),
    disabled: t.Optional(
      t.Boolean({
        description: 'Whether the app is disabled. When disabled, the app data is still preserved.',
      }),
    ),
    extensionConfig: t.Optional(ExtensionConfigSchema),
    installType: t.Optional(
      t.UnionEnum(
        [
          'INSTALL_TYPE_UNSPECIFIED',
          'PREINSTALLED',
          'FORCE_INSTALLED',
          'BLOCKED',
          'AVAILABLE',
          'REQUIRED_FOR_SETUP',
          'KIOSK',
        ],
        { description: 'The type of installation to perform.', default: undefined },
      ),
    ),
    lockTaskAllowed: t.Optional(
      t.Boolean({
        description:
          'Whether the app is allowed to lock itself in full-screen mode. DEPRECATED. Use InstallType KIOSK or kioskCustomLauncherEnabled to configure a dedicated device.',
      }),
    ),
    managedConfiguration: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Managed configuration applied to the app. The format for the configuration is dictated by the ManagedProperty values supported by the app. Each field name in the managed configuration must match the key field of the ManagedProperty. The field value must be compatible with the type of the ManagedProperty: *type* *JSON value* BOOL true or false STRING string INTEGER number CHOICE string MULTISELECT array of strings HIDDEN string BUNDLE_ARRAY array of objects ',
      }),
    ),
    managedConfigurationTemplate: t.Optional(ManagedConfigurationTemplateSchema),
    minimumVersionCode: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The minimum version of the app that runs on the device. If set, the device attempts to update the app to at least this version code. If the app is not up-to-date, the device will contain a NonComplianceDetail with non_compliance_reason set to APP_NOT_UPDATED. The app must already be published to Google Play with a version code greater than or equal to this value. At most 20 apps may specify a minimum version code per policy.',
      }),
    ),
    packageName: t.Optional(
      t.String({
        description:
          'The package name of the app. For example, com.google.android.youtube for the YouTube app.',
      }),
    ),
    permissionGrants: t.Optional(
      t.Array(PermissionGrantSchema, {
        description:
          'Explicit permission grants or denials for the app. These values override the default_permission_policy and permission_grants which apply to all apps.',
      }),
    ),
    workProfileWidgets: t.Optional(
      t.UnionEnum(
        [
          'WORK_PROFILE_WIDGETS_UNSPECIFIED',
          'WORK_PROFILE_WIDGETS_ALLOWED',
          'WORK_PROFILE_WIDGETS_DISALLOWED',
        ],
        {
          description:
            'Specifies whether the app installed in the work profile is allowed to add widgets to the home screen.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Policy for an individual app.' },
)

export const KeyedAppStateSchema = t.Object(
  {
    createTime: t.Optional(
      t.String({ description: 'The creation time of the app state on the device.' }),
    ),
    data: t.Optional(
      t.String({
        description:
          'Optionally, a machine-readable value to be read by the EMM. For example, setting values that the admin can choose to query against in the EMM console (e.g. “notify me if the battery_warning data < 10”).',
      }),
    ),
    key: t.Optional(
      t.String({
        description:
          'The key for the app state. Acts as a point of reference for what the app is providing state for. For example, when providing managed configuration feedback, this key could be the managed configuration key.',
      }),
    ),
    lastUpdateTime: t.Optional(
      t.String({ description: 'The time the app state was most recently updated.' }),
    ),
    message: t.Optional(
      t.String({
        description:
          'Optionally, a free-form message string to explain the app state. If the state was triggered by a particular value (e.g. a managed configuration value), it should be included in the message.',
      }),
    ),
    severity: t.Optional(
      t.UnionEnum(['SEVERITY_UNSPECIFIED', 'INFO', 'ERROR'], {
        description: 'The severity of the app state.',
        default: undefined,
      }),
    ),
  },
  { description: 'Keyed app state reported by the app.' },
)

export const ApplicationReportSchema = t.Object(
  {
    applicationSource: t.Optional(
      t.UnionEnum(
        [
          'APPLICATION_SOURCE_UNSPECIFIED',
          'SYSTEM_APP_FACTORY_VERSION',
          'SYSTEM_APP_UPDATED_VERSION',
          'INSTALLED_FROM_PLAY_STORE',
        ],
        { description: 'The source of the package.', default: undefined },
      ),
    ),
    displayName: t.Optional(t.String({ description: 'The display name of the app.' })),
    events: t.Optional(
      t.Array(ApplicationEventSchema, {
        description: 'The list of app events which have occurred in the last 30 hours.',
      }),
    ),
    installerPackageName: t.Optional(
      t.String({ description: 'The package name of the app that installed this app.' }),
    ),
    keyedAppStates: t.Optional(
      t.Array(KeyedAppStateSchema, {
        description: 'List of keyed app states reported by the app.',
      }),
    ),
    packageName: t.Optional(t.String({ description: 'Package name of the app.' })),
    packageSha256Hash: t.Optional(
      t.String({
        description:
          "The SHA-256 hash of the app's APK file, which can be used to verify the app hasn't been modified. Each byte of the hash value is represented as a two-digit hexadecimal number.",
      }),
    ),
    signingKeyCertFingerprints: t.Optional(
      t.Array(t.String(), {
        description:
          'The SHA-1 hash of each android.content.pm.Signature (https://developer.android.com/reference/android/content/pm/Signature.html) associated with the app package. Each byte of each hash value is represented as a two-digit hexadecimal number.',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(['APPLICATION_STATE_UNSPECIFIED', 'REMOVED', 'INSTALLED'], {
        description: 'Application state.',
        default: undefined,
      }),
    ),
    versionCode: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The app version code, which can be used to determine whether one version is more recent than another.',
      }),
    ),
    versionName: t.Optional(t.String({ description: 'The app version as displayed to the user.' })),
  },
  { description: 'Information reported about an installed app.' },
)

export const ApplicationReportingSettingsSchema = t.Object(
  {
    includeRemovedApps: t.Optional(
      t.Boolean({ description: 'Whether removed apps are included in application reports.' }),
    ),
  },
  { description: 'Settings controlling the behavior of application reports.' },
)

export const CertAuthorityInstalledEventSchema = t.Object(
  {
    certificate: t.Optional(t.String({ description: 'Subject of the certificate.' })),
    success: t.Optional(t.Boolean({ description: 'Whether the installation event succeeded.' })),
    userId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The user in which the certificate install event happened. Only available for devices running Android 11 and above.',
      }),
    ),
  },
  {
    description:
      "A new root certificate was installed into the system's trusted credential storage. This is available device-wide on fully managed devices and within the work profile on organization-owned devices with a work profile.",
  },
)

export const CertAuthorityRemovedEventSchema = t.Object(
  {
    certificate: t.Optional(t.String({ description: 'Subject of the certificate.' })),
    success: t.Optional(t.Boolean({ description: 'Whether the removal succeeded.' })),
    userId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The user in which the certificate removal event occurred. Only available for devices running Android 11 and above.',
      }),
    ),
  },
  {
    description:
      "A root certificate was removed from the system's trusted credential storage. This is available device-wide on fully managed devices and within the work profile on organization-owned devices with a work profile.",
  },
)

export const CertValidationFailureEventSchema = t.Object(
  {
    failureReason: t.Optional(
      t.String({ description: 'The reason why certification validation failed.' }),
    ),
  },
  {
    description:
      'An X.509v3 certificate failed to validate, currently this validation is performed on the Wi-FI access point and failure may be due to a mismatch upon server certificate validation. However it may in the future include other validation events of an X.509v3 certificate.',
  },
)

export const ConnectEventSchema = t.Object(
  {
    destinationIpAddress: t.Optional(
      t.String({ description: 'The destination IP address of the connect call.' }),
    ),
    destinationPort: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The destination port of the connect call.',
      }),
    ),
    packageName: t.Optional(
      t.String({ description: 'The package name of the UID that performed the connect call.' }),
    ),
  },
  { description: 'A TCP connect event was initiated through the standard network stack.' },
)

export const CryptoSelfTestCompletedEventSchema = t.Object(
  { success: t.Optional(t.Boolean({ description: 'Whether the test succeeded.' })) },
  {
    description:
      'Validates whether Android’s built-in cryptographic library (BoringSSL) is valid. Should always succeed on device boot, if it fails, the device should be considered untrusted.',
  },
)

export const DnsEventSchema = t.Object(
  {
    hostname: t.Optional(t.String({ description: 'The hostname that was looked up.' })),
    ipAddresses: t.Optional(
      t.Array(t.String(), {
        description:
          'The (possibly truncated) list of the IP addresses returned for DNS lookup (max 10 IPv4 or IPv6 addresses).',
      }),
    ),
    packageName: t.Optional(
      t.String({ description: 'The package name of the UID that performed the DNS lookup.' }),
    ),
    totalIpAddressesReturned: t.Optional(
      t.String({
        description:
          'The number of IP addresses returned from the DNS lookup event. May be higher than the amount of ip_addresses if there were too many addresses to log.',
      }),
    ),
  },
  { description: 'A DNS lookup event was initiated through the standard network stack.' },
)

export const FilePulledEventSchema = t.Object(
  { filePath: t.Optional(t.String({ description: 'The path of the file being pulled.' })) },
  { description: 'A file was downloaded from the device.' },
)

export const FilePushedEventSchema = t.Object(
  { filePath: t.Optional(t.String({ description: 'The path of the file being pushed.' })) },
  { description: 'A file was uploaded onto the device.' },
)

export const KeyDestructionEventSchema = t.Object(
  {
    applicationUid: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'UID of the application which owns the key.',
      }),
    ),
    keyAlias: t.Optional(t.String({ description: 'Alias of the key.' })),
    success: t.Optional(t.Boolean({ description: 'Whether the operation was successful.' })),
  },
  {
    description:
      'A cryptographic key including user installed, admin installed and system maintained private key is removed from the device either by the user or management. This is available device-wide on fully managed devices and within the work profile on organization-owned devices with a work profile.',
  },
)

export const KeyGeneratedEventSchema = t.Object(
  {
    applicationUid: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'UID of the application which generated the key.',
      }),
    ),
    keyAlias: t.Optional(t.String({ description: 'Alias of the key.' })),
    success: t.Optional(t.Boolean({ description: 'Whether the operation was successful.' })),
  },
  {
    description:
      'A cryptographic key including user installed, admin installed and system maintained private key is installed on the device either by the user or management.This is available device-wide on fully managed devices and within the work profile on organization-owned devices with a work profile.',
  },
)

export const KeyImportEventSchema = t.Object(
  {
    applicationUid: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'UID of the application which imported the key',
      }),
    ),
    keyAlias: t.Optional(t.String({ description: 'Alias of the key.' })),
    success: t.Optional(t.Boolean({ description: 'Whether the operation was successful.' })),
  },
  {
    description:
      'A cryptographic key including user installed, admin installed and system maintained private key is imported on the device either by the user or management. This is available device-wide on fully managed devices and within the work profile on organization-owned devices with a work profile.',
  },
)

export const KeyIntegrityViolationEventSchema = t.Object(
  {
    applicationUid: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'UID of the application which owns the key',
      }),
    ),
    keyAlias: t.Optional(t.String({ description: 'Alias of the key.' })),
  },
  {
    description:
      'A cryptographic key including user installed, admin installed and system maintained private key is determined to be corrupted due to storage corruption, hardware failure or some OS issue. This is available device-wide on fully managed devices and within the work profile on organization-owned devices with a work profile.',
  },
)

export const KeyguardDismissAuthAttemptEventSchema = t.Object(
  {
    strongAuthMethodUsed: t.Optional(
      t.Boolean({
        description:
          'Whether a strong form of authentication (password, PIN, or pattern) was used to unlock device.',
      }),
    ),
    success: t.Optional(t.Boolean({ description: 'Whether the unlock attempt was successful.' })),
  },
  { description: 'An attempt was made to unlock the device.' },
)

export const KeyguardDismissedEventSchema = t.Object(
  {},
  { description: 'The keyguard was dismissed. Intentionally empty.' },
)

export const KeyguardSecuredEventSchema = t.Object(
  {},
  { description: 'The device was locked either by user or timeout. Intentionally empty.' },
)

export const LogBufferSizeCriticalEventSchema = t.Object(
  {},
  {
    description:
      'The usageLog buffer on the device has reached 90% of its capacity, therefore older events may be dropped. Intentionally empty.',
  },
)

export const LoggingStartedEventSchema = t.Object(
  {},
  { description: 'usageLog policy has been enabled. Intentionally empty.' },
)

export const LoggingStoppedEventSchema = t.Object(
  {},
  { description: 'usageLog policy has been disabled. Intentionally empty.' },
)

export const MediaMountEventSchema = t.Object(
  {
    mountPoint: t.Optional(t.String({ description: 'Mount point.' })),
    volumeLabel: t.Optional(
      t.String({
        description:
          'Volume label. Redacted to empty string on organization-owned managed profile devices.',
      }),
    ),
  },
  { description: 'Removable media was mounted.' },
)

export const MediaUnmountEventSchema = t.Object(
  {
    mountPoint: t.Optional(t.String({ description: 'Mount point.' })),
    volumeLabel: t.Optional(
      t.String({
        description:
          'Volume label. Redacted to empty string on organization-owned managed profile devices.',
      }),
    ),
  },
  { description: 'Removable media was unmounted.' },
)

export const OsShutdownEventSchema = t.Object(
  {},
  { description: 'Device was shutdown. Intentionally empty.' },
)

export const OsStartupEventSchema = t.Object(
  {
    verifiedBootState: t.Optional(
      t.UnionEnum(['VERIFIED_BOOT_STATE_UNSPECIFIED', 'GREEN', 'YELLOW', 'ORANGE'], {
        description: 'Verified Boot state.',
        default: undefined,
      }),
    ),
    verityMode: t.Optional(
      t.UnionEnum(['DM_VERITY_MODE_UNSPECIFIED', 'ENFORCING', 'IO_ERROR', 'DISABLED'], {
        description: 'dm-verity mode.',
        default: undefined,
      }),
    ),
  },
  { description: 'Device was started.' },
)

export const RemoteLockEventSchema = t.Object(
  {
    adminPackageName: t.Optional(
      t.String({ description: 'Package name of the admin app requesting the change.' }),
    ),
    adminUserId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'User ID of the admin app from the which the change was requested.',
      }),
    ),
    targetUserId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'User ID in which the change was requested in.',
      }),
    ),
  },
  { description: 'The device or profile has been remotely locked via the LOCK command.' },
)

export const WipeFailureEventSchema = t.Object(
  {},
  {
    description:
      'The work profile or company-owned device failed to wipe when requested. This could be user initiated or admin initiated e.g. delete was received. Intentionally empty.',
  },
)

export const UsageLogEventSchema = t.Object(
  {
    adbShellCommandEvent: t.Optional(AdbShellCommandEventSchema),
    adbShellInteractiveEvent: t.Optional(AdbShellInteractiveEventSchema),
    appProcessStartEvent: t.Optional(AppProcessStartEventSchema),
    certAuthorityInstalledEvent: t.Optional(CertAuthorityInstalledEventSchema),
    certAuthorityRemovedEvent: t.Optional(CertAuthorityRemovedEventSchema),
    certValidationFailureEvent: t.Optional(CertValidationFailureEventSchema),
    connectEvent: t.Optional(ConnectEventSchema),
    cryptoSelfTestCompletedEvent: t.Optional(CryptoSelfTestCompletedEventSchema),
    dnsEvent: t.Optional(DnsEventSchema),
    eventId: t.Optional(t.String({ description: 'Unique id of the event.' })),
    eventTime: t.Optional(t.String({ description: 'Device timestamp when the event was logged.' })),
    eventType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'The particular usage log event type that was reported on the device. Use this to determine which event field to access.',
          default: undefined,
        },
      ),
    ),
    filePulledEvent: t.Optional(FilePulledEventSchema),
    filePushedEvent: t.Optional(FilePushedEventSchema),
    keyDestructionEvent: t.Optional(KeyDestructionEventSchema),
    keyGeneratedEvent: t.Optional(KeyGeneratedEventSchema),
    keyImportEvent: t.Optional(KeyImportEventSchema),
    keyIntegrityViolationEvent: t.Optional(KeyIntegrityViolationEventSchema),
    keyguardDismissAuthAttemptEvent: t.Optional(KeyguardDismissAuthAttemptEventSchema),
    keyguardDismissedEvent: t.Optional(KeyguardDismissedEventSchema),
    keyguardSecuredEvent: t.Optional(KeyguardSecuredEventSchema),
    logBufferSizeCriticalEvent: t.Optional(LogBufferSizeCriticalEventSchema),
    loggingStartedEvent: t.Optional(LoggingStartedEventSchema),
    loggingStoppedEvent: t.Optional(LoggingStoppedEventSchema),
    mediaMountEvent: t.Optional(MediaMountEventSchema),
    mediaUnmountEvent: t.Optional(MediaUnmountEventSchema),
    osShutdownEvent: t.Optional(OsShutdownEventSchema),
    osStartupEvent: t.Optional(OsStartupEventSchema),
    remoteLockEvent: t.Optional(RemoteLockEventSchema),
    wipeFailureEvent: t.Optional(WipeFailureEventSchema),
  },
  { description: 'An event logged on the device.' },
)

export const BatchUsageLogEventsSchema = t.Object(
  {
    device: t.Optional(
      t.String({
        description:
          'The name of the device in the form ‘enterprises/{enterpriseId}/devices/{deviceId}’',
      }),
    ),
    retrievalTime: t.Optional(
      t.String({
        description:
          'The device timestamp when the batch of events were collected from the device.',
      }),
    ),
    usageLogEvents: t.Optional(
      t.Array(UsageLogEventSchema, {
        description:
          'The list of UsageLogEvent that were reported by the device, sorted chronologically by the event time.',
      }),
    ),
    user: t.Optional(
      t.String({
        description:
          'The resource name of the user that owns this device in the form ‘enterprises/{enterpriseId}/users/{userId}’.',
      }),
    ),
  },
  { description: 'Batched event logs of events from the device.' },
)

export const BlockActionSchema = t.Object(
  {
    blockAfterDays: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of days the policy is non-compliant before the device or work profile is blocked. To block access immediately, set to 0. blockAfterDays must be less than wipeAfterDays.',
      }),
    ),
    blockScope: t.Optional(
      t.UnionEnum(['BLOCK_SCOPE_UNSPECIFIED', 'BLOCK_SCOPE_WORK_PROFILE', 'BLOCK_SCOPE_DEVICE'], {
        description:
          'Specifies the scope of this BlockAction. Only applicable to devices that are company-owned.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'An action to block access to apps and data on a fully managed device or in a work profile. This action also triggers a device or work profile to displays a user-facing notification with information (where possible) on how to correct the compliance issue. Note: wipeAction must also be specified.',
  },
)

export const ChoosePrivateKeyRuleSchema = t.Object(
  {
    packageNames: t.Optional(
      t.Array(t.String(), {
        description:
          'The package names to which this rule applies. The hash of the signing certificate for each app is verified against the hash provided by Play. If no package names are specified, then the alias is provided to all apps that call KeyChain.choosePrivateKeyAlias (https://developer.android.com/reference/android/security/KeyChain#choosePrivateKeyAlias%28android.app.Activity,%20android.security.KeyChainAliasCallback,%20java.lang.String[],%20java.security.Principal[],%20java.lang.String,%20int,%20java.lang.String%29) or any overloads (but not without calling KeyChain.choosePrivateKeyAlias, even on Android 11 and above). Any app with the same Android UID as a package specified here will have access when they call KeyChain.choosePrivateKeyAlias.',
      }),
    ),
    privateKeyAlias: t.Optional(
      t.String({ description: 'The alias of the private key to be used.' }),
    ),
    urlPattern: t.Optional(
      t.String({
        description:
          'The URL pattern to match against the URL of the request. If not set or empty, it matches all URLs. This uses the regular expression syntax of java.util.regex.Pattern.',
      }),
    ),
  },
  {
    description:
      "Controls apps' access to private keys. The rule determines which private key, if any, Android Device Policy grants to the specified app. Access is granted either when the app calls KeyChain.choosePrivateKeyAlias (https://developer.android.com/reference/android/security/KeyChain#choosePrivateKeyAlias%28android.app.Activity,%20android.security.KeyChainAliasCallback,%20java.lang.String[],%20java.security.Principal[],%20java.lang.String,%20int,%20java.lang.String%29) (or any overloads) to request a private key alias for a given URL, or for rules that are not URL-specific (that is, if urlPattern is not set, or set to the empty string or .*) on Android 11 and above, directly so that the app can call KeyChain.getPrivateKey (https://developer.android.com/reference/android/security/KeyChain#getPrivateKey%28android.content.Context,%20java.lang.String%29), without first having to call KeyChain.choosePrivateKeyAlias.When an app calls KeyChain.choosePrivateKeyAlias if more than one choosePrivateKeyRules matches, the last matching rule defines which key alias to return.",
  },
)

export const ClearAppsDataParamsSchema = t.Object(
  {
    packageNames: t.Optional(
      t.Array(t.String(), {
        description:
          'The package names of the apps whose data will be cleared when the command is executed.',
      }),
    ),
  },
  {
    description:
      'Parameters associated with the CLEAR_APP_DATA command to clear the data of specified apps from the device.',
  },
)

export const PerAppResultSchema = t.Object(
  {
    clearingResult: t.Optional(
      t.UnionEnum(
        ['CLEARING_RESULT_UNSPECIFIED', 'SUCCESS', 'APP_NOT_FOUND', 'APP_PROTECTED', 'API_LEVEL'],
        {
          description: 'The result of an attempt to clear the data of a single app.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'The result of an attempt to clear the data of a single app.' },
)

export const ClearAppsDataStatusSchema = t.Object(
  {
    results: t.Optional(
      t.Record(t.String(), PerAppResultSchema, {
        description:
          'The per-app results, a mapping from package names to the respective clearing result.',
      }),
    ),
  },
  {
    description:
      'Status of the CLEAR_APP_DATA command to clear the data of specified apps from the device.',
  },
)

export const CommandSchema = t.Object(
  {
    clearAppsDataParams: t.Optional(ClearAppsDataParamsSchema),
    clearAppsDataStatus: t.ReadonlyOptional(ClearAppsDataStatusSchema),
    createTime: t.Optional(
      t.String({
        description:
          'The timestamp at which the command was created. The timestamp is automatically generated by the server.',
      }),
    ),
    duration: t.Optional(
      t.String({
        description:
          'The duration for which the command is valid. The command will expire if not executed by the device during this time. The default duration if unspecified is ten minutes. There is no maximum duration.',
      }),
    ),
    errorCode: t.Optional(
      t.UnionEnum(
        [
          'COMMAND_ERROR_CODE_UNSPECIFIED',
          'UNKNOWN',
          'API_LEVEL',
          'MANAGEMENT_MODE',
          'INVALID_VALUE',
          'UNSUPPORTED',
        ],
        {
          description:
            'If the command failed, an error code explaining the failure. This is not set when the command is cancelled by the caller.',
          default: undefined,
        },
      ),
    ),
    newPassword: t.Optional(
      t.String({
        description: 'For commands of type RESET_PASSWORD, optionally specifies the new password.',
      }),
    ),
    resetPasswordFlags: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'RESET_PASSWORD_FLAG_UNSPECIFIED',
            'REQUIRE_ENTRY',
            'DO_NOT_ASK_CREDENTIALS_ON_BOOT',
            'LOCK_NOW',
          ],
          { default: undefined },
        ),
        { description: 'For commands of type RESET_PASSWORD, optionally specifies flags.' },
      ),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
          'COMMAND_TYPE_UNSPECIFIED',
          'LOCK',
          'RESET_PASSWORD',
          'REBOOT',
          'RELINQUISH_OWNERSHIP',
          'CLEAR_APP_DATA',
        ],
        { description: 'The type of the command.', default: undefined },
      ),
    ),
    userName: t.Optional(
      t.String({
        description:
          'The resource name of the user that owns the device in the form enterprises/{enterpriseId}/users/{userId}. This is automatically generated by the server based on the device the command is sent to.',
      }),
    ),
  },
  { description: 'A command.' },
)

export const CommonCriteriaModeInfoSchema = t.Object(
  {
    commonCriteriaModeStatus: t.Optional(
      t.UnionEnum(
        [
          'COMMON_CRITERIA_MODE_STATUS_UNKNOWN',
          'COMMON_CRITERIA_MODE_DISABLED',
          'COMMON_CRITERIA_MODE_ENABLED',
        ],
        { description: 'Whether Common Criteria Mode is enabled.', default: undefined },
      ),
    ),
  },
  {
    description:
      "Information about Common Criteria Mode—security standards defined in the Common Criteria for Information Technology Security Evaluation (https://www.commoncriteriaportal.org/) (CC).This information is only available if statusReportingSettings.commonCriteriaModeEnabled is true in the device's policy.",
  },
)

export const NonComplianceDetailConditionSchema = t.Object(
  {
    nonComplianceReason: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'The reason the device is not in compliance with the setting. If not set, then this condition matches any reason.',
          default: undefined,
        },
      ),
    ),
    packageName: t.Optional(
      t.String({
        description:
          "The package name of the app that's out of compliance. If not set, then this condition matches any package name.",
      }),
    ),
    settingName: t.Optional(
      t.String({
        description:
          'The name of the policy setting. This is the JSON field name of a top-level Policy field. If not set, then this condition matches any setting name.',
      }),
    ),
  },
  {
    description:
      'A compliance rule condition which is satisfied if there exists any matching NonComplianceDetail for the device. A NonComplianceDetail matches a NonComplianceDetailCondition if all the fields which are set within the NonComplianceDetailCondition match the corresponding NonComplianceDetail fields.',
  },
)

export const ComplianceRuleSchema = t.Object(
  {
    apiLevelCondition: t.Optional(ApiLevelConditionSchema),
    disableApps: t.Optional(
      t.Boolean({
        description:
          'If set to true, the rule includes a mitigating action to disable apps so that the device is effectively disabled, but app data is preserved. If the device is running an app in locked task mode, the app will be closed and a UI showing the reason for non-compliance will be displayed.',
      }),
    ),
    nonComplianceDetailCondition: t.Optional(NonComplianceDetailConditionSchema),
    packageNamesToDisable: t.Optional(
      t.Array(t.String(), {
        description:
          'If set, the rule includes a mitigating action to disable apps specified in the list, but app data is preserved.',
      }),
    ),
  },
  {
    description:
      'A rule declaring which mitigating actions to take when a device is not compliant with its policy. For every rule, there is always an implicit mitigating action to set policy_compliant to false for the Device resource, and display a message on the device indicating that the device is not compliant with its policy. Other mitigating actions may optionally be taken as well, depending on the field values in the rule.',
  },
)

export const ContactInfoSchema = t.Object(
  {
    contactEmail: t.Optional(
      t.String({
        description:
          'Email address for a point of contact, which will be used to send important announcements related to managed Google Play.',
      }),
    ),
    dataProtectionOfficerEmail: t.Optional(
      t.String({
        description:
          'The email of the data protection officer. The email is validated but not verified.',
      }),
    ),
    dataProtectionOfficerName: t.Optional(
      t.String({ description: 'The name of the data protection officer.' }),
    ),
    dataProtectionOfficerPhone: t.Optional(
      t.String({
        description:
          'The phone number of the data protection officer The phone number is validated but not verified.',
      }),
    ),
    euRepresentativeEmail: t.Optional(
      t.String({
        description: 'The email of the EU representative. The email is validated but not verified.',
      }),
    ),
    euRepresentativeName: t.Optional(
      t.String({ description: 'The name of the EU representative.' }),
    ),
    euRepresentativePhone: t.Optional(
      t.String({
        description:
          'The phone number of the EU representative. The phone number is validated but not verified.',
      }),
    ),
  },
  { description: 'Contact details for managed Google Play enterprises.' },
)

export const ContentProviderEndpointSchema = t.Object(
  {
    packageName: t.Optional(t.String({ description: 'This feature is not generally available.' })),
    signingCertsSha256: t.Optional(
      t.Array(t.String(), { description: 'Required. This feature is not generally available.' }),
    ),
    uri: t.Optional(t.String({ description: 'This feature is not generally available.' })),
  },
  { description: 'This feature is not generally available.' },
)

export const CrossProfilePoliciesSchema = t.Object(
  {
    crossProfileCopyPaste: t.Optional(
      t.UnionEnum(
        [
          'CROSS_PROFILE_COPY_PASTE_UNSPECIFIED',
          'COPY_FROM_WORK_TO_PERSONAL_DISALLOWED',
          'CROSS_PROFILE_COPY_PASTE_ALLOWED',
        ],
        {
          description:
            'Whether text copied from one profile (personal or work) can be pasted in the other profile.',
          default: undefined,
        },
      ),
    ),
    crossProfileDataSharing: t.Optional(
      t.UnionEnum(
        [
          'CROSS_PROFILE_DATA_SHARING_UNSPECIFIED',
          'CROSS_PROFILE_DATA_SHARING_DISALLOWED',
          'DATA_SHARING_FROM_WORK_TO_PERSONAL_DISALLOWED',
          'CROSS_PROFILE_DATA_SHARING_ALLOWED',
        ],
        {
          description:
            'Whether data from one profile (personal or work) can be shared with apps in the other profile. Specifically controls simple data sharing via intents. Management of other cross-profile communication channels, such as contact search, copy/paste, or connected work & personal apps, are configured separately.',
          default: undefined,
        },
      ),
    ),
    showWorkContactsInPersonalProfile: t.Optional(
      t.UnionEnum(
        [
          'SHOW_WORK_CONTACTS_IN_PERSONAL_PROFILE_UNSPECIFIED',
          'SHOW_WORK_CONTACTS_IN_PERSONAL_PROFILE_DISALLOWED',
          'SHOW_WORK_CONTACTS_IN_PERSONAL_PROFILE_ALLOWED',
        ],
        {
          description:
            'Whether contacts stored in the work profile can be shown in personal profile contact searches and incoming calls.',
          default: undefined,
        },
      ),
    ),
    workProfileWidgetsDefault: t.Optional(
      t.UnionEnum(
        [
          'WORK_PROFILE_WIDGETS_DEFAULT_UNSPECIFIED',
          'WORK_PROFILE_WIDGETS_DEFAULT_ALLOWED',
          'WORK_PROFILE_WIDGETS_DEFAULT_DISALLOWED',
        ],
        {
          description:
            'Specifies the default behaviour for work profile widgets. If the policy does not specify work_profile_widgets for a specific application, it will behave according to the value specified here.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Cross-profile policies applied on the device.' },
)

export const DateSchema = t.Object(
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
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: A full date, with non-zero year, month, and day values. A month and day, with a zero year (for example, an anniversary). A year on its own, with a zero month and a zero day. A year and month, with a zero day (for example, a credit card expiration date).Related types: google.type.TimeOfDay google.type.DateTime google.protobuf.Timestamp',
  },
)

export const PasswordRequirementsSchema = t.Object(
  {
    maximumFailedPasswordsForWipe: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of incorrect device-unlock passwords that can be entered before a device is wiped. A value of 0 means there is no restriction.',
      }),
    ),
    passwordExpirationTimeout: t.Optional(
      t.String({ description: 'Password expiration timeout.' }),
    ),
    passwordHistoryLength: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "The length of the password history. After setting this field, the user won't be able to enter a new password that is the same as any password in the history. A value of 0 means there is no restriction.",
      }),
    ),
    passwordMinimumLength: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The minimum allowed password length. A value of 0 means there is no restriction. Only enforced when password_quality is NUMERIC, NUMERIC_COMPLEX, ALPHABETIC, ALPHANUMERIC, or COMPLEX.',
      }),
    ),
    passwordMinimumLetters: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Minimum number of letters required in the password. Only enforced when password_quality is COMPLEX.',
      }),
    ),
    passwordMinimumLowerCase: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Minimum number of lower case letters required in the password. Only enforced when password_quality is COMPLEX.',
      }),
    ),
    passwordMinimumNonLetter: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Minimum number of non-letter characters (numerical digits or symbols) required in the password. Only enforced when password_quality is COMPLEX.',
      }),
    ),
    passwordMinimumNumeric: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Minimum number of numerical digits required in the password. Only enforced when password_quality is COMPLEX.',
      }),
    ),
    passwordMinimumSymbols: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Minimum number of symbols required in the password. Only enforced when password_quality is COMPLEX.',
      }),
    ),
    passwordMinimumUpperCase: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Minimum number of upper case letters required in the password. Only enforced when password_quality is COMPLEX.',
      }),
    ),
    passwordQuality: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The required password quality.', default: undefined },
      ),
    ),
    passwordScope: t.Optional(
      t.UnionEnum(['SCOPE_UNSPECIFIED', 'SCOPE_DEVICE', 'SCOPE_PROFILE'], {
        description: 'The scope that the password requirement applies to.',
        default: undefined,
      }),
    ),
    requirePasswordUnlock: t.Optional(
      t.UnionEnum(
        ['REQUIRE_PASSWORD_UNLOCK_UNSPECIFIED', 'USE_DEFAULT_DEVICE_TIMEOUT', 'REQUIRE_EVERY_DAY'],
        {
          description:
            'The length of time after a device or work profile is unlocked using a strong form of authentication (password, PIN, pattern) that it can be unlocked using any other authentication method (e.g. fingerprint, trust agents, face). After the specified time period elapses, only strong forms of authentication can be used to unlock the device or work profile.',
          default: undefined,
        },
      ),
    ),
    unifiedLockSettings: t.Optional(
      t.UnionEnum(
        [
          'UNIFIED_LOCK_SETTINGS_UNSPECIFIED',
          'ALLOW_UNIFIED_WORK_AND_PERSONAL_LOCK',
          'REQUIRE_SEPARATE_WORK_LOCK',
        ],
        {
          description:
            'Controls whether a unified lock is allowed for the device and the work profile, on devices running Android 9 and above with a work profile. This can be set only if password_scope is set to SCOPE_PROFILE, the policy will be rejected otherwise. If user has not set a separate work lock and this field is set to REQUIRE_SEPARATE_WORK_LOCK, a NonComplianceDetail is reported with nonComplianceReason set to USER_ACTION.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Requirements for the password used to unlock a device.' },
)

export const DeviceSettingsSchema = t.Object(
  {
    adbEnabled: t.Optional(
      t.Boolean({
        description:
          'Whether ADB (https://developer.android.com/studio/command-line/adb.html) is enabled on the device.',
      }),
    ),
    developmentSettingsEnabled: t.Optional(
      t.Boolean({ description: 'Whether developer mode is enabled on the device.' }),
    ),
    encryptionStatus: t.Optional(
      t.UnionEnum(
        [
          'ENCRYPTION_STATUS_UNSPECIFIED',
          'UNSUPPORTED',
          'INACTIVE',
          'ACTIVATING',
          'ACTIVE',
          'ACTIVE_DEFAULT_KEY',
          'ACTIVE_PER_USER',
        ],
        { description: 'Encryption status from DevicePolicyManager.', default: undefined },
      ),
    ),
    isDeviceSecure: t.Optional(
      t.Boolean({ description: 'Whether the device is secured with PIN/password.' }),
    ),
    isEncrypted: t.Optional(
      t.Boolean({ description: 'Whether the storage encryption is enabled.' }),
    ),
    unknownSourcesEnabled: t.Optional(
      t.Boolean({ description: 'Whether installing apps from unknown sources is enabled.' }),
    ),
    verifyAppsEnabled: t.Optional(
      t.Boolean({
        description:
          'Whether Google Play Protect verification (https://support.google.com/accounts/answer/2812853) is enforced on the device.',
      }),
    ),
  },
  { description: 'Information about security related device settings on device.' },
)

export const UserFacingMessageSchema = t.Object(
  {
    defaultMessage: t.Optional(
      t.String({
        description:
          "The default message displayed if no localized message is specified or the user's locale doesn't match with any of the localized messages. A default message must be provided if any localized messages are provided.",
      }),
    ),
    localizedMessages: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'A map containing pairs, where locale is a well-formed BCP 47 language (https://www.w3.org/International/articles/language-tags/) code, such as en-US, es-ES, or fr.',
      }),
    ),
  },
  {
    description:
      'Provides a user-facing message with locale info. The maximum message length is 4096 characters.',
  },
)

export const DisplaySchema = t.Object(
  {
    density: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Display density expressed as dots-per-inch.',
      }),
    ),
    displayId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Unique display id.',
      }),
    ),
    height: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Display height in pixels.',
      }),
    ),
    name: t.Optional(t.String({ description: 'Name of the display.' })),
    refreshRate: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Refresh rate of the display in frames per second.',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(['DISPLAY_STATE_UNSPECIFIED', 'OFF', 'ON', 'DOZE', 'SUSPENDED'], {
        description: 'State of the display.',
        default: undefined,
      }),
    ),
    width: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Display width in pixels.',
      }),
    ),
  },
  { description: 'Device display information.' },
)

export const HardwareInfoSchema = t.Object(
  {
    batteryShutdownTemperatures: t.Optional(
      t.Array(t.Number({ format: 'float' }), {
        description:
          'Battery shutdown temperature thresholds in Celsius for each battery on the device.',
      }),
    ),
    batteryThrottlingTemperatures: t.Optional(
      t.Array(t.Number({ format: 'float' }), {
        description:
          'Battery throttling temperature thresholds in Celsius for each battery on the device.',
      }),
    ),
    brand: t.Optional(t.String({ description: 'Brand of the device. For example, Google.' })),
    cpuShutdownTemperatures: t.Optional(
      t.Array(t.Number({ format: 'float' }), {
        description: 'CPU shutdown temperature thresholds in Celsius for each CPU on the device.',
      }),
    ),
    cpuThrottlingTemperatures: t.Optional(
      t.Array(t.Number({ format: 'float' }), {
        description: 'CPU throttling temperature thresholds in Celsius for each CPU on the device.',
      }),
    ),
    deviceBasebandVersion: t.Optional(
      t.String({ description: 'Baseband version. For example, MDM9625_104662.22.05.34p.' }),
    ),
    enterpriseSpecificId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. ID that uniquely identifies a personally-owned device in a particular organization. On the same physical device when enrolled with the same organization, this ID persists across setups and even factory resets. This ID is available on personally-owned devices with a work profile on devices running Android 12 and above.',
        readOnly: true,
      }),
    ),
    gpuShutdownTemperatures: t.Optional(
      t.Array(t.Number({ format: 'float' }), {
        description: 'GPU shutdown temperature thresholds in Celsius for each GPU on the device.',
      }),
    ),
    gpuThrottlingTemperatures: t.Optional(
      t.Array(t.Number({ format: 'float' }), {
        description: 'GPU throttling temperature thresholds in Celsius for each GPU on the device.',
      }),
    ),
    hardware: t.Optional(t.String({ description: 'Name of the hardware. For example, Angler.' })),
    manufacturer: t.Optional(t.String({ description: 'Manufacturer. For example, Motorola.' })),
    model: t.Optional(
      t.String({ description: 'The model of the device. For example, Asus Nexus 7.' }),
    ),
    serialNumber: t.Optional(t.String({ description: 'The device serial number.' })),
    skinShutdownTemperatures: t.Optional(
      t.Array(t.Number({ format: 'float' }), {
        description: 'Device skin shutdown temperature thresholds in Celsius.',
      }),
    ),
    skinThrottlingTemperatures: t.Optional(
      t.Array(t.Number({ format: 'float' }), {
        description: 'Device skin throttling temperature thresholds in Celsius.',
      }),
    ),
  },
  {
    description:
      "Information about device hardware. The fields related to temperature thresholds are only available if hardwareStatusEnabled is true in the device's policy.",
  },
)

export const HardwareStatusSchema = t.Object(
  {
    batteryTemperatures: t.Optional(
      t.Array(t.Number({ format: 'float' }), {
        description: 'Current battery temperatures in Celsius for each battery on the device.',
      }),
    ),
    cpuTemperatures: t.Optional(
      t.Array(t.Number({ format: 'float' }), {
        description: 'Current CPU temperatures in Celsius for each CPU on the device.',
      }),
    ),
    cpuUsages: t.Optional(
      t.Array(t.Number({ format: 'float' }), {
        description:
          'CPU usages in percentage for each core available on the device. Usage is 0 for each unplugged core. Empty array implies that CPU usage is not supported in the system.',
      }),
    ),
    createTime: t.Optional(t.String({ description: 'The time the measurements were taken.' })),
    fanSpeeds: t.Optional(
      t.Array(t.Number({ format: 'float' }), {
        description:
          'Fan speeds in RPM for each fan on the device. Empty array means that there are no fans or fan speed is not supported on the system.',
      }),
    ),
    gpuTemperatures: t.Optional(
      t.Array(t.Number({ format: 'float' }), {
        description: 'Current GPU temperatures in Celsius for each GPU on the device.',
      }),
    ),
    skinTemperatures: t.Optional(
      t.Array(t.Number({ format: 'float' }), {
        description: 'Current device skin temperatures in Celsius.',
      }),
    ),
  },
  {
    description:
      'Hardware status. Temperatures may be compared to the temperature thresholds available in hardwareInfo to determine hardware health.',
  },
)

export const MemoryEventSchema = t.Object(
  {
    byteCount: t.Optional(
      t.String({
        description:
          'The number of free bytes in the medium, or for EXTERNAL_STORAGE_DETECTED, the total capacity in bytes of the storage medium.',
      }),
    ),
    createTime: t.Optional(t.String({ description: 'The creation time of the event.' })),
    eventType: t.Optional(
      t.UnionEnum(
        [
          'MEMORY_EVENT_TYPE_UNSPECIFIED',
          'RAM_MEASURED',
          'INTERNAL_STORAGE_MEASURED',
          'EXTERNAL_STORAGE_DETECTED',
          'EXTERNAL_STORAGE_REMOVED',
          'EXTERNAL_STORAGE_MEASURED',
        ],
        { description: 'Event type.', default: undefined },
      ),
    ),
  },
  { description: 'An event related to memory and storage measurements.' },
)

export const MemoryInfoSchema = t.Object(
  {
    totalInternalStorage: t.Optional(
      t.String({ description: 'Total internal storage on device in bytes.' }),
    ),
    totalRam: t.Optional(t.String({ description: 'Total RAM on device in bytes.' })),
  },
  { description: 'Information about device memory and storage.' },
)

export const TelephonyInfoSchema = t.Object(
  {
    carrierName: t.Optional(
      t.String({ description: 'The carrier name associated with this SIM card.' }),
    ),
    phoneNumber: t.Optional(
      t.String({ description: 'The phone number associated with this SIM card.' }),
    ),
  },
  {
    description:
      'Telephony information associated with a given SIM card on the device. Only supported on fully managed devices starting from Android API level 23.',
  },
)

export const NetworkInfoSchema = t.Object(
  {
    imei: t.Optional(
      t.String({ description: 'IMEI number of the GSM device. For example, A1000031212.' }),
    ),
    meid: t.Optional(
      t.String({ description: 'MEID number of the CDMA device. For example, A00000292788E1.' }),
    ),
    networkOperatorName: t.Optional(
      t.String({
        description: 'Alphabetic name of current registered operator. For example, Vodafone.',
      }),
    ),
    telephonyInfos: t.Optional(
      t.Array(TelephonyInfoSchema, {
        description:
          'Provides telephony information associated with each SIM card on the device. Only supported on fully managed devices starting from Android API level 23.',
      }),
    ),
    wifiMacAddress: t.Optional(
      t.String({ description: 'Wi-Fi MAC address of the device. For example, 7c:11:11:11:11:11.' }),
    ),
  },
  { description: 'Device network info.' },
)

export const OncWifiContextSchema = t.Object(
  {
    wifiGuid: t.Optional(
      t.String({ description: 'The GUID of non-compliant Wi-Fi configuration.' }),
    ),
  },
  { description: 'Additional context for non-compliance related to Wi-Fi configuration.' },
)

export const PasswordPoliciesContextSchema = t.Object(
  {
    passwordPolicyScope: t.Optional(
      t.UnionEnum(['SCOPE_UNSPECIFIED', 'SCOPE_DEVICE', 'SCOPE_PROFILE'], {
        description: 'The scope of non-compliant password.',
        default: undefined,
      }),
    ),
  },
  { description: 'Additional context for non-compliance related to password policies.' },
)

export const SpecificNonComplianceContextSchema = t.Object(
  {
    oncWifiContext: t.Optional(OncWifiContextSchema),
    passwordPoliciesContext: t.Optional(PasswordPoliciesContextSchema),
  },
  { description: 'Additional context for SpecificNonComplianceReason.' },
)

export const NonComplianceDetailSchema = t.Object(
  {
    currentValue: t.Optional(t.Unknown()),
    fieldPath: t.Optional(
      t.String({
        description:
          'For settings with nested fields, if a particular nested field is out of compliance, this specifies the full path to the offending field. The path is formatted in the same way the policy JSON field would be referenced in JavaScript, that is: 1) For object-typed fields, the field name is followed by a dot then by a subfield name. 2) For array-typed fields, the field name is followed by the array index enclosed in brackets. For example, to indicate a problem with the url field in the externalData field in the 3rd application, the path would be applications[2].externalData.url',
      }),
    ),
    installationFailureReason: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            "If package_name is set and the non-compliance reason is APP_NOT_INSTALLED or APP_NOT_UPDATED, the detailed reason the app can't be installed or updated.",
          default: undefined,
        },
      ),
    ),
    nonComplianceReason: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description: 'The reason the device is not in compliance with the setting.',
          default: undefined,
        },
      ),
    ),
    packageName: t.Optional(
      t.String({
        description: 'The package name indicating which app is out of compliance, if applicable.',
      }),
    ),
    settingName: t.Optional(
      t.String({
        description:
          'The name of the policy setting. This is the JSON field name of a top-level Policy field.',
      }),
    ),
    specificNonComplianceContext: t.Optional(SpecificNonComplianceContextSchema),
    specificNonComplianceReason: t.Optional(
      t.UnionEnum(
        [
          'SPECIFIC_NON_COMPLIANCE_REASON_UNSPECIFIED',
          'PASSWORD_POLICIES_USER_CREDENTIALS_CONFIRMATION_REQUIRED',
          'PASSWORD_POLICIES_PASSWORD_EXPIRED',
          'PASSWORD_POLICIES_PASSWORD_NOT_SUFFICIENT',
          'ONC_WIFI_INVALID_VALUE',
          'ONC_WIFI_API_LEVEL',
        ],
        {
          description:
            'The policy-specific reason the device is not in compliance with the setting.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Provides detail about non-compliance with a policy setting.' },
)

export const PowerManagementEventSchema = t.Object(
  {
    batteryLevel: t.Optional(
      t.Number({
        format: 'float',
        description: 'For BATTERY_LEVEL_COLLECTED events, the battery level as a percentage.',
      }),
    ),
    createTime: t.Optional(t.String({ description: 'The creation time of the event.' })),
    eventType: t.Optional(
      t.UnionEnum(
        [
          'POWER_MANAGEMENT_EVENT_TYPE_UNSPECIFIED',
          'BATTERY_LEVEL_COLLECTED',
          'POWER_CONNECTED',
          'POWER_DISCONNECTED',
          'BATTERY_LOW',
          'BATTERY_OKAY',
          'BOOT_COMPLETED',
          'SHUTDOWN',
        ],
        { description: 'Event type.', default: undefined },
      ),
    ),
  },
  { description: 'A power management event.' },
)

export const PostureDetailSchema = t.Object(
  {
    advice: t.Optional(
      t.Array(UserFacingMessageSchema, {
        description:
          'Corresponding admin-facing advice to mitigate this security risk and improve the security posture of the device.',
      }),
    ),
    securityRisk: t.Optional(
      t.UnionEnum(
        [
          'SECURITY_RISK_UNSPECIFIED',
          'UNKNOWN_OS',
          'COMPROMISED_OS',
          'HARDWARE_BACKED_EVALUATION_FAILED',
        ],
        {
          description:
            'A specific security risk that negatively affects the security posture of the device.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Additional details regarding the security posture of the device.' },
)

export const SecurityPostureSchema = t.Object(
  {
    devicePosture: t.Optional(
      t.UnionEnum(['POSTURE_UNSPECIFIED', 'SECURE', 'AT_RISK', 'POTENTIALLY_COMPROMISED'], {
        description: "Device's security posture value.",
        default: undefined,
      }),
    ),
    postureDetails: t.Optional(
      t.Array(PostureDetailSchema, {
        description: 'Additional details regarding the security posture of the device.',
      }),
    ),
  },
  {
    description:
      'The security posture of the device, as determined by the current device state and the policies applied.',
  },
)

export const SystemUpdateInfoSchema = t.Object(
  {
    updateReceivedTime: t.Optional(
      t.String({
        description:
          'The time when the update was first available. A zero value indicates that this field is not set. This field is set only if an update is available (that is, updateStatus is neither UPDATE_STATUS_UNKNOWN nor UP_TO_DATE).',
      }),
    ),
    updateStatus: t.Optional(
      t.UnionEnum(
        [
          'UPDATE_STATUS_UNKNOWN',
          'UP_TO_DATE',
          'UNKNOWN_UPDATE_AVAILABLE',
          'SECURITY_UPDATE_AVAILABLE',
          'OS_UPDATE_AVAILABLE',
        ],
        {
          description: 'The status of an update: whether an update exists and what type it is.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Information about a potential pending system update.' },
)

export const SoftwareInfoSchema = t.Object(
  {
    androidBuildNumber: t.Optional(
      t.String({
        description:
          'Android build ID string meant for displaying to the user. For example, shamu-userdebug 6.0.1 MOB30I 2756745 dev-keys.',
      }),
    ),
    androidBuildTime: t.Optional(t.String({ description: 'Build time.' })),
    androidDevicePolicyVersionCode: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The Android Device Policy app version code.',
      }),
    ),
    androidDevicePolicyVersionName: t.Optional(
      t.String({ description: 'The Android Device Policy app version as displayed to the user.' }),
    ),
    androidVersion: t.Optional(
      t.String({ description: 'The user-visible Android version string. For example, 6.0.1.' }),
    ),
    bootloaderVersion: t.Optional(
      t.String({ description: 'The system bootloader version number, e.g. 0.6.7.' }),
    ),
    deviceBuildSignature: t.Optional(
      t.String({
        description:
          "SHA-256 hash of android.content.pm.Signature (https://developer.android.com/reference/android/content/pm/Signature.html) associated with the system package, which can be used to verify that the system build hasn't been modified.",
      }),
    ),
    deviceKernelVersion: t.Optional(
      t.String({ description: 'Kernel version, for example, 2.6.32.9-g103d848.' }),
    ),
    primaryLanguageCode: t.Optional(
      t.String({
        description: 'An IETF BCP 47 language code for the primary locale on the device.',
      }),
    ),
    securityPatchLevel: t.Optional(
      t.String({ description: 'Security patch level, e.g. 2016-05-01.' }),
    ),
    systemUpdateInfo: t.Optional(SystemUpdateInfoSchema),
  },
  { description: 'Information about device software.' },
)

export const UserSchema = t.Object(
  {
    accountIdentifier: t.Optional(
      t.String({
        description:
          "A unique identifier you create for this user, such as user342 or asset#44418. This field must be set when the user is created and can't be updated. This field must not contain personally identifiable information (PII). This identifier must be 1024 characters or less; otherwise, the update policy request will fail.",
      }),
    ),
  },
  { description: 'A user belonging to an enterprise.' },
)

export const DeviceSchema = t.Object(
  {
    apiLevel: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The API level of the Android platform version running on the device.',
      }),
    ),
    applicationReports: t.Optional(
      t.Array(ApplicationReportSchema, {
        description:
          "Reports for apps installed on the device. This information is only available when application_reports_enabled is true in the device's policy.",
      }),
    ),
    appliedPasswordPolicies: t.Optional(
      t.Array(PasswordRequirementsSchema, {
        description:
          'The password requirements currently applied to the device. The applied requirements may be slightly different from those specified in passwordPolicies in some cases. fieldPath is set based on passwordPolicies.',
      }),
    ),
    appliedPolicyName: t.Optional(
      t.String({ description: 'The name of the policy currently applied to the device.' }),
    ),
    appliedPolicyVersion: t.Optional(
      t.String({ description: 'The version of the policy currently applied to the device.' }),
    ),
    appliedState: t.Optional(
      t.UnionEnum(['DEVICE_STATE_UNSPECIFIED', 'ACTIVE', 'DISABLED', 'DELETED', 'PROVISIONING'], {
        description: 'The state currently applied to the device.',
        default: undefined,
      }),
    ),
    commonCriteriaModeInfo: t.Optional(CommonCriteriaModeInfoSchema),
    deviceSettings: t.Optional(DeviceSettingsSchema),
    disabledReason: t.Optional(UserFacingMessageSchema),
    displays: t.Optional(
      t.Array(DisplaySchema, {
        description:
          "Detailed information about displays on the device. This information is only available if displayInfoEnabled is true in the device's policy.",
      }),
    ),
    enrollmentTime: t.Optional(t.String({ description: 'The time of device enrollment.' })),
    enrollmentTokenData: t.Optional(
      t.String({
        description:
          'If the device was enrolled with an enrollment token with additional data provided, this field contains that data.',
      }),
    ),
    enrollmentTokenName: t.Optional(
      t.String({
        description:
          'If the device was enrolled with an enrollment token, this field contains the name of the token.',
      }),
    ),
    hardwareInfo: t.Optional(HardwareInfoSchema),
    hardwareStatusSamples: t.Optional(
      t.Array(HardwareStatusSchema, {
        description:
          "Hardware status samples in chronological order. This information is only available if hardwareStatusEnabled is true in the device's policy.",
      }),
    ),
    lastPolicyComplianceReportTime: t.Optional(t.String({ description: 'Deprecated.' })),
    lastPolicySyncTime: t.Optional(
      t.String({ description: 'The last time the device fetched its policy.' }),
    ),
    lastStatusReportTime: t.Optional(
      t.String({ description: 'The last time the device sent a status report.' }),
    ),
    managementMode: t.Optional(
      t.UnionEnum(['MANAGEMENT_MODE_UNSPECIFIED', 'DEVICE_OWNER', 'PROFILE_OWNER'], {
        description:
          'The type of management mode Android Device Policy takes on the device. This influences which policy settings are supported.',
        default: undefined,
      }),
    ),
    memoryEvents: t.Optional(
      t.Array(MemoryEventSchema, {
        description:
          "Events related to memory and storage measurements in chronological order. This information is only available if memoryInfoEnabled is true in the device's policy.",
      }),
    ),
    memoryInfo: t.Optional(MemoryInfoSchema),
    name: t.Optional(
      t.String({
        description:
          'The name of the device in the form enterprises/{enterpriseId}/devices/{deviceId}.',
      }),
    ),
    networkInfo: t.Optional(NetworkInfoSchema),
    nonComplianceDetails: t.Optional(
      t.Array(NonComplianceDetailSchema, {
        description: 'Details about policy settings that the device is not compliant with.',
      }),
    ),
    ownership: t.Optional(
      t.UnionEnum(['OWNERSHIP_UNSPECIFIED', 'COMPANY_OWNED', 'PERSONALLY_OWNED'], {
        description: 'Ownership of the managed device.',
        default: undefined,
      }),
    ),
    policyCompliant: t.Optional(
      t.Boolean({ description: 'Whether the device is compliant with its policy.' }),
    ),
    policyName: t.Optional(
      t.String({
        description:
          "The name of the policy applied to the device, in the form enterprises/{enterpriseId}/policies/{policyId}. If not specified, the policy_name for the device's user is applied. This field can be modified by a patch request. You can specify only the policyId when calling enterprises.devices.patch, as long as the policyId doesn’t contain any slashes. The rest of the policy name is inferred.",
      }),
    ),
    powerManagementEvents: t.Optional(
      t.Array(PowerManagementEventSchema, {
        description:
          "Power management events on the device in chronological order. This information is only available if powerManagementEventsEnabled is true in the device's policy.",
      }),
    ),
    previousDeviceNames: t.Optional(
      t.Array(t.String(), {
        description:
          'If the same physical device has been enrolled multiple times, this field contains its previous device names. The serial number is used as the unique identifier to determine if the same physical device has enrolled previously. The names are in chronological order.',
      }),
    ),
    securityPosture: t.Optional(SecurityPostureSchema),
    softwareInfo: t.Optional(SoftwareInfoSchema),
    state: t.Optional(
      t.UnionEnum(['DEVICE_STATE_UNSPECIFIED', 'ACTIVE', 'DISABLED', 'DELETED', 'PROVISIONING'], {
        description:
          'The state to be applied to the device. This field can be modified by a patch request. Note that when calling enterprises.devices.patch, ACTIVE and DISABLED are the only allowable values. To enter the device into a DELETED state, call enterprises.devices.delete.',
        default: undefined,
      }),
    ),
    systemProperties: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          "Map of selected system properties name and value related to the device. This information is only available if systemPropertiesEnabled is true in the device's policy.",
      }),
    ),
    user: t.Optional(UserSchema),
    userName: t.Optional(
      t.String({
        description:
          'The resource name of the user that owns this device in the form enterprises/{enterpriseId}/users/{userId}.',
      }),
    ),
  },
  {
    description:
      "A device owned by an enterprise. Unless otherwise noted, all fields are read-only and can't be modified by enterprises.devices.patch.",
  },
)

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); } ',
  },
)

export const EnrollmentTokenSchema = t.Object(
  {
    additionalData: t.Optional(
      t.String({
        description:
          'Optional, arbitrary data associated with the enrollment token. This could contain, for example, the ID of an org unit the device is assigned to after enrollment. After a device enrolls with the token, this data will be exposed in the enrollment_token_data field of the Device resource. The data must be 1024 characters or less; otherwise, the creation request will fail.',
      }),
    ),
    allowPersonalUsage: t.Optional(
      t.UnionEnum(
        ['ALLOW_PERSONAL_USAGE_UNSPECIFIED', 'PERSONAL_USAGE_ALLOWED', 'PERSONAL_USAGE_DISALLOWED'],
        {
          description:
            'Controls whether personal usage is allowed on a device provisioned with this enrollment token.For company-owned devices: Enabling personal usage allows the user to set up a work profile on the device. Disabling personal usage requires the user provision the device as a fully managed device.For personally-owned devices: Enabling personal usage allows the user to set up a work profile on the device. Disabling personal usage will prevent the device from provisioning. Personal usage cannot be disabled on personally-owned device.',
          default: undefined,
        },
      ),
    ),
    duration: t.Optional(
      t.String({
        description:
          'The length of time the enrollment token is valid, ranging from 1 minute to Durations.MAX_VALUE (https://developers.google.com/protocol-buffers/docs/reference/java/com/google/protobuf/util/Durations.html#MAX_VALUE), approximately 10,000 years. If not specified, the default duration is 1 hour. Please note that if requested duration causes the resulting expiration_timestamp to exceed Timestamps.MAX_VALUE (https://developers.google.com/protocol-buffers/docs/reference/java/com/google/protobuf/util/Timestamps.html#MAX_VALUE), then expiration_timestamp is coerced to Timestamps.MAX_VALUE.',
      }),
    ),
    expirationTimestamp: t.Optional(
      t.String({
        description:
          'The expiration time of the token. This is a read-only field generated by the server.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name of the enrollment token, which is generated by the server during creation, in the form enterprises/{enterpriseId}/enrollmentTokens/{enrollmentTokenId}.',
      }),
    ),
    oneTimeOnly: t.Optional(
      t.Boolean({
        description:
          'Whether the enrollment token is for one time use only. If the flag is set to true, only one device can use it for registration.',
      }),
    ),
    policyName: t.Optional(
      t.String({
        description:
          'The name of the policy initially applied to the enrolled device, in the form enterprises/{enterpriseId}/policies/{policyId}. If not specified, the policy_name for the device’s user is applied. If user_name is also not specified, enterprises/{enterpriseId}/policies/default is applied by default. When updating this field, you can specify only the policyId as long as the policyId doesn’t contain any slashes. The rest of the policy name will be inferred.',
      }),
    ),
    qrCode: t.Optional(
      t.String({
        description:
          'A JSON string whose UTF-8 representation can be used to generate a QR code to enroll a device with this enrollment token. To enroll a device using NFC, the NFC record must contain a serialized java.util.Properties representation of the properties in the JSON.',
      }),
    ),
    user: t.Optional(UserSchema),
    value: t.Optional(
      t.String({
        description:
          "The token value that's passed to the device and authorizes the device to enroll. This is a read-only field generated by the server.",
      }),
    ),
  },
  { description: 'An enrollment token.' },
)

export const ExternalDataSchema = t.Object(
  {
    sha256Hash: t.Optional(
      t.String({
        description:
          "The base-64 encoded SHA-256 hash of the content hosted at url. If the content doesn't match this hash, Android Device Policy won't use the data.",
      }),
    ),
    url: t.Optional(
      t.String({
        description:
          "The absolute URL to the data, which must use either the http or https scheme. Android Device Policy doesn't provide any credentials in the GET request, so the URL must be publicly accessible. Including a long, random component in the URL may be used to prevent attackers from discovering the URL.",
      }),
    ),
  },
  {
    description:
      'Data hosted at an external location. The data is to be downloaded by Android Device Policy and verified against the hash.',
  },
)

export const SigninDetailSchema = t.Object(
  {
    allowPersonalUsage: t.Optional(
      t.UnionEnum(
        ['ALLOW_PERSONAL_USAGE_UNSPECIFIED', 'PERSONAL_USAGE_ALLOWED', 'PERSONAL_USAGE_DISALLOWED'],
        {
          description:
            'Controls whether personal usage is allowed on a device provisioned with this enrollment token.For company-owned devices: Enabling personal usage allows the user to set up a work profile on the device. Disabling personal usage requires the user provision the device as a fully managed device.For personally-owned devices: Enabling personal usage allows the user to set up a work profile on the device. Disabling personal usage will prevent the device from provisioning. Personal usage cannot be disabled on personally-owned device.',
          default: undefined,
        },
      ),
    ),
    qrCode: t.Optional(
      t.String({
        description:
          'A JSON string whose UTF-8 representation can be used to generate a QR code to enroll a device with this enrollment token. To enroll a device using NFC, the NFC record must contain a serialized java.util.Properties representation of the properties in the JSON. This is a read-only field generated by the server.',
      }),
    ),
    signinEnrollmentToken: t.Optional(
      t.String({
        description:
          'An enterprise wide enrollment token used to trigger custom sign-in flow. This is a read-only field generated by the server.',
      }),
    ),
    signinUrl: t.Optional(
      t.String({
        description:
          'Sign-in URL for authentication when device is provisioned with a sign-in enrollment token. The sign-in endpoint should finish authentication flow with a URL in the form of https://enterprise.google.com/android/enroll?et= for a successful login, or https://enterprise.google.com/android/enroll/invalid for a failed login.',
      }),
    ),
  },
  { description: 'A resource containing sign in details for an enterprise.' },
)

export const TermsAndConditionsSchema = t.Object(
  { content: t.Optional(UserFacingMessageSchema), header: t.Optional(UserFacingMessageSchema) },
  { description: 'A terms and conditions page to be accepted during provisioning.' },
)

export const EnterpriseSchema = t.Object(
  {
    appAutoApprovalEnabled: t.Optional(t.Boolean({ description: 'Deprecated and unused.' })),
    contactInfo: t.Optional(ContactInfoSchema),
    enabledNotificationTypes: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'NOTIFICATION_TYPE_UNSPECIFIED',
            'ENROLLMENT',
            'COMPLIANCE_REPORT',
            'STATUS_REPORT',
            'COMMAND',
            'USAGE_LOGS',
          ],
          { default: undefined },
        ),
        { description: 'The types of Google Pub/Sub notifications enabled for the enterprise.' },
      ),
    ),
    enterpriseDisplayName: t.Optional(
      t.String({
        description:
          'The name of the enterprise displayed to users. This field has a maximum length of 100 characters.',
      }),
    ),
    logo: t.Optional(ExternalDataSchema),
    name: t.Optional(
      t.String({
        description:
          'The name of the enterprise which is generated by the server during creation, in the form enterprises/{enterpriseId}.',
      }),
    ),
    primaryColor: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'A color in RGB format that indicates the predominant color to display in the device management app UI. The color components are stored as follows: (red << 16) | (green << 8) | blue, where the value of each component is between 0 and 255, inclusive.',
      }),
    ),
    pubsubTopic: t.Optional(
      t.String({
        description:
          'The topic which Pub/Sub notifications are published to, in the form projects/{project}/topics/{topic}. This field is only required if Pub/Sub notifications are enabled.',
      }),
    ),
    signinDetails: t.Optional(
      t.Array(SigninDetailSchema, { description: 'Sign-in details of the enterprise.' }),
    ),
    termsAndConditions: t.Optional(
      t.Array(TermsAndConditionsSchema, {
        description:
          'Terms and conditions that must be accepted when provisioning a device for this enterprise. A page of terms is generated for each value in this list.',
      }),
    ),
  },
  { description: 'The configuration applied to an enterprise.' },
)

export const FreezePeriodSchema = t.Object(
  { endDate: t.Optional(DateSchema), startDate: t.Optional(DateSchema) },
  {
    description:
      'A system freeze period. When a device’s clock is within the freeze period, all incoming system updates (including security patches) are blocked and won’t be installed. When a device is outside the freeze period, normal update behavior applies. Leap years are ignored in freeze period calculations, in particular: * If Feb. 29th is set as the start or end date of a freeze period, the freeze period will start or end on Feb. 28th instead. * When a device’s system clock reads Feb. 29th, it’s treated as Feb. 28th. * When calculating the number of days in a freeze period or the time between two freeze periods, Feb. 29th is ignored and not counted as a day.Note: For Freeze Periods to take effect, SystemUpdateType cannot be specified as SYSTEM_UPDATE_TYPE_UNSPECIFIED, because freeze periods require a defined policy to be specified.',
  },
)

export const IssueCommandResponseSchema = t.Object(
  {},
  { description: 'Response on issuing a command. This is currently empty as a placeholder.' },
)

export const KioskCustomizationSchema = t.Object(
  {
    deviceSettings: t.Optional(
      t.UnionEnum(
        ['DEVICE_SETTINGS_UNSPECIFIED', 'SETTINGS_ACCESS_ALLOWED', 'SETTINGS_ACCESS_BLOCKED'],
        {
          description: 'Specifies whether the Settings app is allowed in kiosk mode.',
          default: undefined,
        },
      ),
    ),
    powerButtonActions: t.Optional(
      t.UnionEnum(
        ['POWER_BUTTON_ACTIONS_UNSPECIFIED', 'POWER_BUTTON_AVAILABLE', 'POWER_BUTTON_BLOCKED'],
        {
          description:
            'Sets the behavior of a device in kiosk mode when a user presses and holds (long-presses) the Power button.',
          default: undefined,
        },
      ),
    ),
    statusBar: t.Optional(
      t.UnionEnum(
        [
          'STATUS_BAR_UNSPECIFIED',
          'NOTIFICATIONS_AND_SYSTEM_INFO_ENABLED',
          'NOTIFICATIONS_AND_SYSTEM_INFO_DISABLED',
          'SYSTEM_INFO_ONLY',
        ],
        {
          description:
            'Specifies whether system info and notifications are disabled in kiosk mode.',
          default: undefined,
        },
      ),
    ),
    systemErrorWarnings: t.Optional(
      t.UnionEnum(
        [
          'SYSTEM_ERROR_WARNINGS_UNSPECIFIED',
          'ERROR_AND_WARNINGS_ENABLED',
          'ERROR_AND_WARNINGS_MUTED',
        ],
        {
          description:
            'Specifies whether system error dialogs for crashed or unresponsive apps are blocked in kiosk mode. When blocked, the system will force-stop the app as if the user chooses the "close app" option on the UI.',
          default: undefined,
        },
      ),
    ),
    systemNavigation: t.Optional(
      t.UnionEnum(
        [
          'SYSTEM_NAVIGATION_UNSPECIFIED',
          'NAVIGATION_ENABLED',
          'NAVIGATION_DISABLED',
          'HOME_BUTTON_ONLY',
        ],
        {
          description:
            'Specifies which navigation features are enabled (e.g. Home, Overview buttons) in kiosk mode.',
          default: undefined,
        },
      ),
    ),
  },
  {
    description:
      'Settings controlling the behavior of a device in kiosk mode. To enable kiosk mode, set kioskCustomLauncherEnabled to true or specify an app in the policy with installType KIOSK.',
  },
)

export const LaunchAppActionSchema = t.Object(
  { packageName: t.Optional(t.String({ description: 'Package name of app to be launched' })) },
  { description: 'An action to launch an app.' },
)

export const ListDevicesResponseSchema = t.Object(
  {
    devices: t.Optional(t.Array(DeviceSchema, { description: 'The list of devices.' })),
    nextPageToken: t.Optional(
      t.String({
        description: 'If there are more results, a token to retrieve next page of results.',
      }),
    ),
  },
  { description: 'Response to a request to list devices for a given enterprise.' },
)

export const ListEnrollmentTokensResponseSchema = t.Object(
  {
    enrollmentTokens: t.Optional(
      t.Array(EnrollmentTokenSchema, { description: 'The list of enrollment tokens.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description: 'If there are more results, a token to retrieve next page of results.',
      }),
    ),
  },
  { description: 'Response to a request to list enrollment tokens for a given enterprise.' },
)

export const ListEnterprisesResponseSchema = t.Object(
  {
    enterprises: t.Optional(t.Array(EnterpriseSchema, { description: 'The list of enterprises.' })),
    nextPageToken: t.Optional(
      t.String({
        description: 'If there are more results, a token to retrieve next page of results.',
      }),
    ),
  },
  { description: 'Response to a request to list enterprises.' },
)

export const StatusSchema = t.Object(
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
      'The Status type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by gRPC (https://github.com/grpc). Each Status message contains three pieces of data: error code, error message, and error details.You can find out more about this error model and how to work with it in the API Design Guide (https://cloud.google.com/apis/design/errors).',
  },
)

export const OperationSchema = t.Object(
  {
    done: t.Optional(
      t.Boolean({
        description:
          'If the value is false, it means the operation is still in progress. If true, the operation is completed, and either error or response is available.',
      }),
    ),
    error: t.Optional(StatusSchema),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the name should be a resource name ending with operations/{unique_id}.',
      }),
    ),
    response: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as Delete, the response is google.protobuf.Empty. If the original method is standard Get/Create/Update, the response should be the resource. For other methods, the response should have the type XxxResponse, where Xxx is the original method name. For example, if the original method name is TakeSnapshot(), the inferred response type is TakeSnapshotResponse.',
      }),
    ),
  },
  {
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export const ListOperationsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(t.String({ description: 'The standard List next-page token.' })),
    operations: t.Optional(
      t.Array(OperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  { description: 'The response message for Operations.ListOperations.' },
)

export const OncCertificateProviderSchema = t.Object(
  {
    certificateReferences: t.Optional(
      t.Array(t.String(), { description: 'This feature is not generally available.' }),
    ),
    contentProviderEndpoint: t.Optional(ContentProviderEndpointSchema),
  },
  { description: 'This feature is not generally available.' },
)

export const PackageNameListSchema = t.Object(
  { packageNames: t.Optional(t.Array(t.String(), { description: 'A list of package names.' })) },
  { description: 'A list of package names.' },
)

export const PersistentPreferredActivitySchema = t.Object(
  {
    actions: t.Optional(
      t.Array(t.String(), {
        description:
          "The intent actions to match in the filter. If any actions are included in the filter, then an intent's action must be one of those values for it to match. If no actions are included, the intent action is ignored.",
      }),
    ),
    categories: t.Optional(
      t.Array(t.String(), {
        description:
          'The intent categories to match in the filter. An intent includes the categories that it requires, all of which must be included in the filter in order to match. In other words, adding a category to the filter has no impact on matching unless that category is specified in the intent.',
      }),
    ),
    receiverActivity: t.Optional(
      t.String({
        description:
          'The activity that should be the default intent handler. This should be an Android component name, e.g. com.android.enterprise.app/.MainActivity. Alternatively, the value may be the package name of an app, which causes Android Device Policy to choose an appropriate activity from the app to handle the intent.',
      }),
    ),
  },
  {
    description:
      'A default activity for handling intents that match a particular intent filter. Note: To set up a kiosk, use InstallType to KIOSK rather than use persistent preferred activities.',
  },
)

export const PersonalApplicationPolicySchema = t.Object(
  {
    installType: t.Optional(
      t.UnionEnum(['INSTALL_TYPE_UNSPECIFIED', 'BLOCKED', 'AVAILABLE'], {
        description: 'The type of installation to perform.',
        default: undefined,
      }),
    ),
    packageName: t.Optional(t.String({ description: 'The package name of the application.' })),
  },
  {
    description:
      'Policies for apps in the personal profile of a company-owned device with a work profile.',
  },
)

export const PersonalUsagePoliciesSchema = t.Object(
  {
    accountTypesWithManagementDisabled: t.Optional(
      t.Array(t.String(), { description: "Account types that can't be managed by the user." }),
    ),
    cameraDisabled: t.Optional(
      t.Boolean({ description: 'If true, the camera is disabled on the personal profile.' }),
    ),
    maxDaysWithWorkOff: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Controls how long the work profile can stay off. The duration must be at least 3 days.',
      }),
    ),
    personalApplications: t.Optional(
      t.Array(PersonalApplicationPolicySchema, {
        description: 'Policy applied to applications in the personal profile.',
      }),
    ),
    personalPlayStoreMode: t.Optional(
      t.UnionEnum(['PLAY_STORE_MODE_UNSPECIFIED', 'BLACKLIST', 'BLOCKLIST', 'ALLOWLIST'], {
        description:
          'Used together with personalApplications to control how apps in the personal profile are allowed or blocked.',
        default: undefined,
      }),
    ),
    screenCaptureDisabled: t.Optional(
      t.Boolean({ description: 'If true, screen capture is disabled for all users.' }),
    ),
  },
  {
    description:
      'Policies controlling personal usage on a company-owned device with a work profile.',
  },
)

export const WipeActionSchema = t.Object(
  {
    preserveFrp: t.Optional(
      t.Boolean({
        description:
          'Whether the factory-reset protection data is preserved on the device. This setting doesn’t apply to work profiles.',
      }),
    ),
    wipeAfterDays: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of days the policy is non-compliant before the device or work profile is wiped. wipeAfterDays must be greater than blockAfterDays.',
      }),
    ),
  },
  {
    description:
      'An action to reset a company owned device or delete a work profile. Note: blockAction must also be specified.',
  },
)

export const PolicyEnforcementRuleSchema = t.Object(
  {
    blockAction: t.Optional(BlockActionSchema),
    settingName: t.Optional(
      t.String({
        description:
          'The top-level policy to enforce. For example, applications or passwordPolicies.',
      }),
    ),
    wipeAction: t.Optional(WipeActionSchema),
  },
  {
    description:
      'A rule that defines the actions to take if a device or work profile is not compliant with the policy specified in settingName.',
  },
)

export const ProxyInfoSchema = t.Object(
  {
    excludedHosts: t.Optional(
      t.Array(t.String(), {
        description:
          'For a direct proxy, the hosts for which the proxy is bypassed. The host names may contain wildcards such as *.example.com.',
      }),
    ),
    host: t.Optional(t.String({ description: 'The host of the direct proxy.' })),
    pacUri: t.Optional(
      t.String({ description: 'The URI of the PAC script used to configure the proxy.' }),
    ),
    port: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The port of the direct proxy.',
      }),
    ),
  },
  {
    description:
      'Configuration info for an HTTP proxy. For a direct proxy, set the host, port, and excluded_hosts fields. For a PAC script proxy, set the pac_uri field.',
  },
)

export const SetupActionSchema = t.Object(
  {
    description: t.Optional(UserFacingMessageSchema),
    launchApp: t.Optional(LaunchAppActionSchema),
    title: t.Optional(UserFacingMessageSchema),
  },
  { description: 'An action executed during setup.' },
)

export const StatusReportingSettingsSchema = t.Object(
  {
    applicationReportingSettings: t.Optional(ApplicationReportingSettingsSchema),
    applicationReportsEnabled: t.Optional(
      t.Boolean({ description: 'Whether app reports are enabled.' }),
    ),
    commonCriteriaModeEnabled: t.Optional(
      t.Boolean({ description: 'Whether Common Criteria Mode reporting is enabled.' }),
    ),
    deviceSettingsEnabled: t.Optional(
      t.Boolean({ description: 'Whether device settings reporting is enabled.' }),
    ),
    displayInfoEnabled: t.Optional(
      t.Boolean({
        description:
          'Whether displays reporting is enabled. Report data is not available for personally owned devices with work profiles.',
      }),
    ),
    hardwareStatusEnabled: t.Optional(
      t.Boolean({
        description:
          'Whether hardware status reporting is enabled. Report data is not available for personally owned devices with work profiles.',
      }),
    ),
    memoryInfoEnabled: t.Optional(
      t.Boolean({ description: 'Whether memory event reporting is enabled.' }),
    ),
    networkInfoEnabled: t.Optional(
      t.Boolean({ description: 'Whether network info reporting is enabled.' }),
    ),
    powerManagementEventsEnabled: t.Optional(
      t.Boolean({
        description:
          'Whether power management event reporting is enabled. Report data is not available for personally owned devices with work profiles.',
      }),
    ),
    softwareInfoEnabled: t.Optional(
      t.Boolean({ description: 'Whether software info reporting is enabled.' }),
    ),
    systemPropertiesEnabled: t.Optional(
      t.Boolean({ description: 'Whether system properties reporting is enabled.' }),
    ),
  },
  { description: 'Settings controlling the behavior of status reports.' },
)

export const SystemUpdateSchema = t.Object(
  {
    endMinutes: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "If the type is WINDOWED, the end of the maintenance window, measured as the number of minutes after midnight in device's local time. This value must be between 0 and 1439, inclusive. If this value is less than start_minutes, then the maintenance window spans midnight. If the maintenance window specified is smaller than 30 minutes, the actual window is extended to 30 minutes beyond the start time.",
      }),
    ),
    freezePeriods: t.Optional(
      t.Array(FreezePeriodSchema, {
        description:
          'An annually repeating time period in which over-the-air (OTA) system updates are postponed to freeze the OS version running on a device. To prevent freezing the device indefinitely, each freeze period must be separated by at least 60 days.',
      }),
    ),
    startMinutes: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "If the type is WINDOWED, the start of the maintenance window, measured as the number of minutes after midnight in the device's local time. This value must be between 0 and 1439, inclusive.",
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['SYSTEM_UPDATE_TYPE_UNSPECIFIED', 'AUTOMATIC', 'WINDOWED', 'POSTPONE'], {
        description: 'The type of system update to configure.',
        default: undefined,
      }),
    ),
  },
  { description: 'Configuration for managing system updates' },
)

export const UsageLogSchema = t.Object(
  {
    enabledLogTypes: t.Optional(
      t.Array(
        t.UnionEnum(['LOG_TYPE_UNSPECIFIED', 'SECURITY_LOGS', 'NETWORK_ACTIVITY_LOGS'], {
          default: undefined,
        }),
        {
          description:
            'Specifies which log types are enabled. Note that users will receive on-device messaging when usage logging is enabled.',
        },
      ),
    ),
    uploadOnCellularAllowed: t.Optional(
      t.Array(
        t.UnionEnum(['LOG_TYPE_UNSPECIFIED', 'SECURITY_LOGS', 'NETWORK_ACTIVITY_LOGS'], {
          default: undefined,
        }),
        {
          description:
            'Specifies which of the enabled log types can be uploaded over mobile data. By default logs are queued for upload when the device connects to WiFi.',
        },
      ),
    ),
  },
  {
    description:
      'Controls types of device activity logs collected from the device and reported via Pub/Sub notification (https://developers.google.com/android/management/notifications).',
  },
)

export const PolicySchema = t.Object(
  {
    accountTypesWithManagementDisabled: t.Optional(
      t.Array(t.String(), { description: "Account types that can't be managed by the user." }),
    ),
    addUserDisabled: t.Optional(
      t.Boolean({ description: 'Whether adding new users and profiles is disabled.' }),
    ),
    adjustVolumeDisabled: t.Optional(
      t.Boolean({
        description: 'Whether adjusting the master volume is disabled. Also mutes the device.',
      }),
    ),
    advancedSecurityOverrides: t.Optional(AdvancedSecurityOverridesSchema),
    alwaysOnVpnPackage: t.Optional(AlwaysOnVpnPackageSchema),
    androidDevicePolicyTracks: t.Optional(
      t.Array(
        t.UnionEnum(['APP_TRACK_UNSPECIFIED', 'PRODUCTION', 'BETA'], { default: undefined }),
        {
          description:
            'The app tracks for Android Device Policy the device can access. The device receives the latest version among all accessible tracks. If no tracks are specified, then the device only uses the production track.',
        },
      ),
    ),
    appAutoUpdatePolicy: t.Optional(
      t.UnionEnum(
        [
          'APP_AUTO_UPDATE_POLICY_UNSPECIFIED',
          'CHOICE_TO_THE_USER',
          'NEVER',
          'WIFI_ONLY',
          'ALWAYS',
        ],
        {
          description:
            'Recommended alternative: autoUpdateMode which is set per app, provides greater flexibility around update frequency.When autoUpdateMode is set to AUTO_UPDATE_POSTPONED or AUTO_UPDATE_HIGH_PRIORITY, this field has no effect.The app auto update policy, which controls when automatic app updates can be applied.',
          default: undefined,
        },
      ),
    ),
    applications: t.Optional(
      t.Array(ApplicationPolicySchema, { description: 'Policy applied to apps.' }),
    ),
    autoDateAndTimeZone: t.Optional(
      t.UnionEnum(
        [
          'AUTO_DATE_AND_TIME_ZONE_UNSPECIFIED',
          'AUTO_DATE_AND_TIME_ZONE_USER_CHOICE',
          'AUTO_DATE_AND_TIME_ZONE_ENFORCED',
        ],
        {
          description:
            'Whether auto date, time, and time zone are enabled on a company-owned device. If this is set, then autoTimeRequired is ignored.',
          default: undefined,
        },
      ),
    ),
    autoTimeRequired: t.Optional(
      t.Boolean({
        description:
          'Whether auto time is required, which prevents the user from manually setting the date and time. If autoDateAndTimeZone is set, this field is ignored.',
      }),
    ),
    blockApplicationsEnabled: t.Optional(
      t.Boolean({
        description:
          'Whether applications other than the ones configured in applications are blocked from being installed. When set, applications that were installed under a previous policy but no longer appear in the policy are automatically uninstalled.',
      }),
    ),
    bluetoothConfigDisabled: t.Optional(
      t.Boolean({ description: 'Whether configuring bluetooth is disabled.' }),
    ),
    bluetoothContactSharingDisabled: t.Optional(
      t.Boolean({ description: 'Whether bluetooth contact sharing is disabled.' }),
    ),
    bluetoothDisabled: t.Optional(
      t.Boolean({
        description:
          'Whether bluetooth is disabled. Prefer this setting over bluetooth_config_disabled because bluetooth_config_disabled can be bypassed by the user.',
      }),
    ),
    cameraAccess: t.Optional(
      t.UnionEnum(
        [
          'CAMERA_ACCESS_UNSPECIFIED',
          'CAMERA_ACCESS_USER_CHOICE',
          'CAMERA_ACCESS_DISABLED',
          'CAMERA_ACCESS_ENFORCED',
        ],
        {
          description:
            'Controls the use of the camera and whether the user has access to the camera access toggle.',
          default: undefined,
        },
      ),
    ),
    cameraDisabled: t.Optional(
      t.Boolean({
        description:
          'If camera_access is set to any value other than CAMERA_ACCESS_UNSPECIFIED, this has no effect. Otherwise this field controls whether cameras are disabled: If true, all cameras are disabled, otherwise they are available. For fully managed devices this field applies for all apps on the device. For work profiles, this field applies only to apps in the work profile, and the camera access of apps outside the work profile is unaffected.',
      }),
    ),
    cellBroadcastsConfigDisabled: t.Optional(
      t.Boolean({ description: 'Whether configuring cell broadcast is disabled.' }),
    ),
    choosePrivateKeyRules: t.Optional(
      t.Array(ChoosePrivateKeyRuleSchema, {
        description:
          "Rules for determining apps' access to private keys. See ChoosePrivateKeyRule for details.",
      }),
    ),
    complianceRules: t.Optional(
      t.Array(ComplianceRuleSchema, {
        description:
          'Rules declaring which mitigating actions to take when a device is not compliant with its policy. When the conditions for multiple rules are satisfied, all of the mitigating actions for the rules are taken. There is a maximum limit of 100 rules. Use policy enforcement rules instead.',
      }),
    ),
    createWindowsDisabled: t.Optional(
      t.Boolean({ description: 'Whether creating windows besides app windows is disabled.' }),
    ),
    credentialsConfigDisabled: t.Optional(
      t.Boolean({ description: 'Whether configuring user credentials is disabled.' }),
    ),
    crossProfilePolicies: t.Optional(CrossProfilePoliciesSchema),
    dataRoamingDisabled: t.Optional(
      t.Boolean({ description: 'Whether roaming data services are disabled.' }),
    ),
    debuggingFeaturesAllowed: t.Optional(
      t.Boolean({ description: 'Whether the user is allowed to enable debugging features.' }),
    ),
    defaultPermissionPolicy: t.Optional(
      t.UnionEnum(['PERMISSION_POLICY_UNSPECIFIED', 'PROMPT', 'GRANT', 'DENY'], {
        description: 'The default permission policy for runtime permission requests.',
        default: undefined,
      }),
    ),
    deviceOwnerLockScreenInfo: t.Optional(UserFacingMessageSchema),
    encryptionPolicy: t.Optional(
      t.UnionEnum(
        ['ENCRYPTION_POLICY_UNSPECIFIED', 'ENABLED_WITHOUT_PASSWORD', 'ENABLED_WITH_PASSWORD'],
        { description: 'Whether encryption is enabled', default: undefined },
      ),
    ),
    ensureVerifyAppsEnabled: t.Optional(
      t.Boolean({ description: 'Whether app verification is force-enabled.' }),
    ),
    factoryResetDisabled: t.Optional(
      t.Boolean({ description: 'Whether factory resetting from settings is disabled.' }),
    ),
    frpAdminEmails: t.Optional(
      t.Array(t.String(), {
        description:
          "Email addresses of device administrators for factory reset protection. When the device is factory reset, it will require one of these admins to log in with the Google account email and password to unlock the device. If no admins are specified, the device won't provide factory reset protection.",
      }),
    ),
    funDisabled: t.Optional(
      t.Boolean({
        description:
          'Whether the user is allowed to have fun. Controls whether the Easter egg game in Settings is disabled.',
      }),
    ),
    installAppsDisabled: t.Optional(
      t.Boolean({ description: 'Whether user installation of apps is disabled.' }),
    ),
    installUnknownSourcesAllowed: t.Optional(
      t.Boolean({ description: 'This field has no effect.' }),
    ),
    keyguardDisabled: t.Optional(
      t.Boolean({
        description:
          'If true, this disables the Lock Screen (https://source.android.com/docs/core/display/multi_display/lock-screen) for primary and/or secondary displays.',
      }),
    ),
    keyguardDisabledFeatures: t.Optional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        { description: 'Disabled keyguard customizations, such as widgets.' },
      ),
    ),
    kioskCustomLauncherEnabled: t.Optional(
      t.Boolean({
        description:
          'Whether the kiosk custom launcher is enabled. This replaces the home screen with a launcher that locks down the device to the apps installed via the applications setting. Apps appear on a single page in alphabetical order. Use kioskCustomization to further configure the kiosk device behavior.',
      }),
    ),
    kioskCustomization: t.Optional(KioskCustomizationSchema),
    locationMode: t.Optional(
      t.UnionEnum(
        [
          'LOCATION_MODE_UNSPECIFIED',
          'HIGH_ACCURACY',
          'SENSORS_ONLY',
          'BATTERY_SAVING',
          'OFF',
          'LOCATION_USER_CHOICE',
          'LOCATION_ENFORCED',
          'LOCATION_DISABLED',
        ],
        { description: 'The degree of location detection enabled.', default: undefined },
      ),
    ),
    longSupportMessage: t.Optional(UserFacingMessageSchema),
    maximumTimeToLock: t.Optional(
      t.String({
        description:
          'Maximum time in milliseconds for user activity until the device locks. A value of 0 means there is no restriction.',
      }),
    ),
    microphoneAccess: t.Optional(
      t.UnionEnum(
        [
          'MICROPHONE_ACCESS_UNSPECIFIED',
          'MICROPHONE_ACCESS_USER_CHOICE',
          'MICROPHONE_ACCESS_DISABLED',
          'MICROPHONE_ACCESS_ENFORCED',
        ],
        {
          description:
            'Controls the use of the microphone and whether the user has access to the microphone access toggle. This applies only on fully managed devices.',
          default: undefined,
        },
      ),
    ),
    minimumApiLevel: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The minimum allowed Android API level.',
      }),
    ),
    mobileNetworksConfigDisabled: t.Optional(
      t.Boolean({ description: 'Whether configuring mobile networks is disabled.' }),
    ),
    modifyAccountsDisabled: t.Optional(
      t.Boolean({ description: 'Whether adding or removing accounts is disabled.' }),
    ),
    mountPhysicalMediaDisabled: t.Optional(
      t.Boolean({ description: 'Whether the user mounting physical external media is disabled.' }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name of the policy in the form enterprises/{enterpriseId}/policies/{policyId}.',
      }),
    ),
    networkEscapeHatchEnabled: t.Optional(
      t.Boolean({
        description:
          "Whether the network escape hatch is enabled. If a network connection can't be made at boot time, the escape hatch prompts the user to temporarily connect to a network in order to refresh the device policy. After applying policy, the temporary network will be forgotten and the device will continue booting. This prevents being unable to connect to a network if there is no suitable network in the last policy and the device boots into an app in lock task mode, or the user is otherwise unable to reach device settings.Note: Setting wifiConfigDisabled to true will override this setting under specific circumstances. Please see wifiConfigDisabled for further details.",
      }),
    ),
    networkResetDisabled: t.Optional(
      t.Boolean({ description: 'Whether resetting network settings is disabled.' }),
    ),
    oncCertificateProviders: t.Optional(
      t.Array(OncCertificateProviderSchema, {
        description: 'This feature is not generally available.',
      }),
    ),
    openNetworkConfiguration: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Network configuration for the device. See configure networks for more information.',
      }),
    ),
    outgoingBeamDisabled: t.Optional(
      t.Boolean({ description: 'Whether using NFC to beam data from apps is disabled.' }),
    ),
    outgoingCallsDisabled: t.Optional(
      t.Boolean({ description: 'Whether outgoing calls are disabled.' }),
    ),
    passwordPolicies: t.Optional(
      t.Array(PasswordRequirementsSchema, {
        description:
          'Password requirement policies. Different policies can be set for work profile or fully managed devices by setting the password_scope field in the policy.',
      }),
    ),
    passwordRequirements: t.Optional(PasswordRequirementsSchema),
    permissionGrants: t.Optional(
      t.Array(PermissionGrantSchema, {
        description:
          'Explicit permission or group grants or denials for all apps. These values override the default_permission_policy.',
      }),
    ),
    permittedAccessibilityServices: t.Optional(PackageNameListSchema),
    permittedInputMethods: t.Optional(PackageNameListSchema),
    persistentPreferredActivities: t.Optional(
      t.Array(PersistentPreferredActivitySchema, {
        description: 'Default intent handler activities.',
      }),
    ),
    personalUsagePolicies: t.Optional(PersonalUsagePoliciesSchema),
    playStoreMode: t.Optional(
      t.UnionEnum(['PLAY_STORE_MODE_UNSPECIFIED', 'WHITELIST', 'BLACKLIST'], {
        description:
          'This mode controls which apps are available to the user in the Play Store and the behavior on the device when apps are removed from the policy.',
        default: undefined,
      }),
    ),
    policyEnforcementRules: t.Optional(
      t.Array(PolicyEnforcementRuleSchema, {
        description:
          'Rules that define the behavior when a particular policy can not be applied on device',
      }),
    ),
    preferentialNetworkService: t.Optional(
      t.UnionEnum(
        [
          'PREFERENTIAL_NETWORK_SERVICE_UNSPECIFIED',
          'PREFERENTIAL_NETWORK_SERVICE_DISABLED',
          'PREFERENTIAL_NETWORK_SERVICE_ENABLED',
        ],
        {
          description:
            "Controls whether preferential network service is enabled on the work profile. For example, an organization may have an agreement with a carrier that all of the work data from its employees' devices will be sent via a network service dedicated for enterprise use. An example of a supported preferential network service is the enterprise slice on 5G networks. This has no effect on fully managed devices.",
          default: undefined,
        },
      ),
    ),
    privateKeySelectionEnabled: t.Optional(
      t.Boolean({
        description:
          'Allows showing UI on a device for a user to choose a private key alias if there are no matching rules in ChoosePrivateKeyRules. For devices below Android P, setting this may leave enterprise keys vulnerable.',
      }),
    ),
    recommendedGlobalProxy: t.Optional(ProxyInfoSchema),
    removeUserDisabled: t.Optional(
      t.Boolean({ description: 'Whether removing other users is disabled.' }),
    ),
    safeBootDisabled: t.Optional(
      t.Boolean({ description: 'Whether rebooting the device into safe boot is disabled.' }),
    ),
    screenCaptureDisabled: t.Optional(
      t.Boolean({ description: 'Whether screen capture is disabled.' }),
    ),
    setUserIconDisabled: t.Optional(
      t.Boolean({ description: 'Whether changing the user icon is disabled.' }),
    ),
    setWallpaperDisabled: t.Optional(
      t.Boolean({ description: 'Whether changing the wallpaper is disabled.' }),
    ),
    setupActions: t.Optional(
      t.Array(SetupActionSchema, {
        description:
          'Action to take during the setup process. At most one action may be specified.',
      }),
    ),
    shareLocationDisabled: t.Optional(
      t.Boolean({
        description:
          'Whether location sharing is disabled. share_location_disabled is supported for both fully managed devices and personally owned work profiles.',
      }),
    ),
    shortSupportMessage: t.Optional(UserFacingMessageSchema),
    skipFirstUseHintsEnabled: t.Optional(
      t.Boolean({
        description:
          'Flag to skip hints on the first use. Enterprise admin can enable the system recommendation for apps to skip their user tutorial and other introductory hints on first start-up.',
      }),
    ),
    smsDisabled: t.Optional(
      t.Boolean({ description: 'Whether sending and receiving SMS messages is disabled.' }),
    ),
    statusBarDisabled: t.Optional(
      t.Boolean({
        description:
          'Whether the status bar is disabled. This disables notifications, quick settings, and other screen overlays that allow escape from full-screen mode. DEPRECATED. To disable the status bar on a kiosk device, use InstallType KIOSK or kioskCustomLauncherEnabled.',
      }),
    ),
    statusReportingSettings: t.Optional(StatusReportingSettingsSchema),
    stayOnPluggedModes: t.Optional(
      t.Array(
        t.UnionEnum(['BATTERY_PLUGGED_MODE_UNSPECIFIED', 'AC', 'USB', 'WIRELESS'], {
          default: undefined,
        }),
        {
          description:
            "The battery plugged in modes for which the device stays on. When using this setting, it is recommended to clear maximum_time_to_lock so that the device doesn't lock itself while it stays on.",
        },
      ),
    ),
    systemUpdate: t.Optional(SystemUpdateSchema),
    tetheringConfigDisabled: t.Optional(
      t.Boolean({
        description: 'Whether configuring tethering and portable hotspots is disabled.',
      }),
    ),
    uninstallAppsDisabled: t.Optional(
      t.Boolean({
        description:
          'Whether user uninstallation of applications is disabled. This prevents apps from being uninstalled, even those removed using applications',
      }),
    ),
    unmuteMicrophoneDisabled: t.Optional(
      t.Boolean({
        description:
          'If microphone_access is set to any value other than MICROPHONE_ACCESS_UNSPECIFIED, this has no effect. Otherwise this field controls whether microphones are disabled: If true, all microphones are disabled, otherwise they are available. This is available only on fully managed devices.',
      }),
    ),
    usageLog: t.Optional(UsageLogSchema),
    usbFileTransferDisabled: t.Optional(
      t.Boolean({
        description:
          'Whether transferring files over USB is disabled. This is supported only on company-owned devices.',
      }),
    ),
    usbMassStorageEnabled: t.Optional(
      t.Boolean({ description: 'Whether USB storage is enabled. Deprecated.' }),
    ),
    version: t.Optional(
      t.String({
        description:
          'The version of the policy. This is a read-only field. The version is incremented each time the policy is updated.',
      }),
    ),
    vpnConfigDisabled: t.Optional(
      t.Boolean({ description: 'Whether configuring VPN is disabled.' }),
    ),
    wifiConfigDisabled: t.Optional(
      t.Boolean({
        description:
          "Whether configuring Wi-Fi access points is disabled. Note: If a network connection can't be made at boot time and configuring Wi-Fi is disabled then network escape hatch will be shown in order to refresh the device policy (see networkEscapeHatchEnabled).",
      }),
    ),
    wifiConfigsLockdownEnabled: t.Optional(
      t.Boolean({ description: 'DEPRECATED - Use wifi_config_disabled.' }),
    ),
  },
  {
    description:
      'A policy resource represents a group of settings that govern the behavior of a managed device and the apps installed on it.',
  },
)

export const ListPoliciesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description: 'If there are more results, a token to retrieve next page of results.',
      }),
    ),
    policies: t.Optional(t.Array(PolicySchema, { description: 'The list of policies.' })),
  },
  { description: 'Response to a request to list policies for a given enterprise.' },
)

export const WebAppIconSchema = t.Object(
  {
    imageData: t.Optional(
      t.String({
        description:
          'The actual bytes of the image in a base64url encoded string (c.f. RFC4648, section 5 "Base 64 Encoding with URL and Filename Safe Alphabet"). - The image type can be png or jpg. - The image should ideally be square. - The image should ideally have a size of 512x512. ',
      }),
    ),
  },
  { description: 'An icon for a web app. Supported formats are: png, jpg and webp.' },
)

export const WebAppSchema = t.Object(
  {
    displayMode: t.Optional(
      t.UnionEnum(['DISPLAY_MODE_UNSPECIFIED', 'MINIMAL_UI', 'STANDALONE', 'FULL_SCREEN'], {
        description: 'The display mode of the web app.',
        default: undefined,
      }),
    ),
    icons: t.Optional(
      t.Array(WebAppIconSchema, {
        description: 'A list of icons for the web app. Must have at least one element.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name of the web app, which is generated by the server during creation in the form enterprises/{enterpriseId}/webApps/{packageName}.',
      }),
    ),
    startUrl: t.Optional(
      t.String({
        description:
          'The start URL, i.e. the URL that should load when the user opens the application.',
      }),
    ),
    title: t.Optional(
      t.String({
        description:
          'The title of the web app as displayed to the user (e.g., amongst a list of other applications, or as a label for an icon).',
      }),
    ),
    versionCode: t.Optional(
      t.String({
        description:
          'The current version of the app.Note that the version can automatically increase during the lifetime of the web app, while Google does internal housekeeping to keep the web app up-to-date.',
      }),
    ),
  },
  { description: 'A web app.' },
)

export const ListWebAppsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description: 'If there are more results, a token to retrieve next page of results.',
      }),
    ),
    webApps: t.Optional(t.Array(WebAppSchema, { description: 'The list of web apps.' })),
  },
  { description: 'Response to a request to list web apps for a given enterprise.' },
)

export const SignupUrlSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'The name of the resource. Use this value in the signupUrl field when calling enterprises.create to complete the enterprise signup flow.',
      }),
    ),
    url: t.Optional(
      t.String({
        description:
          "A URL where an enterprise admin can register their enterprise. The page can't be rendered in an iframe.",
      }),
    ),
  },
  { description: 'An enterprise signup URL.' },
)

export const WebTokenSchema = t.Object(
  {
    enabledFeatures: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'FEATURE_UNSPECIFIED',
            'PLAY_SEARCH',
            'PRIVATE_APPS',
            'WEB_APPS',
            'STORE_BUILDER',
            'MANAGED_CONFIGURATIONS',
            'ZERO_TOUCH_CUSTOMER_MANAGEMENT',
          ],
          { default: undefined },
        ),
        {
          description:
            'The features to enable. Use this if you want to control exactly which feature(s) will be activated; leave empty to allow all features.Restrictions / things to note: - If no features are listed here, all features are enabled — this is the default behavior where you give access to all features to your admins. - This must not contain any FEATURE_UNSPECIFIED values. - Repeated values are ignored ',
        },
      ),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name of the web token, which is generated by the server during creation in the form enterprises/{enterpriseId}/webTokens/{webTokenId}.',
      }),
    ),
    parentFrameUrl: t.Optional(
      t.String({
        description:
          'The URL of the parent frame hosting the iframe with the embedded UI. To prevent XSS, the iframe may not be hosted at other URLs. The URL must use the https scheme.',
      }),
    ),
    permissions: t.Optional(
      t.Array(
        t.UnionEnum(['WEB_TOKEN_PERMISSION_UNSPECIFIED', 'APPROVE_APPS'], { default: undefined }),
        {
          description:
            'Permissions available to an admin in the embedded UI. An admin must have all of these permissions in order to view the UI. This field is deprecated.',
        },
      ),
    ),
    value: t.Optional(
      t.String({
        description:
          'The token value which is used in the hosting page to generate the iframe with the embedded UI. This is a read-only field generated by the server.',
      }),
    ),
  },
  { description: 'A web token used to access the managed Google Play iframe.' },
)

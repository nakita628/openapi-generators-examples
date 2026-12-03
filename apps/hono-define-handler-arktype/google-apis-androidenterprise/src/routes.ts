import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const AdministratorSchema = type({
  'email?': type('string').describe("The admin's email address."),
}).describe(
  'This represents an enterprise admin who can manage the enterprise in the managed Google Play store.',
)

export type Administrator = typeof AdministratorSchema.infer

export const AdministratorWebTokenSchema = type({
  'token?': type('string').describe(
    'An opaque token to be passed to the Play front-end to generate an iframe.',
  ),
}).describe('A token authorizing an admin to access an iframe.')

export type AdministratorWebToken = typeof AdministratorWebTokenSchema.infer

export const AdministratorWebTokenSpecManagedConfigurationsSchema = type({
  'enabled?': type('boolean').describe(
    'Whether the Managed Configuration page is displayed. Default is true.',
  ),
})

export type AdministratorWebTokenSpecManagedConfigurations =
  typeof AdministratorWebTokenSpecManagedConfigurationsSchema.infer

export const AdministratorWebTokenSpecPlaySearchSchema = type({
  'approveApps?': type('boolean').describe(
    'Allow access to the iframe in approve mode. Default is false.',
  ),
  'enabled?': type('boolean').describe(
    'Whether the managed Play Search apps page is displayed. Default is true.',
  ),
})

export type AdministratorWebTokenSpecPlaySearch =
  typeof AdministratorWebTokenSpecPlaySearchSchema.infer

export const AdministratorWebTokenSpecPrivateAppsSchema = type({
  'enabled?': type('boolean').describe(
    'Whether the Private Apps page is displayed. Default is true.',
  ),
})

export type AdministratorWebTokenSpecPrivateApps =
  typeof AdministratorWebTokenSpecPrivateAppsSchema.infer

export const AdministratorWebTokenSpecStoreBuilderSchema = type({
  'enabled?': type('boolean').describe(
    'Whether the Organize apps page is displayed. Default is true.',
  ),
})

export type AdministratorWebTokenSpecStoreBuilder =
  typeof AdministratorWebTokenSpecStoreBuilderSchema.infer

export const AdministratorWebTokenSpecWebAppsSchema = type({
  'enabled?': type('boolean').describe('Whether the Web Apps page is displayed. Default is true.'),
})

export type AdministratorWebTokenSpecWebApps = typeof AdministratorWebTokenSpecWebAppsSchema.infer

export const AdministratorWebTokenSpecZeroTouchSchema = type({
  'enabled?': type('boolean').describe(
    'Whether zero-touch embedded UI is usable with this token. If enabled, the admin can link zero-touch customers to this enterprise.',
  ),
})

export type AdministratorWebTokenSpecZeroTouch =
  typeof AdministratorWebTokenSpecZeroTouchSchema.infer

export const AdministratorWebTokenSpecSchema = type({
  'managedConfigurations?': AdministratorWebTokenSpecManagedConfigurationsSchema.describe(
    'Options for displaying the Managed Configuration page.',
  ),
  'parent?': type('string').describe(
    'The URI of the parent frame hosting the iframe. To prevent XSS, the iframe may not be hosted at other URIs. This URI must be https. Use whitespaces to separate multiple parent URIs.',
  ),
  'permission?': type("'unknown' | 'approveApps' | 'manageMcm'")
    .array()
    .describe('Deprecated. Use PlaySearch.approveApps.'),
  'playSearch?': AdministratorWebTokenSpecPlaySearchSchema.describe(
    'Options for displaying the managed Play Search apps page.',
  ),
  'privateApps?': AdministratorWebTokenSpecPrivateAppsSchema.describe(
    'Options for displaying the Private Apps page.',
  ),
  'storeBuilder?': AdministratorWebTokenSpecStoreBuilderSchema.describe(
    'Options for displaying the Organize apps page.',
  ),
  'webApps?': AdministratorWebTokenSpecWebAppsSchema.describe(
    'Options for displaying the Web Apps page.',
  ),
  'zeroTouch?': AdministratorWebTokenSpecZeroTouchSchema.describe(
    'Options for displaying the Zero Touch page.',
  ),
}).describe(
  'Specification for a token used to generate iframes. The token specifies what data the admin is allowed to modify and the URI the iframe is allowed to communiate with.',
)

export type AdministratorWebTokenSpec = typeof AdministratorWebTokenSpecSchema.infer

export const AppRestrictionsSchemaRestrictionRestrictionValueSchema = type({
  'type?': type(
    "'bool' | 'string' | 'integer' | 'choice' | 'multiselect' | 'hidden' | 'bundle' | 'bundleArray'",
  ).describe('The type of the value being provided.'),
  'valueBool?': type('boolean').describe(
    'The boolean value - this will only be present if type is bool.',
  ),
  'valueInteger?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The integer value - this will only be present if type is integer.',
  ),
  'valueMultiselect?': type('string[]').describe(
    'The list of string values - this will only be present if type is multiselect.',
  ),
  'valueString?': type('string').describe(
    'The string value - this will be present for types string, choice and hidden.',
  ),
}).describe('A typed value for the restriction.')

export type AppRestrictionsSchemaRestrictionRestrictionValue =
  typeof AppRestrictionsSchemaRestrictionRestrictionValueSchema.infer

export const AppRestrictionsSchemaRestrictionSchema = scope({
  AppRestrictionsSchemaRestrictionRestrictionValueSchema:
    AppRestrictionsSchemaRestrictionRestrictionValueSchema,
  AppRestrictionsSchemaRestrictionSchema: [
    {
      'defaultValue?': [
        'AppRestrictionsSchemaRestrictionRestrictionValueSchema',
        '@',
        'The default value of the restriction. bundle and bundleArray restrictions never have a default value.',
      ],
      'description?': [
        'string',
        '@',
        'A longer description of the restriction, giving more detail of what it affects.',
      ],
      'entry?': [
        'string[]',
        '@',
        "For choice or multiselect restrictions, the list of possible entries' human-readable names.",
      ],
      'entryValue?': [
        'string[]',
        '@',
        "For choice or multiselect restrictions, the list of possible entries' machine-readable values. These values should be used in the configuration, either as a single string value for a choice restriction or in a stringArray for a multiselect restriction.",
      ],
      'key?': [
        'string',
        '@',
        'The unique key that the product uses to identify the restriction, e.g. "com.google.android.gm.fieldname".',
      ],
      'nestedRestriction?': [
        'AppRestrictionsSchemaRestrictionSchema[]',
        '@',
        'For bundle or bundleArray restrictions, the list of nested restrictions. A bundle restriction is always nested within a bundleArray restriction, and a bundleArray restriction is at most two levels deep.',
      ],
      'restrictionType?': [
        "'bool' | 'string' | 'integer' | 'choice' | 'multiselect' | 'hidden' | 'bundle' | 'bundleArray'",
        '@',
        'The type of the restriction.',
      ],
      'title?': ['string', '@', 'The name of the restriction.'],
    },
    '@',
    'A restriction in the App Restriction Schema represents a piece of configuration that may be pre-applied.',
  ],
}).export().AppRestrictionsSchemaRestrictionSchema

export type AppRestrictionsSchemaRestriction = typeof AppRestrictionsSchemaRestrictionSchema.infer

export const AppRestrictionsSchemaSchema = type({
  'kind?': type('string').describe('Deprecated.'),
  'restrictions?': type(AppRestrictionsSchemaRestrictionSchema)
    .array()
    .describe('The set of restrictions that make up this schema.'),
}).describe(
  'Represents the list of app restrictions available to be pre-configured for the product.',
)

export type AppRestrictionsSchema = typeof AppRestrictionsSchemaSchema.infer

export const AppRestrictionsSchemaChangeEventSchema = type({
  'productId?': type('string').describe(
    'The id of the product (e.g. "app:com.google.android.gm") for which the app restriction schema changed. This field will always be present.',
  ),
}).describe(
  'An event generated when a new app version is uploaded to Google Play and its app restrictions schema changed. To fetch the app restrictions schema for an app, use Products.getAppRestrictionsSchema on the EMM API.',
)

export type AppRestrictionsSchemaChangeEvent = typeof AppRestrictionsSchemaChangeEventSchema.infer

export const KeyedAppStateSchema = type({
  'data?': type('string').describe(
    'Additional field intended for machine-readable data. For example, a number or JSON object. To prevent XSS, we recommend removing any HTML from the data before displaying it.',
  ),
  'key?': type('string').describe(
    "Key indicating what the app is providing a state for. The content of the key is set by the app's developer. To prevent XSS, we recommend removing any HTML from the key before displaying it. This field will always be present.",
  ),
  'message?': type('string').describe(
    'Free-form, human-readable message describing the app state. For example, an error message. To prevent XSS, we recommend removing any HTML from the message before displaying it.',
  ),
  'severity?': type("'severityUnknown' | 'severityInfo' | 'severityError'").describe(
    'Severity of the app state. This field will always be present.',
  ),
  'stateTimestampMillis?': type('string').describe(
    'Timestamp of when the app set the state in milliseconds since epoch. This field will always be present.',
  ),
}).describe(
  'Represents a keyed app state containing a key, timestamp, severity level, optional description, and optional data.',
)

export type KeyedAppState = typeof KeyedAppStateSchema.infer

export const AppStateSchema = type({
  'keyedAppState?': type(KeyedAppStateSchema)
    .array()
    .describe('List of keyed app states. This field will always be present.'),
  'packageName?': type('string').describe(
    'The package name of the app. This field will always be present.',
  ),
}).describe('List of states set by the app.')

export type AppState = typeof AppStateSchema.infer

export const AppUpdateEventSchema = type({
  'productId?': type('string').describe(
    'The id of the product (e.g. "app:com.google.android.gm") that was updated. This field will always be present.',
  ),
}).describe(
  'An event generated when a new version of an app is uploaded to Google Play. Notifications are sent for new public versions only: alpha, beta, or canary versions do not generate this event. To fetch up-to-date version history for an app, use Products.Get on the EMM API.',
)

export type AppUpdateEvent = typeof AppUpdateEventSchema.infer

export const AppVersionSchema = type({
  'isProduction?': type('boolean').describe('True if this version is a production APK.'),
  'track?': type("'appTrackUnspecified' | 'production' | 'beta' | 'alpha'").describe(
    'Deprecated, use trackId instead.',
  ),
  'trackId?': type('string[]').describe(
    "Track ids that the app version is published in. Replaces the track field (deprecated), but doesn't include the production track (see isProduction instead).",
  ),
  'versionCode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Unique increasing identifier for the app version.',
  ),
  'versionString?': type('string').describe(
    'The string used in the Play store by the app developer to identify the version. The string is not necessarily unique or localized (for example, the string could be "1.4").',
  ),
}).describe('This represents a single version of the app.')

export type AppVersion = typeof AppVersionSchema.infer

export const ApprovalUrlInfoSchema = type({
  'approvalUrl?': type('string').describe(
    "A URL that displays a product's permissions and that can also be used to approve the product with the Products.approve call.",
  ),
}).describe('Information on an approval URL.')

export type ApprovalUrlInfo = typeof ApprovalUrlInfoSchema.infer

export const AuthenticationTokenSchema = type({
  'token?': type('string').describe(
    'The authentication token to be passed to the device policy client on the device where it can be used to provision the account for which this token was generated.',
  ),
}).describe(
  "An AuthenticationToken is used by the EMM's device policy client on a device to provision the given EMM-managed user on that device.",
)

export type AuthenticationToken = typeof AuthenticationTokenSchema.infer

export const AutoInstallConstraintSchema = type({
  'chargingStateConstraint?': type(
    "'chargingStateConstraintUnspecified' | 'chargingNotRequired' | 'chargingRequired'",
  ).describe('Charging state constraint.'),
  'deviceIdleStateConstraint?': type(
    "'deviceIdleStateConstraintUnspecified' | 'deviceIdleNotRequired' | 'deviceIdleRequired'",
  ).describe('Device idle state constraint.'),
  'networkTypeConstraint?': type(
    "'networkTypeConstraintUnspecified' | 'anyNetwork' | 'unmeteredNetwork'",
  ).describe('Network type constraint.'),
}).describe(
  'The auto-install constraint. Defines a set of restrictions for installation. At least one of the fields must be set.',
)

export type AutoInstallConstraint = typeof AutoInstallConstraintSchema.infer

export const AutoInstallPolicySchema = type({
  'autoInstallConstraint?': type(AutoInstallConstraintSchema)
    .array()
    .describe(
      'The constraints for auto-installing the app. You can specify a maximum of one constraint.',
    ),
  'autoInstallMode?': type(
    "'autoInstallModeUnspecified' | 'doNotAutoInstall' | 'autoInstallOnce' | 'forceAutoInstall'",
  ).describe('The auto-install mode. If unset defaults to "doNotAutoInstall".'),
  'autoInstallPriority?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The priority of the install, as an unsigned integer. A lower number means higher priority.',
  ),
  'minimumVersionCode?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The minimum version of the app. If a lower version of the app is installed, then the app will be auto-updated according to the auto-install constraints, instead of waiting for the regular auto-update. You can set a minimum version code for at most 20 apps per device.',
  ),
})

export type AutoInstallPolicy = typeof AutoInstallPolicySchema.infer

export const VariableSetSchema = type({
  'placeholder?': type('string').describe('The placeholder string; defined by EMM.'),
  'userValue?': type('string').describe('The value of the placeholder, specific to the user.'),
}).describe(
  "A variable set is a key-value pair of EMM-provided placeholders and its corresponding value, which is attributed to a user. For example, $FIRSTNAME could be a placeholder, and its value could be Alice. Placeholders should start with a '$' sign and should be alphanumeric only.",
)

export type VariableSet = typeof VariableSetSchema.infer

export const ConfigurationVariablesSchema = type({
  'mcmId?': type('string').describe('The ID of the managed configurations settings.'),
  'variableSet?': type(VariableSetSchema)
    .array()
    .describe('The variable set that is attributed to the user.'),
}).describe(
  'A configuration variables resource contains the managed configuration settings ID to be applied to a single user, as well as the variable set that is attributed to the user. The variable set will be used to replace placeholders in the managed configuration settings.',
)

export type ConfigurationVariables = typeof ConfigurationVariablesSchema.infer

export const CreateEnrollmentTokenResponseSchema = type({
  'enrollmentToken?': type('string').describe('Enrollment token.'),
}).describe('Response message for create enrollment token.')

export type CreateEnrollmentTokenResponse = typeof CreateEnrollmentTokenResponseSchema.infer

export const MaintenanceWindowSchema = type({
  'durationMs?': type('string').describe(
    'Duration of the maintenance window, in milliseconds. The duration must be between 30 minutes and 24 hours (inclusive).',
  ),
  'startTimeAfterMidnightMs?': type('string').describe(
    'Start time of the maintenance window, in milliseconds after midnight on the device. Windows can span midnight.',
  ),
}).describe(
  'Maintenance window for managed Google Play Accounts. This allows Play store to update the apps on the foreground in the designated window.',
)

export type MaintenanceWindow = typeof MaintenanceWindowSchema.infer

export const EnterpriseAuthenticationAppLinkConfigSchema = type({
  'uri?': type('string').describe('An authentication url.'),
}).describe(
  'An authentication URL configuration for the authenticator app of an identity provider.',
)

export type EnterpriseAuthenticationAppLinkConfig =
  typeof EnterpriseAuthenticationAppLinkConfigSchema.infer

export const ManagedPropertySchema = scope({
  ManagedPropertySchema: [
    {
      'key?': ['string', '@', 'The unique key that identifies the property.'],
      'valueBool?': [
        'boolean',
        '@',
        'The boolean value - this will only be present if type of the property is bool.',
      ],
      'valueBundle?': [
        'ManagedPropertyBundleSchema',
        '@',
        'The bundle of managed properties - this will only be present if type of the property is bundle.',
      ],
      'valueBundleArray?': [
        'ManagedPropertyBundleSchema[]',
        '@',
        'The list of bundles of properties - this will only be present if type of the property is bundle_array.',
      ],
      'valueInteger?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'The integer value - this will only be present if type of the property is integer.',
      ],
      'valueString?': [
        'string',
        '@',
        'The string value - this will only be present if type of the property is string, choice or hidden.',
      ],
      'valueStringArray?': [
        'string[]',
        '@',
        'The list of string values - this will only be present if type of the property is multiselect.',
      ],
    },
    '@',
    "A managed property of a managed configuration. The property must match one of the properties in the app restrictions schema of the product. Exactly one of the value fields must be populated, and it must match the property's type in the app restrictions schema.",
  ],
  ManagedPropertyBundleSchema: [
    { 'managedProperty?': ['ManagedPropertySchema[]', '@', 'The list of managed properties.'] },
    '@',
    'A bundle of managed properties.',
  ],
}).export().ManagedPropertySchema

export type ManagedProperty = typeof ManagedPropertySchema.infer

export const ManagedPropertyBundleSchema = scope({
  ManagedPropertySchema: [
    {
      'key?': ['string', '@', 'The unique key that identifies the property.'],
      'valueBool?': [
        'boolean',
        '@',
        'The boolean value - this will only be present if type of the property is bool.',
      ],
      'valueBundle?': [
        'ManagedPropertyBundleSchema',
        '@',
        'The bundle of managed properties - this will only be present if type of the property is bundle.',
      ],
      'valueBundleArray?': [
        'ManagedPropertyBundleSchema[]',
        '@',
        'The list of bundles of properties - this will only be present if type of the property is bundle_array.',
      ],
      'valueInteger?': [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'The integer value - this will only be present if type of the property is integer.',
      ],
      'valueString?': [
        'string',
        '@',
        'The string value - this will only be present if type of the property is string, choice or hidden.',
      ],
      'valueStringArray?': [
        'string[]',
        '@',
        'The list of string values - this will only be present if type of the property is multiselect.',
      ],
    },
    '@',
    "A managed property of a managed configuration. The property must match one of the properties in the app restrictions schema of the product. Exactly one of the value fields must be populated, and it must match the property's type in the app restrictions schema.",
  ],
  ManagedPropertyBundleSchema: [
    { 'managedProperty?': ['ManagedPropertySchema[]', '@', 'The list of managed properties.'] },
    '@',
    'A bundle of managed properties.',
  ],
}).export().ManagedPropertyBundleSchema

export type ManagedPropertyBundle = typeof ManagedPropertyBundleSchema.infer

export const ManagedConfigurationSchema = type({
  'configurationVariables?': ConfigurationVariablesSchema.describe(
    'Contains the ID of the managed configuration profile and the set of configuration variables (if any) defined for the user.',
  ),
  'kind?': type('string').describe('Deprecated.'),
  'managedProperty?': type(ManagedPropertySchema)
    .array()
    .describe('The set of managed properties for this configuration.'),
  'productId?': type('string').describe(
    'The ID of the product that the managed configuration is for, e.g. "app:com.google.android.gm".',
  ),
}).describe(
  "A managed configuration resource contains the set of managed properties defined by the app developer in the app's managed configurations schema, as well as any configuration variables defined for the user.",
)

export type ManagedConfiguration = typeof ManagedConfigurationSchema.infer

export const ProductPolicySchema = type({
  'autoInstallPolicy?': AutoInstallPolicySchema.describe(
    'The auto-install policy for the product.',
  ),
  'autoUpdateMode?': type(
    "'autoUpdateModeUnspecified' | 'autoUpdateDefault' | 'autoUpdatePostponed' | 'autoUpdateHighPriority'",
  ).describe('The auto-update mode for the product.'),
  'enterpriseAuthenticationAppLinkConfigs?': type(EnterpriseAuthenticationAppLinkConfigSchema)
    .array()
    .describe(
      "An authentication URL configuration for the authenticator app of an identity provider. This helps to launch the identity provider's authenticator app during the authentication happening in a private app using Android WebView. Authenticator app should already be the [default handler](https://developer.android.com/training/app-links/verify-site-associations) for the authentication url on the device.",
    ),
  'managedConfiguration?': ManagedConfigurationSchema.describe(
    'The managed configuration for the product.',
  ),
  'productId?': type('string').describe(
    'The ID of the product. For example, "app:com.google.android.gm".',
  ),
  'trackIds?': type('string[]').describe(
    'Grants the device visibility to the specified product release track(s), identified by trackIds. The list of release tracks of a product can be obtained by calling Products.Get.',
  ),
  'tracks?': type("'appTrackUnspecified' | 'production' | 'beta' | 'alpha'")
    .array()
    .describe('Deprecated. Use trackIds instead.'),
}).describe('The policy for a product.')

export type ProductPolicy = typeof ProductPolicySchema.infer

export const PolicySchema = type({
  'autoUpdatePolicy?': type(
    "'autoUpdatePolicyUnspecified' | 'choiceToTheUser' | 'never' | 'wifiOnly' | 'always'",
  ).describe(
    'Recommended alternative: autoUpdateMode which is set per app, provides greater flexibility around update frequency. When autoUpdateMode is set to AUTO_UPDATE_POSTPONED or AUTO_UPDATE_HIGH_PRIORITY, this field has no effect. "choiceToTheUser" allows the device\'s user to configure the app update policy. "always" enables auto updates. "never" disables auto updates. "wifiOnly" enables auto updates only when the device is connected to wifi.',
  ),
  'deviceReportPolicy?': type(
    "'deviceReportPolicyUnspecified' | 'deviceReportDisabled' | 'deviceReportEnabled'",
  ).describe(
    'Whether the device reports app states to the EMM. The default value is "deviceReportDisabled".',
  ),
  'maintenanceWindow?': MaintenanceWindowSchema.describe(
    'The maintenance window defining when apps running in the foreground should be updated.',
  ),
  'productAvailabilityPolicy?': type(
    "'productAvailabilityPolicyUnspecified' | 'whitelist' | 'all'",
  ).describe(
    'The availability granted to the device for the specified products. "all" gives the device access to all products, regardless of approval status. "all" does not enable automatic visibility of "alpha" or "beta" tracks. "whitelist" grants the device access the products specified in productPolicy[]. Only products that are approved or products that were previously approved (products with revoked approval) by the enterprise can be whitelisted. If no value is provided, the availability set at the user level is applied by default.',
  ),
  'productPolicy?': type(ProductPolicySchema)
    .array()
    .describe(
      'The list of product policies. The productAvailabilityPolicy needs to be set to WHITELIST or ALL for the product policies to be applied.',
    ),
}).describe('The device policy for a given managed device.')

export type Policy = typeof PolicySchema.infer

export const DeviceReportSchema = type({
  'appState?': type(AppStateSchema)
    .array()
    .describe(
      "List of app states set by managed apps on the device. App states are defined by the app's developers. This field will always be present.",
    ),
  'lastUpdatedTimestampMillis?': type('string').describe(
    'The timestamp of the last report update in milliseconds since epoch. This field will always be present.',
  ),
}).describe('Device report updated with the latest app states for managed apps on the device.')

export type DeviceReport = typeof DeviceReportSchema.infer

export const DeviceSchema = type({
  'androidId?': type('string').describe(
    'The Google Play Services Android ID for the device encoded as a lowercase hex string. For example, "123456789abcdef0".',
  ),
  'device?': type('string').describe(
    'The internal hardware codename of the device. This comes from android.os.Build.DEVICE. (field named "device" per logs/wireless/android/android_checkin.proto)',
  ),
  'latestBuildFingerprint?': type('string').describe(
    'The build fingerprint of the device if known.',
  ),
  'maker?': type('string').describe(
    'The manufacturer of the device. This comes from android.os.Build.MANUFACTURER.',
  ),
  'managementType?': type(
    "'managedDevice' | 'managedProfile' | 'containerApp' | 'unmanagedProfile'",
  ).describe(
    'Identifies the extent to which the device is controlled by a managed Google Play EMM in various deployment configurations. Possible values include: - "managedDevice", a device that has the EMM\'s device policy controller (DPC) as the device owner. - "managedProfile", a device that has a profile managed by the DPC (DPC is profile owner) in addition to a separate, personal profile that is unavailable to the DPC. - "containerApp", no longer used (deprecated). - "unmanagedProfile", a device that has been allowed (by the domain\'s admin, using the Admin Console to enable the privilege) to use managed Google Play, but the profile is itself not owned by a DPC. ',
  ),
  'model?': type('string').describe(
    'The model name of the device. This comes from android.os.Build.MODEL.',
  ),
  'policy?': PolicySchema.describe('The policy enforced on the device.'),
  'product?': type('string').describe(
    'The product name of the device. This comes from android.os.Build.PRODUCT.',
  ),
  'report?': DeviceReportSchema.describe('The device report updated with the latest app states.'),
  'retailBrand?': type('string').describe(
    'Retail brand for the device, if set. See https://developer.android.com/reference/android/os/Build.html#BRAND',
  ),
  'sdkVersion?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'API compatibility version.',
  ),
}).describe(
  'A Devices resource represents a mobile device managed by the EMM and belonging to a specific enterprise user.',
)

export type Device = typeof DeviceSchema.infer

export const DeviceReportUpdateEventSchema = type({
  'deviceId?': type('string').describe(
    'The Android ID of the device. This field will always be present.',
  ),
  'report?': DeviceReportSchema.describe(
    'The device report updated with the latest app states. This field will always be present.',
  ),
  'userId?': type('string').describe('The ID of the user. This field will always be present.'),
}).describe('An event generated when an updated device report is available.')

export type DeviceReportUpdateEvent = typeof DeviceReportUpdateEventSchema.infer

export const DeviceStateSchema = type({
  'accountState?': type("'enabled' | 'disabled'").describe(
    'The state of the Google account on the device. "enabled" indicates that the Google account on the device can be used to access Google services (including Google Play), while "disabled" means that it cannot. A new device is initially in the "disabled" state.',
  ),
}).describe(
  "The state of a user's device, as accessed by the getState and setState methods on device resources.",
)

export type DeviceState = typeof DeviceStateSchema.infer

export const DevicesListResponseSchema = type({
  'device?': type(DeviceSchema).array().describe('A managed device.'),
})

export type DevicesListResponse = typeof DevicesListResponseSchema.infer

export const GoogleAuthenticationSettingsSchema = type({
  'dedicatedDevicesAllowed?': type(
    "'dedicatedDevicesAllowedUnspecified' | 'disallowed' | 'allowed'",
  ).describe('Whether dedicated devices are allowed.'),
  'googleAuthenticationRequired?': type(
    "'googleAuthenticationRequiredUnspecified' | 'notRequired' | 'required'",
  ).describe('Whether Google authentication is required.'),
}).describe('Contains settings for Google-provided user authentication.')

export type GoogleAuthenticationSettings = typeof GoogleAuthenticationSettingsSchema.infer

export const EnterpriseSchema = type({
  'administrator?': type(AdministratorSchema)
    .array()
    .describe(
      'Admins of the enterprise. This is only supported for enterprises created via the EMM-initiated flow.',
    ),
  'googleAuthenticationSettings?': GoogleAuthenticationSettingsSchema.describe(
    'Output only. Settings for Google-provided user authentication.',
  ),
  'id?': type('string').describe('The unique ID for the enterprise.'),
  'name?': type('string').describe('The name of the enterprise, for example, "Example, Inc".'),
  'primaryDomain?': type('string').describe(
    'The enterprise\'s primary domain, such as "example.com".',
  ),
}).describe(
  'An Enterprises resource represents the binding between an EMM and a specific organization. That binding can be instantiated in one of two different ways using this API as follows: - For Google managed domain customers, the process involves using Enterprises.enroll and Enterprises.setAccount (in conjunction with artifacts obtained from the Admin console and the Google API Console) and submitted to the EMM through a more-or-less manual process. - For managed Google Play Accounts customers, the process involves using Enterprises.generateSignupUrl and Enterprises.completeSignup in conjunction with the managed Google Play sign-up UI (Google-provided mechanism) to create the binding without manual steps. As an EMM, you can support either or both approaches in your EMM console. See Create an Enterprise for details.',
)

export type Enterprise = typeof EnterpriseSchema.infer

export const EnterpriseAccountSchema = type({
  'accountEmail?': type('string').describe('The email address of the service account.'),
}).describe(
  'A service account that can be used to authenticate as the enterprise to API calls that require such authentication.',
)

export type EnterpriseAccount = typeof EnterpriseAccountSchema.infer

export const EnterprisesListResponseSchema = type({
  'enterprise?': type(EnterpriseSchema).array().describe('An enterprise.'),
})

export type EnterprisesListResponse = typeof EnterprisesListResponseSchema.infer

export const EnterprisesSendTestPushNotificationResponseSchema = type({
  'messageId?': type('string').describe(
    'The message ID of the test push notification that was sent.',
  ),
  'topicName?': type('string').describe(
    "The name of the Cloud Pub/Sub topic to which notifications for this enterprise's enrolled account will be sent.",
  ),
})

export type EnterprisesSendTestPushNotificationResponse =
  typeof EnterprisesSendTestPushNotificationResponseSchema.infer

export const EntitlementSchema = type({
  'productId?': type('string').describe(
    'The ID of the product that the entitlement is for. For example, "app:com.google.android.gm".',
  ),
  'reason?': type("'free' | 'groupLicense' | 'userPurchase'").describe(
    'The reason for the entitlement. For example, "free" for free apps. This property is temporary: it will be replaced by the acquisition kind field of group licenses.',
  ),
}).describe(
  "The presence of an Entitlements resource indicates that a user has the right to use a particular app. Entitlements are user specific, not device specific. This allows a user with an entitlement to an app to install the app on all their devices. It's also possible for a user to hold an entitlement to an app without installing the app on any device. The API can be used to create an entitlement. As an option, you can also use the API to trigger the installation of an app on all a user's managed devices at the same time the entitlement is created. If the app is free, creating the entitlement also creates a group license for that app. For paid apps, creating the entitlement consumes one license, and that license remains consumed until the entitlement is removed. If the enterprise hasn't purchased enough licenses, then no entitlement is created and the installation fails. An entitlement is also not created for an app if the app requires permissions that the enterprise hasn't accepted. If an entitlement is deleted, the app may be uninstalled from a user's device. As a best practice, uninstall the app by calling Installs.delete() before deleting the entitlement. Entitlements for apps that a user pays for on an unmanaged profile have \"userPurchase\" as the entitlement reason. These entitlements cannot be removed via the API.",
)

export type Entitlement = typeof EntitlementSchema.infer

export const EntitlementsListResponseSchema = type({
  'entitlement?': type(EntitlementSchema)
    .array()
    .describe(
      'An entitlement of a user to a product (e.g. an app). For example, a free app that they have installed, or a paid app that they have been allocated a license to.',
    ),
})

export type EntitlementsListResponse = typeof EntitlementsListResponseSchema.infer

export const GroupLicenseSchema = type({
  'acquisitionKind?': type("'free' | 'bulkPurchase'").describe(
    'How this group license was acquired. "bulkPurchase" means that this Grouplicenses resource was created because the enterprise purchased licenses for this product; otherwise, the value is "free" (for free products).',
  ),
  'approval?': type("'approved' | 'unapproved'").describe(
    'Whether the product to which this group license relates is currently approved by the enterprise. Products are approved when a group license is first created, but this approval may be revoked by an enterprise admin via Google Play. Unapproved products will not be visible to end users in collections, and new entitlements to them should not normally be created.',
  ),
  'numProvisioned?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of provisioned licenses for this product. Returned by read operations, but ignored in write operations.',
  ),
  'numPurchased?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of purchased licenses (possibly in multiple purchases). If this field is omitted, then there is no limit on the number of licenses that can be provisioned (for example, if the acquisition kind is "free").',
  ),
  'permissions?': type(
    "'currentApproved' | 'needsReapproval' | 'allCurrentAndFutureApproved'",
  ).describe(
    'The permission approval status of the product. This field is only set if the product is approved. Possible states are: - "currentApproved", the current set of permissions is approved, but additional permissions will require the administrator to reapprove the product (If the product was approved without specifying the approved permissions setting, then this is the default behavior.), - "needsReapproval", the product has unapproved permissions. No additional product licenses can be assigned until the product is reapproved, - "allCurrentAndFutureApproved", the current permissions are approved and any future permission updates will be automatically approved without administrator review. ',
  ),
  'productId?': type('string').describe(
    'The ID of the product that the license is for. For example, "app:com.google.android.gm".',
  ),
}).describe(
  'Group license objects allow you to keep track of licenses (called entitlements) for both free and paid apps. For a free app, a group license is created when an enterprise admin first approves the product in Google Play or when the first entitlement for the product is created for a user via the API. For a paid app, a group license object is only created when an enterprise admin purchases the product in Google Play for the first time. Use the API to query group licenses. A Grouplicenses resource includes the total number of licenses purchased (paid apps only) and the total number of licenses currently in use. In other words, the total number of Entitlements that exist for the product. Only one group license object is created per product and group license objects are never deleted. If a product is unapproved, its group license remains. This allows enterprise admins to keep track of any remaining entitlements for the product.',
)

export type GroupLicense = typeof GroupLicenseSchema.infer

export const UserSchema = type({
  'accountIdentifier?': type('string').describe(
    'A unique identifier you create for this user, such as "user342" or "asset#44418". Do not use personally identifiable information (PII) for this property. Must always be set for EMM-managed users. Not set for Google-managed users.',
  ),
  'accountType?': type("'deviceAccount' | 'userAccount'").describe(
    'The type of account that this user represents. A userAccount can be installed on multiple devices, but a deviceAccount is specific to a single device. An EMM-managed user (emmManaged) can be either type (userAccount, deviceAccount), but a Google-managed user (googleManaged) is always a userAccount.',
  ),
  'displayName?': type('string').describe(
    'The name that will appear in user interfaces. Setting this property is optional when creating EMM-managed users. If you do set this property, use something generic about the organization (such as "Example, Inc.") or your name (as EMM). Not used for Google-managed user accounts. @mutable androidenterprise.users.update',
  ),
  'id?': type('string').describe('The unique ID for the user.'),
  'managementType?': type("'googleManaged' | 'emmManaged'").describe(
    'The entity that manages the user. With googleManaged users, the source of truth is Google so EMMs have to make sure a Google Account exists for the user. With emmManaged users, the EMM is in charge.',
  ),
  'primaryEmail?': type('string').describe(
    'The user\'s primary email address, for example, "jsmith@example.com". Will always be set for Google managed users and not set for EMM managed users.',
  ),
}).describe(
  'A Users resource represents an account associated with an enterprise. The account may be specific to a device or to an individual user (who can then use the account across multiple devices). The account may provide access to managed Google Play only, or to other Google services, depending on the identity model: - The Google managed domain identity model requires synchronization to Google account sources (via primaryEmail). - The managed Google Play Accounts identity model provides a dynamic means for enterprises to create user or device accounts as needed. These accounts provide access to managed Google Play. ',
)

export type User = typeof UserSchema.infer

export const GroupLicenseUsersListResponseSchema = type({
  'user?': type(UserSchema).array().describe('A user of an enterprise.'),
})

export type GroupLicenseUsersListResponse = typeof GroupLicenseUsersListResponseSchema.infer

export const GroupLicensesListResponseSchema = type({
  'groupLicense?': type(GroupLicenseSchema)
    .array()
    .describe('A group license for a product approved for use in the enterprise.'),
})

export type GroupLicensesListResponse = typeof GroupLicensesListResponseSchema.infer

export const InstallSchema = type({
  'installState?': type("'installed' | 'installPending'").describe(
    'Install state. The state "installPending" means that an install request has recently been made and download to the device is in progress. The state "installed" means that the app has been installed. This field is read-only.',
  ),
  'productId?': type('string').describe(
    'The ID of the product that the install is for. For example, "app:com.google.android.gm".',
  ),
  'versionCode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The version of the installed product. Guaranteed to be set only if the install state is "installed".',
  ),
}).describe(
  'The existence of an Installs resource indicates that an app is installed on a particular device (or that an install is pending). The API can be used to create an install resource using the update method. This triggers the actual install of the app on the device. If the user does not already have an entitlement for the app, then an attempt is made to create one. If this fails (for example, because the app is not free and there is no available license), then the creation of the install fails. The API can also be used to update an installed app. If the update method is used on an existing install, then the app will be updated to the latest available version. Note that it is not possible to force the installation of a specific version of an app: the version code is read-only. If a user installs an app themselves (as permitted by the enterprise), then again an install resource and possibly an entitlement resource are automatically created. The API can also be used to delete an install resource, which triggers the removal of the app from the device. Note that deleting an install does not automatically remove the corresponding entitlement, even if there are no remaining installs. The install resource will also be deleted if the user uninstalls the app themselves.',
)

export type Install = typeof InstallSchema.infer

export const InstallFailureEventSchema = type({
  'deviceId?': type('string').describe(
    'The Android ID of the device. This field will always be present.',
  ),
  'failureDetails?': type('string').describe('Additional details on the failure if applicable.'),
  'failureReason?': type("'unknown' | 'timeout'").describe(
    'The reason for the installation failure. This field will always be present.',
  ),
  'productId?': type('string').describe(
    'The id of the product (e.g. "app:com.google.android.gm") for which the install failure event occured. This field will always be present.',
  ),
  'userId?': type('string').describe('The ID of the user. This field will always be present.'),
}).describe('An event generated when an app installation failed on a device')

export type InstallFailureEvent = typeof InstallFailureEventSchema.infer

export const InstallsListResponseSchema = type({
  'install?': type(InstallSchema)
    .array()
    .describe(
      'An installation of an app for a user on a specific device. The existence of an install implies that the user must have an entitlement to the app.',
    ),
})

export type InstallsListResponse = typeof InstallsListResponseSchema.infer

export const LocalizedTextSchema = type({
  'locale?': type('string').describe('The BCP47 tag for a locale. (e.g. "en-US", "de").'),
  'text?': type('string').describe('The text localized in the associated locale.'),
}).describe('A localized string with its locale.')

export type LocalizedText = typeof LocalizedTextSchema.infer

export const ManagedConfigurationsForDeviceListResponseSchema = type({
  'managedConfigurationForDevice?': type(ManagedConfigurationSchema)
    .array()
    .describe('A managed configuration for an app on a specific device.'),
})

export type ManagedConfigurationsForDeviceListResponse =
  typeof ManagedConfigurationsForDeviceListResponseSchema.infer

export const ManagedConfigurationsForUserListResponseSchema = type({
  'managedConfigurationForUser?': type(ManagedConfigurationSchema)
    .array()
    .describe('A managed configuration for an app for a specific user.'),
})

export type ManagedConfigurationsForUserListResponse =
  typeof ManagedConfigurationsForUserListResponseSchema.infer

export const ManagedConfigurationsSettingsSchema = type({
  'lastUpdatedTimestampMillis?': type('string').describe(
    'The last updated time of the managed configuration settings in milliseconds since 1970-01-01T00:00:00Z.',
  ),
  'mcmId?': type('string').describe('The ID of the managed configurations settings.'),
  'name?': type('string').describe('The name of the managed configurations settings.'),
}).describe(
  "A managed configurations settings resource contains the set of managed properties that have been configured for an Android app to be applied to a set of users. The app's developer would have defined configurable properties in the managed configurations schema.",
)

export type ManagedConfigurationsSettings = typeof ManagedConfigurationsSettingsSchema.infer

export const ManagedConfigurationsSettingsListResponseSchema = type({
  'managedConfigurationsSettings?': type(ManagedConfigurationsSettingsSchema)
    .array()
    .describe(
      'A managed configurations settings for an app that may be assigned to a group of users in an enterprise.',
    ),
})

export type ManagedConfigurationsSettingsListResponse =
  typeof ManagedConfigurationsSettingsListResponseSchema.infer

export const NewDeviceEventSchema = type({
  'deviceId?': type('string').describe(
    'The Android ID of the device. This field will always be present.',
  ),
  'dpcPackageName?': type('string').describe('Policy app on the device.'),
  'managementType?': type("'managedDevice' | 'managedProfile'").describe(
    'Identifies the extent to which the device is controlled by an Android EMM in various deployment configurations. Possible values include: - "managedDevice", a device where the DPC is set as device owner, - "managedProfile", a device where the DPC is set as profile owner. ',
  ),
  'userId?': type('string').describe('The ID of the user. This field will always be present.'),
}).describe('An event generated when a new device is ready to be managed.')

export type NewDeviceEvent = typeof NewDeviceEventSchema.infer

export const NewPermissionsEventSchema = type({
  'approvedPermissions?': type('string[]').describe(
    'The set of permissions that the enterprise admin has already approved for this application. Use Permissions.Get on the EMM API to retrieve details about these permissions.',
  ),
  'productId?': type('string').describe(
    'The id of the product (e.g. "app:com.google.android.gm") for which new permissions were added. This field will always be present.',
  ),
  'requestedPermissions?': type('string[]').describe(
    'The set of permissions that the app is currently requesting. Use Permissions.Get on the EMM API to retrieve details about these permissions.',
  ),
}).describe('An event generated when new permissions are added to an app.')

export type NewPermissionsEvent = typeof NewPermissionsEventSchema.infer

export const ProductApprovalEventSchema = type({
  'approved?': type("'unknown' | 'approved' | 'unapproved'").describe(
    'Whether the product was approved or unapproved. This field will always be present.',
  ),
  'productId?': type('string').describe(
    'The id of the product (e.g. "app:com.google.android.gm") for which the approval status has changed. This field will always be present.',
  ),
}).describe("An event generated when a product's approval status is changed.")

export type ProductApprovalEvent = typeof ProductApprovalEventSchema.infer

export const ProductAvailabilityChangeEventSchema = type({
  'availabilityStatus?': type("'unknown' | 'available' | 'removed' | 'unpublished'").describe(
    'The new state of the product. This field will always be present.',
  ),
  'productId?': type('string').describe(
    'The id of the product (e.g. "app:com.google.android.gm") for which the product availability changed. This field will always be present.',
  ),
}).describe("An event generated whenever a product's availability changes.")

export type ProductAvailabilityChangeEvent = typeof ProductAvailabilityChangeEventSchema.infer

export const NotificationSchema = type({
  'appRestrictionsSchemaChangeEvent?': AppRestrictionsSchemaChangeEventSchema.describe(
    'Notifications about new app restrictions schema changes.',
  ),
  'appUpdateEvent?': AppUpdateEventSchema.describe('Notifications about app updates.'),
  'deviceReportUpdateEvent?': DeviceReportUpdateEventSchema.describe(
    'Notifications about device report updates.',
  ),
  'enterpriseId?': type('string').describe(
    'The ID of the enterprise for which the notification is sent. This will always be present.',
  ),
  'installFailureEvent?': InstallFailureEventSchema.describe(
    'Notifications about an app installation failure.',
  ),
  'newDeviceEvent?': NewDeviceEventSchema.describe('Notifications about new devices.'),
  'newPermissionsEvent?': NewPermissionsEventSchema.describe(
    'Notifications about new app permissions.',
  ),
  'notificationType?': type(
    "'unknown' | 'testNotification' | 'productApproval' | 'installFailure' | 'appUpdate' | 'newPermissions' | 'appRestricionsSchemaChange' | 'productAvailabilityChange' | 'newDevice' | 'deviceReportUpdate'",
  ).describe('Type of the notification.'),
  'productApprovalEvent?': ProductApprovalEventSchema.describe(
    "Notifications about changes to a product's approval status.",
  ),
  'productAvailabilityChangeEvent?': ProductAvailabilityChangeEventSchema.describe(
    'Notifications about product availability changes.',
  ),
  'timestampMillis?': type('string').describe(
    'The time when the notification was published in milliseconds since 1970-01-01T00:00:00Z. This will always be present.',
  ),
}).describe('A notification of one event relating to an enterprise.')

export type Notification = typeof NotificationSchema.infer

export const NotificationSetSchema = type({
  'notification?': type(NotificationSchema)
    .array()
    .describe('The notifications received, or empty if no notifications are present.'),
  'notificationSetId?': type('string').describe(
    'The notification set ID, required to mark the notification as received with the Enterprises.AcknowledgeNotification API. This will be omitted if no notifications are present.',
  ),
}).describe(
  'A resource returned by the PullNotificationSet API, which contains a collection of notifications for enterprises associated with the service account authenticated for the request.',
)

export type NotificationSet = typeof NotificationSetSchema.infer

export const PageInfoSchema = type({
  'resultPerPage?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximum number of results returned in one page. ! The number of results included in the API response.',
  ),
  'startIndex?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Index of the first result returned in the current page.',
  ),
  'totalResults?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of results available on the backend ! The total number of results in the result set.',
  ),
}).describe(
  'Information about the current page. List operations that supports paging return only one "page" of results. This protocol buffer message describes the page that has been returned.',
)

export type PageInfo = typeof PageInfoSchema.infer

export const PermissionSchema = type({
  'description?': type('string').describe(
    'A longer description of the Permissions resource, giving more details of what it affects.',
  ),
  'name?': type('string').describe('The name of the permission.'),
  'permissionId?': type('string').describe('An opaque string uniquely identifying the permission.'),
}).describe(
  'A Permissions resource represents some extra capability, to be granted to an Android app, which requires explicit consent. An enterprise admin must consent to these permissions on behalf of their users before an entitlement for the app can be created. The permissions collection is read-only. The information provided for each permission (localized name and description) is intended to be used in the MDM user interface when obtaining consent from the enterprise.',
)

export type Permission = typeof PermissionSchema.infer

export const TrackInfoSchema = type({
  'trackAlias?': type('string').describe(
    'A modifiable name for a track. This is the visible name in the play developer console.',
  ),
  'trackId?': type('string').describe(
    'Unmodifiable, unique track identifier. This identifier is the releaseTrackId in the url of the play developer console page that displays the track information.',
  ),
}).describe('Id to name association of a track.')

export type TrackInfo = typeof TrackInfoSchema.infer

export const ProductPermissionSchema = type({
  'permissionId?': type('string').describe('An opaque string uniquely identifying the permission.'),
  'state?': type("'required' | 'accepted'").describe(
    'Whether the permission has been accepted or not.',
  ),
}).describe(
  'A product permissions resource represents the set of permissions required by a specific app and whether or not they have been accepted by an enterprise admin. The API can be used to read the set of permissions, and also to update the set to indicate that permissions have been accepted.',
)

export type ProductPermission = typeof ProductPermissionSchema.infer

export const ProductSigningCertificateSchema = type({
  'certificateHashSha1?': type('string').describe(
    'The base64 urlsafe encoded SHA1 hash of the certificate. (This field is deprecated in favor of SHA2-256. It should not be used and may be removed at any time.)',
  ),
  'certificateHashSha256?': type('string').describe(
    'The base64 urlsafe encoded SHA2-256 hash of the certificate.',
  ),
})

export type ProductSigningCertificate = typeof ProductSigningCertificateSchema.infer

export const ProductSchema = type({
  'appRestrictionsSchema?': AppRestrictionsSchemaSchema.describe('The app restriction schema'),
  'appTracks?': type(TrackInfoSchema).array().describe('The tracks visible to the enterprise.'),
  'appVersion?': type(AppVersionSchema)
    .array()
    .describe('App versions currently available for this product.'),
  'authorName?': type('string').describe(
    'The name of the author of the product (for example, the app developer).',
  ),
  'availableCountries?': type('string[]').describe('The countries which this app is available in.'),
  'availableTracks?': type("'appTrackUnspecified' | 'production' | 'beta' | 'alpha'")
    .array()
    .describe('Deprecated, use appTracks instead.'),
  'category?': type('string').describe('The app category (e.g. RACING, SOCIAL, etc.)'),
  'contentRating?': type("'ratingUnknown' | 'all' | 'preTeen' | 'teen' | 'mature'").describe(
    'The content rating for this app.',
  ),
  'description?': type('string').describe('The localized promotional description, if available.'),
  'detailsUrl?': type('string').describe(
    'A link to the (consumer) Google Play details page for the product.',
  ),
  'distributionChannel?': type(
    "'publicGoogleHosted' | 'privateGoogleHosted' | 'privateSelfHosted'",
  ).describe(
    'How and to whom the package is made available. The value publicGoogleHosted means that the package is available through the Play store and not restricted to a specific enterprise. The value privateGoogleHosted means that the package is a private app (restricted to an enterprise) but hosted by Google. The value privateSelfHosted means that the package is a private app (restricted to an enterprise) and is privately hosted.',
  ),
  'features?': type("'featureUnknown' | 'vpnApp'")
    .array()
    .describe('Noteworthy features (if any) of this product.'),
  'iconUrl?': type('string').describe(
    'A link to an image that can be used as an icon for the product. This image is suitable for use at up to 512px x 512px.',
  ),
  'lastUpdatedTimestampMillis?': type('string').describe(
    'The approximate time (within 7 days) the app was last published, expressed in milliseconds since epoch.',
  ),
  'minAndroidSdkVersion?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The minimum Android SDK necessary to run the app.'),
  'permissions?': type(ProductPermissionSchema)
    .array()
    .describe('A list of permissions required by the app.'),
  'productId?': type('string').describe(
    'A string of the form *app:<package name>*. For example, app:com.google.android.gm represents the Gmail app.',
  ),
  'productPricing?': type("'unknown' | 'free' | 'freeWithInAppPurchase' | 'paid'").describe(
    'Whether this product is free, free with in-app purchases, or paid. If the pricing is unknown, this means the product is not generally available anymore (even though it might still be available to people who own it).',
  ),
  'recentChanges?': type('string').describe('A description of the recent changes made to the app.'),
  'requiresContainerApp?': type('boolean').describe('Deprecated.'),
  'screenshotUrls?': type('string[]').describe('A list of screenshot links representing the app.'),
  'signingCertificate?': ProductSigningCertificateSchema.describe(
    'The certificate used to sign this product.',
  ),
  'smallIconUrl?': type('string').describe(
    'A link to a smaller image that can be used as an icon for the product. This image is suitable for use at up to 128px x 128px.',
  ),
  'title?': type('string').describe('The name of the product.'),
  'workDetailsUrl?': type('string').describe(
    'A link to the managed Google Play details page for the product, for use by an Enterprise admin.',
  ),
}).describe(
  'A Products resource represents an app in the Google Play store that is available to at least some users in the enterprise. (Some apps are restricted to a single enterprise, and no information about them is made available outside that enterprise.) The information provided for each product (localized name, icon, link to the full Google Play details page) is intended to allow a basic representation of the product within an EMM user interface.',
)

export type Product = typeof ProductSchema.infer

export const ProductPermissionsSchema = type({
  'permission?': type(ProductPermissionSchema)
    .array()
    .describe('The permissions required by the app.'),
  'productId?': type('string').describe(
    'The ID of the app that the permissions relate to, e.g. "app:com.google.android.gm".',
  ),
}).describe(
  'Information about the permissions required by a specific app and whether they have been accepted by the enterprise.',
)

export type ProductPermissions = typeof ProductPermissionsSchema.infer

export const ProductVisibilitySchema = type({
  'productId?': type('string').describe(
    'The product ID to make visible to the user. Required for each item in the productVisibility list.',
  ),
  'trackIds?': type('string[]').describe(
    'Grants the user visibility to the specified product track(s), identified by trackIds.',
  ),
  'tracks?': type("'appTrackUnspecified' | 'production' | 'beta' | 'alpha'")
    .array()
    .describe('Deprecated. Use trackIds instead.'),
}).describe('A product to be made visible to a user.')

export type ProductVisibility = typeof ProductVisibilitySchema.infer

export const ProductSetSchema = type({
  'productId?': type('string[]').describe('The list of product IDs making up the set of products.'),
  'productSetBehavior?': type("'unknown' | 'whitelist' | 'includeAll' | 'allApproved'").describe(
    'The interpretation of this product set. "unknown" should never be sent and is ignored if received. "whitelist" means that the user is entitled to access the product set. "includeAll" means that all products are accessible, including products that are approved, products with revoked approval, and products that have never been approved. "allApproved" means that the user is entitled to access all products that are approved for the enterprise. If the value is "allApproved" or "includeAll", the productId field is ignored. If no value is provided, it is interpreted as "whitelist" for backwards compatibility. Further "allApproved" or "includeAll" does not enable automatic visibility of "alpha" or "beta" tracks for Android app. Use ProductVisibility to enable "alpha" or "beta" tracks per user.',
  ),
  'productVisibility?': type(ProductVisibilitySchema)
    .array()
    .describe(
      "Additional list of product IDs making up the product set. Unlike the productID array, in this list It's possible to specify which tracks (alpha, beta, production) of a product are visible to the user. See ProductVisibility and its fields for more information. Specifying the same product ID both here and in the productId array is not allowed and it will result in an error.",
    ),
}).describe('A set of products.')

export type ProductSet = typeof ProductSetSchema.infer

export const ProductsApproveRequestSchema = type({
  'approvalUrlInfo?': ApprovalUrlInfoSchema.describe(
    "The approval URL that was shown to the user. Only the permissions shown to the user with that URL will be accepted, which may not be the product's entire set of permissions. For example, the URL may only display new permissions from an update after the product was approved, or not include new permissions if the product was updated since the URL was generated.",
  ),
  'approvedPermissions?': type("'currentPermissionsOnly' | 'allPermissions'").describe(
    'Sets how new permission requests for the product are handled. "allPermissions" automatically approves all current and future permissions for the product. "currentPermissionsOnly" approves the current set of permissions for the product, but any future permissions added through updates will require manual reapproval. If not specified, only the current set of permissions will be approved.',
  ),
})

export type ProductsApproveRequest = typeof ProductsApproveRequestSchema.infer

export const ProductsGenerateApprovalUrlResponseSchema = type({
  'url?': type('string').describe(
    'A URL that can be rendered in an iframe to display the permissions (if any) of a product. This URL can be used to approve the product only once and only within 24 hours of being generated, using the Products.approve call. If the product is currently unapproved and has no permissions, this URL will point to an empty page. If the product is currently approved, a URL will only be generated if that product has added permissions since it was last approved, and the URL will only display those new permissions that have not yet been accepted.',
  ),
})

export type ProductsGenerateApprovalUrlResponse =
  typeof ProductsGenerateApprovalUrlResponseSchema.infer

export const TokenPaginationSchema = type({
  'nextPageToken?': type('string').describe(
    "Tokens to pass to the standard list field 'page_token'. Whenever available, tokens are preferred over manipulating start_index.",
  ),
  'previousPageToken?': 'string',
}).describe(
  'Pagination information returned by a List operation when token pagination is enabled. List operations that supports paging return only one "page" of results. This protocol buffer message describes the page that has been returned. When using token pagination, clients should use the next/previous token to get another page of the result. The presence or absence of next/previous token indicates whether a next/previous page is available and provides a mean of accessing this page. ListRequest.page_token should be set to either next_page_token or previous_page_token to access another page.',
)

export type TokenPagination = typeof TokenPaginationSchema.infer

export const ProductsListResponseSchema = type({
  'pageInfo?': PageInfoSchema.describe('General pagination information.'),
  'product?': type(ProductSchema)
    .array()
    .describe(
      'Information about a product (e.g. an app) in the Google Play store, for display to an enterprise admin.',
    ),
  'tokenPagination?': TokenPaginationSchema.describe(
    'Pagination information for token pagination.',
  ),
})

export type ProductsListResponse = typeof ProductsListResponseSchema.infer

export const ServiceAccountKeySchema = type({
  'data?': type('string').describe(
    'The body of the private key credentials file, in string format. This is only populated when the ServiceAccountKey is created, and is not stored by Google.',
  ),
  'id?': type('string').describe(
    'An opaque, unique identifier for this ServiceAccountKey. Assigned by the server.',
  ),
  'publicData?': type('string').describe(
    'Public key data for the credentials file. This is an X.509 cert. If you are using the googleCredentials key type, this is identical to the cert that can be retrieved by using the X.509 cert url inside of the credentials file.',
  ),
  'type?': type("'googleCredentials' | 'pkcs12'").describe(
    'The file format of the generated key data.',
  ),
}).describe('Credentials that can be used to authenticate as a service account.')

export type ServiceAccountKey = typeof ServiceAccountKeySchema.infer

export const ServiceAccountSchema = type({
  'key?': ServiceAccountKeySchema.describe(
    'Credentials that can be used to authenticate as this ServiceAccount.',
  ),
  'name?': type('string').describe(
    'The account name of the service account, in the form of an email address. Assigned by the server.',
  ),
}).describe(
  'A service account identity, including the name and credentials that can be used to authenticate as the service account.',
)

export type ServiceAccount = typeof ServiceAccountSchema.infer

export const ServiceAccountKeysListResponseSchema = type({
  'serviceAccountKey?': type(ServiceAccountKeySchema)
    .array()
    .describe('The service account credentials.'),
})

export type ServiceAccountKeysListResponse = typeof ServiceAccountKeysListResponseSchema.infer

export const SignupInfoSchema = type({
  'completionToken?': type('string').describe(
    'An opaque token that will be required, along with the Enterprise Token, for obtaining the enterprise resource from CompleteSignup.',
  ),
  'kind?': type('string').describe('Deprecated.'),
  'url?': type('string').describe(
    'A URL under which the Admin can sign up for an enterprise. The page pointed to cannot be rendered in an iframe.',
  ),
}).describe(
  'A resource returned by the GenerateSignupUrl API, which contains the Signup URL and Completion Token.',
)

export type SignupInfo = typeof SignupInfoSchema.infer

export const StoreClusterSchema = type({
  'id?': type('string').describe(
    'Unique ID of this cluster. Assigned by the server. Immutable once assigned.',
  ),
  'name?': type(LocalizedTextSchema)
    .array()
    .describe(
      'Ordered list of localized strings giving the name of this page. The text displayed is the one that best matches the user locale, or the first entry if there is no good match. There needs to be at least one entry.',
    ),
  'orderInPage?': type('string').describe(
    "String (US-ASCII only) used to determine order of this cluster within the parent page's elements. Page elements are sorted in lexicographic order of this field. Duplicated values are allowed, but ordering between elements with duplicate order is undefined. The value of this field is never visible to a user, it is used solely for the purpose of defining an ordering. Maximum length is 256 characters.",
  ),
  'productId?': type('string[]').describe(
    'List of products in the order they are displayed in the cluster. There should not be duplicates within a cluster.',
  ),
}).describe(
  'Definition of a managed Google Play store cluster, a list of products displayed as part of a store page.',
)

export type StoreCluster = typeof StoreClusterSchema.infer

export const StoreLayoutSchema = type({
  'homepageId?': type('string').describe(
    'The ID of the store page to be used as the homepage. The homepage is the first page shown in the managed Google Play Store. Not specifying a homepage is equivalent to setting the store layout type to "basic".',
  ),
  'storeLayoutType?': type("'unknown' | 'basic' | 'custom'").describe(
    'The store layout type. By default, this value is set to "basic" if the homepageId field is not set, and to "custom" otherwise. If set to "basic", the layout will consist of all approved apps that have been whitelisted for the user.',
  ),
}).describe(
  'General setting for the managed Google Play store layout, currently only specifying the page to display the first time the store is opened.',
)

export type StoreLayout = typeof StoreLayoutSchema.infer

export const StoreLayoutClustersListResponseSchema = type({
  'cluster?': type(StoreClusterSchema).array().describe('A store cluster of an enterprise.'),
})

export type StoreLayoutClustersListResponse = typeof StoreLayoutClustersListResponseSchema.infer

export const StorePageSchema = type({
  'id?': type('string').describe(
    'Unique ID of this page. Assigned by the server. Immutable once assigned.',
  ),
  'link?': type('string[]').describe(
    "Ordered list of pages a user should be able to reach from this page. The list can't include this page. It is recommended that the basic pages are created first, before adding the links between pages. The API doesn't verify that the pages exist or the pages are reachable.",
  ),
  'name?': type(LocalizedTextSchema)
    .array()
    .describe(
      'Ordered list of localized strings giving the name of this page. The text displayed is the one that best matches the user locale, or the first entry if there is no good match. There needs to be at least one entry.',
    ),
}).describe(
  'Definition of a managed Google Play store page, made of a localized name and links to other pages. A page also contains clusters defined as a subcollection.',
)

export type StorePage = typeof StorePageSchema.infer

export const StoreLayoutPagesListResponseSchema = type({
  'page?': type(StorePageSchema).array().describe('A store page of an enterprise.'),
})

export type StoreLayoutPagesListResponse = typeof StoreLayoutPagesListResponseSchema.infer

export const UsersListResponseSchema = type({
  'user?': type(UserSchema).array().describe('A user of an enterprise.'),
})

export type UsersListResponse = typeof UsersListResponseSchema.infer

export const WebAppIconSchema = type({
  'imageData?': type('string').describe(
    'The actual bytes of the image in a base64url encoded string (c.f. RFC4648, section 5 "Base 64 Encoding with URL and Filename Safe Alphabet"). - The image type can be png or jpg. - The image should ideally be square. - The image should ideally have a size of 512x512. ',
  ),
}).describe('Icon for a web app.')

export type WebAppIcon = typeof WebAppIconSchema.infer

export const WebAppSchema = type({
  'displayMode?': type(
    "'displayModeUnspecified' | 'minimalUi' | 'standalone' | 'fullScreen'",
  ).describe(
    'The display mode of the web app. Possible values include: - "minimalUi", the device\'s status bar, navigation bar, the app\'s URL, and a refresh button are visible when the app is open. For HTTP URLs, you can only select this option. - "standalone", the device\'s status bar and navigation bar are visible when the app is open. - "fullScreen", the app opens in full screen mode, hiding the device\'s status and navigation bars. All browser UI elements, page URL, system status bar and back button are not visible, and the web app takes up the entirety of the available display area. ',
  ),
  'icons?': type(WebAppIconSchema)
    .array()
    .describe(
      'A list of icons representing this website. If absent, a default icon (for create) or the current icon (for update) will be used.',
    ),
  'isPublished?': type('boolean').describe(
    'A flag whether the app has been published to the Play store yet.',
  ),
  'startUrl?': type('string').describe(
    'The start URL, i.e. the URL that should load when the user opens the application.',
  ),
  'title?': type('string').describe(
    'The title of the web app as displayed to the user (e.g., amongst a list of other applications, or as a label for an icon).',
  ),
  'versionCode?': type('string').describe(
    'The current version of the app. Note that the version can automatically increase during the lifetime of the web app, while Google does internal housekeeping to keep the web app up-to-date.',
  ),
  'webAppId?': type('string').describe(
    'The ID of the application. A string of the form "app:<package name>" where the package name always starts with the prefix "com.google.enterprise.webapp." followed by a random id.',
  ),
}).describe(
  "A WebApps resource represents a web app created for an enterprise. Web apps are published to managed Google Play and can be distributed like other Android apps. On a user's device, a web app opens its specified URL.",
)

export type WebApp = typeof WebAppSchema.infer

export const WebAppsListResponseSchema = type({
  'webApp?': type(WebAppSchema).array().describe('The manifest describing a web app.'),
})

export type WebAppsListResponse = typeof WebAppsListResponseSchema.infer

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
        'https://www.googleapis.com/auth/androidenterprise': 'Manage corporate Android devices',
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
        'https://www.googleapis.com/auth/androidenterprise': 'Manage corporate Android devices',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getAndroidenterpriseV1EnterprisesHandler = defineHandler({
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
      domain: 'string',
    })['~standard'],
  },
  response: { '~standard': EnterprisesListResponseSchema['~standard'] },
})

export const postAndroidenterpriseV1EnterprisesAcknowledgeNotificationSetHandler = defineHandler({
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
      'notificationSetId?': 'string',
    })['~standard'],
  },
})

export const postAndroidenterpriseV1EnterprisesCompleteSignupHandler = defineHandler({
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
      'completionToken?': 'string',
      'enterpriseToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': EnterpriseSchema['~standard'] },
})

export const postAndroidenterpriseV1EnterprisesEnrollHandler = defineHandler({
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
      token: 'string',
    })['~standard'],
  },
  json: { '~standard': EnterpriseSchema['~standard'] },
  response: { '~standard': EnterpriseSchema['~standard'] },
})

export const postAndroidenterpriseV1EnterprisesPullNotificationSetHandler = defineHandler({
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
      'requestMode?': "'waitForNotifications' | 'returnImmediately'",
    })['~standard'],
  },
  response: { '~standard': NotificationSetSchema['~standard'] },
})

export const postAndroidenterpriseV1EnterprisesSignupUrlHandler = defineHandler({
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
    })['~standard'],
  },
  response: { '~standard': SignupInfoSchema['~standard'] },
})

export const getAndroidenterpriseV1EnterprisesEnterpriseIdHandler = defineHandler({
  param: { '~standard': type({ enterpriseId: 'string' })['~standard'] },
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
  response: { '~standard': EnterpriseSchema['~standard'] },
})

export const putAndroidenterpriseV1EnterprisesEnterpriseIdAccountHandler = defineHandler({
  param: { '~standard': type({ enterpriseId: 'string' })['~standard'] },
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
  json: { '~standard': EnterpriseAccountSchema['~standard'] },
  response: { '~standard': EnterpriseAccountSchema['~standard'] },
})

export const postAndroidenterpriseV1EnterprisesEnterpriseIdCreateEnrollmentTokenHandler =
  defineHandler({
    param: { '~standard': type({ enterpriseId: 'string' })['~standard'] },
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
        'deviceType?': "'unknown' | 'dedicatedDevice' | 'knowledgeWorker'",
      })['~standard'],
    },
    response: { '~standard': CreateEnrollmentTokenResponseSchema['~standard'] },
  })

export const postAndroidenterpriseV1EnterprisesEnterpriseIdCreateWebTokenHandler = defineHandler({
  param: { '~standard': type({ enterpriseId: 'string' })['~standard'] },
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
  json: { '~standard': AdministratorWebTokenSpecSchema['~standard'] },
  response: { '~standard': AdministratorWebTokenSchema['~standard'] },
})

export const getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesHandler = defineHandler({
  param: { '~standard': type({ enterpriseId: 'string' })['~standard'] },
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
  response: { '~standard': GroupLicensesListResponseSchema['~standard'] },
})

export const getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseIdHandler =
  defineHandler({
    param: { '~standard': type({ enterpriseId: 'string', groupLicenseId: 'string' })['~standard'] },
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
    response: { '~standard': GroupLicenseSchema['~standard'] },
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseIdUsersHandler =
  defineHandler({
    param: { '~standard': type({ enterpriseId: 'string', groupLicenseId: 'string' })['~standard'] },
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
    response: { '~standard': GroupLicenseUsersListResponseSchema['~standard'] },
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdProductsHandler = defineHandler({
  param: { '~standard': type({ enterpriseId: 'string' })['~standard'] },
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
      'approved?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'language?': 'string',
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'query?': 'string',
      'token?': 'string',
    })['~standard'],
  },
  response: { '~standard': ProductsListResponseSchema['~standard'] },
})

export const getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdHandler = defineHandler({
  param: { '~standard': type({ enterpriseId: 'string', productId: 'string' })['~standard'] },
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
      'language?': 'string',
    })['~standard'],
  },
  response: { '~standard': ProductSchema['~standard'] },
})

export const getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdAppRestrictionsSchemaHandler =
  defineHandler({
    param: { '~standard': type({ enterpriseId: 'string', productId: 'string' })['~standard'] },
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
        'language?': 'string',
      })['~standard'],
    },
    response: { '~standard': AppRestrictionsSchemaSchema['~standard'] },
  })

export const postAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdApproveHandler =
  defineHandler({
    param: { '~standard': type({ enterpriseId: 'string', productId: 'string' })['~standard'] },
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
    json: { '~standard': ProductsApproveRequestSchema['~standard'] },
  })

export const postAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdGenerateApprovalUrlHandler =
  defineHandler({
    param: { '~standard': type({ enterpriseId: 'string', productId: 'string' })['~standard'] },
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
        'languageCode?': 'string',
      })['~standard'],
    },
    response: { '~standard': ProductsGenerateApprovalUrlResponseSchema['~standard'] },
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdManagedConfigurationsSettingsHandler =
  defineHandler({
    param: { '~standard': type({ enterpriseId: 'string', productId: 'string' })['~standard'] },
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
    response: { '~standard': ManagedConfigurationsSettingsListResponseSchema['~standard'] },
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdPermissionsHandler =
  defineHandler({
    param: { '~standard': type({ enterpriseId: 'string', productId: 'string' })['~standard'] },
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
    response: { '~standard': ProductPermissionsSchema['~standard'] },
  })

export const postAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdUnapproveHandler =
  defineHandler({
    param: { '~standard': type({ enterpriseId: 'string', productId: 'string' })['~standard'] },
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
  })

export const postAndroidenterpriseV1EnterprisesEnterpriseIdSendTestPushNotificationHandler =
  defineHandler({
    param: { '~standard': type({ enterpriseId: 'string' })['~standard'] },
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
    response: { '~standard': EnterprisesSendTestPushNotificationResponseSchema['~standard'] },
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountHandler = defineHandler({
  param: { '~standard': type({ enterpriseId: 'string' })['~standard'] },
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
      'keyType?': "'googleCredentials' | 'pkcs12'",
    })['~standard'],
  },
  response: { '~standard': ServiceAccountSchema['~standard'] },
})

export const getAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeysHandler = defineHandler(
  {
    param: { '~standard': type({ enterpriseId: 'string' })['~standard'] },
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
    response: { '~standard': ServiceAccountKeysListResponseSchema['~standard'] },
  },
)

export const postAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeysHandler =
  defineHandler({
    param: { '~standard': type({ enterpriseId: 'string' })['~standard'] },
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
    json: { '~standard': ServiceAccountKeySchema['~standard'] },
    response: { '~standard': ServiceAccountKeySchema['~standard'] },
  })

export const deleteAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeysKeyIdHandler =
  defineHandler({
    param: { '~standard': type({ enterpriseId: 'string', keyId: 'string' })['~standard'] },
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
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutHandler = defineHandler({
  param: { '~standard': type({ enterpriseId: 'string' })['~standard'] },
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
  response: { '~standard': StoreLayoutSchema['~standard'] },
})

export const putAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutHandler = defineHandler({
  param: { '~standard': type({ enterpriseId: 'string' })['~standard'] },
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
  json: { '~standard': StoreLayoutSchema['~standard'] },
  response: { '~standard': StoreLayoutSchema['~standard'] },
})

export const getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesHandler = defineHandler({
  param: { '~standard': type({ enterpriseId: 'string' })['~standard'] },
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
  response: { '~standard': StoreLayoutPagesListResponseSchema['~standard'] },
})

export const postAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesHandler = defineHandler({
  param: { '~standard': type({ enterpriseId: 'string' })['~standard'] },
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
  json: { '~standard': StorePageSchema['~standard'] },
  response: { '~standard': StorePageSchema['~standard'] },
})

export const getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdHandler =
  defineHandler({
    param: { '~standard': type({ enterpriseId: 'string', pageId: 'string' })['~standard'] },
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
    response: { '~standard': StorePageSchema['~standard'] },
  })

export const putAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdHandler =
  defineHandler({
    param: { '~standard': type({ enterpriseId: 'string', pageId: 'string' })['~standard'] },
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
    json: { '~standard': StorePageSchema['~standard'] },
    response: { '~standard': StorePageSchema['~standard'] },
  })

export const deleteAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdHandler =
  defineHandler({
    param: { '~standard': type({ enterpriseId: 'string', pageId: 'string' })['~standard'] },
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
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersHandler =
  defineHandler({
    param: { '~standard': type({ enterpriseId: 'string', pageId: 'string' })['~standard'] },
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
    response: { '~standard': StoreLayoutClustersListResponseSchema['~standard'] },
  })

export const postAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersHandler =
  defineHandler({
    param: { '~standard': type({ enterpriseId: 'string', pageId: 'string' })['~standard'] },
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
    json: { '~standard': StoreClusterSchema['~standard'] },
    response: { '~standard': StoreClusterSchema['~standard'] },
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterIdHandler =
  defineHandler({
    param: {
      '~standard': type({ enterpriseId: 'string', pageId: 'string', clusterId: 'string' })[
        '~standard'
      ],
    },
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
    response: { '~standard': StoreClusterSchema['~standard'] },
  })

export const putAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterIdHandler =
  defineHandler({
    param: {
      '~standard': type({ enterpriseId: 'string', pageId: 'string', clusterId: 'string' })[
        '~standard'
      ],
    },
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
    json: { '~standard': StoreClusterSchema['~standard'] },
    response: { '~standard': StoreClusterSchema['~standard'] },
  })

export const deleteAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterIdHandler =
  defineHandler({
    param: {
      '~standard': type({ enterpriseId: 'string', pageId: 'string', clusterId: 'string' })[
        '~standard'
      ],
    },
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
  })

export const postAndroidenterpriseV1EnterprisesEnterpriseIdUnenrollHandler = defineHandler({
  param: { '~standard': type({ enterpriseId: 'string' })['~standard'] },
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
})

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersHandler = defineHandler({
  param: { '~standard': type({ enterpriseId: 'string' })['~standard'] },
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
      email: 'string',
    })['~standard'],
  },
  response: { '~standard': UsersListResponseSchema['~standard'] },
})

export const postAndroidenterpriseV1EnterprisesEnterpriseIdUsersHandler = defineHandler({
  param: { '~standard': type({ enterpriseId: 'string' })['~standard'] },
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
  json: { '~standard': UserSchema['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdHandler = defineHandler({
  param: { '~standard': type({ enterpriseId: 'string', userId: 'string' })['~standard'] },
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
  response: { '~standard': UserSchema['~standard'] },
})

export const putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdHandler = defineHandler({
  param: { '~standard': type({ enterpriseId: 'string', userId: 'string' })['~standard'] },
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
  json: { '~standard': UserSchema['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const deleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdHandler = defineHandler({
  param: { '~standard': type({ enterpriseId: 'string', userId: 'string' })['~standard'] },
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
})

export const postAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAuthenticationTokenHandler =
  defineHandler({
    param: { '~standard': type({ enterpriseId: 'string', userId: 'string' })['~standard'] },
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
    response: { '~standard': AuthenticationTokenSchema['~standard'] },
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAvailableProductSetHandler =
  defineHandler({
    param: { '~standard': type({ enterpriseId: 'string', userId: 'string' })['~standard'] },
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
    response: { '~standard': ProductSetSchema['~standard'] },
  })

export const putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAvailableProductSetHandler =
  defineHandler({
    param: { '~standard': type({ enterpriseId: 'string', userId: 'string' })['~standard'] },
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
    json: { '~standard': ProductSetSchema['~standard'] },
    response: { '~standard': ProductSetSchema['~standard'] },
  })

export const deleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDeviceAccessHandler =
  defineHandler({
    param: { '~standard': type({ enterpriseId: 'string', userId: 'string' })['~standard'] },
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
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesHandler = defineHandler(
  {
    param: { '~standard': type({ enterpriseId: 'string', userId: 'string' })['~standard'] },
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
    response: { '~standard': DevicesListResponseSchema['~standard'] },
  },
)

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdHandler =
  defineHandler({
    param: {
      '~standard': type({ enterpriseId: 'string', userId: 'string', deviceId: 'string' })[
        '~standard'
      ],
    },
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
    response: { '~standard': DeviceSchema['~standard'] },
  })

export const putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdHandler =
  defineHandler({
    param: {
      '~standard': type({ enterpriseId: 'string', userId: 'string', deviceId: 'string' })[
        '~standard'
      ],
    },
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
    json: { '~standard': DeviceSchema['~standard'] },
    response: { '~standard': DeviceSchema['~standard'] },
  })

export const postAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdForceReportUploadHandler =
  defineHandler({
    param: {
      '~standard': type({ enterpriseId: 'string', userId: 'string', deviceId: 'string' })[
        '~standard'
      ],
    },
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
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsHandler =
  defineHandler({
    param: {
      '~standard': type({ enterpriseId: 'string', userId: 'string', deviceId: 'string' })[
        '~standard'
      ],
    },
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
    response: { '~standard': InstallsListResponseSchema['~standard'] },
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        enterpriseId: 'string',
        userId: 'string',
        deviceId: 'string',
        installId: 'string',
      })['~standard'],
    },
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
    response: { '~standard': InstallSchema['~standard'] },
  })

export const putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        enterpriseId: 'string',
        userId: 'string',
        deviceId: 'string',
        installId: 'string',
      })['~standard'],
    },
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
    json: { '~standard': InstallSchema['~standard'] },
    response: { '~standard': InstallSchema['~standard'] },
  })

export const deleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        enterpriseId: 'string',
        userId: 'string',
        deviceId: 'string',
        installId: 'string',
      })['~standard'],
    },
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
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceHandler =
  defineHandler({
    param: {
      '~standard': type({ enterpriseId: 'string', userId: 'string', deviceId: 'string' })[
        '~standard'
      ],
    },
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
    response: { '~standard': ManagedConfigurationsForDeviceListResponseSchema['~standard'] },
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        enterpriseId: 'string',
        userId: 'string',
        deviceId: 'string',
        managedConfigurationForDeviceId: 'string',
      })['~standard'],
    },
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
    response: { '~standard': ManagedConfigurationSchema['~standard'] },
  })

export const putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        enterpriseId: 'string',
        userId: 'string',
        deviceId: 'string',
        managedConfigurationForDeviceId: 'string',
      })['~standard'],
    },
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
    json: { '~standard': ManagedConfigurationSchema['~standard'] },
    response: { '~standard': ManagedConfigurationSchema['~standard'] },
  })

export const deleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        enterpriseId: 'string',
        userId: 'string',
        deviceId: 'string',
        managedConfigurationForDeviceId: 'string',
      })['~standard'],
    },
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
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdStateHandler =
  defineHandler({
    param: {
      '~standard': type({ enterpriseId: 'string', userId: 'string', deviceId: 'string' })[
        '~standard'
      ],
    },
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
    response: { '~standard': DeviceStateSchema['~standard'] },
  })

export const putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdStateHandler =
  defineHandler({
    param: {
      '~standard': type({ enterpriseId: 'string', userId: 'string', deviceId: 'string' })[
        '~standard'
      ],
    },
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
    json: { '~standard': DeviceStateSchema['~standard'] },
    response: { '~standard': DeviceStateSchema['~standard'] },
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsHandler =
  defineHandler({
    param: { '~standard': type({ enterpriseId: 'string', userId: 'string' })['~standard'] },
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
    response: { '~standard': EntitlementsListResponseSchema['~standard'] },
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementIdHandler =
  defineHandler({
    param: {
      '~standard': type({ enterpriseId: 'string', userId: 'string', entitlementId: 'string' })[
        '~standard'
      ],
    },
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
    response: { '~standard': EntitlementSchema['~standard'] },
  })

export const putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementIdHandler =
  defineHandler({
    param: {
      '~standard': type({ enterpriseId: 'string', userId: 'string', entitlementId: 'string' })[
        '~standard'
      ],
    },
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
        'install?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
    json: { '~standard': EntitlementSchema['~standard'] },
    response: { '~standard': EntitlementSchema['~standard'] },
  })

export const deleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementIdHandler =
  defineHandler({
    param: {
      '~standard': type({ enterpriseId: 'string', userId: 'string', entitlementId: 'string' })[
        '~standard'
      ],
    },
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
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserHandler =
  defineHandler({
    param: { '~standard': type({ enterpriseId: 'string', userId: 'string' })['~standard'] },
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
    response: { '~standard': ManagedConfigurationsForUserListResponseSchema['~standard'] },
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        enterpriseId: 'string',
        userId: 'string',
        managedConfigurationForUserId: 'string',
      })['~standard'],
    },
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
    response: { '~standard': ManagedConfigurationSchema['~standard'] },
  })

export const putAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        enterpriseId: 'string',
        userId: 'string',
        managedConfigurationForUserId: 'string',
      })['~standard'],
    },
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
    json: { '~standard': ManagedConfigurationSchema['~standard'] },
    response: { '~standard': ManagedConfigurationSchema['~standard'] },
  })

export const deleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        enterpriseId: 'string',
        userId: 'string',
        managedConfigurationForUserId: 'string',
      })['~standard'],
    },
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
  })

export const getAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsHandler = defineHandler({
  param: { '~standard': type({ enterpriseId: 'string' })['~standard'] },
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
  response: { '~standard': WebAppsListResponseSchema['~standard'] },
})

export const postAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsHandler = defineHandler({
  param: { '~standard': type({ enterpriseId: 'string' })['~standard'] },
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

export const getAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppIdHandler = defineHandler({
  param: { '~standard': type({ enterpriseId: 'string', webAppId: 'string' })['~standard'] },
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
  response: { '~standard': WebAppSchema['~standard'] },
})

export const putAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppIdHandler = defineHandler({
  param: { '~standard': type({ enterpriseId: 'string', webAppId: 'string' })['~standard'] },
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

export const deleteAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppIdHandler = defineHandler(
  {
    param: { '~standard': type({ enterpriseId: 'string', webAppId: 'string' })['~standard'] },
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
  },
)

export const getAndroidenterpriseV1PermissionsPermissionIdHandler = defineHandler({
  param: { '~standard': type({ permissionId: 'string' })['~standard'] },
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
      'language?': 'string',
    })['~standard'],
  },
  response: { '~standard': PermissionSchema['~standard'] },
})
